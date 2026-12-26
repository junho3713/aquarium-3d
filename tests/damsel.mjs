import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {damselBody,damselSkin} from '../src/damsel.js'
import {buildShoal} from '../src/shoal.js'

const g=damselBody(),{position,normal,uv}=g.attributes
const point=i=>new T.Vector3().fromBufferAttribute(position,i)
const kind=i=>Math.floor(uv.getX(i)+.001)
const index=g.index.array
test('single instanced sergeant geometry fits the stock school rig and silhouette budget',()=>{
 assert.deepEqual(Object.keys(g.attributes).sort(),['normal','position','uv'])
 assert.ok(index instanceof Uint16Array&&index.length<=410*3)
 assert.deepEqual([g.boundingBox.min.x,g.boundingBox.max.x],[-.5,.5])
 const extents=Array.from({length:6},()=>new T.Box3())
 for(const a of [position,normal,uv])assert.ok(a.array.every(Number.isFinite))
 for(let i=0;i<position.count;i++){
  const v=point(i)
  if(Math.abs(v.z)>.095)assert.equal(kind(i),4)
  extents[kind(i)].expandByPoint(v)
 }
 const trunk=extents[0].getSize(new T.Vector3())
 assert.ok(trunk.x/trunk.y>=1.5&&trunk.x/trunk.y<=1.8)
 assert.ok(trunk.z<.19&&trunk.z>.14)
 assert.ok(extents[4].max.z>.13&&extents[4].min.z<-.13)
 assert.ok(extents[1].max.y>.236&&extents[2].min.y<-.215)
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
 assert.equal(parts.size,6)
})

test('both orbital patches are clear and the pale caudal fork has a real notch',()=>{
 const o=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide}))
 const cast=(x,y,s)=>new T.Raycaster(new T.Vector3(x,y,s),new T.Vector3(0,0,-s)).intersectObject(o,false)[0]
 for(const side of [-1,1]){
  const eye=cast(.369,.058,side)
  assert.equal(kind(eye.face.a),0)
  assert.ok(Math.abs(eye.point.z)>.052)
  assert.equal(kind(cast(-.469,.15*side,side).face.a),3)
  assert.equal(cast(-.469,.032*side,side),undefined)
 }
})

test('school visibility matches the silver jack through distant banking passes',()=>{
 const [,silver]=buildShoal(body=>body,null)
 const fog=body=>body.slice(body.indexOf('float hot=max')).trim()
 assert.equal(fog(damselSkin),fog(silver))
 assert.doesNotMatch(damselSkin,/texture\s*\(/)
 assert.match(damselSkin,/clamp\(floor\(.+?,0\.,4\.\)/)
})

test('the two-sided pectoral covers both bands and pale skin without an alpha pass',()=>{
 const mesh=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide}))
 for(const side of [-1,1])for(const x of [.122,.176]){
  const ray=new T.Raycaster(new T.Vector3(x,.018,side),new T.Vector3(0,0,-side))
  const hits=ray.intersectObject(mesh,false)
  assert.equal(kind(hits[0].face.a),4)
  assert.equal(kind(hits[1].face.a),0)
 }
 assert.doesNotMatch(damselSkin,/alpha\s*=|discard/)
 assert.match(damselSkin,/mix\(veil,sideD,through\)/)
 assert.match(damselSkin,/fwidth\(ray\)/)
})
