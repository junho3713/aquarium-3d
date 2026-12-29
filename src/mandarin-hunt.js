import {Euler,Quaternion,Vector3} from 'three'

// Metres in a frame attached to the outcrop. The substrate and all of
// the live prey sample the same gently undulating surface.
const {PI,sin,cos,tanh,abs,atan2,hypot,max,min,exp}=Math
const ease=x=>x<=0?0:x>=1?1:x*x*(3-2*x)
const mix=(a,b,f)=>a+(b-a)*f
const angle=x=>atan2(sin(x),cos(x))
const dt=1/120
export const mandarinSize=.07
export const feedInterval=7
export function ledgeHeight(x,z){
 return .0011*sin(63*x+19*z)*cos(42*z-11*x)+.00054*sin(141*z+57*x)+.00023*cos(199*x-86*z)
}

// The small benthic copepods keep moving whether or not one is being
// pursued. Eaten animals stop rendering. Replacements climb out from
// below the rock on their own clocks and away from the fish's mouth.
function emerge(f,m,initial=false){
 const rand=f.random
 let x,z
 for(let i=0;i<8;i++){
  x=.194*(rand()-.5);z=.081*(rand()-.5)
  if(hypot(f.position.x-x,f.position.z-z)>.051)break
 }
 m.x=x;m.z=z;m.phase=rand()*PI*2;m.rate=1.17+rand()*1.47
 m.length=.0023+rand()*.0017
 m.born=f.time-(initial?3:0);m.hiddenUntil=0
 m.fed=false;m.live=true
}
function drift(f,m){
 if(!m.live){
  if(m.fed||m.hiddenUntil>f.time)return
  emerge(f,m)
 }
 const t=f.time-m.born,u=m.phase+m.rate*t
 const dart=ease(.5+.72*sin(.69*u+.6))
 m.pos.x=m.x+.0026*sin(u)+.0013*cos(2.44*u)+.0031*dart
 m.pos.z=m.z+.0032*cos(u*.81)+.00165*sin(u*2.09)
 const land=ledgeHeight(m.pos.x,m.pos.z)
 m.pos.y=land+.00137+.0011*dart+.00066*sin(u+.7)
 if(m.fed){
  m.pos.y+=.054*(1-ease(t/1.41))
  m.size=ease(t/.14)*(1-ease((t-12)/1.2))
  if(t>13.2&&m!==f.target)m.live=false
 }else{
  m.pos.y-=.0045*(1-ease(t/.83))
  m.size=ease(t/.54)
 }
 m.yaw=m.phase+.4*u+sin(u)
}

function pose(f){
 f.rotation.setFromEuler(f.euler.set(f.roll,f.yaw,f.pitch,'YZX'))
 // Endpoints of the same lip extension as the vertex shader.
 f.mouth.set(.499+.036*f.open,-.032-.021*f.open,0)
 f.mouth.multiplyScalar(mandarinSize).applyQuaternion(f.rotation).add(f.position)
}

function select(f,offered=false){
 const {position:p}=f
 let best=-Infinity,target=null
 for(const m of f.prey){
  if(!m.live||m.size<.99||m.fed&&f.time-m.born>9)continue
  if(offered&&m.born<f.lastDrop)continue
  const dx=m.pos.x-p.x,dz=m.pos.z-p.z,r=hypot(dx,dz)
  if(r<.045)continue
  const forward=(cos(f.yaw)*dx-sin(f.yaw)*dz)/r
  if(offered&&forward<.25)continue
  const score=(m.fed?5:0)+forward*.83-abs(r-.086)*7+f.random()*.73
  if(score>best){best=score;target=m}
 }
 if(!target)return
 f.target=target
 f.state='seek'
 f.since=f.time
 f.speedGoal=.042+.018*f.random()
}

