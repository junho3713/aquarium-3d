import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {buildShoal,discusCenter} from '../src/river-shoal.js'

function grid(n,m,point){
 const positions=[],indices=[]
 for(let y=0;y<=m;y++)for(let x=0;x<=n;x++){
  const i=positions.length/3
  positions.push(...point(x/n,y/m))
  if(x*y)indices.push(i-n-2,i-n-1,i,i-n-2,i,i-1)
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(positions,3)).setIndex(indices)
 g.computeVertexNormals()
 return g
}
const material=(fs,vs,opt,uniforms)=>new T.ShaderMaterial({uniforms,vertexShader:vs,fragmentShader:fs})
const group=new T.Group(),motion=[],residents=[]
const k=kit({grid,material,mesh:(g,m)=>new T.Mesh(g,m)},null,9652)
buildShoal({k,group,motion,residents,material})
const school=new Set(residents.map(r=>r.batch)),fish=residents.filter(r=>r.model==='discus')
const g=fish[0].batch.geometry,{position:p,normal,uv,tint}=g.attributes,ix=g.index.array
const kind=i=>Math.floor(uv.getX(i)+.5)
const at=i=>new T.Vector3().fromBufferAttribute(p,i)
const body=[]
for(let i=0;i<ix.length;i+=3){
 if(kind(ix[i])===0)body.push([at(ix[i]),at(ix[i+1]),at(ix[i+2])])
}

test('twenty discus still share one mesh across three groups and track the same portrait subject',()=>{
 assert.equal(fish.length,20)
 assert.equal(new Set(fish.map(r=>r.batch)).size,3)
 assert.ok(fish.every(r=>r.batch.geometry===g))
 assert.equal(fish.filter(r=>r.featured).length,1)
 assert.equal(fish[0].featured,true)
 assert.equal(fish[0].length,.186)
 assert.equal(school.size,5)
 assert.ok([...school].reduce((n,b)=>n+b.count*b.geometry.index.count/3,0)<120000)
 for(let t=0;t<36;t+=.25){
  for(const move of motion)move(t)
  assert.ok(fish[0].o.position.distanceTo(new T.Vector3(...discusCenter(t,[])))<1e-7)
 }
})

test('the body closes at the snout and tail, and each membrane has consistent winding',()=>{
 const edges=new Map(),directions=new Map()
 for(let i=0;i<p.count;i++){
  assert.ok(at(i).length()<.53)
  assert.ok(Math.abs(new T.Vector3().fromBufferAttribute(normal,i).length()-1)<1e-5)
 }
 for(let i=0;i<ix.length;i+=3){
  const a=ix[i],b=ix[i+1],c=ix[i+2],part=kind(a),base=at(a)
  assert.equal(part,kind(b))
  assert.equal(part,kind(c))
  const face=at(b).sub(base).cross(at(c).sub(base))
  assert.ok(face.lengthSq()>1e-12)
  if(part===0){
   for(const [u,v] of [[a,b],[b,c],[c,a]]){
    const key=Math.min(u,v)*p.count+Math.max(u,v)
    const list=edges.get(key)??[]
    list.push(Math.sign(u-v))
    edges.set(key,list)
   }
  }else if(part===6){
   assert.ok(face.z*base.z>0)
  }else{
   const side=part>=4?Math.sign(base.z):1,key=part*side
   if(!directions.has(key))directions.set(key,Math.sign(face.z))
   assert.ok(directions.get(key)*face.z>0)
  }
 }
 assert.equal(directions.size,7)
 for(const pair of edges.values()){
  assert.equal(pair.length,2)
  assert.equal(pair[0],-pair[1])
 }
})

test('all fin roots and the rims of both corneas sit inside the body while the irises clear it',()=>{
 const ray=new T.Ray(),hit=new T.Vector3()
 let pupils=0,outer=0
 for(let i=0;i<p.count;i++){
  const tag=kind(i)
  if(tag===0||tag!==6&&tint.getY(i)!==0)continue
  const v=at(i),side=Math.sign(v.z)||1
  ray.origin.set(v.x,v.y,side)
  ray.direction.set(0,0,-side)
  let surface=-1
  for(const tri of body){
   if(ray.intersectTriangle(...tri,false,hit))surface=Math.max(surface,side*hit.z)
  }
  assert.ok(surface>0)
  const radius=Math.hypot(tint.getX(i),tint.getY(i))
  const relief=Math.abs(v.z)-surface
  if(tag===6&&radius<.8){
   assert.ok(relief>.004&&relief<.03)
   if(radius===0)pupils++
  }else{
   assert.ok(relief<-.001)
   if(tag===6)outer++
  }
 }
 assert.equal(pupils,2)
 assert.ok(outer>=32)
})
