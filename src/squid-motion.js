import {Vector3,DynamicDrawUsage} from 'three'
import {R} from './course.js'

const {sin,cos,PI,abs,max,min}=Math
const ease=u=>u<=0?0:u>=1?1:u*u*(3-2*u)
const omega=2*PI/3.45
const cycle=t=>omega*t+.23*sin(.46*t)-1.48
// Offset the clock, never teleport the animal. Its derivative stays
// positive: jet, coast, refill. The head leads the mantle contraction.
export function jetTime(t){
 const a=cycle(t)-.67
 return t+(.62*sin(a)+.072*sin(2*a))/omega
}
// Rise into the light before the mantle reaches the eastern buttress.
// Let the arms clear it on the glide, then sink along the open wall.
// The jet clock drives all three axes together, including on a seek.
export function squidRoute(t){
 const time=jetTime(t),a=-.37+.088*time+.18*sin(.055*time-.37)
 const arc=190+(10.6+.94*sin(.039*time+190))*sin(a)+1.17*sin(.071*time+190)
 const radius=R+7.27+4.05*(1-cos(a))+.67*sin(.081*time+76)
 const shelf=.5+.5*cos(a-.24)
 const y=4.05+2.99*cos(a-2.05)+.98*shelf**6+.16*sin(1.87*a-.37)+.18*sin(.135*time+190)
 return new Vector3(R-radius*cos(arc/R),y,-radius*sin(arc/R))
}
export function stroke(t){
 const a=cycle(t)
 const power=.72+.28*(.5+.5*cos(.48*t))
 const pull=power*(.5+.5*cos(a))**2
 const squeeze=power*(.5+.5*cos(a-.49))**2
 return {a,pull,squeeze}
}

const root=.221,span=.73,count=40
// One axial curve carries the eight arms and two clubs. Follow the previous
// heading through turns, integrating unit tangents to preserve their length.
export class SquidPose {
 constructor(geometry){
  this.geo=geometry
  this.rest=geometry.attributes.position.clone()
  geometry.setAttribute('rest',this.rest)
  geometry.attributes.position.setUsage(DynamicDrawUsage)
  geometry.attributes.normal.setUsage(DynamicDrawUsage)
  geometry.computeBoundingSphere()
  geometry.boundingSphere.radius+=.12
  this.axis=Array.from({length:count+1},()=>new Vector3())
  this.line=this.axis.map(()=>new Vector3())
  this.point=new Vector3()
  this.time=NaN
  this.meshTime=NaN
 }
 // Offscreen animals still supply live collision probes. The caller can
 // postpone vertex work until the final camera and body poses are known.
 update(time,route,orientation,write=true){
  if(this.time===time){
   if(write)this.commit()
   return
  }
  this.time=time
  const {a,pull,squeeze}=stroke(time)
  this.phase=a
  this.pull=.019*pull-.004
  this.girth=1.045-.211*squeeze
  this.tip=.007*squeeze
  this.spread=1.16-.52*squeeze
  const inv=orientation.clone().invert()
  const recent=route(time).sub(route(time-2.65)).normalize().applyQuaternion(inv)
  const earlier=route(time-2.65).sub(route(time-6.1)).normalize().applyQuaternion(inv)
  const dx=span/count
  this.line[0].set(root+this.pull,0,0)
  this.axis[0].set(1,0,0)
  for(let k=1;k<=count;k++){
   const u=k/count,lag=ease(u/.85)
   const axis=this.axis[k].lerpVectors(recent,earlier,lag)
   axis.y=axis.y*u+.091*u*sin(a-6.9*u)
   axis.z=axis.z*u+.077*u*cos(.81*a-7.4*u)
   axis.x=1+(axis.x-1)*u
   axis.normalize()
   this.line[k].addVectors(axis,this.axis[k-1]).setLength(-dx).add(this.line[k-1])
  }
  if(write)this.commit()
 }
 commit(){
  if(this.meshTime===this.time||!Number.isFinite(this.time))return
  const pos=this.geo.attributes.position
  for(let i=0;i<pos.count;i++){
   const q=this.deform(this.point,this.rest.getX(i),this.rest.getY(i),this.rest.getZ(i))
   pos.setXYZ(i,q.x,q.y,q.z)
  }
  pos.needsUpdate=true
  this.geo.computeVertexNormals()
  this.meshTime=this.time
 }
 // Called both for render vertices and SwimSpace body probes.
 deform(out,x,y,z){
  if(x>=root){
   // Keep both eyeballs rigid. Only the neck telescopes under the collar.
   const head=1-ease((x-.273)/.045)
   const mantle=ease((x-.283)/.04)*(1-ease((x-.414)/.081))
   const r=1+(this.girth-1)*mantle
   const fin=ease((abs(z)-.019)/.046)*ease((x-.383)/.054)
   const wave=fin*.016*sin(this.phase*1.69-31*(.5-x)-abs(z)*8)
   return out.set(x+this.pull*head+this.tip*ease((x-.305)/.195),y*r+wave,z*r)
  }
  const u=min(1,(root-x)/span),k=min(count-1,Math.floor(count*u)),f=u*count-k
  const n=this.axis[k],m=this.axis[k+1]
  const ramp=ease(u*3.5)
  const r=1+ramp*(this.spread-1+.118*sin(this.phase-9*u+z*44))
  const Y=y*r+.011*ramp*sin(this.phase*1.12-10*u+z*41)
  const Z=z*r+.012*ramp*cos(this.phase*.83-12*u+y*38)
  out.lerpVectors(this.line[k],this.line[k+1],f)
  out.x-=Y*(n.y+f*(m.y-n.y))+Z*(n.z+f*(m.z-n.z))
  out.y+=Y
  out.z+=Z
  return out
 }
}
