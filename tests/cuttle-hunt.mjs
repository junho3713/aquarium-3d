import assert from 'node:assert/strict'
import test from 'node:test'
import {Vector3,Quaternion} from 'three'
import {CuttleHunt,strikeLead} from '../src/cuttle-hunt.js'
import {stops,extension} from '../src/annex-route.js'
import {shoreD,shoreX,shoreY} from '../src/shore-cases.js'

test('the shrimp is held exactly between the paired clubs through the return stroke',()=>{
 const h=new CuttleHunt(),local=new Vector3(),inverse=new Quaternion()
 h.cue(137,true)
 let previous=h.sample(137).food.clone()
 for(let i=0;i<=422;i++){
  h.sample(137+i*.005)
  local.subVectors(h.food,h.origin).applyQuaternion(inverse.copy(h.body).invert())
  assert.ok(local.distanceTo(new Vector3(.161+.246*h.reach,-.011-.019*h.reach,0))<1e-8)
  assert.ok(h.size>.45&&h.gather>.8)
  assert.ok(previous.distanceTo(h.food)<.002)
  previous.copy(h.food)
 }
 assert.ok(h.reach<.002)
 assert.equal(h.sample(142).size,0)
})

test('a cue eases only the strike to one fifth speed and saved views survive a seek',()=>{
 const h=new CuttleHunt(),other=new CuttleHunt()
 const start=451,peak=start+strikeLead
 h.cue(start,false)
 assert.equal(h.sample(start).reach,0)
 assert.equal(h.sample(peak).reach,1)
 for(const d of [-3,-.54,0,1.5,3,7]){
  const t=peak+d
  const ms=h.sample(t).time.value,rate=(h.sample(t+.001).time.value-ms)*1000
  assert.ok(Math.abs(rate-(Math.abs(d)<2?.2:1))<1e-6)
  h.sample(t)
  other.restore(7,h.snapshot(t))
  other.sample(7)
  assert.ok(Math.abs(other.time.value-h.time.value)<1e-9)
  if(h.size>0)assert.ok(other.food.distanceTo(h.food)<1e-8)
  assert.ok(other.origin.distanceTo(h.origin)<1e-8)
 }
 const natural=new CuttleHunt().sample(5.44)
 h.restore(92,natural.snapshot(5.44))
 assert.ok(h.sample(92).food.distanceTo(natural.food)<1e-8)
 assert.equal(h.replay,null)
})

test('both ends of the capture remain within the macro lens and clear of the front pane',()=>{
 const hunt=new CuttleHunt(),aim=new Vector3()
 const [x,d]=stops['cuttle-strike']
 const camera=new Vector3(shoreD.cuttlefish+extension-d,1.58-shoreY,shoreX-x)
 const up=new Vector3(0,1,0)
 hunt.cue(1,true)
 for(let i=-75;i<=200;i++){
  hunt.sample(1+.01*i).frame(aim,true)
  const axis=aim.clone().sub(camera).normalize()
  const right=axis.clone().cross(up).normalize(),vertical=right.clone().cross(axis)
  const eye=new Vector3(.073,.015,.059).applyQuaternion(hunt.body).add(hunt.origin)
  const tail=new Vector3(-.119,-.03,0).multiplyScalar(hunt.size).applyQuaternion(hunt.turn).add(hunt.food)
  for(const point of [eye,tail,hunt.food]){
   assert.ok(point.z<-.16)
   const pos=point.clone().sub(camera),project=camera.distanceTo(aim)/pos.dot(axis)
   assert.ok(Math.abs(pos.dot(right)*project)<.265)
   assert.ok(Math.abs(pos.dot(vertical)*project)<.123)
  }
 }
})
