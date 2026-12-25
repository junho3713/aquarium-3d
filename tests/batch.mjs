import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {mergeGeometries as reference} from 'three/addons/utils/BufferGeometryUtils.js'
import {mergeGeometries} from '../src/batch.js'
import {armillary} from '../src/armillary.js'

function compare(parts,groups=false){
 const expected=reference(parts,groups)
 const actual=mergeGeometries(parts,groups)
 for(const key of ['index','attributes','morphAttributes','morphTargetsRelative','groups','drawRange'])
  assert.deepEqual(actual[key],expected[key])
 return actual
}

test('the indexed armillary batch is byte-equivalent and independent of its sources',()=>{
 const parts=[]
 armillary((g,x,y,z,color)=>{
  const tint=g.attributes.position.clone()
  for(let i=0;i<tint.count;i++)tint.setXYZ(i,...color)
  parts.push(g.translate(x,y,z).setAttribute('tint',tint))
 })
 const merged=compare(parts)
 assert.equal(merged.index.count,parts.reduce((n,g)=>n+g.index.count,0))
 for(const g of parts){
  assert.notEqual(merged.index.array.buffer,g.index.array.buffer)
  for(const [name,attr] of Object.entries(g.attributes))
   assert.notEqual(merged.attributes[name].array.buffer,attr.array.buffer)
 }
})

test('index width follows the largest referenced vertex including 65535 and sparse tails',()=>{
 function part(n,indices){
  const g=new T.BufferGeometry().setIndex(indices)
  return g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3))
 }
 for(const [offset,expected] of [[65532,Uint16Array],[65533,Uint32Array],[65536,Uint32Array]]){
  const a=part(offset,[0,1,2]),b=part(8,new T.Uint32BufferAttribute([2,0,1],1))
  const out=compare([a,b])
  assert.equal(out.index.array.constructor,expected)
  assert.deepEqual(Array.from(out.index.array),[0,1,2,offset+2,offset,offset+1])
 }
 compare([part(65536,[]),part(3,[])])
})

test('mixed attribute order, normalized data, interleaving, morphs and groups retain Three behavior',()=>{
 const a=new T.PlaneGeometry(),b=new T.PlaneGeometry()
 const jaw=a.attributes.position.clone()
 a.setAttribute('jawTravel',jaw)
 b.attributes={jawTravel:jaw.clone(),...b.attributes}
 compare([a,b])
 compare([a,b],true)
 compare([a.toNonIndexed(),b.toNonIndexed()])
 for(const g of [a,b])g.setAttribute('tint',new T.Uint8BufferAttribute([17,238,125,193],1,true))
 compare([a,b])
 for(const g of [a,b]){
  const data=new T.InterleavedBuffer(new Float32Array([1,2,3,4,5,6,7,8]),2)
  g.setAttribute('tint',new T.InterleavedBufferAttribute(data,1,1))
 }
 compare([a,b])
 for(const g of [a,b]){
  g.deleteAttribute('tint')
  g.morphAttributes.position=[jaw]
  g.morphTargetsRelative=true
 }
 compare([a,b])
})

test('incompatible inputs preserve the original failure and diagnostics',t=>{
 const error=t.mock.method(console,'error',()=>{})
 const a=new T.PlaneGeometry(),b=new T.PlaneGeometry()
 b.deleteAttribute('normal')
 for(const parts of [[a,b],[a,a.toNonIndexed()]]){
  error.mock.resetCalls()
  assert.equal(mergeGeometries(parts),null)
  const messages=error.mock.calls.map(call=>call.arguments)
  error.mock.resetCalls()
  assert.equal(reference(parts),null)
  assert.deepEqual(messages,error.mock.calls.map(call=>call.arguments))
 }
})
