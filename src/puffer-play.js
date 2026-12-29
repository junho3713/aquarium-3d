import {BufferGeometry,Float32BufferAttribute,Ray,Triangle,Vector3} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {first,step,R} from './course.js'
import {dolphinRoute} from './dolphins.js'

export const playWindow=first+12.5*step
const {sin,cos,exp,min,max,PI}=Math
const angle=playWindow/R,c=cos(angle),s=sin(angle)
const period=4*PI/.207
const phase=t=>t-period*Math.floor(t/period)
const ease=(a,b,t)=>{
 const x=min(1,max(0,(t-a)/(b-a)))
 return x*x*(3-2*x)
}
function local(along,depth,height){
 return new Vector3(R-(R-depth)*c+along*s,height,-(R-depth)*s-along*c)
}

// Time, position and tangent in metres relative to the viewing pane.
// The calf dives beneath the floating fish after the second nudge.
const path=[
 [3.6,-3.15,5.46,2.89,1.32,-.21,-.62],
 [4.65,-1.99,5.37,2.46,.9,0,-.04],
 [5.45,-1.45,5.37,2.55,.48,.01,.12],
 [6.35,-1.19,5.4,2.62,.23,.02,-.012],
 [7.5,-.65,5.46,2.8,.53,.04,.19],
 [8.35,-.23,5.59,2.84,.58,.26,-.16],
 [9.7,1.43,6.38,2.42,1.93,.74,.01]
].map(([t,x,z,y,dx,dz,dy])=>({
 t,p:local(x,z,y),velocity:new Vector3(dx*s+dz*c,dy,dz*s-dx*c)
}))
function bridge(a,b,t){
 const dt=b.t-a.t,u=(t-a.t)/dt
 return a.p.clone().lerp(b.p,u*u*(3-2*u))
  .addScaledVector(a.velocity,dt*u*(1-u)*(1-u))
  .addScaledVector(b.velocity,-dt*u*u*(1-u))
}
export function playfulRoute(){
 const cruise=dolphinRoute(4)
 // The pod's path varies slightly on each lap. Join its actual position
 // and tangent at both ends. Blending two moving paths can cancel the
 // horizontal velocity and make the calf spin as it ascends.
 let lap=-Infinity,entry,exit
 function anchor(t){
  const at=lap*period+t
  return {t,p:cruise(at),velocity:cruise(at+.025).sub(cruise(at-.025)).multiplyScalar(20)}
 }
 return time=>{
  const t=phase(time)
  if(t>=15.5)return cruise(time)
  const cycle=Math.floor(time/period)
  if(cycle!==lap){
   lap=cycle
   entry=anchor(0)
   exit=anchor(15.5)
  }
  if(t<path[0].t)return bridge(entry,path[0],t)
  if(t>=path.at(-1).t)return bridge(path.at(-1),exit,t)
  let i=0
  while(path[i+1].t<t)i++
  return bridge(path[i],path[i+1],t)
 }
}

// A short acceleration followed by drag. Both position and velocity
// start at zero so the little fish never jumps to the tip of the beak.
function drift(t){
 if(t<=0)return 0
 return 1-(1+3.18*t)*exp(-3.18*t)
}
export function pufferRoute(time){
 // Begin with the bow wave about 50 ms before contact. At the tap
 // the skin is already moving with the nose, avoiding a solver kick.
 const t=phase(time),a=drift(t-5.263),b=drift(t-7.305)
 const swim=local(.95*cos(.3105*time),5.43+.53*sin(.3105*time),2.68+.32*sin(time*.62))
 const afloat=local(-.416+.743*a+1.13*b+.09*sin(1.6*(t-5.45)),5.4+.12*a+.25*b,
    2.8+.305*a+.96*b+.045*sin(3*t))
 return swim.lerp(afloat,ease(.3,4.2,t)*ease(16,10.1,t))
}

// Frame the approach, drift closer to the second tap and make room for
// the dive. Width limits the portrait lens, height the landscape one.
export const playStart=3.53,playEnd=13.1
export const playSide=aspect=>.3+1.3*ease(.75,1.24,aspect)
const detail=t=>(.58*ease(playStart,5.32,t)+.42*ease(5.32,7.14,t))*ease(9.64,7.48,t)
export function playZoom(t,aspect,fov,quiet=false){
 const focus=quiet?0:detail(t)
 const width=1.93+(2.92+.91*ease(1.06,.62,aspect))*focus
 const fit=min(3.18+3.44*focus,aspect*width)
 return 1+(Math.tan(fov*PI/360)*fit-1)*ease(playEnd,10.3,t)
}

