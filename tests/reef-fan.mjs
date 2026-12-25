import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {seaFan} from '../src/reef-fan.js'

const material=(fragmentShader,vertexShader)=>new T.ShaderMaterial({fragmentShader,vertexShader,side:T.DoubleSide})
const api={material,mesh:(g,m)=>new T.Mesh(g,m)}
const k=kit(api,null,4487)
const fans=[0,1].map(variant=>seaFan({k,material},variant))

test('each fan is one opaque draw without changing the surrounding reef seed',()=>{
 assert.deepEqual(k.objects,fans)
 assert.equal(k.rnd(),kit(api,null,4487).rnd())
 for(const o of fans){
  assert.equal(o.material.transparent,false)
  const g=o.geometry,{position:p,normal:n}=g.attributes,idx=g.index.array
  assert.ok(idx instanceof Uint16Array&&idx.length/3<45000)
  for(const attr of Object.values(g.attributes)){
   assert.equal(attr.count,p.count)
   assert.ok(attr.array.every(Number.isFinite))
  }
  const a=new T.Vector3(),b=a.clone(),c=a.clone()
  for(let i=0;i<p.count;i++)assert.ok(Math.abs(a.fromBufferAttribute(n,i).length()-1)<1e-5)
  for(let i=0;i<idx.length;i+=3){
   a.fromBufferAttribute(p,idx[i]);b.fromBufferAttribute(p,idx[i+1]);c.fromBufferAttribute(p,idx[i+2])
   assert.ok(b.sub(a).cross(c.sub(a)).length()>1e-10)
  }
 }
})

test('the distant draw retains the spread, holdfast and most of the profile',()=>{
 for(const {geometry:g,userData:{farCount}} of fans){
  const {position:p,uv}=g.attributes
  g.computeBoundingBox()
  const box=g.boundingBox,size=box.getSize(new T.Vector3())
  assert.equal(box.min.y,0)
  assert.ok(size.x>1.06&&size.x<1.18&&size.y>1&&size.y<1.09&&size.z>.30&&size.z<.43)
  assert.ok(farCount%3===0&&farCount<g.index.count*.55)
  const far=new T.Box3(),foot=new T.Box3(),v=new T.Vector3()
  for(const i of g.index.array.subarray(0,farCount)){
   v.fromBufferAttribute(p,i)
   if(uv.getX(i)===0)foot.expandByPoint(v)
   assert.ok(uv.getX(i)<3)
   far.expandByPoint(v)
  }
  assert.equal(foot.min.y,0)
  assert.ok(foot.max.y<.08&&foot.getSize(v).x>.15)
  assert.ok(far.min.distanceTo(box.min)<.032&&far.max.distanceTo(box.max)<.032)
 }
})

test('the lattice is connected and watertight with over 1200 through holes',()=>{
 for(const {geometry:g} of fans){
  const {uv}=g.attributes,idx=g.index.array
  const vertices=new Set(),edges=new Map(),parent=Array.from({length:uv.count},(_,i)=>i)
  function root(i){
   while(parent[i]!==i){
    parent[i]=parent[parent[i]]
    i=parent[i]
   }
   return i
  }
  let faces=0
  for(let j=0;j<idx.length;j+=3){
   const a=idx[j],b=idx[j+1],c=idx[j+2]
   if(uv.getX(a)!==2||uv.getX(b)!==2||uv.getX(c)!==2)continue
   faces++
   for(const [i,l] of [[a,b],[b,c],[c,a]]){
    vertices.add(i)
    parent[root(i)]=root(l)
    const key=Math.min(i,l)*65536+Math.max(i,l)
    const dir=Math.sign(l-i)
    if(!edges.has(key))edges.set(key,dir)
    else{
     assert.equal(edges.get(key),-dir)
     edges.set(key,0)
    }
   }
  }
  assert.ok([...edges.values()].every(e=>e===0))
  assert.equal(new Set([...vertices].map(root)).size,1)
  // Euler characteristic of one closed orientable surface.
  const holes=1-(vertices.size-edges.size+faces)/2
  assert.ok(Number.isInteger(holes)&&holes>1200)
 }
})

test('polyps grow at welded junctions and have eight raised tips each',()=>{
 for(const {geometry:g} of fans){
  const {uv,position:p}=g.attributes,idx=g.index.array
  const arms=new Map(),a=new T.Vector3(),b=a.clone()
  for(let j=0;j<idx.length;j+=3){
   const i=idx[j],v=idx[j+1]
   if(uv.getX(v)!==3)continue
   if(uv.getX(i)===2){
    assert.equal(uv.getX(idx[j+2]),3)
    arms.set(i,(arms.get(i)||0)+1)
   }else{
    a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,v)
    assert.ok(uv.getY(v)===1&&b.z>a.z&&a.distanceTo(b)<.006)
   }
  }
  assert.ok(arms.size>=130&&[...arms.values()].every(n=>n===8))
 }
})
