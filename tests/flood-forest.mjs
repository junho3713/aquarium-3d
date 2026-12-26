import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {buildForest} from '../src/flood-forest.js'

test('flooded forest keeps the river channel clear and shares fish shadows with the bed',()=>{
 const grid=(n,m,fn)=>{
  const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
  for(let i=0;i<p.count;i++)p.setXYZ(i,...fn(i%(n+1)/n,Math.floor(i/(n+1))/m))
  g.computeVertexNormals()
  return g
 }
 const material=(_,__,opts,uniforms)=>new T.ShaderMaterial({uniforms})
 const k=kit({grid,mesh:(g,m)=>new T.Mesh(g,m),material},null,1972)
 const points=buildForest({k,material})
 assert.equal(points.length,18)
 assert.equal(new Set(points).size,18)
 assert.ok(k.objects.some(o=>o.material.uniforms.swimShadow?.value===points))
 assert.ok(k.objects.length<=4)
 let triangles=0
 const box=new T.Box3(),p=new T.Vector3()
 const channel=new T.Box3(new T.Vector3(-6.92,.39,-5.44),new T.Vector3(6.92,2.82,0))
 for(const {geometry:g} of k.objects){
  for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
  g.computeBoundingBox()
  const {min,max}=g.boundingBox
  assert.ok(min.x>=-8&&max.x<=8&&min.y>=0&&max.y<=6.1&&min.z>=-8&&max.z<=0)
  const ix=g.index.array
  triangles+=ix.length/3
  for(let i=0;i<ix.length;i+=3){
   box.makeEmpty()
   for(let j=i;j<i+3;j++)box.expandByPoint(p.fromBufferAttribute(g.attributes.position,ix[j]))
   assert.ok(!channel.intersectsBox(box),'a branch crosses the swimming lane')
  }
 }
 assert.ok(triangles<110000)
})
