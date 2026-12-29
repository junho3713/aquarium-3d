import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3,Object3D} from 'three'
import {reefResident} from '../src/reef-giants.js'
import {emperorPane} from '../src/emperor-window.js'
import {SwimSpace,smallBody} from '../src/swim-space.js'
import {reefPilot,advancePilot,pilotPoint,joinPilot} from '../src/reef-behavior.js'

const species=['giant-grouper','napoleon','bannerfish','eel-catfish','sardine']
const create=(kind,seed=23451)=>reefPilot(kind,42,-5.8,2,seed)

test('one decision history per resident or shoal, independent of redraws and frame rate',()=>{
 const out=new Vector3()
 for(const kind of species){
  const low=create(kind),high=create(kind),other=create(kind,827)
  let divergence=0
  for(let i=1;i<=72*60;i++){
   const t=i/60
   advancePilot(high,t)
   pilotPoint(high,t+.099,out)
   pilotPoint(high,t-.045,out)
   advancePilot(high,t)
   if(i%3)continue
   advancePilot(low,t)
   advancePilot(other,t)
   assert.equal(high.action,low.action)
   assert.ok(high.p.equals(low.p)&&high.goal.equals(low.goal))
   divergence=Math.max(divergence,low.p.distanceTo(other.p))
  }
  assert.ok(divergence>1,kind)
  const before=pilotPoint(low,72,out).clone(),decisions=low.frame
  advancePilot(low,3672)
  assert.equal(low.frame,decisions)
  assert.ok(pilotPoint(low,3672,out).distanceTo(before)<1e-8)
  advancePilot(low,0)
  assert.ok(low.p.equals(create(kind).p))
 }
})

test('bounded changes of heading, depth and thrust over different visits',()=>{
 for(const kind of species){
  for(const seed of [37,2273,6151324]){
   const a=create(kind,seed),actions=new Set()
   const {width,depth,rise}=a.profile
   let highest=-Infinity,lowest=Infinity,near=Infinity,far=-Infinity,rests=0
   for(let i=1;i<=180*24;i++){
    const yaw=a.yaw
    advancePilot(a,i/24)
    actions.add(a.action)
    const {x,y,z}=a.p
    assert.ok(Math.abs(x)<width&&Math.abs(z)<depth&&Math.abs(y)<rise,kind)
    // The arc cannot rotate in place. Link even a slow turn to translation.
    assert.ok(Math.abs(a.yaw-yaw)<=a.speed/(24*a.radius)+1e-9)
    if(a.speed<.018)rests++
    highest=Math.max(highest,y)
    lowest=Math.min(lowest,y)
    far=Math.max(far,z)
    near=Math.min(near,z)
   }
   assert.ok(highest-lowest>rise*.85&&far-near>depth,kind)
   assert.equal(rests===0,kind==='sardine')
   assert.ok(actions.has(kind==='sardine'?'glide':kind==='giant-grouper'?'shelter':'forage'))
  }
 }
})

test('a passing shark interrupts a rest or a cruise and the shoal regroups',()=>{
 for(const kind of species){
  const fish=create(kind),control=create(kind)
  let i=0
  if(!fish.silver){
   do{
    i++
    advancePilot(fish,i/24)
    advancePilot(control,i/24)
   }while(fish.action!=='rest'&&i<40*24)
   assert.equal(fish.action,'rest')
  }
  const o={visible:true,scale:{x:5},position:pilotPoint(fish,i/24,new Vector3())}
  o.position.y+=1
  const shark={predator:true,axis:new Vector3(0,0,1),radius:2,o}
  const context={obstacles:[shark]}
  for(let k=0;k<5;k++){
   i++
   advancePilot(fish,i/24,context)
   advancePilot(control,i/24)
  }
  assert.equal(fish.action,'flee')
  assert.notEqual(control.action,'flee')
  assert.ok(fish.pace>control.pace)
  o.visible=false
  let widest=0
  for(let k=0;k<8*24;k++){
   advancePilot(fish,(++i)/24,context)
   widest=Math.max(widest,fish.spread)
  }
  assert.notEqual(fish.action,'flee')
  assert.ok(widest>1.1&&fish.spread<1.1)
 }
})

test('a predator opens the shoal without kicking the outer members sideways',()=>{
 for(const hz of [30,60,120])for(const kind of ['bannerfish','eel-catfish','sardine']){
  // Same lag and lateral position isolate the formation's opening from
  // the leader's acceleration, bank and independent vertical movement.
  const g={kind,s0:42,x0:-5.8,y0:2,span:1.6,
   members:[1,-1].map(i=>({u:0,x:0,y:i*.5,phase:1}))}
  joinPilot(g,634)
  const a=g.pilot,p=new Vector3(),q=new Vector3()
  const o={visible:true,scale:{x:5},position:pilotPoint(a,0,new Vector3())}
  const world={obstacles:[{o,predator:true,axis:new Vector3(0,0,1),radius:2}]}
  const span=t=>pilotPoint(a,t,p,g.members[0]).y-pilotPoint(a,t,q,g.members[1]).y
  const initial=span(0)
  let last=initial,velocity=0,peak=initial
  for(let i=1;i<=10*hz;i++){
   const t=i/hz
   o.visible=t<.5
   advancePilot(a,t,world)
   const gap=span(t),speed=(gap-last)*hz
   assert.ok(Math.abs(speed-velocity)*hz<2,kind+' at '+hz+' Hz')
   peak=Math.max(peak,gap)
   velocity=speed;last=gap
  }
  assert.ok(peak>initial*1.18&&last<initial*1.1)
  advancePilot(a,0)
  assert.equal(a.spreadRate,0)
 }
})

