import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {arctic} from '../src/arctic.js'
import {breathPeriod} from '../src/seal-time.js'
import {buildTrench} from '../src/spider-crabs.js'
import {moonJellies} from '../src/moon-jellies.js'
import {buildKelp} from '../src/kelp.js'
import {swimmerAt} from '../src/penguin-window.js'
import {lagoon} from '../src/lagoon.js'
import {rayPath} from '../src/ray-camera.js'
import {reefPose} from '../src/habitat-motion.js'
import {islandPose} from '../src/tropical-corals.js'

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
 const school=Array.from({length:4},()=>[new T.BoxGeometry(),material()])
 function animal(model,length){
  const o=new T.Object3D()
  residents.push({o,length,model})
  return o
 }
 build({k,material,mesh,group,motion,residents,animal,school,discs:[]})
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

// Measure the actual places where a swimmer turns. A faster or slower
// clock alone can change positions at sampled times but cannot pass this.
function checkTurns(label,step,read,count,spread){
 const tracks=Array.from({length:count},()=>[])
 const sample=t=>{
  step(t)
  return tracks.map((_,i)=>read(i,t))
 }
 const initial=sample(17.391)
 for(let tick=0;tick<3000;tick++){
  const points=sample(tick/10)
  points.forEach((value,i)=>tracks[i].push(value))
 }
 assert.deepEqual(sample(17.391),initial,label+' after seek')
 for(const [id,track] of tracks.entries()){
  const peaks=[]
  for(let i=1;i<track.length-1;i++){
   if(track[i]>track[i-1]&&track[i]>=track[i+1])peaks.push(track[i])
  }
  const required=typeof spread==='function'?spread(id):spread
  assert.ok(peaks.length>=6&&Math.max(...peaks)-Math.min(...peaks)>required,
   label+' '+id+' turn locations '+peaks.join(', '))
 }
}

test('the two banks, both schools and all three seals vary their turning points',()=>{
 for(const [build,seed,spread] of [[lagoon,8859,.74],[arctic,9113,.69],[buildKelp,2174,.94],[buildTrench,8261,1]]){
  const {residents,step}=tank(build,seed)
  const swimmers=residents.filter(r=>r.model!=='spider-crab')
  checkTurns(build.name,step,i=>swimmers[i].o.position.x,swimmers.length,spread)
 }
})

test('rays, reef fish and swimming penguins take different routes on successive passes',()=>{
 const p=new T.Vector3(),dir=new T.Vector3(),fish=new T.Object3D()
 checkTurns('ray',()=>{},(i,t)=>{rayPath(t,i,p);return p.x},3,.9)
 checkTurns('penguin',()=>{},(i,t)=>{swimmerAt(t,i,p,dir);return p.z},7,.9)
 checkTurns('reef',()=>{},(i,t)=>{reefPose(fish,t,i);return fish.position.z},21,
  i=>[1,5].includes(Math.floor(i/3))?.28:.9)
})

test('the lower island fish reverse along their own shelves while the upper group ranges across them',()=>{
 const fish=new T.Object3D(),previous=new T.Vector3(),dir=new T.Vector3(),centre=13.4
 for(let i=0;i<16;i++){
  let left=0,right=0,inner=Infinity,outer=0
  for(let frame=0;frame<3600;frame++){
   previous.copy(fish.position)
   islandPose(fish,frame/30,i,centre)
   const {x,z}=fish.position,radius=Math.hypot(x,z+centre)
   inner=Math.min(inner,radius)
   outer=Math.max(outer,radius)
   if(!frame)continue
   dir.set(1,0,0).applyQuaternion(fish.quaternion).setY(0).normalize()
   assert.ok(previous.sub(fish.position).negate().setY(0).normalize().dot(dir)>.997)
   const sweep=dir.x*(z+centre)-dir.z*x
   if(sweep>1)left++
   if(sweep< -1)right++
  }
  assert.ok(inner>(i%4?1.86:2.1)&&outer<2.36)
  if(i%4===3)assert.ok(outer-inner>.43)
  else assert.ok(left>600&&right>600)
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
