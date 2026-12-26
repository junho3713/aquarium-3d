import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Vector3} from 'three'
import {east,eastEnd,eastAnimals,eastNext} from '../src/east-route.js'
import {eastPose,lengths} from '../src/east-tank.js'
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
  advance(p,0,0,a.span)
  close(p.x,a.east-.61)
  advance(p,0,0,-a.span)
  close(p.x,a.west+.61)
  advance(p,0,axis-p.d,0)
  advance(p,0,0,a.x-p.x)
 }
 advance(p,0,0,18)
 close(p.x,eastEnd-.61)
 advance(p,0,0,bay.x-p.x)
 close(p.x,bay.x)
 assert.equal(section(p),11)
})

test('the larger Cretaceous hall joins both neighbours without moving the aisle',()=>{
 const [,islet,sea,ice]=east
 close(islet.east,sea.west)
 close(sea.east,ice.west)
 for(const dim of ['span','height','depth'])assert.ok(sea[dim]>islet[dim]*1.5)
 for(const x of [sea.west+.01,sea.x,sea.east-.01])assert.equal(section({x,d:axis}),16)
 for(const {id} of sea.animals){
  const o=new Object3D()
  eastPose(id,0,o)
  assert.ok(Math.abs(o.position.y-1.58-stops[id][5])<.8)
 }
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
 for(const [id,rear,front,reach] of [['mosa-pass',-.53,.51,.183],['elasmo',-.61,.68,.38],
  ['archelon',-.5,.53,.71],['narwhal',-.47,.91,.187],['beluga',-.508,.52,.199]]){
  const len=lengths[id][0],a=east.find(a=>a.animals.some(b=>b.id===id))
  const bounds=[[rear,0],[0,0],[front,0],[0,reach],[0,-reach]]
  for(let i=0;i<2400;i++){
   eastPose(id,i/20,o)
   for(const [u,z] of bounds){
    v.set(u*len,0,z*len).applyQuaternion(o.quaternion).add(o.position)
    assert.ok(v.z<-.31&&v.z>1.49-a.depth&&Math.abs(v.x)<a.span/2-1.7,`${id}: ${v.toArray()}`)
   }
  }
 }
})
