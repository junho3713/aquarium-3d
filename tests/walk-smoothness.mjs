import test from 'node:test'
import assert from 'node:assert/strict'
import {Mesh,BoxGeometry,Vector3} from 'three'
import {east} from '../src/east-route.js'
import {neighbours,walkAhead,uploadQueue} from '../src/walk-ahead.js'
import {stationVisibility} from '../src/landscapes.js'
import {frameStep} from '../src/frame-pace.js'

test('a delayed paint cannot launch a walking camera at the next refresh',()=>{
 for(const rate of [30,60,90,120]){
  const dt=1/rate
  const step=frameStep(dt,.1)
  assert.ok(step>=dt&&step<dt*1.12)
  assert.ok(frameStep(step,dt)<step)
  assert.equal(frameStep(dt,0),dt)
 }
 assert.equal(frameStep(0,.1),1/60)
})

test('sustained frame rate changes converge without a catch-up sprint',()=>{
 let step=0
 for(const rate of [120,30,60,90]){
  const dt=1/rate
  for(let i=0;i<75;i++)step=frameStep(step,dt)
  assert.ok(Math.abs(step-dt)<1e-6)
 }
})

test('nearby doors use local gallery distances and preserve exhibit number gaps',()=>{
 assert.equal(neighbours(1,0,54),0)
 assert.equal(neighbours(1,0,49),1<<2)
 assert.equal(neighbours(2,0,9),1<<1)
 assert.equal(neighbours(2,6,18),1<<3)
 assert.equal(neighbours(2,-6,18),1<<7)
 const edge=east.find(e=>e.room===14).east
 const rooms=neighbours(14,edge-.2,0)
 assert.ok(rooms&(1<<16))
 assert.equal(rooms&((1<<15)|(1<<19)),0)
})

test('a reversal cancels unstarted rooms, warming one missing room per callback',()=>{
 const queue=[],started=[]
 const ahead=walkAhead({needs:m=>m!==8,warm:m=>started.push(m)},fn=>queue.push(fn))
 ahead(2|4)
 ahead(8|16|32)
 assert.equal(queue.length,1)
 queue.shift()()
 assert.deepEqual(started,[])
 queue.shift()()
 assert.deepEqual(started,[16])
 ahead(0)
 queue.shift()()
 assert.deepEqual(started,[16])
 ahead(16|32)
 queue.shift()()
 ahead(16|32)
 assert.deepEqual(started,[16,32])
 assert.equal(queue.length,0)
})

test('decoding three maps in the same task schedules three distinct uploads',()=>{
 const queue=[],uploads=[]
 const defer=uploadQueue(tex=>uploads.push(tex),fn=>queue.push(fn))
 for(const tex of ['a','b','c'])defer(tex)
 assert.equal(uploads.length,0)
 for(const tex of ['a','b','c']){
  assert.equal(queue.length,1)
  queue.shift()()
  assert.equal(uploads.at(-1),tex)
 }
 assert.equal(queue.length,0)
})

test('stage one station mesh at a time without exposing distant triangles',()=>{
 const eye=new Vector3(52,0,0)
 const a=new Mesh(new BoxGeometry()),b=new Mesh(new BoxGeometry())
 a.geometry.setDrawRange(3,12)
 b.frustumCulled=false
 const update=stationVisibility([a,b],new Vector3(),eye)
 update()
 assert.equal(a.visible||b.visible,false)
 eye.x=48
 update()
 assert.ok(a.visible&&!a.frustumCulled&&!b.visible)
 assert.equal(a.geometry.drawRange.count,0)
 eye.x=43
 update()
 assert.ok(!a.visible&&a.frustumCulled&&b.visible)
 assert.deepEqual(a.geometry.drawRange,{start:3,count:12})
 assert.equal(b.geometry.drawRange.count,0)
 eye.x=41
 update()
 assert.ok(a.visible&&b.visible&&!b.frustumCulled)
 assert.equal(b.geometry.drawRange.count,Infinity)
 eye.x=46
 update()
 assert.equal(a.visible||b.visible,false)
})

test('jumping into a station mid-upload restores its draw range immediately',()=>{
 const mesh=new Mesh(new BoxGeometry()),eye=new Vector3(44,0,0)
 const update=stationVisibility([mesh],new Vector3(),eye)
 update()
 eye.x=3
 update()
 assert.ok(mesh.visible&&mesh.frustumCulled)
 assert.equal(mesh.geometry.drawRange.count,Infinity)
})
