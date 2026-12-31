import * as T from 'three'
import {finDrive} from './swim-rhythm.js'
import {anatomy} from './anatomy.js'
import {memberReach} from './mesh-lod.js'
export const tau=2*Math.PI
export const ease=(a,b,t)=>T.MathUtils.smoothstep(t,a,b)
export const pulse=(a,b,c,d,t)=>ease(a,b,t)-ease(c,d,t)
export const wrap=(t,period)=>t-period*Math.floor(t/period)

export function portrait(context,targets,info,lens,point,{clock,track,still=lens}={}){
 targets.set(info.model,{
  info,tracking:lens,still,leap:clock,
  aim(t,out,fixed){
   if(track&&!fixed)track(t+(clock?.offset||0),out)
   else out.set(...point)
   return out.add(context.group.position)
  }
 })
}

// A single local frame for each animal. x points towards the nose, y up.
// Parts are merged before instancing. Thin appendages use tapered sweeps.
export function sculpt(k){
 const {add,V,grid}=k
 const {surface,sweep:loft}=anatomy(k)
 function sweep(rows,...args){
  // Interpolation needs a width on both sides of each circular end cap.
  return loft(rows.map(([x,y,z,h,w=h])=>[x,y,z,h,w]),...args)
 }
 function oval(x,y,z,w,h,b,tint,part=0,angle=0,n=12,m=8){
  const g=new T.SphereGeometry(1,n,m).scale(w,h,b)
  if(angle)g.rotateZ(angle)
  return add(g.translate(x,y,z),tint,part)
 }
 function line(pts,r,tint,part=0,sides=6,steps=1){
  loft(pts.map(([x,y,z,w=1])=>[x,y,z,w*r]),tint,part,sides,steps)
 }
 return {surface,sweep,oval,line,V,grid,add}
}

// Pigment variants use exact instance numbers. Even a constant float can
// pick up rounding errors during perspective interpolation across a triangle.
const colonyVaryings=`
 uniform float brookTime;
 flat varying float individual;
 varying float heightInRoom;
`
export function colony(context,model,lengths,shape,move,skin='',deform='',clock=null,extra={}){
 const {k,material}=context
 const seconds={value:0}
 const rootHeight={value:0}
 const shader=material(`
  float part=floor(U.x+.5);
  float age=brookTime+individual*5.13;
  float dust=n(205.*L.xy+L.z*vec2(173.,92.)+individual);
  float mottling=fb(29.*L.xy+L.z*vec2(15.,37.)+individual*5.);
  float wet=.55;
  vec3 shineDir=reflect(rd,norm);
  float edgeLight=pow(sat(1.+dot(rd,norm)),3.);
  col=B;
  ${skin}
  float highlight=pow(sat(dot(shineDir,normalize(vec3(-.24,.89,.37)))),38.);
  float waterline=1.-smoothstep(habitatLevel-.016,habitatLevel+.017,heightInRoom);
  col*=.64+.34*top+.19*facing+.09*dust;
  col+=wet*vec3(.82,.929,.955)*(.49*highlight+.162*edgeLight);
  if(waterline>0.){
   vec3 submerged=col*vec3(.787,1.,1.067)*(.91+.37*caustic(P,1.52));
   col=mix(col,mix(submerged,vec3(.044,.279,.26),.28*smoothstep(2.,8.,d)),waterline);
  }
  col+=mood.y*vec3(.081,.16,.154)*(.42+top);
 `,`
  #ifdef BROOK_SLOTS
  individual=brookSlot;
  #else
  individual=float(gl_InstanceID);
  #endif
  objectKey=pickKey+individual;
  float part=floor(U.x+.5);
  float age=brookTime+individual*5.13;
  ${deform}
  p=(instanceMatrix*vec4(p,1.)).xyz;
  heightInRoom=rootHeight+(mat3(modelMatrix)*p).y;
  norm=mat3(instanceMatrix)*norm;
 `,{},{brookTime:seconds,rootHeight,habitatLevel:context.level??{value:1.65},...extra},colonyVaryings+'uniform float habitatLevel;'+(context.skinDecl??''),colonyVaryings+`
  #ifdef BROOK_SLOTS
  attribute float brookSlot;
  #endif
  uniform float rootHeight;
 `+(context.skinVertex??'')+
   Object.entries(extra).map(([name,{value}])=>{
    const vectors=value[0]?.isVector4
    const type=vectors?'vec4':value.isMatrix4?'mat4':'float'
    const count=vectors||value instanceof Float32Array?'['+value.length+']':''
    return 'uniform '+type+' '+name+count+';'
   }).join(''))
 shape(sculpt(k))
 const template=k.flush(null,false,shader)
 template.removeFromParent()
 // Share the animation envelope with both the instance batch and
 // the per-member camera test in mesh-lod.
 if(context.animatedReach)template.geometry.boundingSphere=new T.Sphere(new T.Vector3(),context.animatedReach)
 return instanceColony(context,model,lengths,template.geometry,shader,move,seconds,rootHeight,clock)
}

