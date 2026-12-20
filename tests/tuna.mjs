import test from 'node:test'
import assert from 'node:assert/strict'
import {tunaCourse,tunaWindow} from '../src/tuna.js'
import {gates,R} from '../src/course.js'

test('a tuna lane clears a high reef across the course seam without an abrupt climb',()=>{
 const course=tunaCourse({at:(x,z)=>Math.abs(z)<1.1&&x<R?3.35:-2})
 const route=course(0,2.11,-.91,-.53,2)
 let last=route(8),velocity,passed=false
 for(let i=1;i<=900;i++){
  const point=route(8+i/60),v=point.clone().sub(last).multiplyScalar(60)
  if(Math.abs(point.z)<1.1){
   passed=true
   assert.ok(point.y>4.02)
  }
  if(velocity)assert.ok(v.distanceTo(velocity)<.06)
  velocity=v
  last=point
 }
 assert.ok(passed)
})

test('tracking coasts to the last open pane at each gate',()=>{
 for(const gate of gates){
  let p=tunaWindow(gate+5),speed=2
  for(let i=1;i<=81;i++){
   const next=tunaWindow(gate+5-i*.05),v=(p.station-next.station)*40
   assert.ok(Math.abs(v-speed)<.04)
   assert.ok(next.station>=gate+2.7-1e-9)
   p=next;speed=v
  }
  assert.ok(p.done&&Math.abs(speed)<.001)
 }
})
