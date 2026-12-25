import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {section} from '../src/anatomy.js'
import {angler} from '../src/angler.js'
import {isopod,medusa} from '../src/deep-fauna.js'
import {crab,lobster} from '../src/crustaceans.js'
import {deepSea} from '../src/deep-sea.js'

// Exercise the indexed surface builders without a WebGL context.
function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m)
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  g.attributes.position.setXYZ(j*(n+1)+i,...point(i/n,j/m))
 }
 g.computeVertexNormals()
 return g
}

test('profile interpolation rejects unnormalised station numbers',()=>{
 const rows=[[1,3],[4,5],[7,6]]
 assert.deepEqual(section(rows,0),rows[0])
 assert.deepEqual(section(rows,.5),rows[1])
 assert.deepEqual(section(rows,1),rows[2])
 assert.throws(()=>section(rows,2),RangeError)
})

// Bad profile extrapolation can make one piece of shell block another
// exhibit. Check full bounds, including all appendages in the rest pose.
for(const [build,span,budget,feet] of [
 [crab,[.39,.16,.59],20000,4],
 [lobster,[1.11,.26,.73],25000,4],
 [angler,[1.46,1.1,.78],32000,0],
 [isopod,[.89,.23,.53],23000,7],
 [medusa,[.81,1.08,.82],12500,0]
]){
 test(build.name+' fits its viewing area in a single indexed mesh',()=>{
  const k=kit({grid,mesh:g=>new T.Mesh(g)},null,123)
  build(k)
  const g=k.flush(null,false).geometry
  assert.equal(k.objects.length,1)
  const {position,uv}=g.attributes
  for(const attr of Object.values(g.attributes)){
   assert.equal(attr.count,position.count)
   assert.ok(attr.array.every(Number.isFinite))
  }
  assert.ok(g.index.array.every(i=>i<position.count))
  assert.ok(g.index.count/3<=budget)
  g.computeBoundingBox()
  const size=g.boundingBox.getSize(new T.Vector3()).toArray()
  size.forEach((x,i)=>assert.ok(x<=span[i]&&x>span[i]*.85,String(size)))
  if(!feet)return
  assert.ok(g.boundingBox.min.y>=0)
  const contacts=new Set()
  for(let i=0;i<position.count;i++){
   if(position.getY(i)<.002)contacts.add(uv.getX(i)*Math.sign(position.getZ(i)))
  }
  assert.equal(contacts.size,feet*2)
 })
}

test('the colony shares two levels of detail and reuses both buffers during motion',()=>{
 const squid=[new T.BufferGeometry()]
 const material=()=>new T.MeshBasicMaterial()
 const {animate,residents}=deepSea({grid,material,squid,t:{value:0},scale:{value:1}})
 const jellies=residents.filter(i=>i.model==='medusa')
 const forms=new Set(jellies.map(({o})=>o.geometry))
 assert.equal(forms.size,2)
 const counts=[...forms].map(g=>g.index.count)
 assert.ok(Math.min(...counts)<Math.max(...counts)*.5)
 assert.equal(new Set(jellies.map(i=>i.o.material)).size,1)
 for(let i=0;i<60;i++){
  animate(i*.73)
  for(const {o} of jellies){
   assert.ok(forms.has(o.geometry))
   assert.ok(o.position.toArray().every(Number.isFinite))
  }
 }
})
