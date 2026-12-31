import {flow} from './habitat-motion.js'
import {Vector3,CatmullRomCurve3} from 'three'
import {diveAt,ease,stepLift,divePeriod} from './penguin-path.js'

const {sin,min,atan2,hypot,PI}=Math

const path=new CatmullRomCurve3([
  [30.94,1.07,-13.03],[30.859,1.373,-15.88],[30.831,.83,-18.4],[30.847,1.21,-22.74],
  [31.28,.858,-25.32],[32.36,1.34,-27.31],[33.87,1.23,-26.81],
  [33.64,.77,-24.39],[31.854,.706,-22.6],[31.735,1.234,-19.78],[31.695,.724,-16.94],
  [32.16,1.28,-15.01],[33.46,.893,-13.28],[33.85,1.312,-11.45],[32.61,1.28,-10.44],[31.42,.68,-11.15]
 ].map(p=>new Vector3(...p)),true)

// Direct getPointAt() has small velocity jumps at its arc-length table
// entries. Resample once and follow a periodic cubic B-spline so position,
// velocity and acceleration stay continuous, including across the seam.
path.arcLengthDivisions=1024
const samples=64,knots=path.getSpacedPoints(samples)
// Dip under the returning lane along the glass, then rise as the
// channel widens. Bend the spline itself so even the head and tail
// follow the change in height smoothly at the two hairpins.
for(const p of knots){
 const shelf=.615+.543*ease(30.88,31.92,p.x)
 p.y=.48*(.61*p.y+.39*1.01)+.52*shelf
 // The closest run passes under the hunting bird's approach.
 const channel=(1-ease(30.91,31.61,p.x))*(1-ease(2.8,5.,Math.abs(p.z+18.95)))
 p.y+=.52*(.641-p.y)*channel
}
// getSpacedPoints includes both ends. Wrap one more point at either end.
knots.unshift(knots[samples-1])
knots.push(knots[2])
function sample(u,out,t,bird){
 const v=u*samples,i=Math.floor(v),s=v-i,q=1-s
 out.copy(knots[i]).multiplyScalar(q*q*q/6)
   .addScaledVector(knots[i+1],(4-6*s*s+3*s*s*s)/6)
   .addScaledVector(knots[i+2],(4-6*q*q+3*q*q*q)/6)
   .addScaledVector(knots[i+3],s*s*s/6)
 // Vary how far the bird explores each headland without moving the
 // centre of the lane into the diver. Apply the same bend to the beak
 // and tail samples so the swimming lens follows the actual approach.
 const side=(out.z+18.95)/8.5
 const bank=.217*t+1.73*bird+.72*sin(.33*t+bird)
 out.z-=.698*(1+sin(bank))*side**3
 out.y+=.096*sin(.61*t+bird*2.31)
 return out
}
const ahead=new Vector3(),next=new Vector3()
export function swimmerAt(t,i,pt,delta){
 // Start the near lane clear of the diver's beak during the first
 // feeding pass. The swimming camera follows this same shifted path.
 // Do not move the dive cue or the tracking lens relative to the
 // near bird. The rest vary their spacing within the lane clearance.
 t+=2
 if(i)t=flow(t,i,.23)
 const p=t*.058+i/7+.007*sin(t*1.24+i)+.009*sin(t*.36+i*2.37)
 const u=p-Math.floor(p)
 sample(u,pt,t,i)
 // Average over a beak-to-tail span, even across the join. Avoid the
 // tiny, discontinuous finite differences of the default spline tangent.
 sample((u+.991)%1,delta,t-.009/.058,i)
 sample((u+.009)%1,next,t+.009/.058,i)
 delta.subVectors(next,delta).normalize()
 sample((u+.027)%1,ahead,t+.027/.058,i).sub(next).normalize()
 return .121*sin(3*t+i)+.59*(ahead.x*delta.z-ahead.z*delta.x)
}

const pt=new Vector3(),delta=new Vector3(),diver={},lead={}
export function polarFrame(t,swimming,aspect,fov,out={}){
 const h=Math.tan(fov*PI/360)
 let x,y,z,tx,ty,tz,zoom
 if(swimming){
  swimmerAt(t,0,pt,delta)
  // Stay on the public walkway and slide along the glazing. Lead the
  // nearest pass by a little, then let the bird turn away at both ends.
  x=28.66
  y=1.53
  z=-18.95+.781*(pt.z+18.95)+.373*delta.z
  tx=pt.x
  ty=pt.y+.084*delta.y
  tz=pt.z+.154*delta.z
  const dist=hypot(tx-x,tz-z)
  zoom=2*h*dist*min(1/1.39,aspect/2.14)
  // Integrate an inverted smoothstep to ease into the same 3.64x cap
  // without snapping the lens speed to zero at each turn.
  const low=3.05,span=1.18
  if(zoom>low){
   const u=min(1,(zoom-low)/span)
   zoom=low+span*u*(1-u*u*(1-.5*u))
  }
 }else{
  // View the toes and the push off from above the waterline. Descend
  // along the glass with the bird and rise with it on the return.
  const a=diveAt(t,diver),b=diveAt(t+.244,lead)
  const age=t-divePeriod*Math.floor(t/divePeriod)
  const below=ease(3.72,4.99,age)-ease(11.82,13.2,age)
  x=28.27
  y=2.49-1.17*below
  // Hold the three-quarter view of takeoff, then slide toward the
  // centre pane for the chase. Looking across the lanes keeps a passing
  // swimmer from masking the dive for the length of the turn.
  z=-16.36-2.13*(ease(1.46,6.71,age)-ease(10.41,14.39,age))
  tx=a.x
  // Pan along the walk, keeping the individual footfalls out of the lens.
  const lift=stepLift*(.66*Math.abs(a.step)+.34*Math.abs(b.step))
  ty=.66*a.y+.34*b.y-lift+.056-.105*a.swim
  tz=a.z+.73*(b.z-a.z)
  const chase=ease(6.42,8.14,age)-ease(8.71,10.59,age)
  zoom=2*h*min(.517*(1+.156*chase),aspect*.427)*hypot(tx-x,tz-z)
 }
 out.x=x
 out.y=y
 out.z=z
 out.heading=atan2(x-tx,z-tz)
 out.pitch=atan2(ty-y,hypot(x-tx,z-tz))-.17
 const bird=swimming?pt:diver
 out.focus=hypot(bird.x-x,bird.y-y,bird.z-z)
 out.zoom=zoom
 return out
}
