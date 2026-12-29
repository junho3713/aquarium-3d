import {Quaternion,Vector3} from 'three'

const {PI,sin,cos}=Math
const up=new Vector3(0,1,0)
const smooth=x=>x<0?0:x>1?1:x*x*(3-2*x)
const interval=(t,start,end)=>smooth((t-start)/(end-start))
const mix=(a,b,k)=>a+(b-a)*k
export const gobySize=.08,pistolSize=.05
const actor=()=>({position:new Vector3(),rotation:new Quaternion(),stroke:new Vector3()})

// A pair on a shared sand terrace. The shrimp stays beside the fish
// and sweeps its long inner antenna along the flank. A tail warning
// travels to the shrimp before the fish backs into the same refuge.
export class BurrowPair{
 constructor(){
  this.watchman=actor()
  this.shrimp=actor()
  this.touch=new Vector3()
  this.anchor=new Vector3()
  this.tip=new Vector3()
  this.inverse=new Quaternion()
  this.contact=0
  this.time=0
  this.last=null
  this.alarm=-Infinity
  this.next=16.6
  this.visit=0
  this.sand=new Vector3()
  this.cycle=1.4
  this.pose()
 }
 get ready(){return this.time-this.alarm>6.75}
 get label(){
  const dt=this.time-this.alarm
  if(this.ready)return '경고 신호 보기'
  return dt<.95?'꼬리로 신호 보내기':dt<2.41?'굴속에 숨었어요':dt<4.38?'망둑이가 살펴봐요':'새우가 나와요'
 }
 warn(){
  if(!this.ready)return false
  this.alarm=this.time
  this.visit++
  this.next=this.time+26.7+5.8*sin(this.visit*1.938)
  return true
 }
 advance(t){
  const dt=this.last==null?0:t-this.last
  this.last=t
  if(dt<=0||dt>.5)return
  this.time+=dt
  if(this.time>=this.next)this.warn()
  if(this.ready)this.cycle+=dt*(1+.13*sin(.719*this.time)+.088*sin(1.39*this.time))
  this.pose()
 }
 pose(){
  const t=this.time,w=t-this.alarm
  const {watchman:f,shrimp:s}=this
  const warning=w<.63?sin(20.1*w)*sin(PI*w/.63):0
  const retreat=interval(w,.32,.878)-interval(w,2.41,4.36)
  const shelter=interval(w,.154,.612)-interval(w,3.96,6.52)
  const peek=interval(w,1.56,2.28)*(1-interval(w,2.43,3.73))
  const a=this.cycle*.939+.235*sin(.521*this.cycle)
  const push=.5-.5*cos(a)
  const wave=.5+.5*sin(.317*this.cycle)
  const guard=sin(this.cycle*.57)
  const yaw=-.121+.094*sin(.76*t)+.041*sin(2.31*t)
  const gy=mix(yaw,.021,retreat)
  f.position.set(mix(.021+.0061*guard,-.099,retreat)+.016*peek,
   .117*gobySize+.00021*(1+sin(3*t)),mix(-.0127,-.0139,retreat))
  f.rotation.setFromAxisAngle(up,gy)
  f.stroke.set(t,Math.min(1,2.37*retreat*(1-retreat)+.038*(1+guard)),warning)
  // Move through the sand, never across the fish's path. The pincers
  // reach the outer edge of each spoil pile as forward travel slows.
  const radius=.014+.0066*wave
  const working=-.028+radius*push
  const sy=mix(.015+.161*sin(.529*t)+.059*cos(1.67*t),-.028,shelter)
  s.position.set(mix(working,-.086,shelter),.135*pistolSize,.0129+.0021*sin(.6*t))
  s.rotation.setFromAxisAngle(up,sy)
  const dig=interval(push,.11,.61)*(1-interval(push,.926,1))*(1-shelter)
  const stride=Math.min(1,.15+.61*Math.abs(sin(a))+3.7*shelter*(1-shelter))
  s.stroke.set(t,stride,dig)
  this.push=push
  this.shadow=w<=2.13?interval(w,0,.25)*(1-interval(w,.79,2.13)):0
  this.hide=retreat
  this.withdraw=shelter
  this.sand.set(.51+.075*dig,-.129,.07).multiplyScalar(pistolSize)
   .applyQuaternion(s.rotation).add(s.position)
  // Disengage as the shrimp vanishes. Never stretch its antenna all
  // the way across the ledge while only one partner is inside.
  this.anchor.set(-.095,0,.049).multiplyScalar(gobySize)
   .applyQuaternion(f.rotation).add(f.position)
  this.inverse.copy(s.rotation).invert()
  this.tip.copy(this.anchor).sub(s.position).applyQuaternion(this.inverse).divideScalar(pistolSize)
  this.contact=1-interval(w,.115,.326)+interval(w,6.05,6.54)
  const reach=this.tip.length()
  this.contact*=1-interval(reach,1.17,1.37)
  this.touch.set(.78,.104+.076*sin(3*t),-.27).lerp(this.tip,this.contact)
 }
}
