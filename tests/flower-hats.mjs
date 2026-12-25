import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {buildFlowerHats} from '../src/flower-hats.js'

function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),{position,uv}=g.attributes
 for(let i=0;i<position.count;i++){
  const u=i%(n+1)/n,v=Math.floor(i/(n+1))/m
  position.setXYZ(i,...point(u,v))
  uv.setXY(i,u,v)
 }
 g.computeVertexNormals()
 return g
}
function material(fragmentShader,vertexShader,opts,uniforms={}){
 return new T.ShaderMaterial({fragmentShader,vertexShader,uniforms,side:T.DoubleSide,...opts})
}
const group=new T.Group(),residents=[],motion=[]
buildFlowerHats({group,k:{grid},material,residents,motion})
const [hero]=residents.filter(r=>r.featuredBloom)
const update=t=>motion.forEach(move=>move(t))
const geometries=new Set(residents.map(r=>r.o.geometry))

test('the cylinder uses two animal meshes and a single pass per jelly',()=>{
 assert.equal(residents.length,15)
 assert.equal(residents.filter(r=>r.featuredBloom).length,1)
 assert.equal(geometries.size,2)
 assert.ok(group.children.length<=16)
 assert.ok(group.children.reduce((n,o)=>n+o.geometry.index.count/3,0)<65000)
 for(const {o,length,model} of residents){
  assert.equal(model,'flower-hat')
  assert.ok(length>=.1&&length<=.15)
  assert.equal(o.scale.x,length)
  assert.equal(o.renderOrder,2)
  assert.ok(o.material.transparent&&o.material.forceSinglePass&&!o.material.depthWrite)
 }
 for(const g of geometries)for(const a of Object.values(g.attributes)){
  assert.ok(a.array.every(Number.isFinite))
 }
})

test('the bell, curling stalk and luminous tip share their moving attachment points',()=>{
 for(const g of geometries){
  const {position,tint,uv,dock,bend,guide,normal}=g.attributes
  const read=(a,i)=>new T.Vector3().fromBufferAttribute(a,i)
  const shell=new Set(),strands=new Map()
  for(let i=0;i<position.count;i++){
   const kind=tint.getX(i),id=tint.getZ(i)
   if(!kind)shell.add(read(position,i).toArray().join())
   if(kind!==1&&kind!==2&&kind!==3)continue
   if(!strands.has(id))strands.set(id,{edge:[],end:[]})
   const {edge,end}=strands.get(id)
   if(kind===3)end.push(i)
   else if(uv.getY(i)===0)edge.push(i)
  }
  assert.ok(strands.size>=(g===hero.o.geometry?120:60))
  for(const {edge,end} of strands.values()){
   const first=edge[0],tip=edge.at(-1)
   assert.equal(end.length,4)
   assert.ok(shell.has(read(dock,first).toArray().join()))
   assert.ok(read(position,first).equals(read(dock,first)))
   assert.ok(Math.abs(read(normal,first).dot(read(bend,first)))<1e-6)
   for(const i of end)assert.ok(read(position,i).equals(read(position,tip)))
   for(const attr of [dock,guide,normal,bend]){
    const initial=read(attr,first)
    for(const i of [tip,...end])assert.ok(initial.equals(read(attr,i)))
   }
   let arc=0
   for(let i=1;i<edge.length;i++){
    arc+=read(position,edge[i-1]).distanceTo(read(position,edge[i]))
   }
   assert.ok(arc>.8*guide.getX(first)&&arc<1.001*guide.getX(first))
  }
 }
})

test('the moving colony clears its neighbours, glass, floor and lid, and keeps the subject in frame',()=>{
 const resting=new Set(),rising=new Set()
 const radii=residents.map(({o,length})=>o.geometry.boundingSphere.radius*length)
 for(let tick=0;tick<=2400;tick++){
  update(tick/4)
  for(const [i,{o}] of residents.entries()){
   const {x,y,z}=o.position,r=radii[i]
   assert.ok(Math.hypot(x,z)+r<1.52)
   assert.ok(y-r>.55&&y+r<3.79)
   assert.ok(Math.abs(o.quaternion.lengthSq()-1)<1e-6)
   for(let j=0;j<i;j++){
    assert.ok(o.position.distanceToSquared(residents[j].o.position)>(r+radii[j])**2)
   }
   const state=o.material.uniforms.bloom.value
   if(state.w>.95)resting.add(i)
   if(state.w<.05&&resting.has(i))rising.add(i)
  }
  const {x,y,z}=hero.o.position
  assert.ok(Math.abs(x)<.05&&Math.abs(y-1.52)<.056&&Math.abs(z-1.2)<.025)
 }
 assert.equal(resting.size,2)
 assert.deepEqual(rising,resting)
})
