import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D} from 'three'
import {swimTime,finDrive,shoalClock} from '../src/swim-rhythm.js'
import {brookLife} from '../src/brook-life.js'
import {koiPose} from '../src/pond-motion.js'

test('shared shoal times match direct samples for the centre and both sides of a turn',()=>{
 for(const kind of ['glide','school'])for(const seed of [.14,2.419,5.91]){
  const clock=shoalClock(seed,kind)
  for(const t of [0,1/60,5,72.48,1124,0,1/59,-6]){
   for(let i=0;i<9;i++)for(const d of [0,0,.15,-.15]){
    assert.equal(clock(t+d),swimTime(t+d,seed,kind))
   }
  }
 }
})

test('a quiet interval brakes and releases continuously, never reversing or catching up',()=>{
 const gait={}
 for(const [kind,slow] of Object.entries({ambush:.009,shelter:.014,graze:.038,school:.32,glide:.63,passage:.79})){
  for(const seed of [-3.14,0,5.711,14]){
   assert.ok(Math.abs(swimTime(0,seed,kind))<1e-12)
   let quiet=0,active=0
   for(let i=-1800;i<=4200;i++){
    const t=i/30,x=swimTime(t,seed,kind,gait)
    const before=swimTime(t-.001,seed,kind),after=swimTime(t+.001,seed,kind)
    assert.ok(before<x&&x<after)
    assert.ok(Math.abs((after-before)*500-gait.drive)<1e-6)
    assert.ok(gait.drive>=slow-1e-12&&gait.drive<=1)
    if(gait.drive<slow+.001)quiet++
    if(gait.drive>.999)active++
   }
   assert.ok(quiet>300&&active>750)
  }
 }
})

test('during a meal each carp holds horizontally and softens its tail without freezing breathing',()=>{
 for(let i=0;i<10;i++){
  const o=new Object3D()
  koiPose(6.3,o,i)
  const p=o.position.clone()
  finDrive(o,6.3,.7)
  let lift=0
  for(let frame=1;frame<=50;frame++){
   const t=6.3+frame/30
   koiPose(t,o,i)
   const thrust=finDrive(o,t,.7)
   assert.equal(finDrive(o,t,.7),thrust)
   assert.ok(Math.hypot(o.position.x-p.x,o.position.z-p.z)<.003)
   lift=Math.max(lift,Math.abs(o.position.y-p.y))
  }
  assert.ok(o.userData.thrust<.14&&lift>.004)
  koiPose(19,o,i)
  assert.ok(o.position.distanceTo(p)>.59)
 }
})

test('trout hold against the current, sculpin settle longer, and an alarm interrupts a hold',()=>{
 const stream=brookLife(13)
 const trout=stream.swimmer('amago',[.2,1.02,-1.32],.32)
 const bottom=stream.bottomDweller('sculpin',1,.429,-.486,0)
 let still=0,longest=0,bed=0,rest=0,escape=false
 for(let frame=0;frame<200*30;frame++){
  const t=frame/30,prev=trout.p.clone()
  stream.update(t,0,4)
  still=prev.distanceTo(trout.p)<.0004?still+1:0
  rest=!bottom.effort?rest+1:0
  longest=Math.max(longest,still)
  bed=Math.max(bed,rest)
 }
 assert.ok(longest>30*5&&bed>30*11)
 trout.p.set(.15,1.05,-1.21)
 trout.mode='hold';trout.ready=220
 for(let i=0;i<20;i++){
  stream.update(200+i/30,.6,1)
  if(trout.mode==='escape')escape=true
 }
 assert.ok(escape&&trout.v.length()>.08)
})
