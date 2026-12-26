import {Vector3} from 'three'
import {R} from './course.js'
import {lensPath} from './lens-path.js'

const {cos,sin,hypot,PI,tan,exp,max,min}=Math
export const nestViews=['clown','anemone-shrimp']
export const shrimpLength=.023
const turn=PI*2
export function nestFrame(center){
 const radius=hypot(center.x-R,center.z)
 const glass=new Vector3((center.x-R)/radius,0,center.z/radius)
 const along=new Vector3(-glass.z,0,glass.x)
 const perch=center.clone().addScaledVector(glass,.27).addScaledVector(along,.14)
 perch.y+=.04
 const yaw=Math.atan2(glass.x,glass.z)
 return {center,glass,along,perch,yaw}
}
// Track the near-side adult, then draw back to reveal the other four.
// Time, along, up, hero weight, field width and height in metres.
const portrait=[
 [0,-.247,.495,.975,.35,.209],
 [4,.063,.466,.96,.258,.155],
 [7.8,.199,.487,.954,.267,.161],
 [12,.17,.61,.63,.662,.397],
 [16,.052,.749,.138,1.12,.687],
 [20,-.15,.747,.166,1.04,.659],
 [24,-.253,.648,.672,.659,.432]
]

export class NestLens{
 constructor(frame,shrimp,start,fixed=false){
  this.frame=frame
  this.shrimp=shrimp
  this.start=start
  this.period=shrimp?22:28
  this.fixed=fixed
  this.coords=new Float64Array(6)
  this.eye=new Vector3()
  this.target=new Vector3()
  this.rel=new Vector3()
 }
 age(t){
  return t-this.start-this.period*Math.floor((t-this.start)/this.period)
 }
 update(fish,time,camera){
  const {center,glass,along,perch}=this.frame
  const {eye,target}=this
  const age=this.fixed?0:this.age(time)
  let w,h
  if(this.shrimp){
   const a=turn*age/this.period
   const reveal=.5-.5*cos(a)
   const angle=.172+.344*sin(a-.51)
   target.copy(perch).addScaledVector(along,.0045-.0026*reveal)
   target.y+=.0072
   eye.copy(perch).addScaledVector(glass,.202*cos(angle)).addScaledVector(along,.202*sin(angle))
   eye.y+=.058+.034*reveal
   w=.048-.015*reveal;h=.031-.009*reveal
   this.aperture=.032
  }else{
   const [,x,y,q,width,height]=lensPath(portrait,age,this.coords,this.period)
   eye.copy(center).addScaledVector(glass,.543).addScaledVector(along,x)
   eye.y+=y
   target.copy(center).addScaledVector(glass,.05+.136*q)
   target.y+=.257
   target.lerp(fish.position,q)
   this.aperture=.006+.014*q
   w=width;h=height
  }
  const span=2*eye.distanceTo(target)*tan(camera.fov*PI/360)
  this.zoom=max(.32,min(13.3,span*min(camera.aspect/w,1/h)))
  return this
 }
 focus(fish){
  const {eye,target,rel,shrimp}=this
  if(shrimp)return eye.distanceTo(target)-.001
  const axis=rel.subVectors(target,eye).normalize()
  return Math.max(.04,axis.dot(fish.position)-axis.dot(eye)-.009)
 }
 confine(){
  const {center,glass,perch}=this.frame
  const {eye,rel,shrimp}=this
  const g=rel.subVectors(eye,center).dot(glass)
  if(g>.552)eye.addScaledVector(glass,.552+.016*(1-exp(-62.5*(g-.552)))-g)
  const floor=shrimp?perch.y+.034:center.y+.476
  if(eye.y<floor)eye.y=floor-.017*(1-exp((eye.y-floor)/.017))
 }
}
