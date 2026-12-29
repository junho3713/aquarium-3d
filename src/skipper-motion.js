import {ease,pulse} from './brook-kit.js'
import {drift} from './habitat-motion.js'
import {tide} from './archer-hunt.js'

const {sin,cos,PI,abs,min,max,cbrt,sqrt,floor}=Math
const bed=1.782,reach=.251,peak=.168
// The first and last quarter of a stride push off and brake. Integrate
// the smooth velocity ramps so the animal coasts through mid-flight.
function travel(u){
 const f=min(u,1-u),r=.244
 const x=(f<r?f*(f/r)**2*(1-.5*f/r):f-.5*r)/(1-r)
 return u<.5?x:1-x
}

export function skipperPose(t,o,j,blue,size,seed){
 const clock=t+j*5.13+(blue?0:3.7)
 const lap=floor(clock/12),phase=clock-lap*12
 // Vary the wait between jumps, keeping the airborne clock uniform.
 const start=2.44+.391*drift(lap*.931,seed)
 const end=7.66+.353*drift(lap*1.131,seed+2.1)
 const returning=phase>5.42
 const delay=phase-(returning?end:start)
 const duration=.591+.028*sin(lap*1.23+seed+(returning?2.18:0))
 const u=min(1,max(0,delay/duration))
 const jump=(4*u*(1-u))**3
 const sign=blue?1:-1,base=blue?2.411+.429*j:3.104+.474*j
 const origin=sign*(base+(returning?reach:0)),step=sign*(returning?-reach:reach)
 const z=blue?-2.41-.248*j:-2.705-.34*j,seat=bed+.101*size
 o.position.set(origin+step*travel(u),seat+peak*jump,z)

 // A planted turn precedes takeoff. The pitch follows the height
 // derivative on both legs, including the return to the channel.
 const back=pulse(end-1.34,end-.112,10.36,11.61,phase)
 const yaw=-.241-(PI-.482)*(blue?back:1-back)
 o.rotation.set(0,yaw,.415*(1-2*u)*jump,'YZX')
 const state=o.userData
 const push=pulse(-.38,-.066,.012,.217,delay)
 const pivot=4*back*(1-back)*sign*(phase<10?1:-1)
 const settle=pulse(duration-.085,duration+.01,duration+.071,duration+.352,delay)
 state.curl=.338*pivot+step*(1.46*push-.76*jump-.51*settle)
 state.lift=jump
 state.sail=.121+.06*cos(1.95*t+seed)+.612*jump+.293*push+.194*settle+.24*abs(pivot)
 state.delay=delay
 state.duration=duration
 state.origin=origin
 state.step=step

 // Begin moving the lens before the leap. Leave the ground in the shot
 // so the rise is visible without carrying the horizon along with it.
 const pan=pulse(start-.49,start+1.09,end-.49,end+1.09,phase)
 const watch=pulse(-.91,.182,.423,1.471,delay)
 state.focusX=sign*(base+reach*(.082+.836*pan))
 state.focusY=seat+.016+.071*watch
}

// At flood tide the fins touch water before landing. Solve for that
// crossing against the slowly rising tide. Sampling from the launch
// time keeps the centre still after a pause, a seek or a camera cut.
export function landingRipple(t,o,out){
 const {delay,duration,origin,step}=o.userData
 out.set(0,0,0,0)
 if(delay<duration*.5||delay>duration+.624)return
 const launch=t-delay
 let u=1,depth
 for(let i=0;i<3;i++){
  depth=tide(launch+duration*u)-bed
  if(depth<=0)return
  u=.5+.5*sqrt(1-cbrt(depth/peak))
 }
 const age=delay-u*duration
 if(age<=0||age>=.624)return
 const strength=ease(0,.061,depth)*pulse(0,.043,.114,.624,age)
 out.set(origin+step*travel(u)+.034*Math.sign(step),o.position.z+.007,
  .042+.387*age,.67*strength)
}
