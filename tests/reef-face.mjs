import test from 'node:test'
import assert from 'node:assert/strict'
import {finWeb} from '../src/reef-fins.js'
import {reefOutlines} from '../src/reef-gallery.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {reefBody} from '../src/reef-face.js'
import {fishLOD} from '../src/mesh-lod.js'
import {finishSurface} from '../src/field-detail.js'

const spline=points=>{
 const curve=new T.CatmullRomCurve3(points.map(([x,y,z=0])=>new T.Vector3(x,y,z)),false,'catmullrom',.43)
 return u=>curve.getPoint(u)
}

function model([x,y,rows]){
 const grids=[],parts=[]
 // Same grid indexing and atlas projection as specimen() and grid().
 reefBody((n,m,fn)=>{
  const g=new T.BufferGeometry(),positions=[],uv=[],tint=[],indices=[]
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   const [px,py,pz,f=0,l=0,d=0]=fn(i/n,j/m)
   positions.push((x-px)/604,(y-py)/604,pz/604)
   uv.push(px/1254,py/1254)
   tint.push(f,l,d)
   const k=j*(n+1)+i
   if(i*j)indices.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
  }
  g.setIndex(indices)
  for(const [key,list,size] of [['position',positions,3],['uv',uv,2],['tint',tint,3]])g.setAttribute(key,new T.Float32BufferAttribute(list,size))
  g.computeVertexNormals()
  parts.push(g)
  grids.push([n,m])
 },x,spline(rows),spline(rows.map(a=>[a[3],0])))
 const high=finishSurface(mergeGeometries(parts),grids)
 const o=new T.Mesh(high),spare=[parts[0]]
 fishLOD([{o,length:1}],{school:[[high]],ray:spare,clown:spare,tuna:spare,marlin:spare,anemone:spare})
 return {high,low:o.geometry}
}
const models=reefOutlines.map(model)

test('six new faces preserve UVs, fin tags, and the original 384-triangle distant body budget',()=>{
 assert.equal(models.length,6)
 for(const {high,low} of models){
  const {normal,tint,uv}=high.attributes
  assert.ok(low.index.count<=384*3)
  assert.ok(high.index.count<=1350*3)
  assert.equal(low.attributes.position,high.attributes.position)
  assert.ok(uv.array.every(v=>v>0&&v<1))
  let pump=0
  for(let i=0;i<normal.count;i++){
   assert.ok(Math.abs(1-new T.Vector3().fromBufferAttribute(normal,i).length())<.001)
   assert.equal(tint.getX(i),0)
   assert.equal(tint.getY(i),0)
   if(tint.getZ(i)>.2&&tint.getZ(i)<=1)pump++
  }
  assert.ok(pump>2)
 }
})

test('the oral recess is behind a continuous rim on both meshes',()=>{
 for(const {high,low} of models)for(const g of [high,low]){
  const {position:p,tint}=g.attributes
  const used=new Set(g.index.array)
  let floor=-1,lip=1
  for(const i of used){
   if(tint.getZ(i)===-1)floor=Math.max(floor,p.getX(i))
   if(tint.getZ(i)<0&&tint.getZ(i)>-1)lip=Math.min(lip,p.getX(i))
  }
  assert.ok(floor>0&&lip<1&&lip>floor+.01)
  for(let j=0;j<=16;j++){
   const rim=31*17+j,flank=j*31
   assert.equal(used.has(rim),used.has(flank))
   assert.deepEqual(new T.Vector3().fromBufferAttribute(p,rim),new T.Vector3().fromBufferAttribute(p,flank))
  }
 }
})

test('each cornea protrudes at its centre and is embedded around its rim, including the far mesh',()=>{
 const ray=new T.Raycaster(),v=new T.Vector3(),mat=new T.MeshBasicMaterial({side:T.DoubleSide})
 for(const {high,low} of models)for(const g of [high,low]){
  const {position:p,tint}=g.attributes
  const body=g.clone()
  body.setDrawRange(0,(g===high?30*16:16*8)*6)
  const skin=new T.Mesh(body,mat)
  let centers=0,rims=0
  for(const i of new Set(g.index.array)){
   const r=tint.getZ(i)-2
   if(r<0||r>.1&&r<1.17)continue
   v.fromBufferAttribute(p,i)
   const side=Math.sign(v.z)
   ray.ray.origin.set(v.x,v.y,side)
   ray.ray.direction.set(0,0,-side)
   const hit=ray.intersectObject(skin,false)[0]
   assert.ok(hit)
   const lift=(v.z-hit.point.z)*side
   if(r<.1){assert.ok(lift>.008&&lift<.029);centers++}
   else {assert.ok(lift<0);rims++}
  }
  assert.equal(centers,2)
  assert.ok(rims>=40)
 }
})

test('the whole root of each median fin lies inside both body resolutions',()=>{
 const ray=new T.Raycaster(),mat=new T.MeshBasicMaterial({side:T.DoubleSide})
 ray.ray.direction.set(0,0,-1)
 for(const [i,[x,y]] of reefOutlines.entries()){
  const {high,low}=models[i]
  for(const g of [high,low]){
   const body=g.clone()
   body.setDrawRange(0,(g===high?30*16:16*8)*6)
   const skin=new T.Mesh(body,mat),missing=[]
   let count=0
   finWeb((n,m,point)=>{
    count++
    for(let j=0;j<=n;j++){
     const [a,b,z,tag,,flex]=point(j/n,0)
     assert.equal(tag,1)
     assert.equal(flex,0)
     ray.ray.origin.set((x-a)/604,(y-b)/604,1)
     const hit=ray.intersectObject(skin,false)[0]
     if(!hit||hit.point.z<=Math.abs(z)/604)missing.push([count,Math.round(a),Math.round(b)])
    }
   },x,spline)
   assert.equal(count,4)
   assert.equal(missing.length,0,JSON.stringify({x,detail:g===high,missing}))
  }
 }
})
