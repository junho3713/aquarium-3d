import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Vector3} from 'three'
import {cleanerPose,cleaning,shelter} from '../src/reef-life.js'

test('the cleaner enters only when the mouth is held open and leaves before closing',()=>{
 let visits=0,inside=false
 for(let frame=-180;frame<1500;frame++){
  const {open,approach,brush}=cleaning(frame/60)
  for(const value of [open,approach,brush])assert.ok(value>=0&&value<=1)
  if(approach>.5)assert.equal(open,1)
  if(brush>0)assert.equal(approach,1)
  if(!inside&&approach>.5)visits++
  inside=approach>.5
 }
 assert.equal(visits,2)
})

test('the cleaner follows the eel’s moving lips in local coordinates',()=>{
 const eel=new Object3D(),shrimp=new Object3D()
 eel.position.set(3,2.5,-12)
 eel.rotation.set(.028,-2.7,.062,'YZX')
 eel.scale.setScalar(1.92)
 const last=new Vector3()
 for(let i=0;i<1800;i++){
  const t=i/60
  cleanerPose(shrimp,eel,t)
  if(i)assert.ok(last.distanceTo(shrimp.position)<.013)
  last.copy(shrimp.position)
  if(cleaning(t).brush===1){
   const lip=eel.worldToLocal(shrimp.position.clone())
   assert.ok(Math.abs(lip.x-.491-.034*Math.sin(.61*t))<.005)
   assert.ok(Math.abs(lip.y-.019-.032*Math.sin(.71*t))<.007)
   assert.ok(Math.abs(lip.z-.019+.028*Math.sin(.53*t+.491*4))<.001)
  }
 }
})

test('clownfish pause in cover, dive faster than they return, and stagger their response',()=>{
 const run=(fps,index,distance,initial)=>{
  let x=initial
  for(let i=0;i<fps/2;i++)x=shelter(x,distance,1/fps,index)
  return x
 }
 const hidden=run(60,0,.71,0),leaving=run(60,0,4,1)
 assert.ok(hidden>.95&&leaving>.5)
 assert.ok(run(60,4,.71,0)<hidden)
 assert.ok(run(60,4,4,1)<leaving)
 for(const fps of [30,120])assert.ok(Math.abs(run(fps,0,.71,0)-hidden)<1e-6)
 assert.equal(shelter(hidden,4,0,0),hidden)
 assert.equal(shelter(hidden,4,5,0),0)
 assert.equal(shelter(0,.62,-3,0),1)
})
