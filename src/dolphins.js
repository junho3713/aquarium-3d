import {Vector3, Matrix4} from 'three'
import {R} from './course.js'

const {sin,cos}=Math
const heading=68/R, c=cos(heading), s=sin(heading)
// Send the second pair roughly half a circuit later. The calf keeps its
// rendezvous with the puffer and can rejoin the first pair after the dive.
const delays=[.07,.4,3.15,3.68,1.27]

// Two staggered lanes follow the same banked turn. Keep the fore/aft
// spacing as the pod rounds the ends, where parallel ellipses would cross.
export function dolphinRoute(index){
 const lag=delays[index],lane=index%2?-1.23:1.12
 return time=>{
  const beat=.207*time+.108*sin(.19*time)+.042*sin(.49*time-.76*index)-lag
  // Coast past the window, then pick up speed on the high return leg.
  const phase=beat-.24*sin(beat)-.06*sin(2*beat)
  const u=sin(phase),w=cos(phase)
  // Widen the shoulders of the turn so the pod keeps moving across it.
  const width=lane+.14*sin(.34*time-index)
  const along=(8.57+width)*u+.71*sin(.094*time)
  // Leave the middle of the pane free for the calf and puffer. The
  // front rank dips low while the second swims above and behind it.
  const approach=ease(.1+.99*w)
  const radial=R-9.57+(4.37+width)*w*(1+.47*u*u)+.28*sin(.15*time+.62)+
    approach*(lane>0?.13:-.62)
  const dip=(lane>0?3.04:1.96)*approach
  const height=6.2-dip-1.04*w-.13*lane*w+.14*sin(2*phase+.36)+
    .22*sin(.67*time-1.13*index)+.14*sin(.201*time+.73*index)
  return new Vector3(R-radial*c+along*s,height,-radial*s-along*c)
 }
}

// Each 4% section of the body has a local rigid transform.
// Interpolate adjacent joints on both the GPU and the collision probes.
// The two last transforms pivot the pectoral fins at the shoulder.
const joints=20, dx=.04, shoulder=.24
const ease=x=>x<=0?0:x>=1?1:x*x*(3-2*x)
export class DolphinPose {
 constructor(){
  this.palette=Array.from({length:joints+2},()=>new Matrix4())
  this.next=new Vector3()
 }
 update(time,size,speed,bend,bank){
  // A short series of strokes eases into a glide. The phase keeps running
  // through the glide, including when seeking backwards or resuming a pass.
  const seed=size*8.3
  const phase=(3.76+.21*cos(seed))*time+.48*sin(.88*time+seed)+seed
  const coast=ease(.21+.96*cos(.83*time+seed))
  // A slow approach uses the pectoral fins for trim and smaller tail strokes.
  const trim=1-ease((speed-.34)/.91)
  const effort=(.69+.24*ease((speed-1)/1.35)-.31*trim)*(1-.67*coast)
  let x=shoulder,y=0,z=0
  for(let j=0;j<joints;j++){
   const u=Math.min(1,j*dx/.61),tail=ease((j*dx-.548)/.145)
   const pitch=effort*(.46*ease(u)*sin(phase-2.32*u)*(1-.82*tail)-.32*tail*cos(phase-1.57))
   const yaw=bend*(u-.35)+.02*sin(phase*.5-u*2.5)*u*u
   const a=cos(pitch),b=sin(pitch),c=cos(yaw),d=sin(yaw)
   const rest=shoulder-j*dx
   if(j){
    const prev=this.palette[j-1].elements
    x-=dx*.5*(prev[0]+c*a)
    y-=dx*.5*(prev[1]+b)
    z-=dx*.5*(prev[2]+d*a)
   }
   this.palette[j].set(
    c*a,-c*b,-d,x-rest*c*a,
    b,a,0,y-rest*b,
    d*a,-d*b,c,z-rest*d*a,
    0,0,0,1)
  }
  for(let i=0;i<2;i++){
   const side=i?1:-1
   const roll=side*(.13*coast+.065*sin(.93*time+seed)-.039-.16*trim)+bank*.77
   const fin=this.palette[joints+i].makeRotationX(roll)
   const y=-.036,z=side*.067
   fin.setPosition(0,y-y*cos(roll)+z*sin(roll),z-y*sin(roll)-z*cos(roll))
  }
 }
 deform(p,flipper){
  const u=Math.max(0,Math.min(joints-1,(shoulder-p.x)/dx))
  const k=Math.min(joints-2,Math.floor(u))
  if(flipper)p.applyMatrix4(this.palette[p.z<0?joints:joints+1])
  this.next.copy(p).applyMatrix4(this.palette[k+1])
  return p.applyMatrix4(this.palette[k]).lerp(this.next,u-k)
 }
}

export const dolphinJointCount=joints+2
export const dolphinFlex=`
 if(B.x==7.){
  mat4 fin=joints[p.z<0.?${joints}:${joints+1}];
  p=(fin*vec4(p,1.)).xyz;
  norm=mat3(fin)*norm;
 }
 float f=clamp((${shoulder}-p.x)/${dx},0.,${joints-1}.);
 int k=min(${joints-2},int(f));
 mat4 frame=joints[k]+(joints[k+1]-joints[k])*(f-float(k));
 p=(frame*vec4(p,1.)).xyz;
 norm=mat3(frame)*norm;
`
