import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {broadclub} from '../src/broadclub.js'

function grid(n,m,fn){
 const g=new T.PlaneGeometry(1,1,n,m),{position,uv}=g.attributes
 for(let i=0;i<position.count;i++){
  const u=i%(n+1)/n,v=Math.floor(i/(n+1))/m
  position.setXYZ(i,...fn(u,v))
  uv.setXY(i,u,v)
 }
 g.computeVertexNormals()
 return g
}
function material(fragment,vertex,opts,uniforms,decl,vertexDecl){
 return new T.ShaderMaterial({fragmentShader:decl+fragment,vertexShader:vertexDecl+vertex,
  uniforms,side:T.DoubleSide,...opts})
}
const [g,mat]=broadclub({grid,material}),animal=new T.Mesh(g,mat)
const {position:p,normal,tint:b,uv}=g.attributes
const v=(...x)=>new T.Vector3(...x),point=i=>v().fromBufferAttribute(p,i)
const part=hit=>b.getX(hit.face.a)

test('one indexed 46 cm animal with independent skin and travelling-wave controls',()=>{
 assert.equal(g.groups.length,0)
 assert.ok(g.index.count/3<40000)
 assert.ok(g.index.array.every(i=>i<p.count))
 assert.equal(mat.forceSinglePass,true)
 assert.equal(mat.transparent,true)
 assert.equal(mat.depthWrite,true)
 assert.equal(mat.uniforms.display.value,0)
 assert.equal(mat.uniforms.pulse.value,0)
 assert.notEqual(mat.uniforms.display,mat.uniforms.pulse)
 g.computeBoundingBox()
 const size=g.boundingBox.getSize(v())
 assert.ok(Math.abs(size.x-.46)<.002)
 assert.ok(size.y>.1&&size.y<.13&&size.z>.18&&size.z<.21)
 for(const attr of Object.values(g.attributes))assert.ok(attr.array.every(Number.isFinite))
 for(let i=0;i<p.count;i++){
  assert.ok(Math.abs(v().fromBufferAttribute(normal,i).length()-1)<1e-5)
  assert.ok(g.boundingSphere.distanceToPoint(point(i))<-.018)
 }
 const a=v(),c=v(),d=v()
 for(let k=0;k<g.index.count;k+=3){
  a.fromBufferAttribute(p,g.index.getX(k))
  c.fromBufferAttribute(p,g.index.getX(k+1))
  d.fromBufferAttribute(p,g.index.getX(k+2))
  assert.ok(c.sub(a).cross(d.sub(a)).lengthSq()>0)
 }
})

test('both pupils are visible across the whole cornea through the folds of the lid',()=>{
 const ray=new T.Raycaster()
 for(const sign of [-1,1]){
  for(const x of [-.015,-.01,-.005,0,.005,.01,.015])for(const y of [-.004,0,.004]){
   ray.set(v(.073+x,.015+y,.3*sign),v(0,0,-sign))
   assert.equal(part(ray.intersectObject(animal,false)[0]),5)
  }
 }
})

test('the eight arms and two feeding tentacles emerge from the head and the fins stay inside the mantle at the root',()=>{
 const ray=new T.Raycaster(),up=v(.00013,1,.00027).normalize()
 const arms=new Set(),clubs=new Set(),fins=new Set(),tips=new Map()
 for(let i=0;i<p.count;i++){
  const id=b.getX(i),tag=b.getZ(i)
  if(id===2||id===3){
   if(uv.getX(i)===1&&uv.getY(i)===0)tips.set(tag,point(i))
   if(uv.getX(i)!==0||uv.getY(i)===1)continue
   ray.set(point(i),up)
   assert.equal(ray.intersectObject(animal,false).filter(hit=>part(hit)===1).length,1)
   if(id===2)arms.add(tag)
   else clubs.add(tag)
  }else if(id===9&&uv.getY(i)===0){
   ray.set(point(i),up)
   assert.equal(ray.intersectObject(animal,false).filter(hit=>part(hit)===0).length,1)
   fins.add(tag)
  }
 }
 assert.equal(arms.size,8)
 assert.deepEqual(clubs,new Set([-5,5]))
 assert.deepEqual(fins,new Set([-1,1]))
 assert.equal(tips.size,10)
 for(const [id,p] of tips){
  if(clubs.has(id))assert.ok(p.x<.18)
  for(const [other,q] of tips)if(id!==other)assert.ok(p.distanceTo(q)>.008)
 }
})

test('only the two stalks extend, keeping both pads on the prey and within the culling sphere',()=>{
 assert.equal(mat.uniforms.reach.value,0)
 assert.equal(mat.uniforms.gather.value,0)
 assert.notEqual(mat.uniforms.reach,mat.uniforms.gather)
 const clubs=[[],[]]
 for(let i=0;i<p.count;i++)if(b.getX(i)===3&&uv.getY(i)<1){
  clubs[b.getZ(i)<0?0:1].push(i)
 }
 for(const [j,indices] of clubs.entries()){
  const sign=2*j-1
  for(const reach of [0,.25,.5,.75,1]){
   const contact=v(.161+.246*reach,-.011-.019*reach,0)
   const center=v()
   let count=0,nearest=Infinity
   for(const i of indices){
    const q=point(i)
    const u=T.MathUtils.smoothstep(q.x,.103,.153)
    q.addScaledVector(v(.246,-.019,0),reach*u)
    assert.ok(g.boundingSphere.containsPoint(q))
    assert.ok(sign*q.z>0)
    if(Math.abs(uv.getX(i)-5/7)<1e-6){
     center.add(q)
     count++
     nearest=Math.min(nearest,q.distanceTo(contact))
    }
   }
   assert.equal(count,10)
   center.divideScalar(count)
   assert.ok(Math.abs(center.x-contact.x)<1e-6&&Math.abs(center.y-contact.y)<1e-6)
   assert.ok(nearest>.004&&nearest<.007)
   assert.ok(sign*center.z>.009)
  }
 }
})

test('skin papillae are rooted on the mantle, brow or a larger papilla',()=>{
 const ray=new T.Raycaster(),up=v(.00016,1,.00021).normalize()
 let count=0,branches=0
 for(let i=0;i<p.count;i++){
  if(b.getX(i)!==6||uv.getX(i)!==0||uv.getY(i)!==0)continue
  count++
  const base=v()
  for(let j=0;j<7;j++)base.add(point(i+j*6))
  ray.set(base.divideScalar(7),up)
  const hits=ray.intersectObject(animal,false)
  if(hits.some(hit=>part(hit)<=1))continue
  assert.ok(hits.some(hit=>part(hit)===6&&hit.face.a<i))
  branches++
 }
 assert.equal(count,48)
 assert.equal(branches,2)
})
