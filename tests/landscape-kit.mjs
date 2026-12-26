import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'
import {kit} from '../src/landscapes.js'

test('shared rock templates preserve the welded surface, normals, paint and seed sequence',()=>{
 const k=kit({},null,515),ref=kit({},null,515),rgb=[.123,.456,.789]
 for(const [x,y,z,w,h,d,detail] of [
  [1,2,-15,.92,.33,.55,0],[-2,7,-16,.83,.17,.4,0],
  [0,0,0,.1,.2,.1,1],[9,-4,21,.5,.4,.7,2],[3,4,5,1,2,3,4]
 ]){
  const raw=new T.IcosahedronGeometry(1,w>.6&&z> -15.5?Math.max(detail,3):detail)
  raw.deleteAttribute('uv')
  raw.deleteAttribute('normal')
  const g=mergeVertices(raw).clone(),p=g.attributes.position,b=ref.roll(0,6)
  for(let i=0;i<p.count;i++){
   const u=p.getX(i),v=p.getY(i),q=p.getZ(i)
   const m=1+.13*Math.sin(3.3*u+q*4+b)*Math.cos(5*v+b)+.08*Math.sin(11*q+2*v)*Math.sin(6*u+b)
   p.setXYZ(i,u*m*w,v*m*h,q*m*d)
  }
  g.computeVertexNormals()
  g.rotateY(ref.roll(-.4,.4)).translate(x,y,z)
  const result=k.blob(x,y,z,w,h,d,rgb,2,detail)
  assert.deepEqual(result.index.array,g.index.array)
  for(const key of ['position','normal'])assert.deepEqual(result.attributes[key].array,g.attributes[key].array)
  const {tint,uv}=result.attributes
  for(let i=0;i<p.count;i++){
   for(let j=0;j<3;j++)assert.equal(tint.array[i*3+j],Math.fround(rgb[j]))
   assert.equal(uv.getX(i),2)
   assert.equal(uv.getY(i),Math.fround(.74+.28*(p.getY(i)-y)/h))
  }
 }
 assert.equal(k.rnd(),ref.rnd())
})

test('deforming one batch cannot mutate shared rock templates or another batch',()=>{
 const create=()=>kit({},null,7).blob(1,2,3,.2,.3,.4,[.7,.8,.9])
 const a=create(),b=create()
 a.index.array.fill(0)
 a.attributes.position.array.fill(0)
 a.attributes.normal.array.fill(0)
 const c=create()
 for(const part of [b,c]){
  assert.notDeepEqual(part.index.array,a.index.array)
  for(const key of ['position','normal'])assert.notDeepEqual(part.attributes[key].array,a.attributes[key].array)
 }
 assert.deepEqual(b.index.array,c.index.array)
 assert.deepEqual(b.attributes.position.array,c.attributes.position.array)
})

test('batch painting reads original UVs and sequential indices avoid primitive restart',()=>{
 const k=kit({},null,37)
 for(const size of [65535,65538]){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(size*3),3))
  g.setAttribute('uv',new T.BufferAttribute(new Float32Array(size*2),2))
  g.attributes.uv.setXY(size-1,.125,.375)
  k.add(g,(x,y,z,i)=>[x,g.attributes.uv.getX(i),z],5,(x,y,z,i)=>g.attributes.uv.getY(i))
  assert.equal(g.attributes.tint.getY(size-1),.125)
  assert.equal(g.attributes.uv.getY(size-1),.375)
  assert.equal(g.index.array.constructor,size===65535?Uint16Array:Uint32Array)
  assert.equal(g.index.count,size)
  assert.ok(g.index.array.every((n,i)=>n===i))
 }
})
