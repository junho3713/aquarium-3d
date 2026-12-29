import {swimTime,trim} from './swim-rhythm.js'
const {sin,cos,atan2,hypot}=Math

// A bounded, C2 current. No integrated state: picking, the film camera and
// an animal returning after culling all agree at the same exhibit time.
export function drift(t,seed){
 const a=t+seed*1.73,k=Math.floor(a),f=a-k
 const u=f*f*f*(10+f*(6*f-15))
 const phase=k*2.19+seed*3.87
 const v=sin(phase+1.68*sin(k*1.16))
 return v+u*(sin(phase+2.19+1.68*sin((k+1)*1.16))-v)
}

// Independent strokes, glides and a slower change of pace. At full strength
// the derivative of the offset is bounded by .84, so a glide never reverses.
export function flow(t,seed,strength=1){
 const rate=.69+.16*sin(seed*3.73)
 return t+strength*(.77*drift(t*.124,seed)+.37*sin(t*rate+seed*2.69)
  +.118*sin(t*1.34+seed*.79))
}

// A change of pace propagates along each shoal instead of firing in unison.
export function shoalTime(t,school,rank,seed){
 const delay=.24*rank
 return flow(t-delay,school,.8)+delay+.2*(flow(t,seed)-t)
}

// Pick the next refuge and which side to pass it on. Adjacent legs
// share the same endpoint and depth tangent even when the fish changes
// from circling a root to crossing its wake. The returned yaw follows
// the stroke, so a slow drift cannot flip a hovering fish around.
function refuge(i,seed){
 return sin(2.19*i+seed+1.54*sin(i*1.38+seed*3.11))
}
function approach(i,seed){
 return sin(i*2.54+seed*1.79+.85*cos(i+seed))<0?-1:1
}
export function forage(out,phase,seed,width,spread,depth,steering){
 const k=Math.floor(phase/Math.PI),f=phase-k*Math.PI
 const a=width*(k%2?1:-1)*(1+spread*refuge(k,seed))
 const b=-width*(k%2?1:-1)*(1+spread*refuge(k+1,seed))
 const side=approach(k,seed),cross=side===approach(k+1,seed)
 const s=sin(f),c=cos(f)
 out.x=a+(b-a)*.5*(1-c)
 out.z=depth*side*s*(cross?c:1)
 const span=.5*(b-a),slope=cross?c*c-s*s:c
 const vx=span*s,vz=depth*side*slope
 if(steering){
  steering.speed=hypot(vx,vz)
  // The next refuge changes the horizontal radius at the end of each
  // leg. Blend to the nominal radius there so the tail never kicks at
  // the join. Both an oval turn and an S bend have the same tangent.
  const r=span*s*s+Math.sign(span)*width*c*c
  steering.turn=side*depth*r*(cross?c*(1+2*s*s):1)/(r*r*s*s+vz*vz)
 }
 return atan2(-vz,vx)
}

// Left/right turns use a little more time than the long crossing. The
// depth of the S-bend, preferred height and reach vary over successive
// passes, inside the original free-water envelope. Positive X is forward.
export function swim(o,t,seed,x,y,z,rx,rz,rate,phase,rise,bank=.13){
 const a=t*rate+phase
 const axis=Math.abs(rx)>Math.abs(rz)?1:-1
 const bend=axis*(.19+.084*sin(t*.213+seed))
 const q=a+bend*sin(2*a)
 const dq=rate*(1+2*bend*cos(2*a))+axis*.084*.213*cos(t*.213+seed)*sin(2*a)
 const s=sin(q),c=cos(q)
 const b=.172*t+seed*2.41,k=.287*t+seed
 const reach=.935+.065*cos(b)
 const meander=.18*sin(k)
 const h=.31*t+seed*1.89
 const height=.4*sin(q+seed)+.34*cos(h)+.26*sin(1.74*h+q)
 o.position.set(x+rx*s*reach,y+rise*height,z+rz*(.82*c+meander*s*s))
 // Analytic tangent includes drift, so fins bank into a bend instead of
 // snapping round when the swimmer reaches the end of a narrow window.
 const vx=rx*(c*dq*reach-.065*.172*s*sin(b))
 const vz=rz*((-.82+2*meander*c)*s*dq+.18*.287*cos(k)*s*s)
 const vy=rise*(.4*dq*cos(q+seed)-.34*.31*sin(h)+.26*(1.74*.31+dq)*cos(1.74*h+q))
 o.rotation.set(bank*(.78*s+.22*sin(h)),atan2(-vz,vx),atan2(vy,hypot(vx,vz,.12)),'YZX')
}

// Six residents stay near a coral head. Their clock nearly stops during
// inspection, but the head keeps making tiny movements in the current.
// The other fifteen use the open water between those feeding stations.
export function reefPose(o,t,i){
 const level=i%3,rank=Math.floor(i/3)
 if(rank===1||rank===5){
  const u=flow(swimTime(t,i,level===0?'shelter':'graze',o.userData),i,.47),frequency=.761+.128*cos(i*2.71)
  const beat=frequency*u+2.16*i
  const local=u-.946*sin(beat)/frequency
  const look=((1+cos(beat))*.5)**4
  const a=local*(.348+.061*sin(i))+2.24*i
  const yaw=forage(o.position,a,i,.947,.249,.35)
  const {x,z}=o.position
  o.position.set(8.919-z,1.57+.753*level+.127*sin(local*.41+i),(rank===1?-9.44:-14.86)+x)
  o.rotation.set(.134*sin(a),yaw-Math.PI/2+.041*look*sin(t*2.24+i),
   .105*cos(local*.41+i)-look*(.237+.03*sin(t*4+i)),'YZX')
  trim(o)
  return
 }
 const slot=rank-(rank>1?1:0)-(rank>5?1:0)
 const reverse=level===1
 t=swimTime(t,13+level,'school',o.userData)
 const u=shoalTime(t,13+level,reverse?slot:4-slot,i)
 // Keep the five fish in each narrow layer in order as they shorten
 // one crossing, then head for the far end of the next feeding station.
 const rate=reverse?-.201:.174+.019*level,a=rate*u+slot*Math.PI*.4+.73*level
 const b=.081*u+2.31*level,span=3.64+.74*cos(b),h=u*.419+i
 const vx=.477*rate*cos(a),vz=-.74*.081*sin(b)*cos(a)-span*rate*sin(a)
 o.position.set(8.742+.477*sin(a),1.172+.763*level+.087*sin(h),-12.09+span*cos(a))
 o.rotation.set(.123*sin(a),atan2(-vz,vx),atan2(.087*.419*cos(h),hypot(vx,vz,.096)),'YZX')
 trim(o)
}
