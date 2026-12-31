import {Vector3} from 'three'
import {R,floorY} from './course.js'

const {PI,cos,sin,tan,min,atan2,hypot,exp}=Math

export class TurtleLens{
 constructor(start,fixed=false){
  this.start=start
  this.fixed=fixed
  this.period=32
  this.eye=new Vector3()
  this.target=new Vector3()
 }
 age(time){
  const dt=time-this.start
  return dt-this.period*Math.floor(dt/this.period)
 }
 update(o,time,camera){
  const {eye,target}=this,L=o.scale.x
  // The YZX pose already smooths the turns. Follow only its heading so
  // the horizon stays level as the inside flipper brakes on each bend.
  const phase=this.fixed?0:2*PI*this.age(time)/this.period
  const azimuth=o.rotation.y+.25+.045*sin(phase)
  const elevation=.46+.018*sin(phase)
  const range=2.08*L
  target.set(-.025*cos(o.rotation.y),.005,.025*sin(o.rotation.y))
   .multiplyScalar(L).add(o.position)
  eye.set(sin(azimuth)*cos(elevation),sin(elevation),cos(azimuth)*cos(elevation))
   .multiplyScalar(range).add(target)
  // Leave space for the near paddle at the bottom of a power stroke.
  this.frame=2*tan(camera.fov*PI/360)*min(camera.aspect/1.26,1/1.21)/L
  this.zoom=this.frame*range
  return this
 }
 confine(){
  // At the low end of a manual orbit, ease over a parabola enclosing
  // the ribs. Account for the change of range in the field of view.
  const {eye,target}=this
  const s=R*atan2(-eye.z,R-eye.x),gap=R-hypot(R-eye.x,eye.z)
  const roof=floorY(s)+.96+2.93-gap*gap/5.86
  if(eye.y<roof+.24)eye.y=roof+.24*exp((eye.y-roof-.24)/.24)
  this.zoom=this.frame*eye.distanceTo(target)
 }
}