test('the near pane attracts resting reef species only on the visitor side',()=>{
 for(const kind of species){
  const left=create(kind),right=create(kind)
  const world={station:42,offset:-1.6,eye:1.63}
  let visits=0
  for(let i=1;i<1500;i++){
   advancePilot(left,i*.125,world)
   advancePilot(right,i*.125,{...world,offset:1.6})
   if(left.action==='inspect'){
    visits++
    assert.ok(left.goal.z<0)
   }
   assert.notEqual(right.action,'inspect')
  }
  assert.equal(visits>0,kind!=='sardine')
 }
})

test('the delay lengthens a sardine school in either direction without collapsing it',()=>{
 let directions=new Set()
 for(let seed=4;seed<36;seed++){
  const g={kind:'sardine',s0:42,x0:-6.34,y0:1.37,span:1.52,
   members:[-1,1].map(i=>({u:i*1.45,x:0,y:0,phase:0}))}
  joinPilot(g,seed*137)
  const [tail,head]=g.members
  assert.ok(tail.lag>head.lag+1.9)
  const forward=Math.sign(Math.cos(g.pilot.yaw))
  directions.add(forward)
  const now=f=>pilotPoint(g.pilot,0,new Vector3(),f)
  const along=now(head).sub(now(tail)).dot(new Vector3(Math.sin(.84),0,-Math.cos(.84)))
  assert.ok(along*forward>1.6)
 }
 assert.equal(directions.size,2)
})

test('a tangent on the newest frame never samples overwritten trail data',()=>{
 const p=new Vector3(),q=new Vector3(),r=new Vector3()
 for(const kind of species){
  const a=create(kind)
  for(let i=0;i<24*40;i++){
   const t=i/24
   advancePilot(a,t)
   pilotPoint(a,t,p)
   pilotPoint(a,t+.02,q)
   pilotPoint(a,t-.02,r)
   assert.ok(p.distanceTo(q)<.031,kind)
   assert.ok(q.add(r).addScaledVector(p,-2).length()<.005,kind)
  }
 }
})

test('residents anticipate a sloping reef and never reverse a stroke when resting',()=>{
 for(const id of ['giant-grouper','napoleon']){
  const {station,length,route,pilot}=reefResident(id,58121)
  const {x,z}=route(0)
  // The footprint can straddle the bank while the centre is still clear.
  const ledge=(a,b)=>.38+.68*(x-a)-.38*(b-z)
  const bed={at:ledge,sand:-6,columns:[]}
  const space=new SwimSpace(bed,50,.86,2.74,8.75,true)
  const fish=smallBody(length,.253),o=new Object3D()
  fish.resident=true
  let wasResting=false,backInMotion=false,beat=-1
  const world={bed,station,offset:0,eye:1.58}
  for(let frame=0;frame<=3600;frame++){
   const t=frame/60
   advancePilot(pilot,t,world)
   const p=route(t),dir=route(t+.045).sub(route(t-.045)).normalize()
   o.position.copy(p)
   o.rotation.set(0,Math.atan2(-dir.z,dir.x),Math.asin(dir.y),'YZX')
   space.begin(t);space.place(fish,o)
   assert.ok(fish.stroke.x>beat)
   beat=fish.stroke.x
   assert.ok(fish.clearance>=-1e-6)
   assert.ok(fish.travel.length()<1.15)
   assert.ok(fish.shift.length()<.06)
   if(fish.started&&fish.travel.length()<.02&&pilot.action==='rest')wasResting=true
   if(wasResting&&fish.travel.length()>.25)backInMotion=true
  }
  assert.ok(backInMotion)
 }
})

test('young and adult angelfish follow their arcs without skating sideways or spinning at rest',()=>{
 for(const id of ['emperor-young','emperor'])for(const hz of [30,120]){
  const {station,offset,length,route,pilot}=emperorPane(id,7261)
  const bed={at:()=>-5,sand:-6,columns:[]},world={bed,station,offset,eye:2}
  const space=new SwimSpace(bed,50,.86,2.74,8.75,true)
  const fish=smallBody(length,.253),o=new Object3D()
  fish.resident=true
  const dir=route(.045).sub(route(-.045)).normalize()
  o.rotation.set(0,Math.atan2(-dir.z,dir.x),Math.asin(dir.y),'YZX')
  let slip=0,moving=0,rests=0
  for(let i=0;i<=45*hz;i++){
   const t=i/hz
   advancePilot(pilot,t,world)
   o.position.copy(route(t))
   space.begin(t);space.place(fish,o)
   // With no obstacles, lateral drift must not accumulate over a turn.
   assert.ok(fish.shift.length()<.005,id+' at '+hz+' Hz')
   const speed=fish.travel.length()
   if(speed>pilot.profile.pace*.5){
    slip+=fish.travel.angleTo(fish.axis)
    moving++
   }else if(speed<.01&&pilot.action==='rest'){
    assert.ok(Math.abs(fish.yawRate)<.19)
    rests++
   }
  }
  assert.ok(moving>10*hz&&rests>0)
  assert.ok(slip/moving<.21)
 }
})

test('the narrow shoals keep overlapping contact probes and a clear lane to their neighbours',()=>{
 const standard=smallBody(.21)
 for(const kind of ['sardine','eel-catfish']){
  const a=create(kind),b=smallBody(.21,.235,a)
  assert.ok(b.girth<standard.girth)
  for(let i=1;i<b.balls.length;i++){
   const p=b.balls[i-1],q=b.balls[i]
   assert.ok(p.r+q.r>q.local.x-p.local.x)
  }
 }
})
