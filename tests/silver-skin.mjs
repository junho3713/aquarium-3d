import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {buildRiverFish} from '../src/pirarucu.js'

function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...point(i%(n+1)/n,Math.floor(i/(n+1))/m))
 g.computeVertexNormals()
 return g
}
const material=(body,deform,opts,uniforms)=>new T.ShaderMaterial({uniforms,fragmentShader:body,vertexShader:deform})
const k=kit({grid,material,mesh:(g,m)=>new T.Mesh(g,m)},null,6098)
const residents=[]
buildRiverFish({k,group:new T.Group(),material,residents,motion:[]})

const silver=residents.filter(r=>r.model==='arowana')
const giant=residents.find(r=>r.model==='pirarucu')
const g=silver[0].o.geometry
const body=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide}))
const ray=new T.Raycaster()
function cast(x,y,side){
 ray.ray.origin.set(x,y,side)
 ray.ray.direction.set(0,0,-side)
 return ray.intersectObject(body,false)
}
const part=h=>Math.round(h.uv.x)

test('silver arowanas share a single skin and keep a clean snout',()=>{
 assert.ok(silver.length>1)
 assert.ok(silver.every(r=>r.o.geometry===g))
 assert.notEqual(giant.o.geometry,g)
 assert.equal(g.groups.length,0)
 assert.ok(g.index.count<=23000*3)
 const {uv}=g.attributes
 for(let i=0;i<uv.count;i++)assert.notEqual(uv.getX(i),13)
 for(const attr of Object.values(g.attributes))assert.ok(attr.array.every(Number.isFinite))
})

test('a pair of tapered barbels grows from inside the lower jaw',()=>{
 for(const side of [-1,1]){
  const root=cast(.485,.041,side)
  const barb=root.find(h=>part(h)===17),jaw=root.find(h=>part(h)===2)
  assert.ok(barb&&jaw&&barb.distance>jaw.distance)
  const stem=cast(.512,.054,side),tip=cast(.542,.066,side)
  for(const hit of [stem,tip]){
   assert.equal(hit.length,4)
   assert.ok(hit.every(h=>part(h)===17))
   assert.ok(hit[0].point.z*side>0&&hit[3].point.z*side<0)
  }
  assert.ok(tip[1].distance-tip[0].distance<.55*(stem[1].distance-stem[0].distance))
 }
})

test('both tilted corneas face outward beyond their sockets',()=>{
 for(const side of [-1,1]){
  const [eye,socket,skull]=cast(.429,.041,side)
  assert.deepEqual([eye,socket,skull].map(part),[11,12,1])
  assert.ok(socket.distance-eye.distance>.003)
  assert.ok(socket.distance-eye.distance<.012)
 }
})
