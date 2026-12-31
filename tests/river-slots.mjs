import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {motion,residents} from './river-school-fixture.js'
import {riverTarget,shoalZoom} from '../src/river-camera.js'
import {stops} from '../src/annex-route.js'
import {fishLOD} from '../src/mesh-lod.js'

const batches=[...new Set(residents.map(r=>r.batch))]
const group=residents[0].batch.parent
for(const [i,info] of residents.entries()){
 info.annex=true
 info.o.userData.pickId=104+i
}
const dummy=[new T.BoxGeometry()]
const draw=fishLOD(residents,{ray:dummy,clown:dummy,marlin:dummy,tuna:dummy,anemone:dummy,school:[]})
const triangles=()=>batches.reduce((sum,b)=>sum+b.count*b.geometry.index.count/3,0)
const camera=new T.PerspectiveCamera(60,16/9,.035,85)
function aim(time,info){
 const {model:view,shoalSlot}=info
 const wing={view,shoalSlot}
 const point=new T.Vector3(...riverTarget(wing,time,null,camera.aspect))
 camera.position.set(wing.paneOffset,1.58+stops[view][5],17.8+stops[view][0])
 wing.focusRange=point.distanceTo(camera.position)
 camera.zoom=shoalZoom(wing,camera.fov,camera.aspect)
 camera.lookAt(point)
 camera.updateProjectionMatrix()
 camera.updateMatrixWorld()
 draw(camera,1080,info)
}
const frustum=new T.Frustum(),clip=new T.Matrix4(),sphere=new T.Sphere()
const members=new Map(batches.map(b=>[b,residents.filter(r=>r.batch===b)]))
const slots=b=>b.material.uniforms.shoalSlots.value
function check(target){
 frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 const m=new T.Matrix4()
 let original=0
 for(const [batch,school] of members){
  // Previously Three could discard only whole batches by their combined sphere.
  if(frustum.intersectsObject(batch))original+=school.length*batch.geometry.index.count/3
  const expected=[]
  for(const [i,fish] of school.entries()){
   sphere.set(fish.o.position,.66*fish.length)
   if(fish===target||frustum.intersectsSphere(sphere))expected.push(i)
  }
  assert.deepEqual([...slots(batch).slice(0,batch.count)],expected)
  for(let j=0;j<batch.count;j++){
   const id=slots(batch)[j],fish=school[id]
   batch.getMatrixAt(j,m)
   m.premultiply(batch.matrix)
   assert.ok(m.elements.every((x,k)=>Math.abs(x-fish.o.matrix.elements[k])<1e-6))
   assert.equal(batch.userData.pickId+id,fish.o.userData.pickId)
   assert.equal(batch.material.uniforms.finDrive.value[id],Math.fround(fish.o.userData.thrust))
  }
 }
 return original
}

test('Amazon portraits submit only visible fish while retaining the original IDs and fin strokes',()=>{
 assert.equal(new Set(batches.map(b=>b.geometry)).size,2)
 assert.equal(new Set(batches.map(slots)).size,5)
 for(const batch of batches){
  const shader=batch.material.vertexShader
  assert.match(shader,/member=shoalSlots\[gl_InstanceID\]/)
  assert.match(shader,/objectKey=pickKey\+float\(member\)/)
  assert.match(shader,/finDrive\[member\]/)
 }
 for(const time of [0,.1,.2,3.67,7,14.54]){
  for(const move of motion)move(time)
  group.updateMatrixWorld()
  for(const fish of residents){
   aim(time,fish)
   const original=check(fish)
   // The featured piranha and discus sit among open water on this frame.
   if(time===0&&fish.featured)assert.ok(triangles()<original*.3)
  }
 }
})

test('a paused pan or resize repacks both banks without stale matrices or repeated uploads',()=>{
 const fish=residents[25]
 for(const move of motion)move(2.4)
 group.updateMatrixWorld()
 aim(2.4,fish)
 check(fish)
 const versions=()=>batches.map(b=>b.instanceMatrix.version)
 const before=versions()
 draw(camera,1080,fish)
 assert.deepEqual(versions(),before)
 camera.aspect=.46
 camera.updateProjectionMatrix()
 draw(camera,844,fish)
 check(fish)
 // No pose advances between looking away and returning to a full view.
 camera.position.set(0,1.14,6)
 camera.lookAt(0,1.14,12)
 camera.updateMatrixWorld()
 draw(camera,844)
 assert.equal(triangles(),0)
 camera.lookAt(0,1.14,-2)
 camera.aspect=16/9
 camera.zoom=1
 camera.updateProjectionMatrix()
 camera.updateMatrixWorld()
 draw(camera,1080)
 assert.equal(triangles(),check())
 assert.equal(batches.reduce((sum,b)=>sum+b.count,0),residents.length)
})
