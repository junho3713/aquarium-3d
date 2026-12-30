import test from 'node:test'
import assert from 'node:assert/strict'
import {BufferGeometry,Float32BufferAttribute,Matrix4,Scene,ShaderMaterial,Vector3} from 'three'
import {stockPasses} from '../src/tunnel-population.js'
import {schoolBatches,stockReefWindows} from '../src/tunnel-schools.js'
import {reefSpecies} from '../src/reef-gallery.js'
import {zoneIndex} from '../src/course.js'

function population(){
 const schools=[]
 const random={range:(a,b)=>(a+b)/2,pick:a=>a[0],rnd:()=>.5}
 function gather(n,s0,x0,y0,speed,len,span,depth,height,gold,over=false){
  const members=Array.from({length:n},(_,i)=>({
   u:span*(2*(i+.5)/n-1),x:0,y:0,len,phase:2.4*i,beat:8,gold,
   body:{stroke:new Vector3(0,1,0)}
  }))
  const g={s0,x0,y0,speed,span,over,phase:.17,members}
  schools.push(g)
  return g
 }
 const small=stockPasses(gather,random,1)
 const start=schools.length
 stockReefWindows(gather,1)
 return {schools,small,reef:schools.splice(start)}
}

test('every zone has contrasting schools on both banks and the skylights are no longer all silver',()=>{
 const {schools,small,reef}=population()
 const species=g=>g.kind??'jack'
 for(let i=0;i<5;i++)for(const side of [-1,1]){
  const coast=schools.filter(g=>!g.over&&zoneIndex(g.s0)===i&&Math.sign(g.x0)===side&&Math.abs(g.x0)<9)
  assert.ok(new Set(coast.map(species)).size>=5)
  assert.ok(coast.every(g=>g.kind||Math.abs(g.x0)>4))
 }
 const overhead=schools.filter(g=>g.over)
 assert.equal(overhead.length,24)
 assert.equal(new Set(overhead.map(species)).size,5)
 assert.ok(overhead.filter(g=>g.kind&&g.kind!=='mackerel').length>=10)
 const fish=schools.concat(small,reef).flatMap(g=>g.members)
 assert.equal(reef.flatMap(g=>g.members).length,120)
 assert.equal(fish.length,3393)
 assert.equal(new Set(fish).size,fish.length)
 const previous=60*(22+9+11)+23*29+57+22+39+20*13
 assert.ok(fish.length>=previous*.95&&fish.length<=previous)
 assert.ok(fish.every(f=>f.len>0&&Number.isFinite(f.beat)))
 const far=schools.filter(g=>g.x0< -10)
 assert.equal(far.length,20)
 assert.ok(far.every(g=>g.members.some(f=>f.len>.57)))
})

test('companion groups keep separate depths, phases, ranks and clocks',()=>{
 const {schools,small}=population()
 assert.equal(small.length,60)
 for(const [i,g] of small.entries()){
  const mid=schools[3*i]
  assert.notEqual(mid.kind,g.kind)
  assert.ok(mid.speed*g.speed<0&&mid.y0>g.y0)
  assert.notEqual(g.phase,mid.phase)
  assert.ok(g.members.some(f=>f.u<0)&&g.members.some(f=>f.u>0))
  assert.ok(g.members.every(f=>f.traits&&f.len<.4))
 }
})

test('passing reef batches preserve the anatomical mesh attributes and pick the matching resident card',()=>{
 const {schools,small}=population()
 const residents=reefSpecies.map(()=>{
  const geometry=new BufferGeometry().setIndex([0,1,3,0,3,2])
  geometry.setAttribute('position',new Float32BufferAttribute([0,0,0,1,0,0,0,1,0,1,1,0],3))
  geometry.setAttribute('tint',new Float32BufferAttribute(new Float32Array(12),3))
  return [geometry,new ShaderMaterial({uniforms:{pickKey:{value:0}}})]
 })
 const ids=reefSpecies.map(s=>s.id)
 const groups=schools.concat(small).filter(g=>ids.includes(g.kind))
 const cloud=schoolBatches(groups,null,null,new Scene(),residents)
 assert.equal(cloud.batches.length,5)
 cloud.begin()
 for(const g of groups){
  const b=g.batch,model=residents[ids.indexOf(g.kind)],key=b.base+b.mesh.count
  assert.equal(b.geometry.attributes.tint,model[0].attributes.tint)
  assert.equal(b.geometry.attributes.passMotion,b.features)
  assert.equal(model[0].attributes.stroke,undefined)
  assert.equal(model[1].uniforms.pickKey.value,0)
  cloud.put(g,g.members[0],new Matrix4())
  assert.equal(cloud.identify(key).model,model)
 }
 cloud.finish()
 cloud.begin()
 assert.equal(cloud.identify(0),undefined)
})
