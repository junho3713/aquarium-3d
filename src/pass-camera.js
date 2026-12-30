import {Vector3} from 'three'
import {R,first,step,walkHalfWidth,openStation} from './course.js'
const {atan2,hypot,min,max,cos,sin,exp,tan,PI}=Math
const arc=a=>atan2(sin(a),cos(a))
const clamp=(lo,hi,x)=>max(lo,min(hi,x))
const blend=t=>t*t*(3-2*t)
const discX=[1.06,.23,-.44,-2.36,-.44,.23,.04],discZ=[0,1.36,1.78,0,-1.78,-1.36,0]
// Widen the horizontal field on phones, bounding the vertical stretch
// on very tall screens. Landscape stays at the walking zoom.
export const whaleZoomFloor=aspect=>clamp(.43,1,1.12*aspect-.12)

// Pick a single pane a few seconds ahead, near the relevant side of
// the tunnel. Looking from the middle of the path lets the steel ribs
// pass across the animal's face before it completes the turn.
export function passWindow(route,time,length,aspect){
 const focus=route(time+3.4)
 const axis=route(time+3.65).sub(route(time+3.15)).normalize()
 focus.addScaledVector(axis,length*(.10+.16*clamp(0,1,1.37-aspect)))
 const a=R*atan2(-focus.z,R-focus.x)
 const mid=first+(Math.floor((a-first)/step)+.5)*step
 const station=openStation(mid)
 const outside=hypot(R-focus.x,focus.z)>R
 const offset=(outside?-1:1)*min(2.68,walkHalfWidth(station)-.17)
 return {station,offset}
}

// Stand at one pane, following the visible animal rather than sliding
// the whole background along the tunnel. At the end the gaze eases to
// rest and the animal carries on. Touch, zoom or walk to take over.
export class PassCamera{
 constructor(start,disc=false,whale=false){
  this.start=start
  this.disc=disc
  this.whale=whale
  this.point=new Vector3()
  this.relative=new Vector3()
  this.freeLens=false
  this.last=null
  this.resuming=false
 }
 // Time keeps running on the deck. Start a new pass at the pane the
 // animal is approaching now, keeping any manual zoom on the visitor lens.
 resume(info,time,aspect){
  this.start=time
  this.last=null
  this.zoom=undefined
  this.done=false
  this.resuming=true
  return passWindow(info.route,time,info.length,aspect)
 }
 update(info,eye,time,fov,aspect){
  const {o,length}=info
  const {point:q,relative}=this
  const course=o.userData.course
  relative.subVectors(o.position,eye)
  const centreAz=atan2(-relative.x,-relative.z)
  const narrow=this.whale?blend(clamp(0,1,(1-aspect)*6)):0
  const span=.48+.02*narrow
  let left=0,right=0,bottom=2,top=-2,headAngle=0
  for(let j=0;j<(narrow?9:7);j++){
   if(!this.disc){
    // The outside fluke can project well past the tip of the spine
    // when the animal banks around the far side of the pane.
    if(j>6)q.set(-span,0,(j===7?.166:-.166)*narrow)
    else q.set(span-j*(span/3),0,0)
    if(course)course.deform(q)
   }else{
    // The disc is much wider than the head, and only the whip tail
    // reaches all the way to the back of the geometry.
    q.set(discX[j],0,discZ[j])
   }
   q.multiply(o.scale).applyQuaternion(o.quaternion).add(relative)
   const az=arc(atan2(-q.x,-q.z)-centreAz),el=atan2(q.y,hypot(q.x,q.z))
   if(j===0)headAngle=az
   left=min(left,az);right=max(right,az)
   bottom=min(bottom,el);top=max(top,el)
  }
  const halfAngle=atan2(length*(this.disc?.263:.162),relative.length())
  const halfV=(top-bottom)/2+halfAngle
  const halfH=max(halfAngle*1.73,(right-left)/2)
  const lens=tan(fov*PI/360)
  const fit=lens*min(.79*aspect/tan(halfH),.704/tan(halfV))
  // The ray can be five body widths beyond the nearest tunnel pane.
  // Follow the apparent span so its feeding lobes remain legible there.
  const desired=clamp(this.whale?whaleZoomFloor(aspect):1,this.disc?7.68:3.1,fit)
  const bias=.066+(this.disc?.19:.46)*clamp(0,1,(1.12-aspect)*1.41)
  // On a phone a tightly curling whale can project both head and
  // tail onto one edge. Preserve the shoulder as a visual anchor.
  const field=Math.atan(lens*aspect/(this.zoom??desired)),room=field*.71
  const centre=.5*(left+right),lead=headAngle-centre
  // A broadside pass gets the whole pane. Once the body outgrows
  // the lens, let the flukes slip out before losing the face.
  let aim=centre*(1-bias)+headAngle*bias
  if(narrow){
   const follow=headAngle-clamp(-field*.83,field*.83,lead*.955)
   aim+=(follow-aim)*narrow
  }
  const yaw=centreAz+clamp(-room,room,aim)
  const pitch=.5*(top+bottom)
  const dt=clamp(0,.062,time-this.last)
  const age=time-this.start
  if(this.last===null){
   this.yaw=yaw
   this.pitch=pitch
   this.zoom=desired
  }else{
   const gain=blend(clamp(0,1,(14-age)/3.5))
   const eased=1-exp(-dt*6.65)
   this.yaw+=gain*clamp(-.179*dt,.179*dt,arc(yaw-this.yaw)*eased)
   this.pitch+=gain*clamp(-.117*dt,.117*dt,(pitch-this.pitch)*eased)
   const speed=this.disc?max(.204,.081*this.zoom):.204
   this.zoom+=gain*clamp(-speed*dt,speed*dt,(desired-this.zoom)*dt*.92)
  }
  this.reframe=this.resuming&&!this.freeLens
  this.resuming=false
  this.last=time
  this.done=age>=14
  return this
 }
}
