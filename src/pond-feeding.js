import {Object3D,Vector3,Vector4} from 'three'
import {koiPose,mealPeriod} from './pond-motion.js'
import {ease,pulse,wrap} from './brook-kit.js'

const {sin,cos,sqrt,floor}=Math
export const pelletCount=28
const showerStart=2.137,spacing=6.41/pelletCount
const dropHeight=2.74,fall=6.16,flight=sqrt(dropHeight/fall)
export const pondLevel=1.821
const surface=pondLevel+.009,centre=-2.604
const decay=.89
export const rippleCount=Math.ceil(decay/spacing)
const duration=1.91,jitter=.16,hiddenAfter=.143,closedAfter=.224
const lifetime=duration+jitter+closedAfter
const showerEnd=showerStart+spacing*(pelletCount-1)+lifetime

// Local coordinates of the narrowest opening in the rolled lip. Only the
// lip protrudes on the feeding stroke, forward of the animated shoulder.
function mouth(out,o,length,bite){
 return out.set(.484+.011*bite,-.029-.006*bite,0)
  .multiplyScalar(length).applyQuaternion(o.quaternion).add(o.position)
}

// Stagger two to three bites per fish, changing who gets the first pellet
// each meal. Keep the throws independent of redraws and camera changes.
export function pondFeeding(fish,bites){
 const pellets=Array.from({length:pelletCount},()=>new Vector4(0,0,0,0))
 const rings=Array.from({length:rippleCount},()=>new Vector4(0,0,0,0))
 const throws=pellets.map((_,i)=>({
  start:showerStart+spacing*i,visit:null,landing:new Vector3()
 }))
 const aim=new Object3D(),lip=new Vector3()
 function schedule(group,i,visit){
  group.visit=visit
  group.index=wrap(7*i+3*visit,fish.length)
  const seed=i*4.176+visit*1.69
  group.duration=duration+jitter*cos(seed)
  // Predict the landing once. Until the last short suction stroke the
  // pellet has its own ballistic path and drifts independently on water.
  koiPose(visit*mealPeriod+group.start+group.duration,aim,group.index)
  const length=fish[group.index].length
  group.landing.set(.494*length+.081,-.035*length,.057*sin(seed))
   .applyQuaternion(aim.quaternion).add(aim.position)
 }
 let active=false
 function update(time,waterTime=time){
  const phase=wrap(time,mealPeriod)
  if(phase<showerStart||phase>showerEnd){
   if(active){
    for(const p of pellets)p.set(0,0,0,0)
    for(const r of rings)r.set(0,0,0,0)
    bites.fill(0)
    active=false
   }
   return
  }
  active=true
  bites.fill(0)
  for(const r of rings)r.set(0,0,0,0)
  const visit=floor(time/mealPeriod)
  for(let i=0;i<pellets.length;i++){
   const group=throws[i],p=pellets[i],age=phase-group.start
   p.set(0,0,0,0)
   if(age<0||age>lifetime)continue
   if(group.visit!==visit)schedule(group,i,visit)
   const {index,landing,duration}=group,contact=age-duration
   const bite=pulse(-.214,-.039,.044,closedAfter,contact)
   bites[index]=Math.max(bites[index],bite)
   if(contact>=hiddenAfter)continue
   const {o,length}=fish[index]
   const radius=.017*length
   const wet=age-flight
   if(wet<0){
    const travel=.89*age/flight
    p.set(landing.x*travel,surface+dropHeight-fall*age*age,
     centre+(landing.z-centre)*travel,radius)
   }else{
    // A ring stays where its pellet struck, even as the food drifts
    // towards the mouth. The slot expires before the next reuse.
    if(wet<decay)rings[i%rippleCount].set(.89*landing.x,centre+.89*(landing.z-centre),
     .018+.483*wet,.69*pulse(0,.049,.122,decay,wet))
    const drift=wet/(duration-flight)
    const travel=1-.11*(1-drift)**3
    p.set(landing.x*travel,surface+.006*sin(14*wet),
     centre+(landing.z-centre)*travel,radius)
   }
   // Follow the same surface as the petals, on the world clock.
   // Ease into that height over the last part of the fall.
   p.y+=ease(-.17,0,wet)*(.013*sin(4.3*p.x+3.7*p.z-1.72*waterTime)+.008*sin(5.1*p.z-2.36*waterTime))
   if(contact>-.317){
    const pull=ease(-.317,0,contact),swallow=ease(.014,hiddenAfter,contact)
    mouth(lip,o,length,bite)
    p.x+=(lip.x-p.x)*pull
    p.y+=(lip.y-p.y)*pull
    p.z+=(lip.z-p.z)*pull
    p.w*=1-swallow
   }
  }
 }
 return {pellets,rings,update}
}
