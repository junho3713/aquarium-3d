import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {ruinBatches} from '../src/ruin-batches.js'
import {pivot,axle} from '../src/armillary.js'
import {Seabed} from '../src/swim-space.js'
import {courtLight} from '../src/coastal-light.js'
import {sceneryCulling} from '../src/view-culling.js'

function setup(){
 const bed=new Seabed(-1,0)
 const stone=(x,y,z,role=0)=>{
  const g=new T.BoxGeometry(1,1,1).translate(x,y,z)
  const uv=g.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setX(i,role)
  return g
 }
 const metal=stone(pivot.x+.7,pivot.y,pivot.z,6)
 const plates=[stone(0,0,-6),stone(6,1,-6),stone(0,0,-15),metal]
 const shafts=[stone(0,1,-6),stone(0,2,-6)]
 const reef=[stone(2,1,-6,3)]
 const mat=new T.MeshBasicMaterial()
 const sections=ruinBatches(plates,shafts,reef,(g,m)=>new T.Mesh(g,m),mat,bed)
 return {bed,sections,metal}
}

test('splitting the court preserves every face, without baking the columns into the floor',()=>{
 const {bed,sections}=setup()
 assert.equal(sections.length,5)
 assert.equal(sections.reduce((n,o)=>n+o.geometry.index.count,0),7*36)
 assert.equal(bed.at(-6,-6.85),.5)
 assert.equal(bed.at(-6,-12.85),1.5)
 assert.equal(bed.at(-15,-6.85),.5)
 assert.equal(bed.at(-6,-8.85),1.5)
 const clip=sceneryCulling(sections,60)
 const eye=new T.Vector3(-3,1,-6.85)
 const camera=new T.PerspectiveCamera(30,1,.1,60)
 camera.position.copy(eye)
 camera.lookAt(-6,1,-6.85)
 camera.updateMatrixWorld()
 clip(eye,new T.Frustum().setFromProjectionMatrix(
  new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)))
 assert.ok(sections.find(o=>o.geometry.index.count===3*36).visible)
 assert.ok(sections.some(o=>!o.visible))
})

test('the spinning inner instrument remains within both culling bounds',()=>{
 const {sections,metal}=setup()
 const g=sections.find(o=>o.geometry.attributes.uv.getX(0)>4.5).geometry
 for(let i=0;i<metal.attributes.position.count;i++){
  const point=new T.Vector3().fromBufferAttribute(metal.attributes.position,i)
  for(let a=0;a<6.29;a+=.08){
   const p=point.clone().sub(pivot).applyAxisAngle(axle,a).add(pivot)
   assert.ok(g.boundingBox.containsPoint(p))
   assert.ok(g.boundingSphere.containsPoint(p))
  }
 }
})

test('each section casts into one shared static mask even when it is out of view',()=>{
 const {sections}=setup()
 sections[0].visible=false
 let count=0,target=null
 const shadow=courtLight(sections,{
  getRenderTarget:()=>target,setRenderTarget:value=>{target=value},
  render(scene){
   count++
   assert.equal(target,shadow.target)
   assert.equal(scene.children.length,sections.length)
   for(const [i,o] of scene.children.entries()){
    assert.equal(o.geometry,sections[i].geometry)
    assert.ok(o.matrix.equals(sections[i].matrix))
    assert.ok(o.visible&&!o.frustumCulled)
   }
  }
 })
 shadow.expose(new T.Vector3(45,2,0))
 assert.equal(count,0)
 for(let i=0;i<10;i++)shadow.expose(new T.Vector3(-2,1,0))
 assert.equal(count,1)
 assert.equal(target,null)
})
