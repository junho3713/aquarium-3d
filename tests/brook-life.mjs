import test from 'node:test'
import assert from 'node:assert/strict'
import {brookLife} from '../src/brook-life.js'
import {birdPose} from '../src/brook-birds.js'
import {Object3D,Vector3} from 'three'

test('a passing visitor and a splash change course locally, once per visible time',()=>{
 const pool=brookLife(88)
 const fish=pool.swimmer('ayu',[-.65,1.16,-2.82],.201,0)
 const far=pool.swimmer('ayu',[3,1.16,-3.14],.204,1)
 const shy=pool.swimmer('amago',[.2,.81,-1.44],.32)
 const clocks=[{offset:3.71,period:23},{offset:0,period:29}]
 pool.update(0,0,1.56,clocks)
 assert.equal(fish.mode,'escape')
 assert.notEqual(far.mode,'escape')
 pool.update(.067,0,1.56,clocks)
 pool.update(.138,.406,1.56,clocks)
 assert.equal(shy.mode,'escape')
 assert.equal(shy.goal.z,-3.17)
 const p=fish.p.clone()
 pool.update(.138,-2,1.43,clocks)
 assert.ok(p.equals(fish.p))
 pool.update(106,-2,1.41,clocks)
 assert.ok(fish.p.distanceTo(p)<.13)
})

test('chubs take turns approaching live prey, then make room for the shoal',()=>{
 const pool=brookLife(997)
 const fish=Array.from({length:6},(_,i)=>pool.swimmer('chub',[-1.85-.421*i,1.483,-1.28],.19,1))
 const prawn=pool.bottomDweller('river-shrimp',-2.71,.41,-.631,0)
 const guests=new Set()
 let dart=0
 for(let i=0;i<20*121;i++){
  const t=i/20
  pool.update(t,.4,1.47)
  dart=Math.max(dart,prawn.p.y)
  for(const a of fish){
   if(a.p.y<.83)guests.add(a)
   assert.ok(a.p.y>.62&&a.p.y<1.56&&a.p.z<-.39)
   for(const b of fish)if(a!==b)assert.ok(a.p.distanceTo(b.p)>.183)
  }
 }
 assert.ok(guests.size>1)
 assert.ok(dart>.48)
})

test('the dipper clears its granite perch on both legs of the dive',()=>{
 const bird=new Object3D()
 const perch=new Vector3(4.248,1.934,-4.59)
 for(let tick=0;tick<1041;tick++){
  birdPose(tick/100,bird,false)
  const p=bird.position
  if(p.y<perch.y+.071)assert.ok(Math.hypot(p.x-perch.x,p.z-perch.z)>.591)
 }
 birdPose(.1,bird,false)
 const seat=bird.position.clone()
 birdPose(2.973,bird,false)
 assert.ok(bird.position.equals(seat))
})

test('a resting salamander pauses and takes independent steps toward its visitors',()=>{
 const pool=brookLife(904)
 const a=pool.salamander(-2.1,-1.23,-.67,1)
 const b=pool.salamander(2.56,-1.23,Math.PI+.56,.815)
 let strides=0,stops=0
 for(let i=0;i<600;i++){
  pool.update(i/20,0,1.1)
  if(a.drive>.55&&b.drive<.03)strides++
  if(a.drive<.001&&b.drive<.001)stops++
  assert.ok(a.at>=-.22&&a.at<=.363)
 }
 assert.ok(a.attention>0&&b.attention<0)
 assert.ok(strides>0&&stops>0)
})

test('a goal behind a trout produces a forward arc, and a resting sculpin keeps its heading',()=>{
 const pool=brookLife(48)
 const trout=pool.swimmer('amago',[1.6,.86,-3.12],.34)
 trout.goal.set(-.72,1.24,-3.12)
 trout.ready=12
 const sculpin=pool.bottomDweller('sculpin',-1.63,.429,-.486,-.32)
 const last=trout.p.clone()
 let width=0,rest=0
 for(let i=0;i<600;i++){
  const yaw=trout.yaw,heading=sculpin.yaw
  pool.update(i/60)
  const mid=(yaw+trout.yaw)*.5
  const dx=trout.p.x-last.x,dz=trout.p.z-last.z
  const forward=dx*Math.cos(mid)-dz*Math.sin(mid)
  assert.ok(forward+1e-8>=Math.abs(yaw-trout.yaw)*.8*trout.size)
  width=Math.max(width,Math.abs(trout.p.z+3.12))
  last.copy(trout.p)
  if(!sculpin.effort){
   rest++
   assert.equal(sculpin.yaw,heading)
  }
 }
 assert.ok(width>.35&&trout.p.x<-.35&&trout.p.y>1.18)
 assert.ok(rest>120)
})

test('a shorter chub formation reaches both front corners while ayu round the rear banks',()=>{
 for(const fps of [10,20,60]){
  const pool=brookLife(22),seen=new Set()
  for(const side of [-1,1]){
   const band=side>0?0:1
   for(let i=0;i<6;i++){
    pool.swimmer('chub',[side*(1.94+.446*i),1.483,-1.42+.224*(i%3)],.19,band)
   }
   pool.swimmer('ayu',[side*5.27,1.162,-3.586],.173,band+2)
   pool.swimmer('ayu',[side*6.22,1.23,-3.119],.173,band+2)
  }
  for(let i=0;i<=100*fps;i++){
   pool.update(i/fps)
   for(const {kind,p} of pool.fish){
    assert.ok(Math.abs(p.x)<7.85&&p.z<-.37&&p.z> -4.4)
    if(Math.abs(p.x)<6.7)continue
    if(kind==='chub'&&p.z> -1.24)seen.add('front'+Math.sign(p.x))
    if(kind==='ayu'&&p.z< -3.53)seen.add('rear'+Math.sign(p.x))
   }
  }
  assert.equal(seen.size,4,'unvisited corner at '+fps+' Hz')
 }
})
