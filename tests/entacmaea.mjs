import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {bubbleTip} from '../src/entacmaea.js'
import {fishLOD} from '../src/mesh-lod.js'

// The low-detail builder recognizes ocean.grid's indexed cell order.
function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),{position,uv}=g.attributes,index=[]
 for(let i=0;i<position.count;i++){
  const u=i%(n+1)/n,v=Math.floor(i/(n+1))/m
  position.setXYZ(i,...point(u,v))
  uv.setXY(i,u,v)
  if(u&&v)index.push(i-n-2,i-n-1,i, i-n-2,i,i-1)
 }
 g.setIndex(index)
 g.computeVertexNormals()
 return g
}
function paint(g,c){
 const xyz=g.attributes.position,colors=new Float32Array(xyz.count*3)
 for(let i=0;i<xyz.count;i++){
  colors.set(typeof c==='function'?c(xyz.getX(i),xyz.getY(i),xyz.getZ(i),i):c,3*i)
 }
 g.setAttribute('tint',new T.BufferAttribute(colors,3))
 return g
}
const material=()=>new T.MeshBasicMaterial({side:T.DoubleSide})
const model=bubbleTip({grid,paint,material})
const [g,mat]=model,{position,normal,tint,uv}=g.attributes
const V=(...p)=>new T.Vector3(...p)
const base=g.index.array.findIndex(j=>tint.getX(j)>0)

test('the new colony preserves the ledge envelope in a single indexed surface',()=>{
 g.computeBoundingBox()
 const {min,max}=g.boundingBox
 assert.ok(min.y<-.09&&max.y>.26&&max.y<.33)
 assert.ok(max.x-min.x>.65&&max.x-min.x<.77)
 assert.ok(max.z-min.z>.64&&max.z-min.z<.77)
 assert.equal(g.userData.species,'anemone')
 assert.ok(g.index.count/3<44000)
 assert.equal(g.groups.length,0)
 const n=V()
 for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
 for(let i=0;i<position.count;i++)assert.ok(n.fromBufferAttribute(normal,i).length()>.99)
})

test('the foot extends through the rock surface and every tentacle is anchored',()=>{
 const disc=new T.Mesh(g.clone(),mat)
 disc.geometry.setDrawRange(0,base)
 const ray=new T.Raycaster(V(),V(0,-1,0))
 for(let i=0;i<16;i++){
  const a=i*Math.PI/8+.13
  ray.ray.origin.set(.137*Math.cos(a),.35,.137*Math.sin(a))
  const hits=ray.intersectObject(disc,false)
  assert.ok(hits[0].point.y>.02&&hits.at(-1).point.y<-.065)
 }
 const arms=new Set()
 ray.ray.direction.set(0,1,0)
 for(let i=0;i<position.count;i++){
  if(tint.getX(i)===0||uv.getX(i)!==0)continue
  arms.add(tint.getY(i))
  ray.ray.origin.fromBufferAttribute(position,i)
  assert.ok(ray.intersectObject(disc,false).length,'unrooted tentacle at vertex '+i)
 }
 assert.ok(arms.size>150)
})

test('the distant LOD reuses attributes, the entire foot and every tapered tip',()=>{
 const parent=new T.Group(),o=new T.Mesh(g,mat),info={o,model,length:.72}
 parent.add(o)
 const update=fishLOD([info],{ray:model,clown:model,tuna:model,marlin:model,anemone:model,school:[]})
 const low=o.geometry
 assert.equal(low.attributes.position,position)
 assert.ok(low.index.count/3<13500)
 assert.deepEqual(low.index.array.slice(0,base),g.index.array.slice(0,base))
 const tips=new Set(),all=new Set()
 for(let j=0;j<tint.count;j++)if(tint.getX(j)>0)all.add(tint.getY(j))
 for(const i of low.index.array)if(tint.getX(i)>0&&uv.getX(i)===1)tips.add(tint.getY(i))
 assert.deepEqual(tips,all)
 const camera=new T.PerspectiveCamera(66,1,.035,80)
 for(const [depth,expected] of [[2,g],[18,low]]){
  camera.position.z=depth
  camera.updateMatrixWorld()
  update(camera)
  assert.equal(o.geometry,expected)
 }
})
