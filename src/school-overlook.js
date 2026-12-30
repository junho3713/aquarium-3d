import {Vector3} from 'three'
import {R} from './course.js'
import {PassageFocus} from './overlook.js'
import {schoolOrbit,schoolCentre} from './tunnel-schools.js'

// Look out from the glass with the reef behind the fish. A tight
// orbit or a sudden reversal of a pilot fish
// must not rotate the visitor with the school.
export class SchoolFocus extends PassageFocus{
 constructor(school,subject,single,schoolTime){
  super(subject)
  this.school=school
  this.single=single
  this.schoolTime=schoolTime
  this.bearing=-Math.sign(school.x0)*Math.PI/2-school.s0/R
  this.sum=new Vector3()
  this.count=0
  if(single){
   // Even the smallest cardinalfish gets some water on all four sides.
   this.radius=Math.max(.132,school.members[0].len*1.38)
   this.cross=this.radius
  }else{
   // Fixed formation bounds in metres, independent of the live heading.
   // Orbit schools use a common seed ribbon, so their ribbon span does
   // not reflect their actual size. Pilots use physical offsets instead.
   const size=Math.max(...school.members.map(f=>f.len))
   this.radius=school.pilot?
    school.span*(school.pilot.silver?.96:.72)+.74*size:
    6.45*size
   this.cross=school.pilot?
    Math.max(this.radius*.78,Math.max(school.depth,school.height)*.72+.73*size):
    this.radius*.82
  }
  this.length=2*this.radius
 }
 sample(time){
  const {school,center}=this,clock=this.schoolTime(school,time)
  if(this.single)schoolOrbit(school,school.members[0],clock,center)
  else schoolCentre(school,clock,center,this.sum)
  this.count=0
  this.sum.set(0,0,0)
 }
 // Collision avoidance and the seabed can push a fish away from its
 // planned route. Record the actual centres from the placement pass.
 resolve(point){
  if(this.single&&this.count)return
  this.sum.add(point)
  this.count++
 }
 refine(){
  if(!this.count)return false
  this.center.copy(this.sum).multiplyScalar(1/this.count)
  return true
 }
 fit(aspect,elevation,turn){
  const yaw=turn*Math.PI/180
  this.angle=this.bearing+yaw
  const c=Math.cos(yaw),s=Math.sin(yaw)
  const wide=Math.hypot(c*this.radius,s*this.cross)
  const high=Math.hypot(c*this.cross,s*this.radius)
  return Math.max(wide/aspect,high)*(this.single?1:1.22)
 }
}
