import * as T from 'three'
import {pacificOctopus} from './pacific-octopus.js'
import {cleanerShrimp} from './cleaner-shrimp.js'
import {bubbleTip} from './entacmaea.js'

const {sin,PI}=Math
const ease=(a,b,x)=>T.MathUtils.smoothstep(x,a,b)

// Use one clock for the jaw and the cleaning pass. The cleaner only goes
// between the lips during the held breath, and leaves before closure.
export function cleaning(t){
 const u=t-14*Math.floor(t/14)
 return {
  open:ease(1,2.25,u)-ease(7.65,8.9,u),
  approach:ease(1.8,3.34,u)-ease(6.53,7.54,u),
  brush:ease(3.36,3.86,u)-ease(5.98,6.5,u)
 }
}

export function cleanerPose(o,eel,t){
 const {approach:a,brush:b}=cleaning(t)
 const x=.54-.035*a-.014*b+.004*b*sin(6*t)
 // Follow the same three components of the neck wave as the moray skin.
 const dx=.034*sin(t*.61),dy=.032*sin(t*.71)+.049,dz=-.028*sin(t*.53+x*4)
 const q=o.position.set(x+dx*a,-.128-.009*sin(1.6*t)+a*(.098+.009*sin(1.6*t)+dy)+.006*b*sin(t*8),
   .047+.008*sin(t*1.6)+a*(dz-.018-.008*sin(t*1.6))-.01*b)
 q.multiplyScalar(eel.scale.x).applyQuaternion(eel.quaternion).add(eel.position)
 o.rotation.set(.18*sin(t*2.2),2.9+.18*a,.13+.71*sin(a*PI)+.052*sin(t*4.2),'YZX')
 o.quaternion.premultiply(eel.quaternion)
}

const lighting=`
 float gloss=pow(sat(dot(reflect(rd,norm),sun)),32.);
 float rim=pow(1.-abs(dot(rd,norm)),3.);
 col*=vec3(.60,.62,.67)+vec3(.62,.73,.77)*(.77*facing+.39*top)+caustic(P,1.62)*(.23+.77*facing);
 col+=vec3(.42,.67,.78)*(.36*gloss+.14*rim);
 col=mist(bounceLight(col,norm,rd),rd,d)+rays(rd,d)*.6;
`

// Build once in metres. One indexed draw per animal, even with the two
// rows of cupped suckers and the flexible antennae.
export function reefLife({grid,paint,material}){
 return {
  octopus:pacificOctopus({grid,paint,material,lighting}),
  cleaner:cleanerShrimp({grid,paint,material}),
  anemone:bubbleTip({grid,paint,material})
 }
}
