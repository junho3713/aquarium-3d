import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Vector3} from 'three'
import {east,eastEnd,eastAnimals,span,eastNext} from '../src/east-route.js'
import {eastPose} from '../src/east-tank.js'
import {advance,extension,section,stops} from '../src/annex-route.js'
import {bay} from '../src/meadow-route.js'
import {programs} from '../src/discovery.js'

const axis=extension+bay.axis
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} vs ${b}`)
test('east aisle connects exactly five galleries and has no shortcut through the walls',()=>{
 const p={x:bay.x,d:axis}
 assert.deepEqual(east.map(a=>a.room),[13,14,16,17,19])
 assert.equal(eastAnimals.length,17)
 for(const a of east){
  advance(p,0,0,a.x-p.x)
  close(p.x,a.x)
  assert.equal(section(p),a.room)
  advance(p,0,12,0)
  close(p.d,extension+bay.glass-.62)
  advance(p,0,0,10)
  close(p.x,a.x+span/2-.61)
  advance(p,0,0,-20)
  close(p.x,a.x-span/2+.61)
  advance(p,0,axis-p.d,0)
  advance(p,0,0,a.x-p.x)
 }
 advance(p,0,0,18)
 close(p.x,eastEnd-.61)
 advance(p,0,0,bay.x-p.x)
 close(p.x,bay.x)
 assert.equal(section(p),11)
})

test('every eastern shortcut and theme shot opens a real window, preserving numbering gaps',()=>{
 const rooms=new Set()
 for(const {id} of programs.find(p=>p.id==='east').shots){
  const [x,d]=stops[id]
  rooms.add(section({x,d}))
 }
 assert.deepEqual([...rooms],east.map(a=>a.room))
 for(const a of east){
  let id=a.id
  for(const b of [...a.animals,a]){
   id=eastNext(a.room,id).id
   assert.equal(id,b.id)
   const [x,d]=stops[id]
   assert.equal(section({x,d}),a.room)
  }
 }
})

test('large animals stay behind the glass during a turn, including the tusk and tail',()=>{
 const o=new Object3D(),v=new Vector3()
 for(const [id,len,rear,front] of [['mosa-pass',5.88,-.52,.51],['elasmo',3.916,-.636,.645],
  ['narwhal',2.851,-.47,.91],['beluga',2.526,-.47,.5]]){
  for(let i=0;i<2400;i++){
   eastPose(id,i/20,o)
   for(const u of [rear,0,front]){
    v.set(u*len,0,0).applyQuaternion(o.quaternion).add(o.position)
    assert.ok(v.z<-.31&&v.z> -7.06&&Math.abs(v.x)<5.6,id)
   }
  }
 }
})