export function playView(t){
 const a=ease(3.1,5.8,t),b=ease(5.3,7.35,t),d=ease(7.24,9.82,t)
 const lead=.36*detail(t)-.25*ease(5.32,playStart,t)+.12*ease(5.27,5.96,t)*ease(7.3,5.96,t)
 const dip=.66*ease(7.59,9.32,t)*ease(12.47,9.8,t)
 return local(-1.23-.34*ease(8.8,7.35,t)+.38*a+.70*b+1.58*d+lead,5.4+.12*b+.25*d,2.79-.17*a+.36*b+1.08*d-dip)
}

export const inflation=time=>ease(4,5.12,phase(time))*ease(11.15,8.89,phase(time))

export function posePuffer(o,time){
 const t=phase(time)
 const bob=u=>u<0?0:sin(5*u)*exp(-1.65*u)*ease(0,.16,u)
 const rock=bob(t-5.31)+1.38*bob(t-7.355)
 const idle=.3105*t
 const turn=ease(.3,4.2,t)*ease(15.6,10.1,t)
 const azimuth=PI/2-angle
 // Unwrap the heading through the first left turn before blending.
 const yaw=azimuth-Math.atan2(.53*cos(idle),-.95*sin(idle))-(idle>PI/2?2*PI:0)
 const goal=azimuth-PI-.47+.19*sin(t*2)
 o.rotation.set(.095*sin(time*2.1)+.24*rock,yaw+(goal-yaw)*turn,
    .07*sin(time*2.4)-.18*turn+.38*rock,'YZX')
}

