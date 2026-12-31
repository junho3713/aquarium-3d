import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {buildMosasaur} from '../src/mosasaur.js'
import {preparePectorals} from '../src/large-swim.js'
import {shadowLOD} from '../src/mesh-lod.js'

function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),{position,uv}=g.attributes,index=[]
 for(let i=0;i<position.count;i++){
  const u=i%(n+1)/n,v=Math.floor(i/(n+1))/m
  position.setXYZ(i,...point(u,v))
  uv.setXY(i,u,v)
  // Match the tunnel grid's winding and diagonal for the shadow pass.
  if(u&&v)index.push(i-n-2,i-n-1,i,i-n-2,i,i-1)
 }
 g.setIndex(index)
 g.computeVertexNormals()
 return g
}
function paint(g,color){
 const p=g.attributes.position,values=new Float32Array(p.count*3)
 for(let i=0;i<p.count;i++)values.set(color(p.getX(i),p.getY(i),p.getZ(i),i),i*3)
 return g.setAttribute('tint',new T.BufferAttribute(values,3))
}
const material=()=>new T.MeshBasicMaterial({side:T.DoubleSide})
const mesh=new T.Mesh(...buildMosasaur({grid,paint,material}))
const g=mesh.geometry,{position,normal,tint,uv}=g.attributes
const V=(...xyz)=>new T.Vector3(...xyz)
const cast=(origin,dir)=>new T.Raycaster(origin,dir).intersectObject(mesh,false)
const part=hit=>tint.getX(hit.face.a)

test('the mosasaur fits its normalized course envelope in a single indexed mesh',()=>{
 g.computeBoundingBox()
 const {min,max}=g.boundingBox
 assert.equal(g.userData.species,'mosasaur')
 assert.equal(min.x,-.5)
 assert.equal(max.x,.5)
 assert.ok(min.y>-.114&&max.y<.097&&min.z>-.19&&max.z<.19)
 assert.ok(g.index.count/3<60000)
 assert.equal(g.groups.length,0)
 for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
 const n=V()
 for(let i=0;i<normal.count;i++)assert.ok(n.fromBufferAttribute(normal,i).length()>.99)
 // The four local armatures must not receive a second shark-fin rotation.
 preparePectorals(g,'mosa')
 assert.ok(g.attributes.pectoral.array.every(w=>w===0))
})

test('the light pass reuses the distant mosasaur without losing a paddle or jaw',()=>{
 const shadow=shadowLOD(g)
 assert.equal(shadowLOD(g),shadow)
 assert.ok(shadow.index.count<g.index.count*.32)
 for(const [name,attr] of Object.entries(g.attributes))assert.equal(shadow.attributes[name],attr)
 const parts=new Set(Array.from(shadow.index.array,i=>tint.getX(i)))
 assert.deepEqual(parts,new Set(Array.from({length:position.count},(_,i)=>tint.getX(i))))
 const used=new Set(shadow.index.array)
 const dir=V(),p=V()
 for(let i=0;i<48;i++){
  const y=i/24-1,r=Math.sqrt(1-y*y)
  dir.set(r*Math.cos(2.4*i),y,r*Math.sin(2.4*i))
  let hi=-Infinity,lo=-Infinity
  for(let j=0;j<position.count;j++){
   const d=p.fromBufferAttribute(position,j).dot(dir)
   hi=Math.max(hi,d)
   if(used.has(j))lo=Math.max(lo,d)
  }
  assert.ok((hi-lo)*20*768/30<1)
 }
})

test('the two lobes share a continuous fluke with a longer ventral tip',()=>{
 for(const [x,y] of [[-.432,.061],[-.447,-.084],[-.397,0]]){
  const hits=cast(V(x,y,1),V(0,0,-1))
  assert.ok(hits.length>=2&&hits.every(hit=>part(hit)===0))
  assert.ok(hits[0].point.z>0&&hits.at(-1).point.z<0)
 }
 assert.equal(cast(V(-.451,.001,1),V(0,0,-1)).length,0)
 assert.ok(cast(V(-.481,-.101,1),V(0,0,-1)).length>0)
})

test('eye lenses, nasal valves and both sets of paddles are exposed on both sides',()=>{
 for(const side of [-1,1]){
  for(const [x,y,id] of [[.386,.017,3],[.419,.025,4],[.212,-.034,7],[-.099,-.03,8]]){
   const [hit]=cast(V(x,y,side),V(0,0,-side))
   assert.equal(part(hit),id)
   assert.ok(side*hit.point.z>0)
  }
 }
})

test('the recurved teeth are seated in the palate and mandible',()=>{
 for(const id of [12,15]){
  const roots=[]
  for(let i=0;i<position.count;i++){
   if(tint.getX(i)!==id||uv.getY(i)!==0)continue
   if(uv.getX(i)===0)roots.push(V().fromBufferAttribute(position,i))
   if(uv.getX(i)===1)assert.ok(position.getX(i)<roots.at(-1).x)
  }
  assert.ok(roots.length>=24)
  const dir=V(0,id===12?1:-1,0)
  for(const root of roots){
   const gum=cast(root.clone().addScaledVector(dir,-.03),dir).find(hit=>part(hit)===id-1)
   assert.ok(gum&&gum.point.distanceTo(root)<.004,'floating crown at '+root.toArray())
  }
 }
})
