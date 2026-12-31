import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {OtterContact} from '../src/otter-contact.js'
import {floatingOtter,waterline} from '../src/otter-cove.js'
import {feedingPose,seaOtter,otterPeriod} from '../src/sea-otter.js'

const close=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`${a} vs ${b}`)

test('the moving contact follows the leading finger on both scaled, tilted animals',()=>{
 const [g]=seaOtter({paint(){},material(){},grid(n,m,sample){
  const grid=new T.PlaneGeometry(1,1,n,m),p=grid.attributes.position
  for(let i=0;i<p.count;i++)p.setXYZ(i,...sample(i%(n+1)/n,Math.floor(i/(n+1))/m))
  return grid
 }})
 const {position,uv}=g.attributes,finger=new T.Vector3()
 const rest=new T.Vector3(.06292,.17468,.06940)
 for(let i=0;i<position.count;i++){
  if(uv.getX(i)!==17)continue
  finger.fromBufferAttribute(position,i)
  if(finger.distanceTo(rest)<.00001)break
 }
 assert.ok(finger.distanceTo(rest)<.00001)
 const effect=new OtterContact(floatingOtter,waterline),body=new T.Object3D()
 const joint=new T.Vector3(0,.057,.158),axis=new T.Vector3(1,0,0)
 for(const second of [false,true])for(const cycle of [-4,0,1,26]){
  for(const phase of [16.55,17.05,17.9,18.68,19.45]){
   const time=cycle*otterPeriod+phase,local=time-(second?10.91:0)
   const [x,y,z,yaw,pitch]=floatingOtter(local,second)
   body.position.set(x,y,z)
   body.scale.setScalar(second?.91:1)
   body.rotation.set(.027*Math.sin(local*1.78+(second?1:0)),yaw,pitch,'YXZ')
   const [,,grip,arm]=feedingPose(time)
   const v=finger.clone().add(grip).sub(joint).applyAxisAngle(axis,arm.x).add(joint)
   v.x+=arm.y
   body.localToWorld(v)
   effect.update(local)
   const p=effect.paw
   close(p.x,v.x);close(p.y,v.z);close(p.z,waterline-v.y)
   assert.ok(p.w>=0&&p.w<=1)
   if(p.z<-.01)assert.equal(p.w,0)
   if(p.z>=.02)assert.equal(p.w,1)
  }
 }
})

test('entry and exit rings expand and fade at their original waterline crossings',()=>{
 const effect=new OtterContact(floatingOtter,waterline)
 for(const [i,t,x,z] of [[0,6.02395,.93680,-3.59835],[1,7.85682,1.03872,-3.67536],
                         [0,17.02399,1.73200,-.86562],[1,18.78955,1.37292,-1.03020]]){
  const ring=effect.rings[i]
  effect.update(t-.01)
  assert.equal(ring.w,0)
  assert.equal(effect.paw.z>0,i===1)
  effect.update(t+.04)
  assert.ok(ring.w>0&&ring.w<1)
  assert.equal(effect.paw.z>0,i===0)
  effect.update(t+.18)
  close(ring.x,x,.0001);close(ring.y,z,.0001)
  assert.equal(ring.w,1)
  const peak=ring.clone()
  effect.update(t+1.5)
  assert.equal(ring.x,peak.x)
  assert.equal(ring.y,peak.y)
  assert.ok(ring.z>peak.z&&ring.w>0&&ring.w<1)
  effect.update(t+2.21)
  assert.equal(ring.w,0)
 }
})

test('seeking reuses each animal’s crossings and leaves no stale wake during rest',()=>{
 let calls=0
 const effect=new OtterContact((time,second,out)=>{
  calls++
  return floatingOtter(time,second,out)
 },waterline)
 const snapshot=()=>[effect.paw,...effect.rings].map(v=>v.toArray())
 effect.update(17.8)
 const first=snapshot()
 effect.update(6.9)
 calls=0
 effect.update(17.8)
 assert.deepEqual(snapshot(),first)
 assert.equal(calls,1)
 effect.update(17.8+otterPeriod)
 assert.notDeepEqual(snapshot(),first)
 effect.update(17.8)
 assert.deepEqual(snapshot(),first)
 for(const t of [0,3,11.5,14,23.9,-.01]){
  effect.update(t)
  for(const v of [effect.paw,...effect.rings])assert.equal(v.w,0)
 }
})
