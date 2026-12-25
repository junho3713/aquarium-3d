import test from 'node:test'
import assert from 'node:assert/strict'
import {CoursePose,largeRoutes,preparePectorals} from '../src/large-swim.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {orcaSections,orcaBody} from '../src/orca-detail.js'
const spline=points=>{
 const path=new T.CatmullRomCurve3(points.map(([x,y,z=0])=>new T.Vector3(x,y,z)),false,'catmullrom',.43)
 return u=>path.getPoint(u)
}
// Use the renderer's actual layout, atlas projection and closed seam.
const parts=[],shapes=[]
function add(n,m,fn,closed=true){
 const p=[],uv=[],tags=[],ind=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const [x,y,z,f=0,g=0,h=0,s=x,b=y]=fn(i/n,j/m)
  p.push((901-x)/1690,(309-y)/1690,z/1690)
  uv.push(s/1774,b/887)
  tags.push(f,g,h)
  const k=j*(n+1)+i
  if(i*j)ind.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
 }
 const geo=new T.BufferGeometry().setIndex(ind)
 for(const [name,list,size] of [['position',p,3],['tint',tags,3],['uv',uv,2]])geo.setAttribute(name,new T.Float32BufferAttribute(list,size))
 geo.computeVertexNormals()
 if(closed){
  const normal=geo.attributes.normal
  for(let i=0;i<=n;i++){
   const k=i+(n+1)*m
   const q=new T.Vector3().fromBufferAttribute(normal,i).add(new T.Vector3().fromBufferAttribute(normal,k)).normalize()
   normal.setXYZ(i,...q);normal.setXYZ(k,...q)
  }
 }
 parts.push(geo);shapes.push([n,m])
}
orcaBody(add,parts,spline(orcaSections),spline(orcaSections.map(p=>[p[3],0])))
const [skin,left,right,valve]=parts
const surface=new T.Mesh(skin,new T.MeshBasicMaterial({side:T.DoubleSide}))
const ray=new T.Raycaster(),v=new T.Vector3()
function lift(g,i){
 v.fromBufferAttribute(g.attributes.position,i)
 const axis=g===valve?'y':'z',side=g===left?-1:1
 ray.ray.origin.copy(v)
 ray.ray.origin[axis]=side
 ray.ray.direction.set(0,0,0)
 ray.ray.direction[axis]=-side
 const hit=ray.intersectObject(surface,false)[0]
 return hit?(v[axis]-hit.point[axis])*side*1690:NaN
}

const merged=mergeGeometries(parts)
test('the head stays in one indexed body draw with closed seams and original scale',()=>{
 const {position,normal,tint,uv}=merged.attributes
 assert.equal(merged.groups.length,0)
 assert.ok(merged.index.count<=286*128*6)
 assert.ok(uv.array.every(q=>q>=0&&q<=1))
 assert.ok(position.array.every(Number.isFinite))
 for(let i=0;i<normal.count;i++){
  assert.ok(Math.abs(1-v.fromBufferAttribute(normal,i).length())<1e-5)
  assert.ok([0,5,6].includes(tint.getX(i)))
 }
 const [n,m]=shapes[0]
 for(let i=0;i<=n;i++){
  const j=m*(n+1)+i
  assert.ok(v.fromBufferAttribute(position,i).distanceTo(new T.Vector3().fromBufferAttribute(position,j))<1e-7)
 }
 for(let j=0;j<=m;j++)assert.equal(normal.getX(j*(n+1)),1)
 merged.computeBoundingBox()
 const {min,max}=merged.boundingBox
 assert.ok(Math.abs(max.x-.5)<.002&&min.x<-.43)
 assert.ok(max.z<.081&&Math.abs(max.z+min.z)<1.e-6)
})

test('the mouth wraps from the front under both cheeks, with a recessed crease between the rolls',()=>{
 const [n,m]=shapes[0],{position:p,tint:t,uv}=skin.attributes
 const at=(i,j)=>i+j*(n+1)
 const middle=Array.from({length:n+1},(_,i)=>at(i,m/2))
 const crease=middle.find(i=>t.getZ(i)>.99)
 assert.ok(crease)
 assert.ok(p.getX(crease)<p.getX(crease-5)&&p.getX(crease)<p.getX(crease+5))
 assert.ok(Math.abs(887*uv.getY(crease)-342.6)<.5)
 for(const j of [36,m-36]){
  for(const i of [60,80,100]){
   const k=at(i,j)
   assert.ok(t.getZ(k)>.98)
   const across=.5*(Math.abs(p.getZ(k-4*(n+1)))+Math.abs(p.getZ(k+4*(n+1))))
   assert.ok(across-Math.abs(p.getZ(k))>.001)
  }
 }
})

test('both eye caps and the single closed valve are seated in the skin',()=>{
 for(const [id,part] of parts.entries()){
  if(!id)continue
  const [n,m]=shapes[id],center=(n+1)*m/2+n/2
  const {uv}=part.attributes
  if(part!==valve){
   assert.ok(Math.abs(1774*uv.getX(center)-216)<.01)
   assert.ok(Math.abs(887*uv.getY(center)-319.8)<.01)
   assert.ok(lift(part,center)>3&&lift(part,center)<4)
  }else{
   assert.ok(lift(part,center)>0)
   assert.ok(lift(part,center+3)>lift(part,center)+1)
  }
  for(let j=0;j<=m;j+=2)for(let i=0;i<=n;i+=2){
   if(i===0||i===n||j===0||j===m)assert.ok(lift(part,i+j*(n+1))<-.5)
  }
 }
})

test('all facial details move rigidly with the skull on each of the three routes',()=>{
 preparePectorals(merged,'cetacean')
 assert.ok(merged.attributes.pectoral.array.every(q=>q===0))
 const o=new T.Object3D(),nose=new T.Vector3().fromBufferAttribute(skin.attributes.position,0)
 const {orcas}=largeRoutes()
 for(const [i,route] of orcas.entries()){
  const pose=new CoursePose([7.6,6.55,4.75][i],'cetacean')
  for(const time of [0,9,43,97,180]){
   pose.update(o,route,time,0,time,1)
   const origin=pose.deform(nose.clone())
   for(const patch of [left,right,valve]){
    const p=patch.attributes.position
    for(let j=0;j<p.count;j+=11){
     v.fromBufferAttribute(p,j)
     assert.ok(.5-v.x<.22)
     const d=v.distanceTo(nose)
     assert.ok(Math.abs(pose.deform(v).distanceTo(origin)-d)<1e-8)
    }
   }
  }
 }
})
