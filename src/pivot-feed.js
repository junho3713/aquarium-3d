import {Vector3,Vector4} from 'three'
import {ease,pulse,wrap} from './brook-kit.js'

const {sin,cos,abs,max,min,PI}=Math
const period=25.4,contact=7.6
export const pivotLead=5.24
const nodAtContact=.285,turnAtContact=.039,leanAtContact=-.041

// Integrate through the slow part of the replay so a photo, a skipped
// frame and a live pass all arrive at the same mouth/prey contact.
function replayTime(delta){
 const distance=abs(delta),ramp=.76
 const edge=delta<0?1.63:1.27
 const u=min(1,max(0,(distance-edge)/ramp))
 return Math.sign(delta)*(.073*distance+.927*(ramp*u**3*(1-.5*u)+max(0,distance-edge-ramp)))
}

// The head rotates about the top of the trunk. The rocking motion
// belongs to the whole upper body. Neither rotation moves the grip.
export function headPose(time,phase,head,lean,watch=0,reach=0){
 const t=time+phase
 const nod=(.047*sin(1.13*t)+.024*cos(1.92*time+1.94*phase))*(1-watch)+watch*(-.068+(.068+nodAtContact)*reach)
 const yaw=(.128*sin(.73*t)+.05*sin(1.62*time+.57*phase))*(1-watch)+watch*turnAtContact
 const drift=(.033*sin(.828*t)+.011*sin(.52*time+phase*1.54))*(1-watch)+watch*leanAtContact
 head.set(cos(nod),sin(nod),cos(yaw),sin(yaw))
 lean.set(cos(drift),sin(drift),.018*(1-watch)*sin(.95*time+phase-1.02),watch)
}

// Work in unscaled local coordinates, just as the featured mesh does.
// Positive distance lies outside the rolled rim along the snout axis.
export function lip(out,head,lean,distance=0){
 const x=.178+.081+.898*distance,y=.697-.712-.442*distance
 const forward=x*head.x-y*head.y
 const a=forward*head.z-.081,b=x*head.y+y*head.x+.712
 return out.set(a*lean.x-b*lean.y,a*lean.y+b*lean.x,forward*head.w+lean.z)
}

export class PivotFeed{
 constructor(){
  this.replay=null
  this.offset=0
  this.time={value:0}
  this.head=new Vector4()
  this.lean=new Vector4()
  this.bite=new Vector4()
  this.food=new Vector3()
  this.yaw=PI
  this.pitch=this.kick=0
  this.last=NaN
  // Hold the prey above the projected strike point, independent of
  // the current skull angle until it enters the suction flow.
  this.head.set(cos(nodAtContact),sin(nodAtContact),cos(turnAtContact),sin(turnAtContact))
  this.lean.set(cos(leanAtContact),sin(leanAtContact),0,1)
  this.wait=lip(new Vector3(),this.head,this.lean,.034)
 }
 cue(t,paused){this.replay=t+(paused?.32:pivotLead)}
 snapshot(t){
  return this.replay==null?{phase:t+this.offset}:{strike:t-this.replay}
 }
 restore(t,frame){
  if(Number.isFinite(frame?.strike)&&abs(frame.strike)<1e9)this.replay=t-frame.strike
  else if(Number.isFinite(frame?.phase)&&abs(frame.phase)<1e9){
   this.offset=frame.phase-t
   this.replay=null
  }
 }
 sample(t){
  const time=this.replay==null?t+this.offset:contact+replayTime(t-this.replay)
  if(time===this.last)return this
  this.last=this.time.value=time
  const u=this.age=wrap(time-contact+period*.5,period)-period*.5
  const watch=pulse(-2.79,-.37,.31,1.68,u)
  const pivot=pulse(-.093,-.014,.042,.41,u)
  this.detail=pulse(-2.46,-.38,.35,1.86,u)
  headPose(time,.37,this.head,this.lean,watch,pivot)
  // The lips open first. The throat widens, then the gill covers
  // follow as the head settles back from the upward flick.
  this.bite.set(pulse(-.066,-.01,.029,.085,u),pulse(-.048,.011,.068,.178,u),
   pulse(-.021,.064,.131,.346,u),pivot)
  this.size=.021*pulse(-6.87,-6.26,.012,.034,u)
  if(!this.size)return this
  const enter=ease(-5.82,-1.74,u)
  const pause=ease(-1.88,-.15,u)
  const dart=pulse(-3.14,-2.97,-2.95,-2.55,u)
  this.kick=.78*dart+.92*pulse(-.104,-.055,-.023,.017,u)
  const approach=1-pause
  this.food.copy(this.wait)
  this.food.x+=approach*(.036+.283*(1-enter)+.014*cos(5.1*u)-.044*dart)
  this.food.y+=approach*(.037-.146*(1-enter)+.022*sin(3.19*u)+.043*dart)
  this.food.z+=approach*(.096*(1-enter)-.024*cos(2.1*u))
  const pull=ease(-.042,0,u)
  if(pull>0){
   const depth=u<0?.034*(1-ease(-.039,0,u)):-.026*ease(0,.024,u)
   const toward=lip(this.food,this.head,this.lean,depth)
   if(u<0)toward.lerp(this.wait,1-pull)
  }
  this.yaw=PI+.21+.27*sin(3.34*u)*(1-pull)
  this.pitch=.14+.23*sin(3.1*u)*(1-pull)-.29*dart
  return this
 }
 // Keep the eye, the length of the snout and the drifting prey together
 // without chasing the very fast rotation or the copepod's last kick.
 frame(out,fixed=false){
  const d=fixed?0:this.detail
  return out.set(.057+.026*d,.743+.031*d,.024)
 }
 zoom(range,fov,aspect,fixed=false){
  const d=fixed?0:this.detail
  const width=.148-.052*d,height=.123-.052*d
  return min(16,2*Math.tan(fov*PI/360)*range*min(1/height,aspect/width))
 }
}
