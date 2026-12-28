import {swimTime} from './swim-rhythm.js'
import {shoalTime} from './habitat-motion.js'
import {barreleye,barreleyeScan} from './barreleye.js'
import {vampireSquid} from './vampire-squid.js'
import {lanternfish} from './lanternfish.js'

const {sin,cos,atan2,hypot,min,max,PI}=Math

// The three small animals occupy different azimuths around the observation
// window. The fourth view backs off to include the silver shoal overhead.
// Columns: optical axis, physical span in metres, maximum vertical coverage.
export const twilightViews={
 barreleye:[-1.05,-.175,.22,.16,.865],
 'vampire-squid':[1.353,-.041,.926,.286,.717],
 lanternfish:[.245,.226,.78,.15,1.013],
 'lantern-school':[.678,.514,2.11,2.04,1.14]
}
export function twilightZoom(id,aspect,fov){
 const [x,y,z,span,coverage]=twilightViews[id]
 const full=2*hypot(x,y,z)*Math.tan(fov*PI/360)
 return max(1,min(14,full/span*min(coverage,aspect*(id==='lantern-school'?.9:.69))))
}

function portrait(o,id){
 const [x,y,z,length]=twilightViews[id]
 o.scale.setScalar(length)
 const yaw=atan2(-x,-z),right=cos(yaw),side=sin(yaw)
 return (u,v,w,heading,tilt,bank)=>{
  o.position.set(x+length*(right*u+side*w),y+length*v,z+length*(right*w-side*u))
  o.rotation.set(bank,heading+yaw,tilt,'YZX')
 }
}

// A current travelling through three offset loops. Derive yaw and pitch
// from each tangent, so fish never reverse in place at the edge of a frame.
function cruise(o,i,time){
 const lane=i%3
 const seed=i*2.39996,phase=.46*time+.59*seed
 const a=(.205+.014*lane)*time+Math.floor(i/3)*PI/4+1.41*lane+.113*sin(phase)
 const da=.205+.014*lane+.113*.46*cos(phase)
 const w=.801+.11*lane,r=.402+.065*lane
 const x=w*sin(a)+.147*(lane-1),z=2.22-r*cos(a)
 const dx=w*cos(a)*da,dz=r*sin(a)*da
 const rise=.39*time+seed
 const y=.198+.269*lane+.21*x+.078*cos(a)+.037*sin(rise)+.092*sin(.179*time)
 const dy=.21*dx-.078*sin(a)*da+.01443*cos(rise)+.01647*cos(.179*time)
 const yaw=atan2(-.3,-Math.sqrt(.91))
 const right=cos(yaw),side=sin(yaw)
 o.position.set(right*x-side*z,y,-right*z-side*x)
 o.rotation.set(.126*cos(a+.1*seed),yaw+atan2(dz,dx),atan2(dy,hypot(dx,dz)),'YZX')
}

export function twilight({k,material,mesh,register}){
 const setup=(id,make)=>portrait(register(make({k,material}),id,twilightViews[id][3]),id)
 const mac=setup('barreleye',barreleye)
 const web=setup('vampire-squid',vampireSquid)
 const scout=setup('lanternfish',lanternfish)
 const small=lanternfish({k,material},true)
 const shoal=Array.from({length:24},(_,i)=>{
  const o=i?mesh(small.geometry,small.material):small
  const length=.114+.0126*sin(2.39996*i)
  o.scale.setScalar(length)
  return register(o,'lanternfish',length)
 })
 return time=>{
  const scan=barreleyeScan(time),a=.314*time
  mac(.062*sin(a)-.026,.043*sin(.481*time)+.106*scan-.056,.082*cos(a),
      -.585+.237*sin(.217*time),.048+.862*scan+.053*sin(.46*time),.044*cos(a))
  const jet=2*PI*time/24
  web(.071*sin(jet+.78)-.043,.052*cos(.324*time)-.067,.106*sin(.263*time),
      -.384-.192*sin(jet-.146),-.109+.123*cos(jet),.22*sin(jet+.64))
  const u=swimTime(time,31,'shelter')
  scout(.122*sin(.64*u),.063*sin(.896*u-.83),.081*cos(.488*u),
      -.172-.178*sin(.64*u),.034+.083*cos(.896*u-.83),-.116+.082*sin(.314*u))
  // Preserve the three interleaved lanes before applying rank delays.
  time=swimTime(time,33,'glide')
  for(let i=0;i<shoal.length;i++)cruise(shoal[i],i,.65*time+.35*shoalTime(time,33+i%3,7-Math.floor(i/3),i))
 }
}
