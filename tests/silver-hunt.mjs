import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {silverAge,silverLip,silverSlots,riverCenter,riverPeriod} from '../src/pirarucu.js'
import {SilverHunt,feedingLook,nextFeedingFish} from '../src/silver-hunt.js'

const life={large:Array.from({length:6},(_,i)=>({side:.3*Math.cos(i),lag:.12*Math.sin(i)}))}
function appointment(slot,visit=0){
 const t=visit*riverPeriod+({1:8,2:25,4:16.5,5:34})[slot]
 return t-silverAge(t,slot)
}

test('front-bank feeding windows stay separate across route changes and clock wrap',()=>{
 const times=[]
 const hunt=new SilverHunt()
 for(let v=-180;v<180;v++)for(const slot of silverSlots){
  const t=appointment(slot,v)
  times.push(t)
  hunt.sample(t,life)
  assert.equal(slot,hunt.slot)
  assert.ok(Math.abs(hunt.age)<1e-9)
  assert.ok(Math.abs(hunt.prey.y-2.48)<.004)
  assert.ok(hunt.prey.z<-.29&&hunt.prey.z>-.84)
  assert.equal(hunt.mass,1)
  assert.ok(hunt.prey.distanceTo(silverLip(new Vector3(),t,slot,life))<1e-8)
 }
 times.sort((a,b)=>a-b)
 for(let i=1;i<times.length;i++)assert.ok(times[i]-times[i-1]>4.08)
})

test('a falling insect lands, drifts with the water and disappears inside the jaws',()=>{
 const hunt=new SilverHunt(),lip=new Vector3()
 for(const slot of silverSlots){
  const t=appointment(slot)
  hunt.sample(t-2.19,life)
  assert.equal(hunt.mass,0)
  hunt.sample(t-1.98,life)
  assert.ok(hunt.prey.y>2.91)
  assert.ok(hunt.impact.z<0)
  hunt.sample(t-1.64,life)
  assert.ok(hunt.prey.distanceTo(hunt.landing)<1e-7)
  assert.ok(Math.abs(hunt.impact.z)<1e-8)
  const landing=hunt.prey.clone()
  hunt.sample(t-.17,life)
  assert.ok(hunt.prey.distanceTo(landing)>.001)
  assert.equal(hunt.mass,1)
  hunt.sample(t+.062,life)
  assert.ok(hunt.mass>0&&hunt.mass<1)
  assert.equal(hunt.impact.w,1)
  const retreat=hunt.prey.distanceTo(silverLip(lip,t+.062,slot,life))
  assert.ok(retreat>.01&&retreat<.019)
  hunt.sample(t+.17,life)
  assert.equal(hunt.mass,0)
  assert.equal(hunt.impact.w,1)
  hunt.sample(t+2.08,life)
  assert.equal(hunt.impact.w,0)
 }
})

test('an album seek recovers the same insect, angle, wave and bite without a prior frame',()=>{
 const live=new SilverHunt(),replayed=new SilverHunt()
 for(const slot of silverSlots)for(const age of [-2.1,-1.64,-.85,-.007,.042,.138]){
  const t=appointment(slot,-2)+age
  live.sample(t-.33,life)
  live.sample(t,life)
  replayed.sample(t+76,life)
  replayed.sample(t,life)
  assert.ok(live.prey.distanceTo(replayed.prey)<1e-10)
  assert.ok(live.impact.clone().sub(replayed.impact).length()<1e-10)
  for(const k of ['mass','pitch','yaw','struggle'])assert.ok(Math.abs(live[k]-replayed[k])<1e-9)
 }
})

test('the river tour can stay on one fish and see its catch within the sixteen second shot',()=>{
 const subjects=new Set()
 for(let t=-360;t<=720;t+=.125){
  const slot=nextFeedingFish(t)
  assert.ok(silverSlots.includes(slot))
  subjects.add(slot)
  const hit=appointment(slot,Math.round((t+8-appointment(slot))/riverPeriod))
  assert.ok(hit-t>=1.49&&hit-t<15)
 }
 assert.equal(subjects.size,4)
})

test('the lens eases toward the meal and keeps the camera within the glass walkway',()=>{
 for(const slot of silverSlots){
  const at=appointment(slot)
  let last
  for(let i=-220;i<=220;i++){
   const t=at+i/60
   const aim=riverCenter(t,slot,life)
   const weight=feedingLook(aim,t,slot)
   assert.ok(weight>=0&&weight<=1)
   if(i===0)assert.equal(weight,1)
   if(Math.abs(i)>210)assert.equal(weight,0)
   if(last)assert.ok(Math.hypot(...aim.map((v,j)=>v-last[j]))<.04)
   assert.ok(Math.abs(aim[0]-.39)<7.38)
   last=aim
  }
 }
})
