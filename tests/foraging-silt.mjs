import test from 'node:test'
import assert from 'node:assert/strict'
import {foragingSilt} from '../src/foraging-silt.js'

test('the two sand fans share a single transparent batch and fine silt outlasts the grit',()=>{
 const sand=foragingSilt()
 const {geometry:g,material:m}=sand
 assert.ok(sand.isMesh&&g.isInstancedBufferGeometry&&sand.children.length===0)
 assert.ok(m.transparent&&m.depthTest&&!m.depthWrite)
 assert.equal(g.index.count,6)
 const {loft,flight}=g.attributes
 assert.ok(loft.isInstancedBufferAttribute&&flight.isInstancedBufferAttribute)
 assert.equal(g.instanceCount,loft.count)
 assert.equal(g.instanceCount,flight.count)
 assert.ok(g.instanceCount<=750)
 for(const side of [-1,1]){
  let cloud=0,grit=0,first=Infinity,lastCloud=0,lastGrit=0,forward=0,aft=0,crest=0
  for(let i=0;i<loft.count;i++){
   const x=loft.getX(i),y=loft.getY(i),z=loft.getZ(i)
   if(Math.sign(z)!==side)continue
   const birth=flight.getX(i),duration=flight.getY(i),r=flight.getZ(i)
   assert.ok(birth>=0&&duration>.8&&birth+duration<=3.9)
   assert.ok(Math.abs(z)>.24&&Math.abs(z)<.61)
   const reach=Math.hypot(x,z)
   assert.ok(reach>.32&&reach<.67&&y>0&&y<.31)
   assert.ok(reach+Math.abs(r)*1.12+.11<g.boundingSphere.radius)
   first=Math.min(first,birth)
   crest=Math.max(crest,y)
   if(x>.14)forward++
   if(x<-.08)aft++
   if(r<0){
    assert.ok(r>-.091&&r<-.04)
    lastCloud=Math.max(lastCloud,birth+duration)
    cloud++
   }else{
    assert.ok(r>.001&&r<.004)
    lastGrit=Math.max(lastGrit,birth+duration)
    grit++
   }
  }
  assert.ok(first<.12&&crest>.22&&forward>60&&aft>32)
  assert.ok(grit>=200&&cloud>=30&&lastCloud>3.4&&lastGrit<2.7)
 }
})

test('seeking the ray feeding clock only updates visibility and time, with no particle uploads',()=>{
 const sand=foragingSilt(),other=foragingSilt()
 const {flight,loft}=sand.geometry.attributes
 const age=sand.material.uniforms.age
 assert.equal(sand.visible,false)
 assert.deepEqual(other.geometry.attributes.flight.array,flight.array)
 assert.deepEqual(other.geometry.attributes.loft.array,loft.array)
 for(const t of [-3,0,.76,1.9,3.12,3.91,42,1.9,1.9,-.03,.76]){
  sand.userData.update(t)
  const live=t>=0&&t<3.9
  assert.equal(sand.visible,live)
  assert.equal(age.value,live?t:0)
  assert.equal(other.visible,false)
  assert.equal(sand.geometry.attributes.flight,flight)
  assert.equal(sand.geometry.attributes.loft,loft)
  assert.equal(flight.version+loft.version,0)
 }
})
