import {Vector3} from 'three'
const {min,max,atan2,hypot,cos,sin,exp}=Math
const clamp=(v,limit)=>max(-limit,min(limit,v))

// Apply the visitor's orbit to the tracked camera in world space so that
// looking around a moving animal never drops the visitor back in the tunnel.
export class SubCamera{
 constructor(id,lens){
  this.id=id
  this.lens=lens
  this.offset=new Vector3()
  this.reset()
 }
 reset(){
  this.yaw=0
  this.pitch=0
  this.scale=1
 }
 orbit(dx,dy){
  // A camera following a sucker sits just below the host's gills.
  // Keep it on the water side of the belly even as the host banks.
  const tight=this.id==='remora'
  const shark=this.id==='white-close'||this.id==='mega-close'
  const whale=this.id==='whale-family'||this.id==='blue-close'
  const reef=this.id==='clown'||this.id==='anemone-shrimp'
  this.yaw=clamp(this.yaw+dx,tight?.34:shark?.27:whale?.32:reef?.46:.62)
  this.pitch=clamp(this.pitch+dy,tight?.157:shark?.18:whale?.214:reef?.285:.316)
 }
 magnify(ratio){
  this.scale=min(3.9,max(.68,this.scale*ratio))
 }
 snapshot(){
  return [this.yaw,this.pitch,this.scale]
 }
 restore(values){
  this.reset()
  if(Array.isArray(values)&&values.length===3&&values.every(Number.isFinite)){
   this.orbit(values[0],values[1])
   this.magnify(values[2])
  }
 }
 compose(){
  const {eye,target}=this.lens
  if(this.yaw!==0||this.pitch!==0){
   const v=this.offset.subVectors(eye,target)
   const radius=v.length(),a=atan2(v.x,v.z)+this.yaw
   const b=clamp(atan2(v.y,hypot(v.x,v.z))+this.pitch,1.32)
   eye.set(sin(a)*cos(b),sin(b),cos(a)*cos(b)).multiplyScalar(radius).add(target)
   if(eye.y>8.23)eye.y=8.23+.19*(1-exp(-(eye.y-8.23)/.19))
  }
  this.lens.confine?.()
  return min(14,max(.32,this.scale*this.lens.zoom))
 }
}
