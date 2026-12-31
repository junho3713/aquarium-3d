import {finDrive} from './swim-rhythm.js'
import {shoalTime} from './habitat-motion.js'
import * as T from 'three'
import {redbelly,piranhaSkin,piranhaMotion} from './river-piranha.js'
import {greenDiscus} from './river-discus.js'
export {discusCenter} from './river-discus.js'

const {PI,cos,sin,floor}=Math


// The two schools leave opposite root beds at different times. Fan the
// ranks out along the bottom, under the arapaima and behind the discus.
const stations=[
 -1.32,-.812,-.11,.58,1.11,
 -1.69,-1.12,-.553,.01,.49,1.034,1.54,
 -1.45,-.78,-.3,.32,.881,1.36
]
const pack=stations.length,bodyReach=.66
// Each bend has an independent position and a shared tangent on both
// sides. Some return runs turn in midwater. Others reach the roots,
// pause to feed, then double back past the previous crossing.
function refuge(i,seed){
 const pick=sin(i*2.13+seed+1.25*cos(i*.713+seed))
 return i%2?1.455+.06*pick:pick<-.51?-.62+.28*pick:-1.46-.08*pick
}
function crossRun(out,angle,seed,bank){
 const i=floor(angle/PI),f=angle-i*PI
 const s=sin(f),c=cos(f),mix=.5-.5*c
 const a=refuge(i,seed),b=refuge(i+1,seed)
 const start=.353*sin(2.4*i+seed),end=.353*sin(2.4*(i+1)+seed)
 const left=sin(i*2.267+seed)>0?.71:-.71
 const right=sin((i+1)*2.267+seed)>0?-.71:.71
 const curve=left+(right-left)*mix
 out.x=a+(b-a)*mix
 out.z=start+(end-start)*mix+curve*s
 return Math.atan2(-.5*(b-a)*s,bank*(.5*s*(end-start+(right-left)*s)+curve*c))
}
function trajectory(i){
 const j=i%pack,bank=i<pack?1:-1
 const row=j<5?0:j<12?1:2,seed=i*2.39996
 const station=stations[j]
 const lead=bank>0?25:17
 return (time,out,pose)=>{
  const t=shoalTime(time,lead,station*.53,lead)
  const beat=t*(bank>0?.196:.167)+(bank>0?2.33:.37)
  const stroke=beat+.43*sin(.829*beat+lead)
  const a=stroke-.218*sin(2*stroke)+.043*sin(.44*t+lead)
  // Use the long axis of each feeding run for depth. The short axis
  // chooses a different side of the clearing to turn through each time.
  const yaw=crossRun(out,a,lead,bank)
  const wave=.46*t+seed
  const x=bank*(2.89+station+out.z+.055*sin(wave)+.083*sin(.34*t+row*1.47))
  const z=-2.89+out.x-.346*(row-1)+.056*sin(.352*t+station)+.012*sin(wave)
  // The ranks spread vertically in the cover of the roots, then tuck
  // below the giants again as they cross the clearing.
  const lift=(.14+.128*row)*T.MathUtils.smoothstep(-z,3.93,4.75)
  const y=.59+.027*row+.021*cos(.69*t+seed)+.058*sin(.61*t+seed*1.6)+lift
  if(pose){
   // Lead into the root bed with the snout, then level at the turn.
   const slope=(z+3.93)/.82
   const ascent=slope<0&&slope> -1?(.14+.128*row)*(-slope)*(1+slope)*3.4:0
   const pitch=.074*cos(.61*t+seed*1.6)+ascent*sin(yaw)
   pose.set(.075*sin(.87*t+seed),yaw+.081*sin(wave)+.021*sin(2.7*t+seed),pitch,'YZX')
  }
  return out.set(x,y,z)
 }
}
const paths=Array.from({length:pack*2},(_,i)=>trajectory(i)),tmp=new T.Vector3()
export function shoalCenter(time,out,life,index=7){
 const path=paths[index]
 return (life?life.shoal('piranha',index,time,tmp,null,path):path(time,tmp)).toArray(out)
}
function swim(o,i,life,entry){
 entry.shoalSlot=i
 const path=paths[i]
 return time=>life?life.shoal('piranha',i,time,o.position,o.rotation,path):path(time,o.position,o.rotation)
}

