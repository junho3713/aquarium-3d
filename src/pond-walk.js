import {ease,tau,wrap} from './brook-kit.js'
import {flow} from './habitat-motion.js'

const {cos,sin,floor}=Math
const stepAngle=tau/22

// Travel nine diagonal strides between rests. The pause visits a different
// part of the bed on each pass. Integrating the ease leaves both pairs on
// the sand before the body coasts to a stop, even after a backwards seek.
function strides(t,j){
 const beat=j?1.41:1.59,ramp=1.37,travel=beat*9+ramp
 const period=travel+(j?7.31:8.93)
 const clock=flow(t,21+j,.42)+(j?5.21:-2.97)
 const lap=floor(clock/period),u=clock-period*lap
 const start=x=>x**3*(1-.5*x/ramp)/(ramp*ramp)
 const distance=u>=travel?9*beat:u<ramp?start(u):
  u>travel-ramp?9*beat-start(travel-u):u-.5*ramp
 return 9*lap+distance/beat
}

// Turn about a point to the side of the shell. A constant heading offset
// would make the turtle slide sideways, so only the neck follows visitors.
export function pondWalk(t,o,j,length,height){
 const step=strides(t,j),turn=j?-1:1,radius=turn*(j?.302:.361)
 const angle=wrap((j?2.81:.367)+turn*stepAngle*step,tau)
 const x=(j?2.93:-2.115)+radius*sin(angle),z=(j?-1.331:-1.072)-radius*cos(angle)
 o.position.set(x,height(x,z)+length*.121,z)
 o.rotation.set(0,-angle,0,'YZX')
 o.userData.stride=step
 o.userData.pivot=radius/length
}

export function webbing(count){
 return {
  ankleTurn:{value:new Float32Array(4*count)},
  ankleHeight:{value:new Float32Array(4*count)},
  shellPivot:{value:new Float32Array(count)},
  shellGaze:{value:new Float32Array(count)}
 }
}

// A planted foot counter-rotates about the very same centre as the
// shell. Only the returning pair lifts. The two feet on the inside of
// the turn therefore take shorter steps than their outside partners.
export function placeFeet(o,j,length,uniforms,contacts,height){
 const {pivot,stride,glance}=o.userData
 uniforms.shellPivot.value[j]=pivot
 uniforms.shellGaze.value[j]=glance||0
 const yaw=-o.rotation.y,ca=cos(yaw),sa=sin(yaw)
 for(let leg=0;leg<4;leg++){
  const index=4*j+leg,hind=leg>=2,side=(leg&1)?1:-1
  const cycle=stride+(hind?-side:side)*.25,phase=cycle-floor(cycle)
  const swing=ease(.283,.717,phase),lift=4*swing*(1-swing)
  const turn=(j?-1:1)*stepAngle*(swing-phase)
  const localX=hind?-.265:.178,localZ=.358*side-pivot
  const x=length*(cos(turn)*localX-sin(turn)*localZ)
  const z=length*(sin(turn)*localX+cos(turn)*localZ+pivot)
  const X=o.position.x+x*ca-z*sa,Z=o.position.z+x*sa+z*ca
  uniforms.ankleTurn.value[index]=turn
  uniforms.ankleHeight.value[index]=.118+(height(X,Z)-o.position.y)/length+.057*lift
  contacts[index].set(X,Z,length*.105,1-lift)
 }
}
