import {Vector3} from 'three'
import {R,floorY,expansion} from './course.js'
import {lensPath} from './lens-path.js'

export const sharkViews=['white-close','mega-close']
export const sharkTitles=['백상아리 곁에서','메갈로돈 곁에서']
export const sharkPeriod=42
const {PI,min,max,tan,hypot,atan2,exp}=Math

// Stations and distances in body lengths. The sharks circle opposite
// ways. Film the flank facing open water on the leg nearest the tunnel.
// t, focus xyz, forward/up/across from focus, frame width/height, share
// of whole-body heading (as opposed to the rigid skull's heading).
const passage=[
 [0, .406,-.016,.022, .242,-.097,.269, .325,.196,0],
 [4, .418,-.012,.033, .165,-.058,.253, .299,.183,0],
 [8, .431,.004,.051, .046,-.004,.218, .169,.102,0],
 [10.6, .423,.007,.053, -.006,.015,.224, .15,.093,0],
 [14.8, .283,.001,.071, .029,.027,.294, .282,.175,0],
 [17.3, .232,-.004,.073, .052,.018,.33, .326,.204,.06],
 [21, .12,.001,.027, .109,.033,.59, .84,.446,.56],
 [25, .01,.004,0, .044,.088,.832, 1.244,.708,1],
 [28.8, -.018,.008,0, -.086,.136,.902, 1.287,.735,1],
 [32.8, .043,.012,.012, .188,.118,.773, 1.139,.613,.84],
 [36.6, .275,-.016,.018, .429,.012,.448, .666,.391,.23],
 [39.5, .379,-.023,.016, .343,-.098,.287, .405,.258,0]
]

function station(out,o,x,y=0,z=0){
 o.userData.course.deform(out.set(x,y,z))
 return out.multiply(o.scale).applyQuaternion(o.quaternion).add(o.position)
}
// A soft lower bound with a continuous first derivative.
const above=(y,lo,fade)=>y>lo+fade?y:lo+fade*exp((y-lo-fade)/fade)

export class SharkLens{
 constructor(mega,start,fixed=false,bed=null){
  this.mega=mega
  this.start=start
  this.period=sharkPeriod
  this.fixed=fixed
  this.bed=bed
  this.eye=new Vector3()
  this.target=new Vector3()
  this.axis=new Vector3()
  this.chord=new Vector3()
  this.coords=new Float64Array(10)
 }
 age(time){
  const dt=time-this.start
  return dt-sharkPeriod*Math.floor(dt/sharkPeriod)
 }
 update(o,time,camera){
  const {eye,target,axis,chord}=this
  const path=this.fixed?passage[0]:lensPath(passage,this.age(time),this.coords,sharkPeriod)
  const [,x,y,z,forward,up,across,width,height,turn]=path
  const side=this.mega?-1:1,L=o.scale.x
  axis.set(1,0,0).applyQuaternion(o.quaternion)
  // A chord through the trunk is stable through tail beats. Ease back
  // onto the local skull direction as the camera approaches the eye.
  if(turn>0){
   station(chord,o,.371).sub(station(eye,o,-.371)).normalize()
   const u=min(1,turn)
   axis.lerp(chord,u*u*(3-2*u)).normalize()
  }
  const lift=((o.userData.attack?.x??.4)-.4)*max(0,min(1,(x-.28)/.15))
  station(target,o,x,y+lift*.012,z*side)
  eye.copy(target).addScaledVector(axis,forward*L)
  axis.set(-axis.z,0,axis.x).normalize()
  eye.addScaledVector(axis,side*across*L)
  eye.y+=up*L
  this.frame=2*tan(camera.fov*PI/360)*min(camera.aspect/width,1/height)/L
  this.zoom=this.frame*eye.distanceTo(target)
  return this
 }
 confine(){
  const {eye:p,target}=this
  // The white by the entrance passes the ruin pillars. Their shafts
  // aren't in the height field. Shorten the dolly before a pillar can
  // cross the view and compensate with the lens, keeping the same aim.
  if(!this.mega&&this.bed?.columns){
   const range=p.distanceTo(target)
   let limit=Infinity
   for(const c of this.bed.columns){
    if(c.hi<3)continue
    const d=hypot(c.x-target.x,c.z-target.z,max(0,target.y-c.hi))
    limit=min(limit,d-c.r-.24)
   }
   if(range>limit-.52){
    const clear=-above(-range,-limit,.52)
    p.lerp(target,min(.64,1-clear/range))
   }
  }
  // The white sharks cross directly over the arched roof. A parabola
  // tangent to its crown also gives a smooth approach over the rail.
  const s=R*atan2(-p.z,R-p.x),gap=hypot(p.x-R,p.z)-R
  const radius=2.76+expansion(s)
  const roof=floorY(s)+.96+radius+.26-gap*gap/(2*radius)
  const bed=(this.bed?.at(p.x,p.z)??-4.6)+.63
  p.y=above(p.y,max(-2.8,bed,roof),.48)
  p.y=-above(-p.y,-8.33,.72)
  this.zoom=max(.32,min(6,this.frame*p.distanceTo(target)))
 }
}
