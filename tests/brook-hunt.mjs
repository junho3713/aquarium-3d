import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D} from 'three'
import {brookLife} from '../src/brook-life.js'
import {birdPose} from '../src/brook-birds.js'
import {birdHunt} from '../src/brook-hunt.js'

for(const fisher of [true,false]){
 const name=fisher?'kingfisher':'dipper'
 const hit=fisher?3.91:7.08,period=fisher?23:29
 function setup(){
  const pool=brookLife(211),bird=new Object3D()
  bird.scale.setScalar(fisher?.258:.267)
  const clock={period,offset:0}
  const hunt=birdHunt(pool,fisher,clock,birdPose)
  const prey=fisher?pool.swimmer('chub',[-.44,1.35,-2.56],.087):
   pool.bottomDweller('river-shrimp',1.81,.41,-1.98,-.12,.073)
  function step(t){
   birdPose(t,bird,fisher)
   return hunt.track(t,bird,0,0,0,0)
  }
  return {hunt,pool,prey,step}
 }
 test(name+' carries the selected resident, never a duplicate, even across a low-rate frame',()=>{
  for(const fps of [12,30,60]){
   const {hunt,pool,prey,step}=setup(),o=new Object3D()
   const place=fisher?pool.pose:pool.groundPose
   for(let i=0;i<=(hit+.32)*fps;i++)step(i/fps)
   assert.equal(hunt.carried,prey)
   assert.ok(hunt.contact<.03)
   place(prey,o)
   assert.ok(o.position.distanceTo(hunt.tip)<.012)
   const p=o.position.clone()
   step(hit+.4);place(prey,o)
   assert.ok(o.position.distanceTo(p)>.001)
   const paused=o.position.clone()
   step(hit+.4);place(prey,o)
   assert.ok(o.position.equals(paused))
   for(let t=hit+.45;t<14;t+=.05)step(t)
   place(prey,o)
   assert.ok(!hunt.carried&&o.scale.x<.001)
   for(let i=0;i<=14*20;i++)pool.update(i/20)
   place(prey,o)
   assert.ok(!prey.grip&&o.scale.x>.05&&o.position.y<1.6)
  }
 })
 test(name+' cannot conjure a meal when the target escapes or a seek skips contact',()=>{
  const {hunt,prey,step}=setup()
  for(let i=0;i<(hit-.17)*30;i++)step(i/30)
  assert.equal(hunt.target,prey)
  prey.p.x+=1
  for(let i=0;i<80;i++)assert.equal(step(hit-.16+i/30),0)
  assert.ok(!hunt.carried&&!prey.grip)
  step(0)
  step(hit-.55)
  assert.equal(step(hit+.18),0)
  assert.ok(!hunt.carried&&!prey.grip)
 })
}