// Provide a second surface for a magnified specimen. Both resolutions
// use the same instance transforms, picking IDs, uniforms and material.
export function closeSurface({k},info,shape){
 shape(sculpt(k),true)
 const close=k.flush(null,false,info.o.material)
 close.removeFromParent()
 info.closeGeometry=close.geometry
 colonySlots(info)
}

export function colonySlots(info){
 // The macro lens often shows just one animal out of twenty. Keep the
 // original ID for picking, pigmentation, strokes and uniforms when
 // the renderer gathers non-adjacent individuals into one draw.
 const batch=info.batch
 const slot=new T.InstancedBufferAttribute(Float32Array.from({length:batch.count},(_,i)=>i),1)
 slot.setUsage(T.DynamicDrawUsage)
 batch.geometry.setAttribute('brookSlot',slot)
 info.closeGeometry?.setAttribute('brookSlot',slot)
 batch.material.defines.BROOK_SLOTS=1
 info.brookSlot=slot
}

// Keep picking IDs, camera targets and culling identical for shared
// ocean meshes and animals sculpted in the local exhibit.
export function instanceColony({group,residents,motion,modelSpan=1},model,lengths,geometry,shader,move,seconds,rootHeight,clock){
 // Atlas bodies include a transparent tail margin. Keep the published
 // length in metres while scaling the mesh by its actual tip-to-tip span.
 const reach=memberReach(geometry)/modelSpan
 const batch=new T.InstancedMesh(geometry,shader,lengths.length)
 const followers=lengths.length>1
 if(followers)batch.instanceMatrix.setUsage(T.DynamicDrawUsage)
 batch.boundingSphere=new T.Sphere()
 const items=lengths.map((length,i)=>{
  const o=i?new T.Object3D():batch
  group.add(o)
  o.scale.setScalar(length/modelSpan)
  const item={o,model,length,batch,featured:i===0}
  residents.push(item)
  return item
 })
 // The lead animal is the batch transform. Its instance stays at the
 // identity supplied by Three, even when the animal turns or dives.
 const inv=followers?new T.Matrix4():null,local=followers?new T.Matrix4():null
 function frame(t){
  const at=t+(clock?.offset||0)
  seconds.value=at
  const packed=items[0].packed
  let radius=0
  for(let i=0;i<items.length;i++){
   const {o,length}=items[i]
   move(at,o,i,length)
   if(shader.uniforms.finDrive)shader.uniforms.finDrive.value[i]=finDrive(o,at,length)
   o.updateMatrix()
   if(i){
    local.multiplyMatrices(inv,o.matrix)
    if(packed)local.toArray(packed.poses,i*16)
    else batch.setMatrixAt(i,local)
   }
   else if(followers)inv.copy(o.matrix).invert()
   radius=Math.max(radius,batch.position.distanceTo(o.position)+reach*length)
  }
  if(rootHeight)rootHeight.value=batch.position.y
  batch.boundingSphere.radius=radius*modelSpan/lengths[0]
  if(packed)packed.moved=true
  else if(followers)batch.instanceMatrix.needsUpdate=true
 }
 frame(0)
 motion.push(frame)
 return items[0]
}

// Establish a seat for each benthic animal on the actual triangulated
// gravel. This is sampled once while constructing the exhibit.
export function seatOnRocks(ground,places){
 const {attributes,index}=ground.geometry
 const pos=attributes.position
 const a=new T.Vector3(),b=a.clone(),c=a.clone(),point=a.clone()
 const ray=new T.Ray(new T.Vector3(0,5.35,0),new T.Vector3(0,-1,0))
 // Skip the bank and the far half of the bed before doing any ray tests.
 const back=Math.min(...places.map(p=>p[2]))
 for(let j=0;j<index.count;j+=3){
  a.fromBufferAttribute(pos,index.getX(j))
  b.fromBufferAttribute(pos,index.getX(j+1))
  c.fromBufferAttribute(pos,index.getX(j+2))
  const high=Math.max(a.z,b.z,c.z)
  if(high<back)continue
  const low=Math.min(a.z,b.z,c.z),left=Math.min(a.x,b.x,c.x),right=Math.max(a.x,b.x,c.x)
  for(const p of places){
   if(p[0]<left||p[0]>right||p[2]<low||p[2]>high)continue
   ray.origin.set(p[0],5.35,p[2])
   if(ray.intersectTriangle(a,b,c,false,point))p[1]=Math.max(p[1],point.y)
  }
 }
}
