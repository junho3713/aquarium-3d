import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {bubbleVortex} from '../src/bubble-vortex.js'

test('the air core has a closed, outward-facing tube and separate four-corner beads',()=>{
 const group=bubbleVortex()
 assert.equal(group.children.length,1)
 const mesh=group.children[0]
 assert.ok(mesh.isMesh)
 const {index,attributes:{position,uv,air},boundingSphere}=mesh.geometry
 assert.ok(index.count/3<4000)
 assert.equal(position.count,air.count)
 assert.equal(position.count,uv.count)
 assert.ok(boundingSphere.radius<1)
 const edges=new Set(),normal=new Vector3(),radial=new Vector3()
 function coreVertex(i){
  const r=.2+.012*uv.getX(i)
  return new Vector3(r*position.getX(i),r*position.getY(i),.012*uv.getY(i))
 }
 let flecks=0,fragments=0
 for(let face=0;face<index.count;face+=3){
  const a=index.getX(face),b=index.getX(face+1),c=index.getX(face+2)
  assert.equal(air.getX(a),air.getX(b))
  assert.equal(air.getX(a),air.getX(c))
  if(air.getX(a)!==0){
   if(air.getX(a)>0)flecks++
   else fragments++
   assert.ok(air.getY(a)>1.38&&air.getY(a)<2.14)
   assert.equal(air.getY(a),air.getY(c))
   const signed=(uv.getX(b)-uv.getX(a))*(uv.getY(c)-uv.getY(a))-
      (uv.getX(c)-uv.getX(a))*(uv.getY(b)-uv.getY(a))
   assert.equal(signed,4)
   continue
  }
  const p=coreVertex(a)
  normal.crossVectors(coreVertex(b).sub(p),coreVertex(c).sub(p))
  radial.set(position.getX(a)*uv.getX(a),position.getY(a)*uv.getX(a),uv.getY(a))
  assert.ok(normal.dot(radial)>0)
  for(const [i,j] of [[a,b],[b,c],[c,a]]){
   if(!edges.delete(j*position.count+i))edges.add(i*position.count+j)
  }
 }
 assert.equal(edges.size,0)
 assert.ok(flecks>=24&&fragments>=80&&fragments>flecks)
})

test('vortex uniforms seek without rebuilding the mesh or overriding gallery visibility',()=>{
 const group=bubbleVortex(),mesh=group.children[0],{geometry,material}=mesh
 const {update}=group.userData
 const {uniforms}=material
 assert.ok(material.transparent&&material.depthTest&&!material.depthWrite)
 assert.ok(!mesh.visible)
 group.visible=false
 for(const age of [1.731,.2,2.6,0,1.731]){
  update(age,.21,.72,2.622)
  assert.ok(mesh.visible&&!group.visible)
  assert.equal(mesh.geometry,geometry)
  assert.equal(mesh.material,material)
  assert.equal(material.uniforms,uniforms)
  assert.equal(uniforms.age.value,age)
  assert.equal(uniforms.radius.value,.21)
  assert.equal(uniforms.fade.value,.72)
  assert.equal(uniforms.level.value,2.622)
 }
 for(const [age,r,fade] of [[-.1,.1,1],[2.61,.19,1],[1,0,1],[.5,.1,0]]){
  update(age,r,fade,2.622)
  assert.ok(!mesh.visible)
 }
})
