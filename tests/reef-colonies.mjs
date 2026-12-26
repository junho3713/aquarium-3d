import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {mergeGeometries} from '../src/batch.js'
import {antler,foliose,plateAnchor,rockBuilder} from '../src/reef-colonies.js'
import {reefIndices} from '../src/reef-indices.js'

const v=(...args)=>new T.Vector3(...args)
const color=[.813,.463,.246]
function grid(n,m,f){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position,ii=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const k=j*(n+1)+i
  p.setXYZ(k,...f(i/n,j/m))
  if(i*j)ii.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
 }
 g.setIndex(ii)
 g.computeVertexNormals()
 return g
}
function closed(g){
 const edges=new Map(),indices=g.index.array
 for(let i=0;i<indices.length;i+=3)for(let j=0;j<3;j++){
  const a=indices[i+j],b=indices[i+(j+1)%3]
  assert.notEqual(a,b)
  const forward=a+' '+b,reverse=b+' '+a
  if(edges.has(reverse))edges.delete(reverse)
  else{
   assert.ok(!edges.has(forward))
   edges.set(forward,true)
  }
 }
 assert.equal(edges.size,0)
 for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
}

test('rotated outcrops stay watertight and share a normal on every facet',()=>{
 const rock=rockBuilder()
 for(let d=1;d<=5;d++){
  const g=rock(v(3,-2,13),1.2,1.3,1.4,color,d,6.2*d,.19)
  closed(g)
  assert.equal(g.attributes.position.count,10*(d+2)**2+2)
  assert.equal(g.attributes.tint.count,g.attributes.position.count)
  assert.equal(g.attributes.uv.count,g.attributes.position.count)
  for(let i=0;i<g.attributes.normal.count;i++){
   assert.ok(Math.abs(1-v().fromBufferAttribute(g.attributes.normal,i).length())<1e-4)
  }
 }
})

test('small whorls have a closed underside and an efficient shared edge',()=>{
 for(let i=0;i<24;i++){
  const g=foliose(grid,v(1.43,.55,2.78),.28,i*.58,.11,15,4)
  closed(g)
  assert.equal(g.index.count/3,90)
  assert.equal(g.attributes.position.count,47)
  for(let j=16;j<=30;j++)assert.equal(g.attributes.uv.getY(j),1)
 }
})

test('large whorls retain the entire rim and a continuous seam at both distances',()=>{
 const g=foliose(grid,v(0,0,-3),.482,.317,.1),p=g.attributes.position
 for(let row=0;row<=10;row++)for(const a of [p,g.attributes.normal]){
  const start=row*30
  assert.ok(v().fromBufferAttribute(a,start).distanceTo(v().fromBufferAttribute(a,start+29))<1e-5)
 }
 const batch=new T.Mesh(g)
 const update=reefIndices([{batch,bounds:new T.Box3().setFromObject(batch)}])
 const camera=new T.PerspectiveCamera()
 update(camera,1080)
 // One collapsed face at each of the 29 upper and lower pole joins.
 assert.equal(batch.geometry.drawRange.count/3,580-2*29)
 camera.position.z=300
 update(camera,1080)
 assert.equal(batch.geometry.drawRange.count/3,348)
 const stipe=plateAnchor(v(.12,-.34,-2.73),v(0,0,-3),.482,color)
 const cap=v().fromBufferAttribute(stipe.attributes.position,10)
 assert.ok(cap.distanceTo(v(0,0,-3))<.482*.092)
})

test('forked colonies preserve seeded scenery and pin each fan to its root',()=>{
 for(const fan of [true,false]){
  let calls=0
  const roll=(a,b)=>a+(b-a)*(.5+.5*Math.cos(2.71*(++calls)))
  const g=antler(v(5,.9,-3),1.13,color,fan,roll)
  assert.equal(calls,241)
  closed(g)
  for(let i=0;i<5;i++){
   assert.ok(g.attributes.position.getY(i)<.9)
   assert.equal(g.attributes.uv.getY(i),0)
  }
  for(let i=0;i<g.attributes.uv.count;i++)assert.equal(g.attributes.uv.getX(i),fan?-1:2)
 }
})

test('the closed stipe faces outwards and its rim keeps the original round shading',()=>{
 const tip=v(.16,.31,-.19)
 const g=plateAnchor(v(),tip,.381,color)
 closed(g)
 assert.equal(g.attributes.position.count,11)
 assert.equal(g.index.count,18*3)
 const point=i=>v().fromBufferAttribute(g.attributes.position,g.index.getX(i))
 const sides=g.index.count-9
 for(let i=sides;i<g.index.count;i+=3){
  const a=point(i),b=point(i+1),c=point(i+2)
  assert.ok(b.sub(a).cross(c.sub(a)).dot(tip)<0)
 }
 const open=g.clone().setIndex(Array.from(g.index.array.subarray(0,sides)))
 open.computeVertexNormals()
 assert.deepEqual(open.attributes.normal.array,g.attributes.normal.array)
})

test('both shelf resolutions retain every triangle of the surrounding sealed attachments',()=>{
 const center=v(0,0,-4)
 const stipe=plateAnchor(v(.02,-.34,-4.13),center,.42,color)
 const plate=foliose(grid,center,.42,.309)
 const fan=antler(v(.57,-.18,-4),.81,color,true,(a,b)=>(a+b)/2)
 // The standalone test grid has no vertex colours.
 plate.setAttribute('tint',plate.attributes.normal.clone())
 const high=mergeGeometries([stipe,plate,fan])
 const original=high.index.array
 const batch=new T.Mesh(high),camera=new T.PerspectiveCamera()
 const update=reefIndices([{batch,bounds:new T.Box3().setFromObject(batch)}])
 function attachments(indices){
  return indices.filter(i=>high.attributes.uv.getX(i)!==3)
 }
 const expected=attachments(original)
 for(const [z,count] of [[0,522],[300,348],[0,522]]){
  camera.position.z=z
  update(camera,1080)
  const {index,drawRange:{start,count:n}}=batch.geometry
  assert.equal(n,expected.length+3*count)
  assert.deepEqual(attachments(index.array.subarray(start,start+n)),expected)
 }
})
