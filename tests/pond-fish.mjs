import test from 'node:test'
import assert from 'node:assert/strict'
import {DoubleSide,Mesh,Object3D,PlaneGeometry,Quaternion,Raycaster,Vector3} from 'three'
import {kit} from '../src/landscapes.js'
import {sculpt} from '../src/brook-kit.js'
import {species} from '../src/east-fauna.js'
import {gridNormals} from '../src/mesh-build.js'
import {lengths} from '../src/east-tank.js'
import {koiPose,mealPeriod} from '../src/pond-motion.js'

function grid(n,m,fn){
 const g=new PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...fn(i%(n+1)/n,Math.floor(i/(n+1))/m))
 gridNormals(g)
 return g
}
function model(id){
 const k=kit({grid,mesh:g=>new Mesh(g)},null,1)
 species(id).shape(sculpt(k))
 return k.flush(null,false,{}).geometry
}

test('feeding carp approach on separate bearings without crossing mouths or snapping around',()=>{
 const previous=new Quaternion(),axis=new Vector3()
 const fish=lengths.koi.map(length=>({
  length,o:new Object3D(),nose:new Vector3(),lag:0,side:0,up:0,turn:0
 }))
 for(const hz of [30,120])for(let visit=0;visit<3;visit++){
  let inward=0,samples=0,low=1,high=0
  for(let i=0;i<=14*hz;i++){
   const t=visit*mealPeriod+i/hz
   for(const [j,a] of fish.entries()){
    const {o,nose,length}=a
    previous.copy(o.quaternion)
    koiPose(t,o,j,a)
    if(i)assert.ok(previous.angleTo(o.quaternion)*hz<2.01)
    nose.set(.487,-.029,0).multiplyScalar(length).applyQuaternion(o.quaternion).add(o.position)
    for(let k=0;k<j;k++)assert.ok(nose.distanceTo(fish[k].nose)>.08)
    if(i<6*hz||i>8*hz)continue
    axis.set(1,0,0).applyQuaternion(o.quaternion)
    inward+=-Math.sign(o.position.x)*axis.x
    low=Math.min(low,axis.y)
    high=Math.max(high,axis.y)
    samples++
   }
  }
  assert.ok(inward/samples>.5&&high-low>.09)
 }
})

test('the lateral current changes only after the last koi has settled',()=>{
 const o=new Object3D(),last=new Vector3(),v=new Vector3(),prev=new Vector3()
 const hz=120
 // Include early and late crossings of the first path knot, on both banks.
 for(const visit of [1,2,3,7])for(let j=0;j<lengths.koi.length;j++){
  for(let i=0;i<=8*hz;i++){
   const t=visit*mealPeriod+3+i/hz
   koiPose(t,o,j)
   v.subVectors(o.position,last).multiplyScalar(hz)
   if(i>1)assert.ok(v.distanceTo(prev)*hz<2,'koi '+j+' at '+t)
   last.copy(o.position)
   prev.copy(v)
  }
 }
})

// Count independent surfaces in the actual index buffer. The two caudal
// sheets must remain separate even where the roots overlap the body.
function surfaces(g,tag){
 const {uv}=g.attributes,idx=g.index.array
 const groups=new Map()
 for(let i=0;i<idx.length;i+=3){
  const a=idx[i]
  if(uv.getX(a)!==tag)continue
  const group=groups.get(a)??new Set([a])
  groups.set(a,group)
  for(const b of [idx[i+1],idx[i+2]]){
   const previous=groups.get(b)
   if(previous&&previous!==group)for(const j of previous){group.add(j);groups.set(j,group)}
   group.add(b)
   groups.set(b,group)
  }
 }
 return new Set(groups.values()).size
}

for(const id of ['koi','goldfish']){
 const g=model(id),{position,normal,uv,tint}=g.attributes
 test(id+' has continuous lips, paired eyes and distinct appendages in a single draw',()=>{
  assert.ok(position.count<6200&&g.index.count/3<11000)
  assert.equal(surfaces(g,2),id==='koi'?1:2)
  assert.equal(surfaces(g,4),2)
  assert.equal(surfaces(g,8),id==='koi'?4:0)
  assert.equal(surfaces(g,21),2)
  const rim=[],lips=[],point=new Vector3()
  let nose=-Infinity
  for(let i=0;i<position.count;i++){
   assert.ok(Math.abs(point.fromBufferAttribute(normal,i).length()-1)<1e-5)
   const x=position.getX(i)
   if(uv.getX(i)===0&&x>=nose){
    if(x>nose)rim.length=0
    nose=x
    rim.push(new Vector3().fromBufferAttribute(position,i))
   }
   if(uv.getX(i)===9&&uv.getY(i)===0)lips.push(new Vector3().fromBufferAttribute(position,i))
  }
  assert.ok(rim.length>=24)
  for(const p of rim)assert.ok(lips.some(q=>q.distanceToSquared(p)<1e-14))
 })

 test(id+' fin roots are buried and the webs have no inverted folds',()=>{
  const idx=g.index.array,ends=idx.findIndex(i=>uv.getX(i)!==0)
  const trunk=new Mesh(g.clone())
  trunk.geometry.setDrawRange(0,ends)
  trunk.material.side=DoubleSide
  const ray=new Raycaster(),edges=new Map()
  const p=new Vector3(),a=new Vector3(),b=new Vector3()
  for(let i=0;i<position.count;i++){
   const tag=uv.getX(i)
   if(tag<1||tag>4||tint.getX(i)!==0)continue
   ray.ray.origin.fromBufferAttribute(position,i)
   ray.ray.direction.set(0,0,position.getZ(i)<0?-1:1)
   assert.ok(ray.intersectObject(trunk).length>0,tag+' fin root '+i)
  }
  for(let i=0;i<idx.length;i+=3){
   const tag=uv.getX(idx[i])
   assert.equal(tag,uv.getX(idx[i+1]))
   assert.equal(tag,uv.getX(idx[i+2]))
   if(tag<1||tag>4)continue
   p.fromBufferAttribute(position,idx[i])
   a.fromBufferAttribute(position,idx[i+1]).sub(p)
   b.fromBufferAttribute(position,idx[i+2]).sub(p)
   const face=a.clone().cross(b)
   assert.ok(face.lengthSq()>1e-18)
   for(let j=0;j<3;j++){
    const u=idx[i+j],v=idx[i+(j+1)%3]
    const next=edges.get(v*position.count+u)
    if(next)assert.ok(next.dot(face)>0,tag+' fin folded at '+i)
    else edges.set(u*position.count+v,face)
   }
  }
 })
}