// Approach along a banking arc, braking one snout length short. Only
// a near, aligned target can trigger a strike. Never rotate on the spot.
function seek(f){
 const {target:m,position:p}=f
 const dx=m.pos.x-p.x,dz=m.pos.z-p.z,r=hypot(dx,dz)
 const error=angle(atan2(-dz,dx)-f.yaw)
 const turn=1.79*tanh(error*4.3)
 f.turn+=(turn-f.turn)*(1-exp(-dt*12))
 f.yaw+=f.turn*dt
 const cruising=mix(f.speedGoal,.023,ease(abs(error)/1.14))
 const falling=m.fed&&m.pos.y>.006
 const target=mix(falling?.001:.008,cruising,max(ease((r-(falling?.049:.04))/.029),ease(abs(error)/.6)))
 f.speed+=(target-f.speed)*(1-exp(-dt*12))
 p.x+=f.speed*cos(f.yaw)*dt
 p.z-=f.speed*sin(f.yaw)*dt
 const h=ledgeHeight(p.x,p.z)+.023+.007*ease((r-.04)/.032)
 p.y+=(h-p.y)*(1-exp(-dt*4.3))
 f.pitch+=(-.09-.22*ease((.079-r)/.036)-f.pitch)*(1-exp(-dt*6))
 f.roll+=(-.126*f.turn-f.roll)*(1-exp(-dt*7.7))
 if(!m.live||f.time-f.since>5.4||r<.03){
  f.target=null;f.state='rest';f.since=f.time;f.wait=.47
 }else if(r<.0435&&abs(error)<.23&&m.pos.y<.006){
  f.state='strike';f.since=f.time
  f.from.copy(p);f.startYaw=f.yaw;f.startPitch=f.pitch;f.startRoll=f.roll
 }
}
function strike(f){
 const m=f.target,age=f.time-f.since
 const lean=ease(age/.415)
 const close=ease((age-.435)/.12)
 f.open=ease((age-.215)/.19)*(1-close)
 f.turn=0
 f.speed=.009+.037*sin(PI*ease((age-.26)/.168))
 const bearing=atan2(f.from.z-m.pos.z,m.pos.x-f.from.x)
 f.yaw=f.startYaw+angle(bearing-f.startYaw)*lean
 f.roll=f.startRoll*(1-lean)
 f.pitch=mix(f.startPitch,-.55,lean)
 pose(f)
 // Align the joint chain to this particular animal. Its measured
 // position stays independent up to actual contact, even during a dart.
 const lip=f.tip.set(.535,-.053,0).multiplyScalar(mandarinSize).applyQuaternion(f.rotation)
 const reach=f.aim.copy(m.pos).sub(lip)
 const weight=.37*lean+.63*ease((age-.26)/.155)
 f.position.lerpVectors(f.from,reach,weight)
 pose(f)
 if(!f.holding&&f.open>.97&&f.mouth.distanceTo(m.pos)<.001){
  f.holding=true
  f.catches++
  f.contact=f.mouth.distanceTo(m.pos)
  if(m.fed)f.handFed++
 }
 if(f.holding){
  m.pos.copy(f.mouth)
  m.size=1-close
 }
 if(age>=.555){
  if(f.holding){
   m.live=false;m.size=0
   m.hiddenUntil=f.time+8+f.random()*7
  }
  f.holding=false;f.open=0
  f.state='rest';f.since=f.time;f.wait=1.02+f.random()*1.6
  f.startPitch=f.pitch;f.from.copy(f.position);f.target=null
 }
}
function rest(f){
 const age=f.time-f.since
 const rise=ease(age/.58)
 f.turn*=exp(-dt*7)
 f.roll*=exp(-dt*8)
 f.speed*=exp(-dt*12)
 f.pitch+=(-.033+.041*sin(f.time*2.34)-f.pitch)*(1-exp(-dt*5.7))
 const y=ledgeHeight(f.position.x,f.position.z)+.018+.0011*sin(f.time*3)
 f.position.y+=(y-f.position.y)*(1-exp(-dt*4*rise))
 if(age>f.wait||age>.58&&f.time-f.lastDrop<1.5)select(f)
}
function tick(f){
 f.time+=dt
 for(const m of f.prey)drift(f,m)
 // React to a new offering only when it is in front of the animal.
 // Always finish a committed strike instead of snapping to a new target.
 if(f.notice&&f.time-f.lastDrop>.17){
  f.notice=false
  if(f.state==='seek'&&f.position.distanceTo(f.target.pos)>.06)select(f,true)
 }
 if(f.state==='seek')seek(f)
 else if(f.state==='strike')strike(f)
 else rest(f)
 pose(f)
 f.power+=(min(1.23,.14+f.speed*14+.149*abs(f.turn))-f.power)*(1-exp(-dt*7))
 f.phase+=dt*(1.3+5.1*f.power)
}

export class MandarinHunt{
 constructor(seed=3742){
  this.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  this.position=new Vector3(-.038,.023,.008)
  this.aim=new Vector3();this.mouth=new Vector3()
  this.tip=new Vector3();this.from=new Vector3()
  this.euler=new Euler();this.rotation=new Quaternion()
  this.time=this.accumulator=this.since=0
  this.yaw=.14;this.pitch=-.065
  this.roll=this.open=this.turn=this.speed=this.phase=0
  this.power=.28;this.wait=.81
  this.catches=this.handFed=0
  this.state='rest';this.target=null;this.holding=false
  this.last=null;this.lastDrop=-Infinity;this.notice=false
  this.prey=Array.from({length:15},(_,i)=>{
   const m={pos:new Vector3(),size:0,live:false,fed:true}
   if(i<9){emerge(this,m,true);drift(this,m)}
   return m
  })
  pose(this)
 }
 get cooldown(){return max(0,feedInterval+this.lastDrop-this.time)}
 get canFeed(){return !this.cooldown}
 feed(){
  if(!this.canFeed)return false
  const p=this.position
  const side=p.x>.035?-1:p.x<-.035?1:cos(this.yaw)>0?1:-1
  let i=0
  for(const m of this.prey){
   if(!m.fed||m.live)continue
   const rand=this.random
   m.live=true;m.phase=2*PI*rand();m.rate=1.39+rand()
   m.x=max(-.093,min(.093,p.x+side*(.056+.009*i)))
   m.z=max(-.042,min(.042,p.z+.013*(i-1)+.004*rand()))
   m.length=.0036+.00056*rand();m.born=this.time
   drift(this,m)
   if(++i===3)break
  }
  if(!i)return false
  this.lastDrop=this.time
  this.notice=true
  return true
 }
 advance(time){
  const delta=this.last==null?0:time-this.last
  this.last=time
  // Pauses, seeking other programmes or spending time in the annex
  // should never fast-forward a catch or build up missed frames.
  if(delta<=0||delta>.5)return
  this.accumulator+=delta
  while(this.accumulator+1e-9>=dt){
   tick(this)
   this.accumulator-=dt
  }
 }
}