// Keep a transform for each animal so the visitor's nearby label and
// individual ID picks refer to the exact same pose. IDs for the annex
// follow resident insertion order, unlike the offshore dynamic batches.
function shoalBatch({k,group,material,motion,residents,life},model,skin,deform,shape,lead=0){
 const key=k.V(-.53,.81,-.31),direction=key.clone()
 const varying='varying float variation;'
 const shader=()=>material(skin,`
   int member=shoalSlots[gl_InstanceID];
   objectKey=pickKey+float(member);
   float fishLength=length(modelMatrix[0].xyz)*length(instanceMatrix[0].xyz);
   variation=fract(fishLength*158.58);
   float power=finDrive[member];
   p.z*=1.+.024*sin(4.21*t+13.*variation)*exp(-pow(abs(28.*(p.x-.266)),2.));
   ${deform}
   p=(instanceMatrix*vec4(p,1.)).xyz;
   norm=mat3(instanceMatrix)*norm;
 `,{},{riverKey:{value:direction},finDrive:{value:new Float32Array(pack)},
   shoalSlots:{value:Int32Array.from({length:pack},(_,i)=>i)}},
  'uniform vec3 riverKey;'+varying,varying+'uniform float finDrive['+pack+'];uniform int shoalSlots['+pack+'];')
 shape(k)
 const sample=k.flush(null,false,shader())
 sample.removeFromParent()
 motion.push(()=>direction.copy(key).transformDirection(group.matrixWorld))
 return (lengths,move,first=0)=>{
  const batch=new T.InstancedMesh(sample.geometry,first?shader():sample.material,lengths.length)
  batch.instanceMatrix.setUsage(T.DynamicDrawUsage)
  const inv=new T.Matrix4(),local=new T.Matrix4()
  let anchor
  const school=lengths.map((length,i)=>{
   const o=i?new T.Object3D():batch
   group.add(o)
   o.scale.setScalar(length)
   const entry={o,model,length,batch,featured:first+i===lead}
   if(!i){
    // The groups share one indexed surface, so keep each remap on its
    // own material. The identity map also works without camera culling.
    anchor=entry
    entry.drawSlots=batch.material.uniforms.shoalSlots.value
    entry.animatedReach=bodyReach
   }
   residents.push(entry)
   return {o,swim:move(o,i+first,life,entry)}
  })
  function update(time){
   // The first animal is also the anchor of its group. A single bounded
   // sphere lets Three cull the whole shoal even on a tight close-up.
   const {packed}=anchor
   let span=0
   for(let i=0;i<school.length;i++){
    const {o,swim}=school[i]
    swim(time)
    batch.material.uniforms.finDrive.value[i]=finDrive(o,time,lengths[i])
    o.updateMatrix()
    if(!i)inv.copy(o.matrix).invert()
    else{
     local.multiplyMatrices(inv,o.matrix)
     if(packed)local.toArray(packed.poses,16*i)
     else batch.setMatrixAt(i,local)
    }
    span=Math.max(span,o.position.distanceTo(batch.position)+bodyReach*lengths[i])
   }
   batch.boundingSphere.radius=span/lengths[0]
   if(packed)packed.moved=true
   else batch.instanceMatrix.needsUpdate=true
  }
  batch.boundingSphere=new T.Sphere()
  update(0)
  motion.push(update)
 }
}

export function buildShoal(context){
 const band=shoalBatch(context,'piranha',piranhaSkin,piranhaMotion,redbelly,7)
 band(Array.from({length:pack},(_,i)=>.251+.023*sin(5.23*i+.61)),swim)
 band(Array.from({length:pack},(_,i)=>.207+.018*sin(3.83*i+.72)),swim,pack)
 greenDiscus(context,shoalBatch)
}
