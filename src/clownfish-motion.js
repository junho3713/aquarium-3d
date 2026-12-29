import {Vector3} from 'three'
import {R} from './course.js'

const {sin,cos,hypot,min,exp}=Math

// Each resident returns to a different cluster of tentacles. Even when the
// entire family is startled, no two routes converge on a single hiding spot.
// Length, bearing, resting / feeding radii, low / high, sweep, rate, phase.
const slots=[
 [.110,     0,.194,.311,.184,.363,.473,.431,1.61],
 [.092,-1.262,.207,.395,.160,.399,.384,.386,3.92],
 [.080, 1.272,.209,.382,.155,.335,.446,.407,5.47],
 [.086,-2.512,.201,.321,.166,.325,.322,.448, .40],
 [.098,  2.53,.207,.364,.171,.450,.379,.361,2.68]
]

function nearby(center,time,visitors,range){
 for(const {o,body,length} of visitors){
  if(!o.visible)continue
  const d=center.distanceToSquared(o.position)
  if(d>(range+length*.68)**2)continue
  if(d<(range+min(.86,length*.11))**2)return true
  // A long animal's head or flippers can arrive long before its centre.
  // SwimSpace poses the probes just after this update. Ignore stale poses.
  if(!body?.balls||body.time<0||time<body.time||time-body.time>.2)continue
  for(const p of body.balls){
   const dx=p.x-center.x,dy=p.y-center.y,dz=p.z-center.z
   if(dx*dx+dy*dy+dz*dz<(range+p.r)**2)return true
  }
 }
 return false
}

export function clownfishMotion(center,side,index){
 const radius=hypot(R-center.x,center.z)
 const c=(R-center.x)/radius,s=-center.z/radius
 const count=index===0?5:index<11?3:2
 const hidden=new Float64Array(count),speed=new Float64Array(count),goals=new Uint8Array(count)
 let last=-Infinity,alarm=false,changed=-Infinity
 const routes=slots.slice(0,count).map(([size,angle,rest,range,low,high,swing,rate,offset],j)=>{
  const phase=offset+index*2.47
  // The engine samples the route on both sides of the current time for
  // steering. Only update() advances the shared response to passing animals.
  const route=(time,out=new Vector3())=>{
   const base=phase+rate*time+.18*sin(time*.226+phase)
   // Spend the slow part of a visit low in the tentacles. Keep
   // enough sideways drift to establish a bearing when already hidden.
   const a=base-sin(base)*(.12+.133*(1+cos(base))*(1-hidden[j]))
   const ca=cos(a),step=.5-.5*ca,roam=1-hidden[j],activity=step*roam
   // Collapse the same arc into a 6 mm sway. Keeping the two horizontal
   // components in quadrature preserves a heading even at minimum speed.
   const turn=angle+sin(a)*(swing*(.63+.37*step)*roam+.034*hidden[j])
   const reach=rest+(range-rest)*activity-.006*ca*hidden[j]
   const along=sin(turn)*reach,radial=-cos(turn)*reach*side
   const y=low+(high-low)*activity+.003*sin(a+.47)+.016*activity*sin(.86*time+phase)
   return out.set(center.x+along*s+radial*c,center.y+y,center.z-along*c+radial*s)
  }
  route.size=size
  route.tilt=.018*cos(phase)
  return route
 })

 // Exact critically damped settling preserves speed on interruption and
 // responds the same way at different frame rates.
 function settle(j,dt){
  const goal=goals[j],k=goal?2.15:1.29,e=exp(-k*dt)
  const p=hidden[j]-goal,f=speed[j]+k*p
  hidden[j]=goal+(p+f*dt)*e
  speed[j]=(speed[j]-k*f*dt)*e
 }
 function update(time,visitors){
  const dt=time-last
  last=time
  const range=alarm?2.06:1.73
  const now=typeof visitors==='number'?visitors<range:nearby(center,time,visitors,range)
  if(alarm!==now){alarm=now;changed=time}
  if(dt<0||dt>2){
   hidden.fill(+alarm)
   goals.fill(+alarm)
   speed.fill(0)
   return
  }
  for(let j=0;j<count;j++){
   // Flee in quick succession, then cautiously emerge one by one.
   const elapsed=time-changed-(alarm?.052*j:.28+.37*j)
   if(goals[j]!==+alarm&&elapsed>=0){
    const active=min(dt,elapsed)
    if(active<dt)settle(j,dt-active)
    goals[j]=+alarm
    settle(j,active)
   }else settle(j,dt)
  }
 }
 // A close camera starts in an undisturbed patch. Dropping a previous
 // alarm here also clears the staggered delays and their velocities.
 function settleAtHome(time){
  last=time;alarm=false;changed=-Infinity
  goals.fill(0);speed.fill(0);hidden.fill(0)
 }
 return {routes,update,hidden,settleAtHome}
}
