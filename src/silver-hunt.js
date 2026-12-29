import {MathUtils,Vector3,Vector4} from 'three'
import {silverAge,silverLip,silverSlots} from './pirarucu.js'

const {cos,sin,abs}=Math
const ease=(a,b,u)=>MathUtils.smoothstep(u,a,b)
const fall=.48,drift=1.64
const surface=2.48
export const insectLength=.046

// A sixteen-second tour shot can begin anywhere in a crossing. Check
// both halves for a catch, including when a new visit begins mid-shot.
export function nextFeedingFish(time){
 let soonest=15,chosen
 for(const slot of silverSlots)for(const ahead of [3,11]){
  const wait=ahead-silverAge(time+ahead,slot)
  if(wait>1.5&&wait<soonest){soonest=wait;chosen=slot}
 }
 return chosen
}

// The four silver fish take turns at the near bank. Each meal has its
// own landing, drift and interception, all sampled from the exhibit clock.
// One insect and one pair of ripples suffice, even after seeking a photo.
export class SilverHunt{
 constructor(){
  this.impact=new Vector4(0,0,4,0)
  this.landing=new Vector3()
  this.destination=new Vector3()
  this.prey=new Vector3()
  this.lip=new Vector3()
  this.mass=0
  this.catchTime=-Infinity
  this.struggle=0
 }
 sample(t,life){
  this.mass=0
  for(const slot of silverSlots){
   const age=silverAge(t,slot)
   if(age < -drift-fall||age>1.95)continue
   const at=t-age
   if(abs(at-this.catchTime)>.00001){
    this.catchTime=at
    this.slot=slot
    // The head reaches this spot whether watched close up or from the hall.
    silverLip(this.destination,at,slot)
    this.current=.021*sin(.95*at+slot)
    this.wind=.024*cos(2.41*at+slot)
    this.landing.copy(this.destination)
    this.landing.x+=this.current
    this.landing.z+=this.wind
    this.landing.y=surface
   }
   this.age=age
   this.struggle=0
   const wet=age+drift
   const strike=age>=-.026
   const q=strike?this.destination:this.landing
   this.impact.set(q.x,q.z,strike?age:wet,strike?1:.31)
   if(age>.159)return
   const food=this.prey.copy(this.landing)
   if(wet<0){
    // A brief flutter off a low branch, then free fall.
    const u=1+wet/fall
    food.x+=.081*(1-u)
    food.z-=.161*(1-u)
    food.y+=.61*(1-u*u)
    this.struggle=1
    this.mass=ease(0,.075,u)
   }else{
    const u=wet/drift
    food.lerp(this.destination,u)
    food.x+=.0046*sin(5.91*wet)*sin(Math.PI*u)
    food.y+=.0018*sin(19*wet)*sin(Math.PI*u)
    this.struggle=(.62+.33*sin(10*wet))*(1-ease(-.07,.046,age))
    this.mass=1-ease(.022,.159,age)
    if(age>-.063){
     // Suction only acts within a few centimetres of the open mouth.
     const into=ease(0,.145,age)*.036
     silverLip(this.lip,t,slot,life,into)
     const near=1-ease(.011,.056,this.lip.distanceTo(food))
     const suction=age>=0?1:near*ease(-.063,0,age)
     food.lerp(this.lip,suction)
    }
   }
   this.yaw=.53*sin(at)+.127*this.struggle*cos(14*wet)
   this.pitch=-.627*(1-ease(-.14,.058,wet))+.105*this.struggle*sin(24*wet)
   return
  }
  this.impact.set(0,0,4,0)
 }
}

// Direct the viewer's gaze a little ahead of the head as the insect
// lands. Preserve the manual zoom and follow the same individual.
const point=new Vector3()
export function feedingLook(target,time,slot){
 const age=silverAge(time,slot)
 if(age< -3.39||age>2.68)return 0
 silverLip(point,time-age,slot)
 const weight=ease(-3.39,-.65,age)*(1-ease(.14,2.68,age))
 for(let j=0;j<3;j++){
  const delta=point.getComponent(j)-target[j],limit=j===1?.31:.49
  const lead=j===0?.31:.6
  target[j]+=lead*weight*limit*Math.tanh(delta/limit)
 }
 return weight
}
