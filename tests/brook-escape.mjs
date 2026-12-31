import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Vector3} from 'three'
import {brookLife} from '../src/brook-life.js'
import {birdHunt} from '../src/brook-hunt.js'
import {birdPose} from '../src/brook-birds.js'

function resting(pool,kind,home,size,band){
 const fish=pool.swimmer(kind,home,size,band)
 fish.mode='hold'
 fish.ready=5
 return fish
}

test('only exposed adults react to a moving entry point before the splash',()=>{
 const pool=brookLife(9)
 const surface=resting(pool,'chub',[1.15,1.48,-2.73],.19)
 const deep=resting(pool,'amago',[1.15,.82,-2.73],.31)
 const distant=resting(pool,'chub',[-.55,1.48,-2.73],.19)
 const fry=resting(pool,'chub',[.53,1.43,-2.73],.087)
 const entry=new Vector3(.89,1.65,-2.73)
 const clocks=[{period:23,offset:3.11,splashes:new Map([[3.71,entry]])},{period:29,offset:0}]
 for(let j=0;j<=33;j++)pool.update(j/60,0,4,clocks)
 assert.ok(surface.p.x>surface.home.x&&surface.p.y<surface.home.y)
 assert.equal(surface.alarm,0)
 for(const a of [deep,distant,fry])assert.ok(a.p.equals(a.home))
 const frozen=surface.p.clone()
 pool.update(33/60,0,4,clocks)
 assert.ok(surface.p.equals(frozen))
})

test('a shoal glides out of one burst as the kingfisher emerges on the opposite side',()=>{
 for(const fps of [12,30,60]){
  const pool=brookLife(230)
  const a=resting(pool,'chub',[1.15,1.48,-2.73],.192,0)
  const b=resting(pool,'chub',[1.72,1.46,-2.62],.188,0)
  const splashes=new Map([[3.71,new Vector3(.89,1.65,-2.73)],[4.15,new Vector3(1.82,1.65,-2.73)]])
  const clocks=[{period:23,offset:3.11,splashes},{period:29,offset:0}]
  const last=a.p.clone()
  let release=0,slowing=false
  for(let j=0;j<=2.5*fps;j++){
   const t=j/fps,yaw=a.yaw
   pool.update(t,0,4,clocks)
   assert.ok(last.distanceTo(a.p)<1.18/fps)
   assert.ok(Math.abs(a.yaw-yaw)<2.25/fps)
   assert.ok(a.p.distanceTo(b.p)>.21)
   if(a.mode==='escape'){
    if(!release)release=a.alarm
    assert.equal(a.alarm,release,'the exit splash should not start a second burst')
    if(t<1.22)assert.ok(a.p.x>last.x)
    if(a.pace<1.2)slowing=true
   }
   last.copy(a.p)
  }
  assert.ok(slowing)
  assert.equal(a.mode,'follow')
  assert.ok(a.p.distanceTo(b.p)<.88)
 }
})

test('a real dive leaves the fry on its independent hunt timeline',()=>{
 for(const fps of [12,30,60]){
  const pool=brookLife(211)
  const fry=resting(pool,'chub',[-.44,1.35,-2.56],.087)
  const adult=resting(pool,'amago',[-1.21,1.24,-2.72],.317)
  const bird=new Object3D()
  bird.scale.setScalar(.258)
  const clocks=[{period:23,offset:0},{period:29,offset:0}]
  const hunt=birdHunt(pool,true,clocks[0],birdPose)
  for(let i=0;i<=4.5*fps;i++){
   const t=i/fps
   pool.update(t,0,4,clocks)
   birdPose(t,bird,true)
   hunt.track(t,bird,0,0,0,0)
   if(t<3.61)assert.ok(fry.p.equals(fry.home))
  }
  assert.equal(adult.mode,'escape')
  assert.equal(hunt.carried,fry)
  assert.ok(hunt.contact<.023)
 }
})
