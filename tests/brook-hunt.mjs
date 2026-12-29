import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Vector3} from 'three'
import {brookLife} from '../src/brook-life.js'
import {birdPose,flightZoom} from '../src/brook-birds.js'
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
  return {hunt,pool,prey,step,bird}
 }
 test(name+' has continuous speed through takeoff, the waterline and turns',()=>{
  const bird=new Object3D(),h=1e-5
  const times=fisher?[0,2.63,3.05,3.34,3.71,3.91,4.15,4.58,5.24,5.68,6.02]:
   [0,3.75,3.98,4.24,4.63,5.44,6.44,7.1,7.63,8.89,9.29,9.59,9.98,10.4]
  function sample(t){
   const flap=birdPose(t,bird,fisher)
   return [...bird.position.toArray(),bird.rotation.y,bird.rotation.z,flap]
  }
  for(const t of times){
   const left=sample(t-h),p=sample(t),right=sample(t+h)
   for(let i=0;i<p.length;i++){
    const jump=Math.abs(right[i]-2*p[i]+left[i])/h
    assert.ok(jump<.003,`velocity jump ${jump} in channel ${i} at ${t}s`)
   }
  }
 })
 test(name+' camera previews this frame without consuming prey or reusing a previous strike',()=>{
  const {hunt,prey,step,bird}=setup(),aim=new Vector3()
  for(let i=0;i<14*30;i++){
   const t=i/30
   const target=hunt.target,held=hunt.carried,grip=prey.grip
   hunt.focus(t,aim)
   assert.equal(hunt.target,target)
   assert.equal(hunt.carried,held)
   assert.equal(prey.grip,grip)
   step(t)
   assert.ok(aim.distanceTo(bird.position)<1e-7)
   hunt.focus(t,aim)
   assert.ok(aim.distanceTo(bird.position)<1e-7)
  }
  hunt.focus(hit,aim)
  birdPose(hit,bird,fisher)
  assert.ok(aim.equals(bird.position))
 })
 test(name+' opens the tracking lens for the wings and closes it at the perch',()=>{
  for(const aspect of [9/19.5,16/9])for(const range of [2.27,3.5,5.44]){
   const height=t=>2*range*Math.tan(Math.PI/6)/flightZoom(t,fisher,range,aspect,60)
   assert.ok(height(0)<height(hit)&&height(0)===height(period))
   for(let t=fisher?3.32:3.98;t<(fisher?5.68:10.12);t+=.05){
    assert.ok(height(t)>.54&&height(t)*aspect>.65)
   }
  }
 })
 if(!fisher)test('the first sight of a shrimp does not displace the diving bird',()=>{
  const {hunt,step,bird}=setup(),unshifted=new Object3D()
  step(4.63)
  step(4.79)
  assert.ok(hunt.target)
  birdPose(4.79,unshifted,false)
  assert.ok(bird.position.equals(unshifted.position))
 })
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
