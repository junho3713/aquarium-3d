import {Quaternion,Vector3,Vector4} from 'three'
import {swimTime} from './swim-rhythm.js'
import {flow} from './habitat-motion.js'
import {esca} from './angler.js'

const {sin,cos,PI,hypot,tan,min,max,floor}=Math
export const visitPeriod=18.6,approachCue=4.35,hoverCue=8.12
export const lureView=[-.092,.405,-3.085,4.1]

// A fixed camera lets the escaping shrimp leave the frame, then drift
// back in from the right. Leave room above the light for the arched rod.
export function lureZoom(aspect,fov){
 const [x,y,z]=lureView
 const span=2*hypot(x,y,z)*tan(fov*PI/360)
 return max(1,min(14,span*min(1/.936,aspect/1.161)))
}

function ease(a,b,x){
 const u=max(0,min(1,(x-a)/(b-a)))
 return u*u*u*(10+u*(6*u-15))
}
const beat=(x,a,b,c)=>ease(a,b,x)*(1-ease(b,c,x))

// Only this pair uses the observation clock. Seeking a visit cannot
// rewind the jellyfish, the snow or the other animals in the chamber.
export class LureVisit{
 constructor(){
  this.offset=0
  this.lamp=new Vector3()
  this.anchor=new Vector3()
  this.inverse=new Quaternion()
  this.time={value:0}
  this.bulb={value:new Vector4()}
  this.lampLocal={value:new Vector3()}
  this.kick={value:0}
 }

 animate(time,fish,shrimp){
  const t=this.time.value=time+this.offset
  const cycle=floor(t/visitPeriod),u=t-visitPeriod*cycle
  const hover=flow(swimTime(t,17,'ambush'),17,.65)
  const a=hover*.31,swivel=-.589+.194*cos(.27*hover)
  // Let the illicium droop before the body tilts up. Its elastic
  // recovery trails the movement of the head by a fraction of a second.
  const tip=beat(u,6.81,8.66,9.57),probe=beat(u,8.28,8.98,10.72)
  const recoil=beat(u,8.74,9.18,10.4)
  fish.rotation.set(.048*sin(a),swivel,.063+.108*cos(a)+.116*probe,'YZX')
  const origin=this.anchor.fromArray(esca).applyQuaternion(fish.quaternion)
  const x=-.155+.101*sin(a)
  const y=.558+.054*sin(hover*.72)
  const z=-3.137+.075*cos(a)
  // The heavy body rocks about a quiet point near the base of the lure.
  fish.position.set(x-origin.x+.061*probe,y-origin.y+.079*probe,z-origin.z+.041*probe)
  const light=.951+.079*sin(2.5*t)+.206*tip-.091*recoil
  const drift=this.bulb.value.set(.027*sin(.774*t)+.048*tip-.052*recoil,
   .017*cos(1.29*t)-.072*tip+.015*recoil,.058*sin(1.46*t)+.027*tip,light)
  this.lamp.copy(drift).applyQuaternion(fish.quaternion).add(origin).add(fish.position)

  // Hover a few centimetres below the bulb. The antennae probe ahead
  // of the rostrum. After a double tail flick the swimmer brakes, sinks
  // and starts another pass. The far arc and its tangent close at u=0.
  const reach=ease(.63,6.91,u)*(1-ease(8.63,12.17,u))
  const coast=ease(8.52,8.97,u)*(1-ease(9.26,12.17,u))
  const flick=beat(u,8.46,8.73,9.18)+.71*beat(u,9.18,9.38,9.82)
  const startle=beat(u,8.5,8.95,10.94)
  const rest=1-reach,turn=2*PI*u/visitPeriod
  const side=.42+.09*cos(cycle*2.61)
  const gap=.267+.017*cos(t*2.08)+.049*tip
  const back=.284*coast+.182*ease(9.21,9.65,u)*(1-ease(9.65,12.17,u))
  const sway=.038*sin(t*.59)+.017*cos(t*1.39)
  shrimp.position.set(
   .368+.056*cos(turn)+sway,
   .41+.136*sin(turn)+.074*sin(t*.44),
   -2.967+.164*sin(turn+.47))
  // Interpolate the approach towards a stable reference, not the
  // flickering tip. The two creatures have separate swimming rhythms.
  shrimp.position.x+=reach*(x+gap-shrimp.position.x)+back
  shrimp.position.y+=reach*(y-.113-.061*tip+.019*sin(t*2.23)-shrimp.position.y)+.127*startle
  shrimp.position.z+=reach*(z+.089+.025*cos(t*1.196)-shrimp.position.z)+side*.121*startle
  shrimp.rotation.set(.148*sin(2.16*t)+.243*flick,
   PI-.337-.073*sin(.846*t)+.493*rest*cos(turn+.87)-.226*startle,
   .194+.13*cos(1.14*t)-.41*startle+.207*flick-.14*rest,'YZX')
  this.kick.value=flick
  this.lampLocal.value.subVectors(this.lamp,shrimp.position)
   .applyQuaternion(this.inverse.copy(shrimp.quaternion).invert())
 }
}
