import {Object3D,Vector3,Vector4} from 'three'
import {ease,pulse} from './brook-kit.js'
import {foragingSilt} from './foraging-silt.js'

const {abs,cos,sin,round,max}=Math
export const firstSift=53.08
const period=34,approach=5.38
const ray='lagoon-ray'

// The ray brakes before touching down, advances a few centimetres while
// probing, then rejoins its route with the original velocity. No stopped
// pose is interpolated across a turn, even when scrubbing backwards.
function passTime(age){
 const d=abs(age)
 if(d>=approach)return age
 const u=max(0,(d-.943)/(approach-.943))
 const ramp=approach*u*u*(3-2*u)+(approach-.943)*u*u*(u-1)
 return .036*age+.964*Math.sign(age)*ramp
}

export function rayForage(swim,size,height,scar=new Vector4()){
 const sample=new Object3D(),other=new Object3D(),pose=new Object3D()
 const patch=new Vector3(),axis=new Vector3()
 const sift=new Float32Array(3)
 let visit,place,heading,rest,now
 // Land only on open, low-relief sand. Test the swept approach against
 // the second ray and the occupied hermit patches once per crossing.
 function choose(k){
  visit=k
  place=null
  const center=firstSift+k*period
  for(let j=0;j<33;j++){
   const t=center+Math.ceil(j/2)*(j%2?-.625:.625)
   swim(ray,t,sample)
   const {x,z}=sample.position,yaw=sample.rotation.y
   if(abs(x)>3.02||z< -1.66||z>-.905||abs(sin(yaw))>.355)continue
   if(Math.hypot(x+1.57,z+.98)<.77)continue
   let clear=true
   for(let i=-11;i<=11;i++){
    const dt=.47*i
    swim(ray,t+passTime(dt),sample)
    swim(ray,t+dt,other,1)
    if(sample.position.distanceToSquared(other.position)<1.61){clear=false;break}
    if(abs(i)<=3)for(let n=0;n<5;n++){
     swim('hermit',t+dt,other,n)
     if(Math.hypot(other.position.x-sample.position.x,other.position.z-sample.position.z)<.693){
      clear=false;break
     }
    }
    if(!clear)break
   }
   if(!clear)continue
   place=t
   heading=yaw
   const mx=x+.295*size*cos(yaw),mz=z-.295*size*sin(yaw)
   patch.set(mx,height(mx,mz),mz)
   // Keep the belly above the shallow relief and the mouth close enough
   // for the jet to disturb the sand, including at full inhalation.
   rest=max(height(x,z)+.093,patch.y+.085)
   return
  }
 }
 const state={sift,scar,patch,age:0,heading:0,
  sample(t){
   if(t===now)return
   now=t
   const k=round((t-firstSift)/period)
   if(k!==visit)choose(k)
   const age=state.age=place===null?-period:t-place
   const settle=pulse(-2.53,-.46,1.1,3.37,age)
   const jet=pulse(-.28,.022,.134,.517,age)+.71*pulse(.486,.71,.815,1.136,age)
   const push=pulse(1.04,1.52,1.88,2.89,age)
   sift[0]=settle
   sift[1]=jet
   sift[2]=push
   state.heading=heading??0
   scar.set(patch.x,patch.z,pulse(0,.85,3.29,6.79,age),settle)
   swim(ray,abs(age)<approach?place+passTime(age):t,pose)
   if(!settle)return
   const dip=pulse(-2.45,-1.82,-1.45,-.48,age)
   pose.position.y+=settle*(rest-.008*jet+.017*push-pose.position.y)
   pose.rotation.x*=1-.964*settle
   pose.rotation.z+=settle*(-.043-.018*jet-.124*dip+.179*push-pose.rotation.z)
  },
  pose(t,out){
   state.sample(t)
   out.position.copy(pose.position)
   out.rotation.copy(pose.rotation)
  },
  aim(t,out,lens){
   state.sample(t)
   // Make room for both sand fans. Ease back to the normal full-body
   // portrait, including the entire tail, after the cloud falls away.
   const watch=pulse(-5.1,-2.72,1.61,5.79,state.age)
   const close=pulse(-2.81,-.45,1.18,3.27,state.age)
   axis.set(1,0,0).applyQuaternion(pose.quaternion)
   out.copy(pose.position).addScaledVector(axis,-.256+.294*watch+.084*close)
   out.y+=.024*watch
   lens[1]=1.373-.29*watch-.184*close
   lens[2]=2.467-.57*watch-.382*close
   return out
  }
 }
 return state
}

export function addRayForage(context,targets,clock){
 const {group,motion,huntRay}=context
 const sand=foragingSilt()
 group.add(sand)
 const base=targets.get(ray),tracking=[2,1.057,1.73]
 targets.set('ray-forage',{...base,tracking,aim(t,out,fixed){
  if(fixed)return base.aim(t,out,true)
  return huntRay.aim(t+clock.offset,out,tracking).add(group.position)
 }})
 motion.push(t=>{
  huntRay.sample(t+clock.offset)
  sand.userData.update(huntRay.age)
  if(huntRay.age>=0&&huntRay.age<3.9){
   sand.position.copy(huntRay.patch)
   sand.rotation.y=huntRay.heading
  }
 })
}
