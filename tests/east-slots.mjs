import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {eastTank} from '../src/east-tank.js'
import {byRoom} from '../src/east-route.js'
import {kit} from '../src/landscapes.js'
import {fishLOD,memberReach} from '../src/mesh-lod.js'

function tank(room){
 const grid=(n,m,fn)=>{
  const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position,index=[]
  for(let i=0;i<p.count;i++){
   const x=i%(n+1),y=Math.floor(i/(n+1))
   p.setXYZ(i,...fn(x/n,y/m))
   if(x&&y)index.push(i-n-2,i-n-1,i,i-n-2,i,i-1)
  }
  return g.setIndex(index)
 }
 const material=(fs,vs,opts,uniforms={},decl='',vertex='')=>new T.ShaderMaterial({
  ...opts,uniforms,vertexShader:vertex+vs,fragmentShader:decl+fs
 })
 const model=()=>[new T.BoxGeometry(),material()]
 const k=kit({grid,material,mesh:(g,m)=>new T.Mesh(g,m)},null,1737+room)
 const group=new T.Group(),motion=[],residents=[]
 eastTank(byRoom.get(room),new Map(),{'island-turtle':model(),'reef-pup':model()})({group,k,material,motion,residents})
 group.position.set(0,0,0)
 for(const [i,r] of residents.entries()){
  r.annex=true
  r.o.userData.pickId=47+i
 }
 const frame=t=>{
  for(const move of motion)move(t)
  group.updateMatrixWorld()
 }
 const draw=fishLOD(residents,{clown:model(),ray:model(),marlin:model(),tuna:model(),anemone:model(),school:[]})
 return {frame,draw,residents,group}
}

for(const [room,animals] of [[13,['archer','fiddler']],[14,['hermit']],[19,['koi','goldfish']]]){
 test('east tank '+room+' preserves identities through crops and re-entry',t=>{
  const {frame,draw,residents,group}=tank(room)
  const camera=new T.OrthographicCamera(-.15,.15,.15,-.15,.01,80)
  camera.up.set(0,0,-1)
  for(const id of animals){
   frame(6)
   const members=residents.filter(r=>r.model===id)
   const {batch,brookSlot}=members[0],last=members.at(-1)
   const shader=batch.material.vertexShader
   assert.equal(batch.material.defines.BROOK_SLOTS,1)
   assert.match(shader,/individual=brookSlot;/)
   assert.match(shader,/objectKey=pickKey\+individual;/)
   assert.doesNotMatch(shader,/\[gl_InstanceID\]|gl_InstanceID==0/)
   if(id==='koi')assert.match(shader,/biteDrive\[int\(individual\)\]/)
   if(id==='archer')assert.match(shader,/individual==0\.\?archerBite/)
   if(id==='hermit')assert.match(shader,/hermitStride\[int\(individual\)\]/)
   const aim=last.o.position
   camera.position.set(aim.x,6,aim.z)
   camera.lookAt(aim)
   camera.zoom=1
   camera.updateProjectionMatrix()
   camera.updateMatrixWorld()
   draw(camera,1080,last)
   const high=batch.geometry,reach=memberReach(high)
   const frustum=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
   const visible=members.flatMap(({o,length},i)=>frustum.intersectsSphere(new T.Sphere(o.position,reach*length))?[i]:[])
   const check=indices=>{
    assert.equal(batch.geometry.attributes.brookSlot,brookSlot)
    assert.equal(batch.count,indices.length)
    assert.deepEqual(Array.from(brookSlot.array.slice(0,batch.count)),indices)
    indices.forEach((i,j)=>{
     const pose=new T.Matrix4()
     batch.getMatrixAt(j,pose)
     pose.premultiply(batch.matrix)
     assert.equal(batch.userData.pickId+brookSlot.getX(j),members[i].o.userData.pickId)
     assert.ok(pose.elements.every((e,n)=>Math.abs(e-members[i].o.matrix.elements[n])<1e-5))
    })
   }
   check(visible)
   t.diagnostic(id+' '+batch.count+'/'+members.length+' × '+high.index.count/3+' triangles')
   assert.ok(batch.count<members.length)
   const version=batch.instanceMatrix.version
   draw(camera)
   check(visible)
   assert.equal(batch.instanceMatrix.version,version)
   camera.position.x=40
   camera.updateMatrixWorld()
   draw(camera)
   check([])
   group.visible=false
   frame(8)
   draw(camera)
   group.visible=true
   camera.position.x=0
   camera.zoom=.005
   camera.updateProjectionMatrix()
   camera.updateMatrixWorld()
   draw(camera)
   check(members.map((_,i)=>i))
   assert.ok(batch.geometry.index.count<high.index.count)
   // Look along a line of sight with both a close and a distant
   // individual. The nearer one must still raise the whole batch's LOD.
   const near=last.o.position,mixed=new T.PerspectiveCamera(60,1,.01,80)
   const depth=r=>near.distanceTo(r.o.position)/r.length
   const far=members.reduce((a,b)=>depth(a)>depth(b)?a:b)
   mixed.position.subVectors(near,far.o.position).setLength(last.length*2).add(near)
   mixed.lookAt(far.o.position)
   mixed.updateMatrixWorld()
   const pixels=270*mixed.projectionMatrix.elements[5]
   assert.ok(pixels*far.length/mixed.position.distanceTo(far.o.position)<150)
   draw(mixed,540)
   assert.ok(batch.geometry===high)
   assert.ok(brookSlot.array.subarray(0,batch.count).includes(members.indexOf(far)))
   assert.equal(brookSlot.array[batch.count-1],members.length-1)
  }
 })
}
