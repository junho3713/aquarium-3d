import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {buildTrench} from '../src/spider-crabs.js'

const group=new T.Group(),residents=[],motion=[]
const V=(...args)=>new T.Vector3(...args)
function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...point((i%(n+1))/n,Math.floor(i/(n+1))/m))
 return g
}
function mesh(g,m){
 const o=new T.Mesh(g,m)
 group.add(o)
 return o
}
const material=(_f,_v,opts={},uniforms={})=>new T.ShaderMaterial({...opts,uniforms})
const k=kit({grid,mesh,material},null,8261)
const school=Array.from({length:3},()=>[new T.BoxGeometry(),material()])
buildTrench({k,group,material,residents,motion,animal:([g,m])=>mesh(g,m),school})
const update=t=>motion.forEach(f=>f(t))
const crabs=residents.filter(r=>r.model==='spider-crab').map(r=>r.o)
const g=crabs[0].geometry,{position:p,uv}=g.attributes
const feet=Array.from({length:8},()=>V(0,Infinity,0))
const tips=Array.from({length:8},()=>V())
for(let i=0;i<p.count;i++){
 const id=uv.getX(i)
 if(id>=3&&id<=6){
  const q=feet[id-3+(p.getX(i)>0?4:0)]
  if(q.y>p.getY(i))q.fromBufferAttribute(p,i)
 }else if(id>=11&&tips[id-11].y<p.getY(i)){
  tips[id-11].fromBufferAttribute(p,i)
 }
}

test('three independently posed crabs share one indexed body and drive their own shadows',()=>{
 assert.equal(crabs.length,3)
 assert.equal(new Set(crabs.map(o=>o.geometry)).size,1)
 assert.ok(g.index.array instanceof Uint16Array&&g.index.count/3<36000)
 for(const attr of Object.values(g.attributes))assert.ok(attr.array.every(Number.isFinite))
 const rigs=crabs.map(o=>o.material.uniforms.chelae.value)
 assert.equal(new Set(rigs).size,3)
 for(const rig of rigs){
  assert.ok(group.children.some(o=>o.material.transparent&&o.material.uniforms.chelae?.value===rig))
 }
})

test('each hinged finger closes at the bed, lifts to the mouth and opens independently',()=>{
 const visits=crabs.map(()=>[new Set(),new Set()])
 const previous=new Map()
 for(let tick=0;tick<=20*24;tick++){
  update(tick/24)
  crabs.forEach((o,i)=>{
   const m=o.material.uniforms.chelae.value
   o.updateMatrix()
   for(const start of [0,4]){
    const hand=m[start+2],thumb=m[start+3]
    const hinge=V((start?1:-1)*.023,.274,0)
    assert.ok(hinge.clone().applyMatrix4(hand).distanceTo(hinge.applyMatrix4(thumb))<1e-6)
    const fixed=tips[start+2].clone().applyMatrix4(hand)
    const moving=tips[start+3].clone().applyMatrix4(thumb)
    const gap=fixed.distanceTo(moving)
    for(const q of [fixed,moving]){
     assert.ok(q.y>=0&&(start?q.x>0:q.x<0))
     const world=q.clone().applyMatrix4(o.matrix)
     assert.ok(world.z> -13.31&&world.z< -6.55&&world.x>11.76&&world.x<20.68)
    }
    if(previous.has(hand))assert.ok(previous.get(hand).distanceTo(fixed)<.047)
    previous.set(hand,fixed)
    const seen=visits[i][start/4]
    if(gap>.126)seen.add('open')
    if(gap<.024&&fixed.y<.022)seen.add('pinch')
    if(gap<.029&&fixed.distanceTo(V(0,.74,-.332))<.186)seen.add('feed')
   }
  })
 }
 for(const seen of visits.flat())assert.deepEqual(seen,new Set(['open','pinch','feed']))
})

test('each supporting leg stays planted in the basin until it lifts',()=>{
 for(const o of crabs){
  const last=feet.map(()=>null),raised=new Set(),planted=new Set()
  for(let tick=0;tick<=150;tick++){
   update(tick/30)
   o.updateMatrix()
   o.material.uniforms.feet.value.forEach(({x,y},j)=>{
    const point=feet[j].clone().add(V(x,y,0)).applyMatrix4(o.matrix)
    if(y>.053)raised.add(j)
    if(y===0){
     assert.ok(Math.abs(point.y-o.position.y)<.002)
     if(last[j]){
      assert.ok(point.distanceTo(last[j])<1e-6)
      planted.add(j)
     }
    }
    last[j]=y===0?point:null
   })
  }
  assert.equal(raised.size,8)
  assert.equal(planted.size,8)
 }
})