// Build a second skin from the same vertices and UVs. The belly rounds
// out, the fin roots ride the surface and the tail keeps beating freely.
export function pufferSkin(source){
 const shape=source.clone()
 const {position:p,tint}=shape.attributes
 const point=new Vector3()
 for(let i=0;i<p.count;i++){
  point.fromBufferAttribute(p,i)
  const {x,y,z}=point,part=tint.getX(i)
  if(part===0){
   const blend=ease(-.33,-.18,x)
   const round=new Vector3(x-.078,y*2.35,z*2.26).setLength(.412)
   round.x+=.078
   point.lerp(round,blend)
  }else if(part===2)point.z+=Math.sign(z)*.234
  else if(x>-.26)point.y+=Math.sign(y)*.218
  p.setXYZ(i,...point)
 }
 shape.computeVertexNormals()
 const {spikes,lift}=spineMesh(source,shape)
 const g=mergeGeometries([source,spikes])
 lift(g,0)
 g.setDrawRange(0,source.index.count)
 g.computeBoundingSphere()
 g.boundingSphere.radius=.75
 let previous=0
 return {geometry:g,update(amount){
  if(amount===previous)return
  // All spines are folded below the first lift threshold. Collapse them
  // once on deflation and submit only the body and fins while folded.
  const raised=amount>.13
  if(raised!==(previous>.13))g.setDrawRange(0,raised?g.index.count:source.index.count)
  if(raised||previous>.13)lift(g,raised?amount:0)
  previous=amount
  for(const name of ['position','normal']){
   const attr=g.attributes[name],a=source.attributes[name].array,b=shape.attributes[name].array
   for(let i=0;i<a.length;i++)attr.array[i]=a[i]+(b[i]-a[i])*amount
   attr.needsUpdate=true
  }
 }}
}
// Find roots on the inflated triangles, then carry the same barycentric
// coordinates back to the resting skin. Each spine stays attached as the
// flank expands. The face, tail stalk and fin hinges remain clear.
function spineMesh(source,shape){
 const center=new Vector3(.078,0,0),direction=new Vector3(),triangle=new Triangle()
 const ray=new Ray(center,direction),hit=new Vector3(),weights=new Vector3()
 const {position:full,tint}=shape.attributes,{position:rest,uv}=source.attributes
 const idx=shape.index.array,roots=[],indices=[],tags=[],coords=[]
 // Each ray stays in one octant. Keep the source order and include a
 // triangle in both halves wherever it touches or straddles a centre plane.
 const octants=Array.from({length:8},()=>[])
 for(let j=0;j<idx.length;j+=3){
  const a=idx[j],b=idx[j+1],c=idx[j+2]
  if(tint.getX(a)!==0)break
  const {a:p,b:q,c:r}=triangle.setFromAttributeAndIndices(full,a,b,c)
  const x0=+(min(p.x,q.x,r.x)>center.x),x1=+(max(p.x,q.x,r.x)>=center.x)
  const y0=+(min(p.y,q.y,r.y)>center.y),y1=+(max(p.y,q.y,r.y)>=center.y)
  const z0=+(min(p.z,q.z,r.z)>center.z),z1=+(max(p.z,q.z,r.z)>=center.z)
  for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)
   octants[x+2*y+4*z].push(a,b,c)
 }
 const sides=7,stations=4
 for(let i=0;i<268;i++){
  const x=1-2*(i+.5)/268,r=Math.sqrt(1-x*x),angle=i*2.399963+.064*sin(i*17)
  direction.set(x,cos(angle)*r,sin(angle)*r)
  if(x>.54||x<-.69)continue
  if(x>-.38&&x<.34&&Math.abs(direction.y)<.34)continue
  if(x<-.24&&Math.abs(direction.z)<.18)continue
  const faces=octants[(x>=0?1:0)+(direction.y>=0?2:0)+(direction.z>=0?4:0)]
  for(let j=0;j<faces.length;j+=3){
   const a=faces[j],b=faces[j+1],c=faces[j+2]
   triangle.setFromAttributeAndIndices(full,a,b,c)
   if(!ray.intersectTriangle(triangle.a,triangle.b,triangle.c,false,hit))continue
   triangle.getBarycoord(hit,weights)
   const base=triangle.setFromAttributeAndIndices(rest,a,b,c)
   const start=base.a.multiplyScalar(weights.x).addScaledVector(base.b,weights.y).addScaledVector(base.c,weights.z)
   const lean=new Vector3(-1,0,0).addScaledVector(direction,x).normalize()
   const side=new Vector3().crossVectors(direction,lean)
   const tone=.5+.5*sin(73.4*i)
   const length=(.081+.032*tone)*(.73+.27*ease(.54,.2,x))
   const n=tags.length/3
   roots.push({start,end:hit.clone(),axis:direction.clone(),lean,side,length,tone})
   for(let row=0;row<stations;row++)for(let k=0;k<sides;k++){
    tags.push(3,row/(stations-1),tone)
    coords.push(uv.getX(a),uv.getY(a))
    if(!row)continue
    const u=n+(row-1)*sides+k,v=n+(row-1)*sides+(k+1)%sides
    indices.push(u,v,u+sides)
    // The tip has a single position, with one normal for each side.
    if(row<stations-1)indices.push(v,v+sides,u+sides)
   }
   break
  }
 }
 const spikes=new BufferGeometry()
 spikes.setIndex(indices)
 spikes.setAttribute('tint',new Float32BufferAttribute(tags,3))
 spikes.setAttribute('uv',new Float32BufferAttribute(coords,2))
 for(const key of ['position','normal'])spikes.setAttribute(key,new Float32BufferAttribute(new Float32Array(tags.length),3))
 const root=new Vector3(),arm=new Vector3(),across=new Vector3(),edge=new Vector3(),norm=new Vector3()
 const base=rest.count
 const rings=[[0,.018],[.19,.014],[.64,.006],[1,0]]
 const radial=Array.from({length:sides},(_,k)=>[cos(k*2*PI/sides),sin(k*2*PI/sides)])
 function lift(geometry,amount){
  const {position,normal}=geometry.attributes
  let i=base
  for(const {start,end,axis,lean,side,length,tone} of roots){
   const up=ease(.13+.14*tone,.91+.09*tone,amount)
   root.lerpVectors(start,end,amount).addScaledVector(axis,-.009-.012*(1-up))
   const angle=1.41-1.28*up
   arm.copy(axis).multiplyScalar(cos(angle)).addScaledVector(lean,sin(angle))
   across.crossVectors(side,arm)
   // All rings on one side share a radial direction and a normal.
   for(let k=0;k<sides;k++){
    edge.copy(across).multiplyScalar(radial[k][0]).addScaledVector(side,radial[k][1])
    norm.copy(edge).addScaledVector(arm,.18).normalize()
    for(let row=0;row<stations;row++){
     const j=i+row*sides+k,reach=rings[row][0]*length*up,width=rings[row][1]*up
     position.setXYZ(j,root.x+arm.x*reach+edge.x*width,root.y+arm.y*reach+edge.y*width,root.z+arm.z*reach+edge.z*width)
     normal.setXYZ(j,norm.x,norm.y,norm.z)
    }
   }
   i+=sides*stations
  }
 }
 return {spikes,lift}
}
