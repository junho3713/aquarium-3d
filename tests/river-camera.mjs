import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {motion,residents} from './river-school-fixture.js'
import {riverTarget,selectRiverFish,riverSubject,riverAction,shoalZoom} from '../src/river-camera.js'
import {gulpAt,riverBreaths,riverCenter,riverPass,riverPeriod} from '../src/pirarucu.js'
import {programs} from '../src/discovery.js'

const fish=residents.filter(f=>f.model==='piranha')
const mesh=fish[0].batch.geometry
const {position,normal,uv}=mesh.attributes
const point=i=>new Vector3().fromBufferAttribute(position,i)
const kind=i=>Math.round(uv.getX(i))

test('both piranha shoals share the new sculpt within the previous triangle budget',()=>{
 assert.equal(fish.length,36)
 assert.equal(new Set(fish.map(f=>f.batch)).size,2)
 assert.ok(fish.every(f=>f.batch.geometry===mesh))
 assert.ok(mesh.index.count/3<=1710)
 const edges=new Map(),parts=new Set()
 for(let i=0;i<position.count;i++){
  parts.add(kind(i))
  assert.ok(point(i).length()<.53)
  assert.ok(Math.abs(new Vector3().fromBufferAttribute(normal,i).length()-1)<1e-5)
 }
 assert.equal(parts.size,8)
 for(let i=0;i<mesh.index.count;i+=3){
  const [a,b,c]=mesh.index.array.subarray(i,i+3)
  assert.equal(kind(a),kind(c))
  assert.equal(kind(a),kind(b))
  assert.ok(point(b).sub(point(a)).cross(point(c).sub(point(a))).lengthSq()>1e-14)
  if(kind(a)!==0)continue
  for(const [u,v] of [[a,b],[b,c],[c,a]]){
   const id=Math.min(u,v)*position.count+Math.max(u,v)
   edges.set(id,(edges.get(id)??0)+1)
  }
 }
 assert.ok([...edges.values()].every(n=>n===2))
})

test('the piranha has a projecting chin and two shallow eyes with a buried skirt',()=>{
 const sides=new Set()
 let tip=-1,upper=-1
 for(let i=0;i<position.count;i++){
  const p=point(i)
  if(kind(i)===0){
   if(p.y<-.03)tip=Math.max(p.x,tip)
   if(p.y>.015)upper=Math.max(p.x,upper)
  }
  if(kind(i)===7){
   sides.add(Math.sign(p.z))
   const r=Math.hypot(mesh.attributes.tint.getX(i),mesh.attributes.tint.getY(i))
   if(r>.999)assert.ok(Math.abs(p.z)<.064)
   assert.ok(Math.abs(p.z)<.087)
  }
 }
 assert.equal(sides.size,2)
 assert.ok(tip-upper>.012)
})

test('picking and reopening any of 56 small fish uses its own path in both orientations',()=>{
 const annex={residents,riverClock:{offset:71}}
 for(const t of [0,2.93,21.5,33,93.45]){
  for(const move of motion)move(t)
  for(const info of residents)for(const aspect of [.46,1.9]){
   const wing={view:info.model},recalled={view:info.model}
   selectRiverFish(wing,annex,t,info,false,false,false)
   selectRiverFish(recalled,annex,t,{shoalSlot:wing.shoalSlot},true,true,true)
   assert.deepEqual(recalled,wing)
   assert.deepEqual(residents.filter(r=>riverSubject(wing,r)),[info])
   const p=new Vector3(...riverTarget(recalled,t,null,aspect))
   assert.ok(info.o.position.distanceTo(p)<1e-6)
   assert.ok(Math.abs(recalled.paneOffset)<7.38)
   recalled.focusRange=1.08-p.z
   const width=2*recalled.focusRange*Math.tan(Math.PI/6)*aspect/shoalZoom(recalled,60,aspect)
   assert.ok(width>info.length*1.42)
  }
 }
 assert.equal(annex.riverClock.offset,71)
})

test('invalid album ids cannot redirect the camera outside the two shoals',()=>{
 for(const view of ['discus','piranha'])for(const shoalSlot of [-1,2.1,Infinity,'1',3599]){
  const wing={view}
  selectRiverFish(wing,{residents},4,{shoalSlot},true,false,true)
  const featured=residents.find(r=>r.model===view&&r.featured)
  assert.ok(riverSubject(wing,featured))
  assert.ok(riverTarget(wing,4,null,1).every(Number.isFinite))
 }
})

test('at both ends of the window the breathing lens leads the chosen head',()=>{
 for(const {slot,advance} of riverBreaths)for(let i=-20;i<=20;i++){
  const t=gulpAt-advance+riverPeriod*i,wing={view:'pirarucu',riverSlot:slot}
  const centre=riverCenter(t,slot),mouth=riverPass(t,slot)
  const target=riverTarget(wing,t,null,.52)
  assert.ok(Math.abs(wing.paneOffset)<7.38)
  for(let j=0;j<3;j++)assert.ok(Math.abs(target[j]-(centre[j]*.529+mouth[j]*.471))<1e-7)
 }
})

test('the window offers the two surface events and a way out of a shoal closeup',()=>{
 assert.deepEqual(['amazon','arowana','pirarucu'].map(view=>riverAction({view}).id),['arowana','pirarucu','amazon'])
 const follow=riverAction({view:'piranha'})
 assert.equal(follow.shoalSlot,7)
 assert.equal(riverAction({view:'piranha',shoalSlot:0}).shoalSlot,undefined)
 const shot=(tour,id)=>programs.find(p=>p.id===tour).shots.find(s=>s.id===id)
 assert.ok(shot('feeding','arowana').duration>=16)
 assert.ok(shot('life','pirarucu').duration>riverPeriod-Math.abs(riverBreaths[1].advance)+2.32)
})
