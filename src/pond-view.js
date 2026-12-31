import {MathUtils,Vector3} from 'three'

// Read the fish after the tank has moved. Each animal has its own route,
// feeding detours and small reactions to its neighbours and the glass.
export class PondView{
 constructor(fish,index=0){
  this.fish=fish
  this.index=Number.isInteger(index)&&fish[index]?index:0
  this.center=new Vector3()
  this.from=new Vector3()
  this.duration=0
  this.reset()
  this.sample(0)
 }
 get subject(){return this.fish[this.index]}
 reset(){
  this.dx=this.dz=0
 }
 next(time,still){
  this.from.copy(this.center)
  this.previous=this.length
  this.index=(this.index+1)%this.fish.length
  this.start=time
  this.distance=this.from.distanceTo(this.subject.o.position)
  this.duration=still?0:Math.min(2.35,.62+.3*this.distance)
  this.reset()
  this.sample(time)
 }
 sample(time){
  const {o,length}=this.subject
  this.center.copy(o.position)
  this.length=length
  if(!this.duration)return
  const u=MathUtils.smoothstep(time,this.start,this.start+this.duration)
  if(u>=1){this.duration=0;return}
  this.center.lerpVectors(this.from,o.position,u)
  // Pull back briefly on long crossings. The view stays aligned with
  // the pond instead of turning with every beat of a fish's tail.
  this.length=MathUtils.lerp(this.previous,length,u)+u*(1-u)*this.distance*.69
 }
}
