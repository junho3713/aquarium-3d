import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {mackerelBody,mackerelSkin} from '../src/mackerel.js'
import {buildShoal} from '../src/shoal.js'

const g=mackerelBody(),{position,normal,uv}=g.attributes
const point=i=>new T.Vector3().fromBufferAttribute(position,i)
const kind=i=>Math.floor(uv.getX(i)+.001)
const index=g.index.array
const mesh=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide}))
function hits(x,y,side=1){
 return new T.Raycaster(new T.Vector3(x,y,side),new T.Vector3(0,0,-side)).intersectObject(mesh,false)
}

test('Pacific chub mackerel uses the shared school rig and instancing budget',()=>{
 assert.deepEqual(Object.keys(g.attributes).sort(),['normal','position','uv'])
 assert.ok(index instanceof Uint16Array&&index.length<=404*3)
 assert.deepEqual([g.boundingBox.min.x,g.boundingBox.max.x],[-.5,.5])
 const extents=Array.from({length:8},()=>new T.Box3())
 for(const a of [position,normal,uv])assert.ok(a.array.every(Number.isFinite))
 for(let i=0;i<position.count;i++){
  const v=point(i)
  if(Math.abs(v.z)>.095)assert.equal(kind(i),5)
  extents[kind(i)].expandByPoint(v)
 }
 const trunk=extents[0].getSize(new T.Vector3())
 assert.ok(trunk.y<.205&&trunk.y>.18)
 assert.ok(trunk.z<.14&&trunk.z>.12)
 assert.ok(extents[5].max.z>.12&&extents[5].min.z<-.12)
 assert.ok(extents[1].min.x-extents[2].max.x>.12,'dorsals separated')
 assert.ok(extents[1].max.y>.15&&extents[2].max.y<.127)
})

test('membrane winding, seams and fin data survive indexing',()=>{
 const parts=new Set()
 for(let f=0;f<index.length;f+=3){
  const i=index[f],j=index[f+1],k=index[f+2]
  assert.equal(kind(i),kind(j));assert.equal(kind(i),kind(k))
  const tri=new T.Triangle(point(i),point(j),point(k))
  const n=tri.getNormal(new T.Vector3())
  assert.ok(tri.getArea()>1e-6)
  for(const v of [i,j,k])assert.ok(n.dot(new T.Vector3().fromBufferAttribute(normal,v))>.3)
  parts.add(kind(i))
 }
 assert.equal(parts.size,8)
})

test('five independently rooted dorsal and ventral finlets are visible at the tail',()=>{
 const faces=new Map()
 for(let f=0;f<index.length;f+=3){
  if(kind(index[f])!==7)continue
  const [i,j,k]=index.slice(f,f+3)
  for(const a of [i,j,k]){
   if(!faces.has(a))faces.set(a,new Set())
   for(const b of [i,j,k])faces.get(a).add(b)
  }
 }
 let upper=0,lower=0
 while(faces.size){
  const group=new Set([faces.keys().next().value])
  for(const a of group){
   for(const b of faces.get(a))group.add(b)
   faces.delete(a)
  }
  const visible=[]
  for(const a of group){
   const {x,y}=point(a)
   const rooted=hits(x,y).some(hit=>kind(hit.face.a)===0)
   if(uv.getY(a)===0)assert.ok(rooted)
   else if(!rooted)visible.push(point(a))
  }
  assert.ok(visible.length>=2)
  assert.ok(visible.every(q=>Math.sign(q.y)===Math.sign(visible[0].y)))
  if(visible[0].y>0)upper++
  else lower++
 }
 assert.deepEqual([upper,lower],[5,5])
})

test('visible eyes and a clear open fork from both flanks',()=>{
 for(const side of [-1,1]){
  for(const [x,y] of [[.404,.017],[.423,.017],[.404,.036],[.404,-.002]]){
   const [eye]=hits(x,y,side)
   assert.equal(kind(eye.face.a),0)
   assert.ok(Math.abs(eye.point.z)>.027)
  }
  assert.equal(kind(hits(-.462,.111*side,side)[0].face.a),4)
  assert.equal(hits(-.462,.032*side,side).length,0)
 }
})

test('mackerel stripes fade at subpixel distance under the same fog as the silver jack',()=>{
 const [,silver]=buildShoal(body=>body,null)
 const fog=body=>body.slice(body.indexOf('float hot=max')).trim()
 assert.equal(fog(mackerelSkin),fog(silver))
 assert.doesNotMatch(mackerelSkin,/texture\s*\(/)
 assert.match(mackerelSkin,/fwidth\(bands\)/)
})
