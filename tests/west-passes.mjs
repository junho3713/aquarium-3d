import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {arctic} from '../src/arctic.js'
import {breathPeriod} from '../src/seal-time.js'
import {buildTrench} from '../src/spider-crabs.js'
import {moonJellies} from '../src/moon-jellies.js'

function tank(build,seed){
 const group=new T.Group(),residents=[],motion=[]
 const grid=(n,m,fn)=>{
  const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
  for(let i=0;i<p.count;i++)p.setXYZ(i,...fn(i%(n+1)/n,Math.floor(i/(n+1))/m))
  g.computeVertexNormals()
  return g
 }
 const material=(_,__,opts,uniforms={})=>new T.ShaderMaterial({...opts,uniforms})
 const mesh=(g,m)=>new T.Mesh(g,m)
 const k=kit({grid,mesh,material},group,seed)
 const school=Array.from({length:3},()=>[new T.BoxGeometry(),material()])
 function animal(model,length){
  const o=new T.Object3D()
  residents.push({o,length,model})
  return o
 }
 build({k,material,mesh,group,motion,residents,animal,school})
 return {residents,step:t=>{for(const move of motion)move(t)}}
}

test('both seals visit the front between the feeding and surfacing passes',()=>{
 const {residents,step}=tank(arctic,9113)
 assert.equal(residents.length,3)
 const facing=new T.Vector3(),delta=new T.Vector3()
 const last=residents.map(()=>new T.Vector3())
 for(let lap=0;lap<12;lap++){
  const near=[0,0,0],far=[0,0,0]
  for(let tick=0;tick<breathPeriod*30;tick++){
   step(lap*breathPeriod+tick/30)
   for(let i=1;i<3;i++){
    const {o}=residents[i],depth=-o.position.z-37.25
    if(depth<1.35)near[i]++
    if(depth>4.5)far[i]++
    assert.ok(depth>.8&&depth<5.2)
    for(let j=0;j<i;j++)assert.ok(o.position.distanceTo(residents[j].o.position)>1.17)
    if(tick||lap){
     facing.set(1,0,0).applyQuaternion(o.quaternion)
     delta.subVectors(o.position,last[i])
     assert.ok(delta.length()<.055&&facing.dot(delta.normalize())>.998)
    }
    last[i].copy(o.position)
   }
  }
  for(let i=1;i<3;i++)assert.ok(near[i]>45&&far[i]>90)
 }
})

test('every silver fish reaches the trench window facing back towards the kelp',()=>{
 const {residents,step}=tank(buildTrench,8261)
 const fish=residents.filter(r=>r.model!=='spider-crab')
 assert.equal(fish.length,8)
 const near=fish.map(()=>0),far=fish.map(()=>0)
 for(let tick=0;tick<2400;tick++){
  step(tick/12)
  fish.forEach(({o},i)=>{
   const {x,y,z}=o.position,depth=13.35+z
   assert.ok(x>12.8&&x<19.6&&y>2.36&&depth>.55&&depth<5.4)
   if(depth<1.24)near[i]++
   if(depth>4.5)far[i]++
   for(let j=0;j<i;j++)assert.ok(o.position.distanceTo(fish[j].o.position)>.4)
  })
 }
 assert.ok(near.every(n=>n>150)&&far.every(n=>n>150))
})

test('moon jellies drift through gaps at the pane without touching other bells',()=>{
 const {residents,step}=tank(moonJellies,8859)
 assert.equal(residents.length,21)
 const near=residents.map(()=>0),far=residents.map(()=>0)
 for(let tick=0;tick<3600;tick++){
  step(tick/8)
  residents.forEach(({o},i)=>{
   const depth=-o.position.x-7.86
   if(depth<1.12)near[i]++
   if(depth>1.35)far[i]++
   assert.ok(depth>.62&&depth<2.6)
   for(let j=0;j<i;j++){
    const other=residents[j].o
    assert.ok(o.position.distanceTo(other.position)>.415*(o.scale.x+other.scale.x))
   }
  })
 }
 assert.ok(near.every(n=>n>300))
 assert.equal(far.filter(n=>n>300).length,12)
})
