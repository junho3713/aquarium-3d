import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Vector3} from 'three'
import {inflation,playfulRoute,posePuffer,pufferRoute} from '../src/puffer-play.js'
import {dolphinRoute} from '../src/dolphins.js'

test('the calf leaves the pod smoothly and rejoins its original lane',()=>{
 const route=playfulRoute(),cruise=dolphinRoute(4),dt=1/60
 const others=[0,1,2,3].map(dolphinRoute)
 let p=route(-dt),v
 for(let i=0;i<=180/dt;i++){
  const t=i*dt,next=route(t),velocity=next.clone().sub(p).divideScalar(dt)
  assert.ok(velocity.length()>.12&&velocity.length()<4.7,'travel speed at '+t)
  if(v)assert.ok(velocity.distanceTo(v)<5*dt,'acceleration at '+t)
  for(const other of others)assert.ok(other(t).distanceTo(next)>1.95,'pod spacing at '+t)
  v=velocity;p=next
 }
 assert.deepEqual(route(16),cruise(16))
 assert.deepEqual(route(80),cruise(80))
})

for(const hz of [30,60,120])test('two gentle taps while inflated at '+hz+' Hz',()=>{
 const route=playfulRoute(),fish=new Object3D()
 let last,velocity,close=false,taps=0,peak=0
 for(let i=3*hz;i<12*hz;i++){
  const t=i/hz
  posePuffer(fish,t)
  const center=pufferRoute(t).add(new Vector3(.03,0,0).applyQuaternion(fish.quaternion))
  const along=route(t+.32).sub(route(t-.32)).normalize()
  const up=new Vector3(0,1,0)
  up.addScaledVector(along,-along.y).normalize()
  const nose=route(t).addScaledVector(along,.925).addScaledVector(up,-.059)
  const gap=nose.distanceTo(center)-.16
  if(gap<.032){
   assert.equal(inflation(t),1)
   if(!close)taps++
   close=true
  }else if(gap>.12)close=false
  assert.ok(gap>-.035,'deep contact before correction')
  if(last){
   const v=center.clone().sub(last).multiplyScalar(hz)
   if(velocity)peak=Math.max(peak,v.distanceTo(velocity))
   velocity=v
  }
  last=center
 }
 assert.equal(taps,2)
 assert.ok(peak<.6,'jumped by '+peak+' m/s')
 assert.equal(inflation(3),0)
 assert.equal(inflation(12),0)
})
