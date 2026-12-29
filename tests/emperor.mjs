import test from 'node:test'
import assert from 'node:assert/strict'
import {DoubleSide,Mesh,MeshBasicMaterial,Raycaster,Triangle,Vector3} from 'three'
import {emperorMesh,emperorSkin,emperorStroke} from '../src/emperor.js'

const material=new MeshBasicMaterial({side:DoubleSide})
const stages=[emperorMesh(),emperorMesh(true)]

test('both emperor stages fit a single indexed draw with intact fin webs',()=>{
 for(const g of stages){
  const {position,normal,uv}=g.attributes,index=g.index.array
  assert.equal(g.groups.length,0)
  assert.ok(index.length<=18000*3)
  assert.ok(position.count<16384)
  for(const attr of [position,normal,uv])assert.ok(attr.array.every(Number.isFinite))
  const tri=new Triangle(),n=new Vector3(),v=new Vector3(),parts=new Set()
  for(let i=0;i<index.length;i+=3){
   const a=index[i],b=index[i+1],c=index[i+2],tag=Math.floor(uv.getX(a))
   parts.add(tag)
   assert.equal(Math.floor(uv.getX(b)),tag)
   assert.equal(Math.floor(uv.getX(c)),tag)
   tri.setFromAttributeAndIndices(position,a,b,c)
   assert.ok(tri.getArea()>1e-10)
   if(tag<=5)assert.ok(tri.getNormal(n).dot(v.fromBufferAttribute(normal,a))>0)
  }
  assert.deepEqual(parts,new Set([0,1,2,3,4,5,6,7,8,10]))
 }
})

test('juvenile has a deeper profile and its own swimming cadence and pigmentation',()=>{
 const [adult,young]=stages.map(g=>g.boundingBox.getSize(new Vector3()))
 for(const size of [adult,young]){
  assert.ok(Math.abs(size.x-1)<.02)
  assert.ok(size.y>.55&&size.y<.7)
  assert.ok(size.z<.36)
 }
 assert.ok(young.y>adult.y+.045)
 assert.notEqual(emperorSkin(),emperorSkin(true))
 assert.notEqual(emperorStroke(),emperorStroke(true))
})

test('the snout ahead of each eye is a continuous, unadorned skin surface',()=>{
 const ray=new Raycaster()
 ray.ray.direction.set(0,0,-1)
 for(const g of stages){
  const fish=new Mesh(g,material)
  for(let i=0;i<5;i++)for(let j=0;j<5;j++){
   ray.ray.origin.set(.386+i*.009,-.018+j*.009,1)
   const hits=ray.intersectObject(fish,false)
   assert.equal(hits.length,2)
   assert.ok(hits[0].point.z>0&&hits[1].point.z<0)
   for(const hit of hits)assert.equal(hit.uv.x,0)
  }
 }
})

test('gill spines and paired eyes emerge from the skin and every fin root stays buried',()=>{
 for(const g of stages){
  const {position:p,uv}=g.attributes
  const trunk=g.clone(),body=new Mesh(trunk,material)
  trunk.setDrawRange(0,g.index.array.findIndex(i=>uv.getX(i)>=1))
  const ray=new Raycaster(),v=new Vector3(),fins=new Set()
  let eyes=0,tips=0
  for(let i=0;i<p.count;i++){
   const id=uv.getX(i),part=Math.floor(id),span=uv.getY(i)
   const fin=part>=1&&part<=5&&span===0
   const eye=part===7&&(span===0||span>1.5)
   const spine=part===6&&(id===6||id>6.79)
   if(!fin&&!eye&&!spine)continue
   v.fromBufferAttribute(p,i)
   const side=Math.sign(v.z)||1
   ray.ray.origin.set(v.x,v.y,side)
   ray.ray.direction.set(0,0,-side)
   const hit=ray.intersectObject(body,false)[0]
   assert.ok(hit)
   const lift=(v.z-hit.point.z)*side
   if(fin)fins.add(part)
   if(eye&&span===0){assert.ok(lift>.008);eyes++}
   else if(spine&&id>6.79){assert.ok(lift>.003);tips++}
   else assert.ok(lift<0,`part ${part} at ${v.toArray()} protrudes by ${lift}`)
  }
  assert.deepEqual(fins,new Set([1,2,3,4,5]))
  assert.equal(eyes,2)
  assert.ok(tips>0)
  const fish=new Mesh(g,material)
  for(const z of [-.009,0,.009]){
   ray.ray.origin.set(1,-.054,z)
   ray.ray.direction.set(-1,0,0)
   assert.equal(Math.floor(ray.intersectObject(fish,false)[0].uv.x),8)
  }
 }
})
