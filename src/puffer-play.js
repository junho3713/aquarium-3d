import {Vector3} from 'three'
import {first,step,R} from './course.js'
import {dolphinRoute} from './dolphins.js'

export const playWindow=first+12.5*step
const {sin,cos,exp,min,max,PI}=Math
const angle=playWindow/R,c=cos(angle),s=sin(angle)
const period=4*PI/.207
const phase=t=>t-period*Math.floor(t/period)
const ease=(a,b,t)=>{
 const x=min(1,max(0,(t-a)/(b-a)))
 return x*x*(3-2*x)
}
function local(along,depth,height){
 return new Vector3(R-(R-depth)*c+along*s,height,-(R-depth)*s-along*c)
}

// Time, position and tangent in metres relative to the viewing pane.
// The calf dives beneath the floating fish after the second nudge.
const path=[
 [0,-10,9.4,5.9,1.35,-1.2,-.4],
 [3.6,-3.15,5.46,2.89,1.32,-.21,-.62],
 [4.65,-1.99,5.37,2.46,.9,0,-.04],
 [5.45,-1.45,5.37,2.55,.48,.01,.12],
 [6.35,-1.19,5.4,2.62,.23,.02,-.012],
 [7.5,-.65,5.46,2.8,.53,.04,.19],
 [8.35,-.23,5.59,2.84,.58,.26,-.16],
 [9.7,1.43,6.38,2.42,1.93,.74,.01],
 [12.2,7.62,9.68,4.68,2.28,1.62,1.22],
 [15.5,10.58,14.8,6.3,-.12,1.69,.33]
]
export function playfulRoute(){
 const cruise=dolphinRoute(4)
 return time=>{
  const t=phase(time)
  if(t>=15.5)return cruise(time)
  let i=0
  while(path[i+1][0]<t)i++
  const a=path[i],b=path[i+1],dt=b[0]-a[0],u=(t-a[0])/dt
  const coord=k=>a[k]+(b[k]-a[k])*u*u*(3-2*u)+
    dt*u*(1-u)*((1-u)*a[k+3]-u*b[k+3])
  const point=local(coord(1),coord(2),coord(3))
  const weight=ease(0,3.6,t)*ease(15.5,11,t)
  return weight===1?point:cruise(time).lerp(point,weight)
 }
}

// A short acceleration followed by drag. Both position and velocity
// start at zero so the little fish never jumps to the tip of the beak.
function drift(t){
 if(t<=0)return 0
 return 1-(1+3.18*t)*exp(-3.18*t)
}
export function pufferRoute(time){
 const t=phase(time),a=drift(t-5.31),b=drift(t-7.355)
 const swim=local(.95*cos(.3105*time),5.43+.53*sin(.3105*time),2.68+.32*sin(time*.62))
 const afloat=local(-.416+.743*a+1.13*b+.09*sin(1.6*(t-5.45)),5.4+.12*a+.25*b,
    2.8+.305*a+.96*b+.045*sin(3*t))
 return swim.lerp(afloat,ease(.3,4.2,t)*ease(16,10.1,t))
}

// Lead each nudge gently, then let the departing calf swim out of frame.
export function playView(t){
 const a=ease(3.1,5.8,t),b=ease(5.3,7.35,t),d=ease(7.24,9.82,t)
 return local(-1.23+.38*a+.70*b+1.58*d,5.4+.12*b+.25*d,2.79-.17*a+.36*b+1.08*d)
}

export const inflation=time=>ease(4,5.12,phase(time))*ease(11.15,8.89,phase(time))

export function posePuffer(o,time){
 const t=phase(time)
 const bob=u=>u<0?0:sin(5*u)*exp(-1.65*u)*ease(0,.16,u)
 const rock=bob(t-5.31)+1.38*bob(t-7.355)
 const idle=.3105*t
 const turn=ease(.3,4.2,t)*ease(15.6,10.1,t)
 const azimuth=PI/2-angle
 // Unwrap the heading through the first left turn before blending.
 const yaw=azimuth-Math.atan2(.53*cos(idle),-.95*sin(idle))-(idle>PI/2?2*PI:0)
 const goal=azimuth-PI-.47+.19*sin(t*2)
 o.rotation.set(.095*sin(time*2.1)+.24*rock,yaw+(goal-yaw)*turn,
    .07*sin(time*2.4)-.18*turn+.38*rock,'YZX')
}

// Build a second skin from the same vertices and UVs. The belly rounds
// out, the fin roots ride the surface and the tail keeps beating freely.
export function pufferSkin(source){
 const shape=source.clone(),g=source.clone()
 const {position:p,tint}=shape.attributes
 const point=new Vector3()
 for(let i=0;i<p.count;i++){
  point.fromBufferAttribute(p,i)
  const {x,y,z}=point,part=tint.getX(i)
  if(part===0){
   const blend=ease(-.33,-.18,x)
   const round=new Vector3(x-.078,y*2.35,z*2.26).setLength(.412)
   round.x+=.078
   point.lerp(round,blend)
  }else if(part===2)point.z+=Math.sign(z)*.248
  else if(x>-.26)point.y+=Math.sign(y)*.218
  p.setXYZ(i,...point)
 }
 shape.computeVertexNormals()
 g.computeBoundingSphere()
 g.boundingSphere.radius=.75
 let previous=0
 return {geometry:g,update(amount){
  if(amount===previous)return
  previous=amount
  for(const name of ['position','normal']){
   const attr=g.attributes[name],a=source.attributes[name].array,b=shape.attributes[name].array
   for(let i=0;i<a.length;i++)attr.array[i]=a[i]+(b[i]-a[i])*amount
   attr.needsUpdate=true
  }
 }}
}
