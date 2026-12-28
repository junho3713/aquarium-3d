import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Vector3} from 'three'
import {drift,flow,shoalTime,reefPose} from '../src/habitat-motion.js'
import {eastPose,koiInterest} from '../src/east-tank.js'

test('exhibit clocks coast without reversing, even across a negative camera offset',()=>{
 for(let j=0;j<16;j++){
  let low=1,high=1
  for(let k=-120;k<3600;k++){
   const t=k/30,u=flow(t,j),v=flow(t+1/30,j)
   const rate=(v-u)*30
   assert.ok(rate>.16&&rate<1.84)
   assert.ok(Math.abs(drift(t,j))<=1+1e-10)
   assert.ok(shoalTime(t,17,6,j)<shoalTime(t+1/30,17,6,j))
   low=Math.min(low,rate)
   high=Math.max(high,rate)
  }
  assert.ok(low<.69&&high>1.31)
 }
})

test('the rear of a shoal receives a speed change later than the leader',()=>{
 let delayed=0,simultaneous=0
 for(let t=0;t<60;t+=.13){
  const lag=5*.24,lead=shoalTime(t,3,0,1)-t
  delayed+=Math.abs(lead-(shoalTime(t+lag,3,5,6)-t-lag))
  simultaneous+=Math.abs(lead-(shoalTime(t,3,5,6)-t))
 }
 assert.ok(delayed<simultaneous*.8)
})

test('reef fish alternate browsing and crossings, staying ahead of the coral wall',()=>{
 const fish=new Object3D(),last=new Object3D()
 for(let i=0;i<21;i++){
  let minZ=0,maxZ=-20,slow=0,quick=0
  const home=Math.floor(i/3)===1||Math.floor(i/3)===5
  for(let frame=0;frame<3600;frame++){
   reefPose(fish,frame/30,i)
   const p=fish.position
   assert.ok(p.x>8.24&&p.x<9.3&&p.z> -16.52&&p.z< -7.65)
   assert.ok(p.y>.94&&p.y<3.34)
   minZ=Math.min(p.z,minZ)
   maxZ=Math.max(p.z,maxZ)
   if(frame){
    const speed=p.distanceTo(last.position)*30
    assert.ok(speed<2.4&&fish.quaternion.angleTo(last.quaternion)<.135)
    if(speed<.08)slow++
    if(speed>.45)quick++
   }
   last.position.copy(p)
   last.quaternion.copy(fish.quaternion)
  }
  assert.ok(home?maxZ-minZ<2.4&&slow>180&&quick>90:maxZ-minZ>8)
 }
})

test('feeding responses are staggered and change between consecutive meals',()=>{
 const approach=Array.from({length:10},(_,j)=>koiInterest(2.1,j))
 const leave=Array.from({length:10},(_,j)=>koiInterest(13,j))
 for(const values of [approach,leave])assert.ok(Math.max(...values)-Math.min(...values)>.26)
 assert.ok(approach.some((v,j)=>Math.abs(v-koiInterest(25.1,j))>.23))
 for(let j=0;j<10;j++){
  assert.equal(koiInterest(7,j),1)
  assert.equal(koiInterest(20,j),0)
 }
})

test('large swimmers change their next pass without a pivot or a camera reset',()=>{
 const current=new Object3D(),prev=new Object3D(),repeat=new Object3D()
 const direction=new Vector3(),velocity=new Vector3()
 for(const [id,rate] of [['mosa-pass',.128],['beluga',.242],['narwhal',.192],['archelon',.189]]){
  let change=0
  for(let i=0;i<3600;i++){
   const t=i/30
   eastPose(id,t,current)
   eastPose(id,t+Math.PI*2/rate,repeat)
   change=Math.max(change,repeat.position.distanceTo(current.position))
   if(i){
    velocity.subVectors(current.position,prev.position).setY(0).normalize()
    direction.set(1,0,0).applyQuaternion(current.quaternion).setY(0).normalize()
    assert.ok(velocity.dot(direction)>.99)
    assert.ok(prev.quaternion.angleTo(current.quaternion)<.065)
   }
   eastPose(id,t,prev)
   assert.ok(prev.position.equals(current.position)&&prev.quaternion.equals(current.quaternion))
  }
  assert.ok(change>.35,id)
 }
})
