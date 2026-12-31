import {Euler,MathUtils,Vector3,Vector4} from 'three'
import {feedingPose,otterPeriod} from './sea-otter.js'

const {sin,cos,floor}=Math
const {smoothstep}=MathUtils
const companionPhase=10.91,lifetime=2.2
const approach=16.4,submerged=17.9,clear=19.6

// Rings stay where the finger crossed the mean surface, even when the
// swimmer moves away, the guide skips a frame or a bite is replayed.
export class OtterContact{
 constructor(floatingOtter,waterline){
  this.floating=floatingOtter
  this.level=waterline
  this.paw=new Vector4(0,0,0,0)
  this.rings=[new Vector4(0,0,0,0),new Vector4(0,0,0,0)]
  this.pose=feedingPose(0)
  this.position=new Float64Array(5)
  this.rotation=new Euler()
  this.point=new Vector3()
  this.cycles=[NaN,NaN]
  this.hits=Array.from({length:4},()=>new Vector3())
 }

 sample(local,second){
  const p=this.floating(local,second,this.position)
  const pose=feedingPose(local+(second?companionPhase:0),this.pose)
  const grip=pose[2],arm=pose[3],c=cos(arm.x),s=sin(arm.x)
  // Leading vertex of the middle finger (+z, part 17). Apply the
  // full grip offset and elbow roll in the same order as sea-otter.js.
  const y=.1746784+grip.y-.057,z=.0694013+grip.z-.158
  const v=this.point.set(.0629206+grip.x+arm.y,.057+c*y-s*z,.158+s*y+c*z)
  this.rotation.set(.027*sin(local*1.78+(second?1:0)),p[3],p[4],'YXZ')
  v.multiplyScalar(second?.91:1).applyEuler(this.rotation)
  v.x+=p[0];v.y+=p[1];v.z+=p[2]
  return v
 }

 crossing(out,second,dry,wet){
  // The same bisection works backwards from the dry return stroke.
  for(let i=0;i<16;i++){
   const t=(dry+wet)*.5
   if(this.sample(t,second).y>this.level)dry=t
   else wet=t
  }
  const time=(dry+wet)*.5,v=this.sample(time,second)
  out.set(v.x,v.z,time)
 }

 update(local){
  // The two paddle windows and their fading rings never overlap.
  const base=otterPeriod*floor(local/otterPeriod)
  const second=local-base<approach
  const start=base-(second?companionPhase:0)
  if(local<start+approach||local>start+clear+lifetime){
   this.paw.set(0,0,0,0)
   this.rings[0].set(0,0,0,0)
   this.rings[1].set(0,0,0,0)
   return
  }
  const index=second?1:0,first=index*2
  if(this.cycles[index]!==start){
   this.crossing(this.hits[first],second,start+approach,start+submerged)
   this.crossing(this.hits[first+1],second,start+clear,start+submerged)
   this.cycles[index]=start
  }
  const v=this.sample(local,second),depth=this.level-v.y
  this.paw.set(v.x,v.z,depth,smoothstep(depth,-.01,.02))
  for(let i=0;i<2;i++){
   const hit=this.hits[first+i],age=local-hit.z
   const strength=smoothstep(age,0,.13)*(1-smoothstep(age,.22,lifetime))
   this.rings[i].set(hit.x,hit.y,.025+.32*MathUtils.clamp(age,0,lifetime),strength)
  }
 }
}
