import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {buildSpottedJellies} from '../src/spotted-jellies.js'
import {kit} from '../src/landscapes.js'
const v=(...a)=>new T.Vector3(...a)
function grid(n,m,fn){
 const count=(n+1)*(m+1),geo=new T.BufferGeometry()
 const xyz=new Float32Array(3*count),uv=new Float32Array(2*count)
 const ii=count>65535?new Uint32Array(6*n*m):new Uint16Array(6*n*m)
 let i=0,j=0
 for(let y=0;y<=m;y++)for(let x=0;x<=n;x++,i++){
  const p=fn(x/n,y/m)
  if(p.isVector3)p.toArray(xyz,i*3)
  else xyz.set(p,i*3)
  uv[i*2]=x/n;uv[i*2+1]=y/m
  if(x*y){
   ii[j++]=i-n-2;ii[j++]=i-n-1;ii[j++]=i
   ii[j++]=i-n-2;ii[j++]=i;ii[j++]=i-1
  }
 }
 geo.setAttribute('position',new T.BufferAttribute(xyz,3))
 geo.setAttribute('uv',new T.BufferAttribute(uv,2))
 geo.setIndex(new T.BufferAttribute(ii,1))
 geo.computeVertexNormals()
 return geo
}

const material=(fragmentShader,vertexShader,opts,uniforms={})=>new T.ShaderMaterial({fragmentShader,vertexShader,uniforms,side:T.DoubleSide,...opts})

const residents=[],motion=[],group=new T.Group()
const k=kit({grid,material,mesh(g,m){const o=new T.Mesh(g,m);group.add(o);return o}},null,8970)
buildSpottedJellies({k,group,material,residents,motion})
const hero=residents.find(info=>info.featuredBloom)
const m=hero.o.material

test('the bloom uses independent picking IDs with one shared single-pass material',()=>{
 assert.equal(residents.length,27)
 assert.equal(group.children.length,residents.length)
 assert.equal(new Set(group.children).size,residents.length)
 assert.equal(residents.filter(f=>f.featuredBloom).length,1)
 assert.equal(hero.length,.22)
 assert.ok(m.transparent&&!m.depthWrite&&m.forceSinglePass)
 assert.equal(m.side,T.DoubleSide)
 assert.equal(new Set(residents.map(f=>f.o.geometry)).size,3)
 let triangles=0
 for(const {o,model,length} of residents){
  assert.equal(model,'spotted-jelly')
  assert.equal(o.material,m)
  assert.equal(o.renderOrder,2)
  assert.equal(o.parent,group)
  assert.equal(o.geometry.groups.length,0)
  assert.equal(o.scale.x,length)
  assert.ok(length>.10&&length<=.22)
  triangles+=o.geometry.index.count/3
 }
 assert.ok(triangles<145000)
})

test('each geometry level has eight distinct oral arms, paired ruffs and terminal clubs',()=>{
 for(const shape of new Set(residents.map(f=>f.o.geometry))){
  const {position:p,tint:b,normal,uv}=shape.attributes
  assert.ok(shape.index.array.every(i=>i<p.count))
  for(const a of Object.values(shape.attributes)){
   assert.equal(a.count,p.count)
   assert.ok(a.array.every(Number.isFinite))
  }
  const arms=new Map([1,2,4].map(id=>[id,new Set()]))
  const join=Array.from({length:8},()=>[[],[]])
  const vec=v()
  let radius=0,high=-1,low=1
  for(let i=0;i<p.count;i++){
   const part=uv.getX(i),along=uv.getY(i),id=b.getX(i)
   assert.ok(Math.abs(vec.fromBufferAttribute(normal,i).length()-1)<1e-5)
   arms.get(part)?.add(id)
   vec.fromBufferAttribute(p,i)
   if(part===1&&along===1)join[id][0].push(vec.clone())
   if(part===4&&along===0)join[id][1].push(vec.clone())
   if(part===0){
    radius=Math.max(radius,Math.hypot(vec.x,vec.z))
    high=Math.max(high,vec.y)
   }
   low=Math.min(low,vec.y)
   // Upper bound on pulse, shift and trailing drag from the vertex
   // shader, even if both orthogonal sways are at the same maximum.
   const free=Math.max(0,-vec.y-.031)
   const margin=Math.max(0,Math.min(1,(vec.y+.217)/.255))
   const pulse=part===0 ? .049:.049*margin*margin*(3-2*margin)
   const y=Math.abs(vec.y)+pulse+.031*free
   const r=Math.hypot(vec.x,vec.z)+Math.hypot(.115,.093)*free
   assert.ok(Math.hypot(y,r)<shape.boundingSphere.radius)
  }
  assert.ok(radius>.48&&radius<.5)
  assert.ok(high>.375&&high<.4&&low< -1.13&&low> -1.21)
  for(const set of arms.values())assert.equal(set.size,8)
  for(const [oral,club] of join){
   const mean=points=>points.reduce((p,q)=>p.add(q),v()).divideScalar(points.length)
   assert.ok(mean(oral).distanceTo(mean(club))<.022)
  }
 }
})

test('six minutes of circulation leave clear walls, distinct specimens and a clean close-up',()=>{
 const previous=residents.map(f=>f.o.position.clone())
 const camera=v(0,1.58,1)
 const centre=(f,out)=>out.set(0,-.37,0).multiplyScalar(f.length).applyQuaternion(f.o.quaternion).add(f.o.position)
 const focus=v(),projected=v()
 let separation=Infinity,edge=Infinity,closest=Infinity,peak=0
 for(let i=0;i<=3600;i++){
  for(const update of motion)update(i*.1)
  centre(hero,focus).sub(camera)
  for(const [j,f] of residents.entries()){
   const {o,length}=f,q=o.position
   const radius=o.geometry.boundingSphere.radius*length
   peak=Math.max(peak,10*q.distanceTo(previous[j]))
   previous[j].copy(q)
   edge=Math.min(edge,Math.min(2.6-Math.abs(q.x),q.y-.57,3.32-q.y,-q.z,q.z+1.88)-radius)
   for(let l=0;l<j;l++){
    const other=residents[l]
    const gap=q.distanceTo(other.o.position)-radius-other.o.geometry.boundingSphere.radius*other.length
    separation=Math.min(separation,gap)
   }
   if(f!==hero){
    centre(f,projected).sub(camera)
    const scale=focus.z/projected.z
    projected.multiplyScalar(scale)
    closest=Math.min(closest,projected.distanceTo(focus)-.92*length*scale)
   }
  }
 }
 assert.ok(peak<.08&&peak>.05)
 assert.ok(edge>.045&&separation>.03)
 assert.ok(closest>.22)
})
