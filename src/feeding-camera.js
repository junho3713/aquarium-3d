import {Vector3} from 'three'

const {min,max,sin,cos,tan,PI,exp}=Math
const limit=(lo,hi,n)=>max(lo,min(hi,n))
const ramp=(a,b,x)=>{
 const u=limit(0,1,(x-a)/(b-a))
 return u*u*(3-2*u)
}
export const feedingPeriod=32
export const feedingViews=['whale-feed','manta-feed']
const frame={
 whaleshark:['whale-feed','고래상어 먹이 시간'],
 'whale-feed':['remora','빨판상어 수중 카메라'],
 remora:['whaleshark','고래상어 전체 보기'],
 manta:['manta-feed','만타가오리 먹이 시간'],
 'manta-feed':['manta','만타가오리 전체 보기']
}
export function nextWindow(id){
 return Object.hasOwn(frame,id)?frame[id]:null
}

// Two passes through a patch of plankton. The ray opens the scoops
// before lowering the jaw. The shark flushes water through the gill
// slits as its mouth closes. These are observation cues, not feeding rates.
export function filterStroke(feast,age,manta){
 const a=ramp(3.5,5.7,age)*(1-ramp(12.6,15.5,age))
 const b=ramp(17.8,19.9,age)*(1-ramp(24.3,26.5,age))
 const current=a+.935*b
 const draw=current*(.79+.134*sin(2.07*age)+.069*cos(3.38*age))
 const gape=current*(.962+.024*sin(1.84*age)+.012*cos(3.74*age))
 const flush=ramp(14.6,15.72,age)*(1-ramp(15.72,17.41,age))+ramp(25.85,26.75,age)*(1-ramp(26.75,28.5,age))
 const vent=.36*current*(.83+.156*cos(2.19*age))+.93*flush
 const scoop=ramp(1.45,4.46,age)*(1-ramp(14.42,16.98,age))+ramp(16.98,18.83,age)*(1-ramp(25.81,29.4,age))
 return feast.set(gape,draw,manta?scoop:min(1,vent),age)
}

// Local camera paths are in metres relative to the mouth. The first pass
// comes face to face, then slides past the eyes, showing the shoulder or
// the tops of both wings. Return on a wider arc as the second pass ends.
// seconds, forward, up, across, aim aft, minimum frame width and height.
const shark=[
 [0,4.08,-.74,-3.84,.91,5.56,3.82],
 [4,3.64,-.47,-1.52,.34,3.81,2.59],
 [8.5,3.07,-.23,.15,.084,2.92,1.98],
 [12.6,2.92,.064,1.75,.35,3.74,2.32],
 [16.75,2.14,.86,4.68,1.51,6.25,3.68],
 [21.4,2.49,1.85,4.09,1.08,5.02,3.12],
 [25.6,4.72,1.18,.89,.83,5.34,3.46],
 [29.4,4.66,.29,-2.61,1.12,5.77,3.83]
]
const ray=[
 [0,3.14,-1.15,1.78,.64,5.18,3.08],
 [3.6,2.36,-.36,.82,.19,2.78,1.87],
 [8.2,1.64,-.087,-.04,.037,1.48,1.14],
 [12.7,1.87,.14,-1.16,.26,2.41,1.59],
 [16.8,2.14,1.52,-2.53,.76,4.84,3.16],
 [21.4,2.37,1.98,-.65,.67,4.79,3.12],
 [25.6,2.46,.67,1.21,.31,3.19,2.06],
 [29.7,2.94,-.64,1.89,.57,4.87,2.91]
]

// Periodic, nonuniform cubic Hermite spline. Matching derivatives stop
// the camera lurching when the loop crosses the saved photograph time.
function pose(curve,t,out){
 const n=curve.length
 let i=n-1
 while(i>0&&curve[i][0]>t)i--
 const a=curve[(i+n-1)%n],b=curve[i],c=curve[(i+1)%n],d=curve[(i+2)%n]
 const span=(c[0]-b[0]+feedingPeriod)%feedingPeriod
 const u=(t-b[0])/span,v=1-u
 const m=span/((c[0]-a[0]+feedingPeriod)%feedingPeriod)
 const k=span/((d[0]-b[0]+feedingPeriod)%feedingPeriod)
 for(let j=1;j<=6;j++)out[j]=b[j]*(1+2*u)*v*v+c[j]*(1+2*v)*u*u
  +u*v*(v*m*(c[j]-a[j])-u*k*(d[j]-b[j]))
 return out
}
export class FilterLens{
 constructor(manta,start,fixed=false){
  this.manta=manta
  this.start=start
  this.fixed=fixed
  this.eye=new Vector3()
  this.target=new Vector3()
  this.axis=new Vector3()
  this.coords=new Float64Array(7)
 }
 age(time){
  const dt=time-this.start
  return dt-feedingPeriod*Math.floor(dt/feedingPeriod)
 }
 update(host,time,camera){
  const {eye,target,manta,fixed}=this
  const curve=manta?ray:shark
  const [,front,up,side,back,width,height]=fixed?curve[1]:pose(curve,this.age(time),this.coords)
  // The first few stations of the whale's course are a rigid skull.
  target.set(manta?.832:.498,manta?-.023:-.014,0)
  if(!manta)host.userData.course.deform(target)
  target.multiply(host.scale).applyQuaternion(host.quaternion).add(host.position)
  eye.set(front,up,side).applyQuaternion(host.quaternion).add(target)
  // Stay underwater even when a high bank raises the camera above a fin.
  if(eye.y>7.48)eye.y=7.48+.77*(1-exp(-(eye.y-7.48)/.77))
  this.axis.set(-back,0,0).applyQuaternion(host.quaternion)
  target.add(this.axis)
  const span=2*eye.distanceTo(target)*tan(camera.fov*PI/360)
  this.zoom=limit(.36,6,span*min(camera.aspect/width,1/height))
  return this
 }
}
