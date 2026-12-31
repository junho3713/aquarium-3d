import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {brookLife} from '../src/brook-life.js'
import {riverCrabs} from '../src/brook-crab.js'
import {fishLOD} from '../src/mesh-lod.js'

test('a cropped brook colony preserves individual IDs, poses and picking in either mesh',()=>{
 const grid=(n,m,point)=>{
  const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
  for(let i=0;i<p.count;i++)p.setXYZ(i,...point(i%(n+1)/n,Math.floor(i/(n+1))/m))
  g.computeVertexNormals()
  return g
 }
 const material=(fragmentShader,vertexShader,opts,uniforms,decl,vertexDecl)=>
  new T.ShaderMaterial({fragmentShader,vertexShader:vertexDecl+vertexShader,uniforms})
 const k=kit({grid,material,mesh:(g,m)=>new T.Mesh(g,m)},null,14)
 const group=new T.Group(),residents=[],motion=[],brook=brookLife(72)
 riverCrabs({k,material,group,residents,motion,brook},new Map())
 for(const [i,item] of residents.entries()){
  item.annex=true
  item.o.userData.pickId=47+i
 }
 const {batch,closeGeometry:high}=residents[0],low=batch.geometry
 const slot=low.attributes.brookSlot
 assert.equal(slot,high.attributes.brookSlot)
 assert.equal(batch.material.defines.BROOK_SLOTS,1)
 assert.match(batch.material.vertexShader,/individual=brookSlot;/)
 assert.match(batch.material.vertexShader,/objectKey=pickKey\+individual;/)
 const dummy=[new T.BoxGeometry()]
 const update=fishLOD(residents,{ray:dummy,clown:dummy,marlin:dummy,tuna:dummy,anemone:dummy,school:[]})
 const camera=new T.OrthographicCamera(-.38,.38,.38,-.38,.01,80)
 function check(x,ids,target){
  camera.position.set(x,.41,1)
  camera.updateMatrixWorld()
  update(camera,1080,target)
  assert.equal(batch.count,ids.length)
  assert.deepEqual([...slot.array.slice(0,batch.count)],ids)
  const m=new T.Matrix4()
  for(const [j,id] of ids.entries()){
   const o=residents[id].o
   batch.getMatrixAt(j,m)
   m.premultiply(batch.matrix)
   assert.ok(m.elements.every((v,k)=>Math.abs(v-o.matrix.elements[k])<1e-6))
   assert.equal(batch.userData.pickId+slot.getX(j),o.userData.pickId)
  }
 }
 // The first animal is outside this crop. Its transform still anchors
 // both visible crab models, even while they walk in opposite directions.
 check(1.3,[1,4],residents[4])
 assert.equal(batch.geometry,high)
 const version=batch.instanceMatrix.version,keys=slot.version
 check(1.3,[1,4],residents[4])
 assert.equal(batch.instanceMatrix.version,version)
 brook.bottom[1].p.x+=.06
 brook.bottom[4].p.x-=.05
 motion[0](1)
 check(1.3,[1,4])
 assert.ok(batch.instanceMatrix.version>version)
 assert.equal(slot.version,keys)
 // A paused pan, camera reversal, and zoom-out all reuse that same pose.
 check(3.5,[2])
 check(-1,[0])
 check(12,[])
 check(-3.55,[3])
 camera.zoom=.07
 camera.updateProjectionMatrix()
 check(0,[0,1,2,3,4])
 assert.equal(batch.geometry,low)
})
