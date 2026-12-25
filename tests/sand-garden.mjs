import assert from 'node:assert/strict'
import test from 'node:test'
import {changingSkin,visitors,sandHeight,shorePoint} from '../src/sand-garden.js'
import {shoreX,shoreD,shoreViews} from '../src/shore-cases.js'
import {extension,section,stops,advance,circuit} from '../src/annex-route.js'

test('each east wall stop is on foot and points into its own window from both viewing distances',()=>{
 for(const [animal,overview] of Object.entries(shoreViews)){
  for(const view of [overview,animal]){
   const [x,d,a]=stops[view],p={x,d}
   assert.equal(d,extension+shoreD[animal])
   assert.equal(section(p),3)
   assert.ok(x<shoreX&&a===-Math.PI/2)
   advance(p,a,10,0)
   assert.equal(p.d,d)
   assert.ok(p.x>x&&p.x<shoreX)
   assert.ok(circuit.some(([X,D,yaw])=>Math.abs(D-d)<.15&&Math.abs(X-x)<1.75&&-Math.sin(yaw)>.92))
  }
 }
})

test('a still observer can see the colony return, with no repeated alarm or paused drift',()=>{
 const visitor=visitors()
 visitor.update(2.4,.05,0)
 assert.equal(visitor.level(),0)
 visitor.update(.585,.05,2.1)
 for(let i=0;i<30;i++)visitor.update(.62,.06,2.1)
 assert.equal(visitor.level(),1)
 visitor.update(.585,.05,5.1)
 assert.ok(visitor.level()>.14&&visitor.level()<.74)
 for(let t=7;t<=90;t++){
  visitor.update(t%2?1.4:.57,0,t)
  assert.equal(visitor.level(),0)
 }
 visitor.update(.4,3.46,91)
 visitor.update(.45,0,92)
 assert.equal(visitor.level(),1)
})

test('the cuttlefish completes one continuous display and never enters the substrate or back wall',()=>{
 const last=changingSkin(0),current=new Float64Array(7)
 let dark=0,light=0,pulse=0
 for(let i=1;i<=1920;i++){
  const [x,y,z,, ,color,wave]=changingSkin(i/60,current)
  assert.ok(Math.abs(x)+.26<.63&&y-.084>.15&&z+.13<0&&z-.13>-.711)
  assert.ok(current.every((v,j)=>Math.abs(v-last[j])<.02))
  if(color>.9)dark++
  if(color<.1)light++
  if(wave>.9)pulse++
  assert.deepEqual(current,shorePoint('cuttlefish',i/60,false,new Float64Array(7)))
  last.set(current)
 }
 assert.ok(dark>300&&light>300&&pulse>100)
 const first=changingSkin(0)
 assert.ok(current.every((v,j)=>Math.abs(v-first[j])<1e-8))
})

test('motion reduction fixes both targets while keeping them within the habitat',()=>{
 for(const id of Object.keys(shoreD)){
  const first=shorePoint(id,0,true,new Float64Array(7))
  const [x,y,z]=first
  assert.ok(y>sandHeight(x,z)&&y<.57&&z<-.19&&z>-.5)
  for(let t=0;t<110;t++)assert.deepEqual(shorePoint(id,t,true,new Float64Array(7)),first)
 }
})
