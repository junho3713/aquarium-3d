import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {ashlar,drum} from '../src/antiquity.js'

const tau=2*Math.PI
const material=new T.MeshBasicMaterial({side:T.DoubleSide})
const V=(...xyz)=>new T.Vector3(...xyz)
const courses=[[-5.83,-7.81,6.6,.51],[-3.9,-11.3,4.72,.496],[4.3,-9.6,5.95,.54],
 [6.86,-6.6,2.81,.43],[-2.67,-6.61,1.79,.41],[2.91,-6.45,1.33,.38],
 [7.49,-13,6.76,.49],[-7.56,-14.8,7.6,.54]]
const shaft=([x,z,h,r],i)=>{
 const n=Math.ceil(h/.91)
 return drum(r*(1-.075*i/n),r*(.997-.075*(i+1)/n),h/n,x,z,i,n,h<=3.5)
}

function closed(g){
 const {position,normal,uv}=g.attributes
 const p=V(),q=V(),a=V(),b=V(),c=V(),label=[],keys=new Map()
 for(const attr of [position,normal,uv]){
  assert.equal(attr.count,position.count)
  assert.ok(attr.array.every(Number.isFinite))
 }
 for(let i=0;i<position.count;i++){
  const key=p.fromBufferAttribute(position,i).toArray().join('/')
  if(!keys.has(key))keys.set(key,keys.size)
  label.push(keys.get(key))
  assert.ok(Math.abs(q.fromBufferAttribute(normal,i).length()-1)<1e-5)
 }
 // Rejoin the normal and UV splits, then check the oriented edges.
 const edges=new Set(),f=g.index.array
 for(let i=0;i<f.length;i+=3){
  a.fromBufferAttribute(position,f[i])
  b.fromBufferAttribute(position,f[i+1])
  c.fromBufferAttribute(position,f[i+2])
  b.sub(a).cross(c.sub(a))
  assert.ok(b.lengthSq()>1e-20)
  p.fromBufferAttribute(normal,f[i]).add(q.fromBufferAttribute(normal,f[i+1]))
   .add(q.fromBufferAttribute(normal,f[i+2]))
  assert.ok(p.dot(b)>0)
  for(let j=0;j<3;j++){
   const u=label[f[i+j]],v=label[f[i+(j+1)%3]]
   assert.notEqual(u,v)
   assert.ok(!edges.has(u*keys.size+v))
   edges.add(u*keys.size+v)
  }
 }
 for(const e of edges)assert.ok(edges.has((e%keys.size)*keys.size+Math.floor(e/keys.size)))
}

test('all courses, including the tallest distant columns, fit the original collision envelopes and budget',()=>{
 let extra=0
 function slab(w,h,d,x,y,z){
  const g=ashlar(w,h,d,x,y,z)
  closed(g)
  extra+=g.index.count/3-12
  g.computeBoundingBox()
  const {min,max}=g.boundingBox
  assert.ok(min.x>=-w/2&&max.x<=w/2&&min.z>=-d/2&&max.z<=d/2)
  assert.ok(Math.abs(max.y-h/2)<1e-6&&Math.abs(min.y+h/2)<1e-6)
 }
 for(let i=0;i<9;i++){
  const h=(i+1)*.186
  slab(3.42,h,.476,.29,h*.5-1.43,-5.67-i*.473)
  for(const side of [-1,1])slab(.45,h+.26,.49,.29+1.934*side,.5*h-1.29,-5.64-i*.47)
 }
 slab(6.74,1.69,3.24,.31,-.609,-11)
 const rear=Array.from({length:10},(_,i)=>[-14+i*3.17,-17.8+Math.sin(1.8*i),7.6,.37+.031*i])
 for(const [x,z,h,r] of [...courses,...rear]){
  const n=Math.ceil(h/.91)
  let y=-1,i=-4
  function add(a,b,t){
   const g=drum(a*r,b*r,t,x,z,i++,n,h<=3.5)
   closed(g)
   extra+=g.index.count/3-96
   const p=g.attributes.position
   for(let j=0;j<p.count;j++){
    assert.ok(Math.hypot(p.getX(j),p.getZ(j))<=Math.max(a,b)*r+1e-6)
    assert.ok(Math.abs(p.getY(j))<=t*.5+1e-6)
   }
   y+=t
  }
  slab(3.24*r,.5,3.24*r,x,-1.21,z)
  add(1.46,1.45,.19);add(1.39,1.17,.14);add(1.17,1.08,.24);add(1.21,1.21,.076)
  while(i<n)add(1-.075*i/n,.997-.075*(i+1)/n,h/n)
  if(h>3.5){
   add(1.05,1.05,.102);add(1.025,1.36,.27);add(1.38,1.38,.14)
   slab(2.86*r,.22,2.86*r,x,y+.11,z)
  }
 }
 assert.ok(extra<60000,'added '+extra+' triangles')
})

test('the octopus has an unbroken level perch while other stumps have irregular fractures',()=>{
 for(const i of [3,4,5]){
  const row=courses[i],n=Math.ceil(row[2]/.91),height=row[2]/n
  const mesh=new T.Mesh(shaft(row,n-1),material)
  const drops=[]
  for(let j=0;j<64;j++){
   const a=tau*(j+.124)/64,r=.84*row[3]
   const ray=new T.Raycaster(V(r*Math.cos(a),1,r*Math.sin(a)),V(0,-1,0))
   const hit=ray.intersectObject(mesh,false)[0]
   assert.ok(hit)
   drops.push(height*.5-hit.point.y)
  }
  if(i===3)assert.ok(drops.every(d=>Math.abs(d)<1e-6))
  else assert.ok(Math.max(...drops)-Math.min(...drops)>.22*height)
 }
})

test('flutes remain aligned through the taper and use no shared random state',()=>{
 const a=shaft(courses[0],2),b=shaft(courses[0],3)
 const copy=shaft(courses[0],2)
 assert.deepEqual(a.attributes.position.array,copy.attributes.position.array)
 const profile=g=>{
  const mesh=new T.Mesh(g,material)
  return Array.from({length:64},(_,j)=>{
   const angle=tau*(j+.07)/64
   const origin=V(Math.cos(angle),0,Math.sin(angle))
   return new T.Raycaster(origin,origin.clone().negate()).intersectObject(mesh,false)[0].distance
  })
 }
 const low=profile(a),high=profile(b)
 const delta=low.map((r,i)=>high[i]-r)
 assert.ok(Math.max(...low)-Math.min(...low)>.019)
 assert.ok(Math.max(...delta)-Math.min(...delta)<.025)
 const slab=ashlar(1,.5,1,0,0,0)
 assert.equal(mergeGeometries([a,b,slab,new T.BoxGeometry()]).groups.length,0)
})
