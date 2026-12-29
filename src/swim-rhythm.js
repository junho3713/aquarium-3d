// Transit, quiet interval, braking time (seconds), residual speed.
// The slowest residents hold against the current. A travelling school
// keeps some headway, and large open-water animals continue to glide.
const rhythms={
 ambush:[12,17,1.8,.009],
 shelter:[17,8,1.44,.014],
 graze:[21,5.6,1.34,.038],
 school:[22,5,1.62,.32],
 glide:[26,6,2.38,.63],
 passage:[31,6,2.66,.79]
}
const {floor,sin}=Math
// Integral of a cubic smoothstep, followed by its constant tail.
function ramp(t,width){
 if(t<=0)return 0
 if(t>=width)return t-.5*width
 const u=t/width
 return t*u*u*(1-.5*u)
}

function ease(t,width){
 const u=Math.min(1,Math.max(0,t/width))
 return u*u*(3-2*u)
}
function onset(k,free,seed){
 return free*(.5+.47*sin(3.73*seed+2.16*k+1.21*sin(1.73*k)))
}

// Integrate *distance lost*, not instantaneous speed times elapsed time.
// A new idle onset each cycle, with constant area for this individual,
// keeps position, velocity and acceleration continuous across the seam.
// The phase at zero is unchanged, including when seeking backwards.
export function swimTime(t,seed,kind,gait){
 const [travel,hold,edge,minimum]=rhythms[kind]
 const rest=hold*(1+.31*sin(seed*3.71+.5))
 const free=travel*(1+.21*sin(seed*2.47+1.25))
 const period=free+rest+2*edge
 const offset=period*(.5+.49*sin(seed*5.32+.13))
 const span=rest+edge
 const k=floor((t+offset)/period)
 const x=t+offset-k*period-onset(k,free,seed)
 const zero=offset-onset(0,free,seed)
 if(gait)gait.drive=1-(1-minimum)*(ease(x,edge)-ease(x-span,edge))
 const lost=ramp(x,edge)-ramp(x-span,edge)-ramp(zero,edge)+ramp(zero-span,edge)
 return t-(1-minimum)*(k*span+lost)
}

// A travelling shoal uses one clock for culling, position and both
// tangent samples. Match the exact timestamp so seeking, pausing or
// switching a viewing window cannot carry over an old position.
export function shoalClock(seed,kind){
 const times=new Float64Array(3).fill(NaN),values=new Float64Array(3)
 let next=0
 return t=>{
  for(let i=0;i<3;i++)if(times[i]===t)return values[i]
  const value=swimTime(t,seed,kind)
  times[next]=t
  values[next]=value
  next=(next+1)%3
  return value
 }
}

// Settle the shoulders as a fish takes station. The path tangent still
// gives a well-defined facing, even when the drift is just millimetres.
export function trim(o){
 const level=.12+.88*o.userData.drive
 o.rotation.x*=level
 o.rotation.z*=level
}

// Actual travel in body lengths per second drives the caudal fin. Keep
// the pectoral and breathing clocks independent at a feeding station.
export function finDrive(o,t,length){
 const data=o.userData,p=o.position,dt=t-data.tailTime
 if(dt===0)return data.thrust
 if(dt>0&&dt<=.4){
  const speed=Math.hypot(p.x-data.tailX,p.z-data.tailZ)/(dt*length)
  data.thrust+=(.12+.88*ease(speed,.95)-data.thrust)*(1-Math.exp(-5*dt))
 }else data.thrust=.51
 data.tailTime=t
 data.tailX=p.x;data.tailZ=p.z
 return data.thrust
}
