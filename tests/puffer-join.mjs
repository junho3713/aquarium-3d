import test from 'node:test'
import assert from 'node:assert/strict'
import {Euler,Quaternion} from 'three'
import {dolphinRoute} from '../src/dolphins.js'
import {playfulRoute} from '../src/puffer-play.js'

const period=4*Math.PI/.207

test('the calf can seek across laps without mutating its anchors or losing the cruise tangent',()=>{
 const route=playfulRoute(),cruise=dolphinRoute(4),dt=.0001
 for(const lap of [0,4,16,48,71,-1,4,0]){
  const start=lap*period
  for(const phase of [0,3.6,9.7,15.5]){
   const t=start+phase,point=route(t)
   if(phase===0||phase===15.5)assert.ok(point.distanceTo(cruise(t))<1e-10)
   const before=point.clone().sub(route(t-dt)).divideScalar(dt)
   const after=route(t+dt).sub(point).divideScalar(dt)
   assert.ok(before.distanceTo(after)<.001)
   const here=route(t)
   here.set(100,100,100)
   route(t+5*period)
   assert.deepEqual(route(t),point)
  }
 }
})

test('100 drifting passes keep horizontal momentum and a continuous heading through the return dive',()=>{
 const route=playfulRoute(),pod=[0,1,2,3].map(dolphinRoute)
 const rotation=new Euler(),previous=new Quaternion(),pose=new Quaternion()
 for(let lap=0;lap<100;lap++){
  const hz=[30,60,120][lap%3],base=lap*period
  let last=route(base-1/hz),v=last.clone().sub(route(base-2/hz)).multiplyScalar(hz)
  for(let k=0;k<=16*hz;k++){
   const t=base+k/hz,p=route(t),velocity=p.clone().sub(last).multiplyScalar(hz)
   assert.ok(v.distanceTo(velocity)*hz<2.6,'abrupt acceleration at '+t)
   // Reproduce ocean.js's sampled heading. The old blend went almost
   // vertical on lap 4 at 257.01 s, spinning through ~90 rad/s at 60 Hz.
   const d=route(t+.32).sub(route(t-.32)).divideScalar(.64)
   assert.ok(Math.hypot(d.x,d.z)>.20,'lost heading at '+t)
   d.normalize()
   const ahead=route(t+1.6).sub(p).normalize()
   const bank=Math.max(-.24,Math.min(.24,(d.z*ahead.x-d.x*ahead.z)*1.42))+.029*Math.sin(.45*t+1.85)
   rotation.set(.035*Math.sin(4)+bank,Math.atan2(-d.z,d.x),Math.asin(d.y),'YZX')
   pose.setFromEuler(rotation)
   if(k)assert.ok(previous.angleTo(pose)*hz<1.5,'spin at '+t)
   previous.copy(pose)
   for(const other of pod)assert.ok(p.distanceToSquared(other(t))>2.8**2)
   last=p
   v=velocity
  }
 }
})
