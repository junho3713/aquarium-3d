import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {clownfishMotion} from '../src/clownfish-motion.js'
import {R,first,step,floorY,expansion} from '../src/course.js'
import {Seabed,SwimSpace,smallBody} from '../src/swim-space.js'
import {bubbleTip} from '../src/entacmaea.js'
import {kit} from '../src/landscapes.js'
import {coralGarden} from '../src/coral-garden.js'

const {cos,sin,hypot}=Math
const vec=(...a)=>new T.Vector3(...a)
const home=first+.5*step
const station=(arc,side=1)=>{
 const radius=R-side*(3.32+expansion(arc))
 return vec(R-radius*cos(arc/R),floorY(arc)+1.403,-radius*sin(arc/R))
}
const center=station(home)
const colony=()=>clownfishMotion(center,1,0)
const direction=(route,t)=>route(t+.15).sub(route(t-.15)).multiplyScalar(1/.3)

test('scratch samples stay within the home bound and never overwrite a saved location',()=>{
 const family=colony(),scratch=vec()
 for(let i=0;i<480;i++){
  const t=i/12
  family.update(t,Math.sin(t)>.1?1:4)
  for(const route of family.routes){
   const saved=route(t)
   assert.equal(route(t,scratch),scratch)
   assert.ok(scratch.equals(saved)&&scratch.distanceTo(center)<1)
   route(t+.15,scratch)
   assert.ok(saved.equals(route(t)))
  }
 }
})

function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),{position,uv}=g.attributes,index=[]
 for(let i=0;i<position.count;i++){
  const u=i%(n+1)/n,v=Math.floor(i/(n+1))/m
  position.setXYZ(i,...point(u,v))
  uv.setXY(i,u,v)
  if(u&&v)index.push(i-n-2,i-n-1,i, i-n-2,i,i-1)
 }
 g.setIndex(index)
 g.computeVertexNormals()
 return g
}
function paint(g,color){
 const p=g.attributes.position,colors=new Float32Array(p.count*3)
 for(let i=0;i<p.count;i++)colors.set(typeof color==='function'?color(p.getX(i),p.getY(i),p.getZ(i),i):color,i*3)
 g.setAttribute('tint',new T.BufferAttribute(colors,3))
 return g
}
const material=()=>new T.MeshBasicMaterial({side:T.DoubleSide})

test('the same local path follows the ring without shearing on either wall',()=>{
 const arcs=[home,19.7,52.2,68.7,88.6,112.9,151.4,194,235,276,301,.83,33,135,258]
 for(const [i,arc] of arcs.entries()){
  const side=i%2?-1:1,local=station(0),actual=station(arc,side),a=arc/R
  const ref=clownfishMotion(local,1,i),family=clownfishMotion(actual,side,i)
  assert.equal(family.routes.length,i===0?5:i<11?3:2)
  for(let k=0;k<240;k++){
   const t=k/6,d=k%90<20?1:4
   ref.update(t,d)
   family.update(t,d)
   const visited=[]
   for(const [j,route] of family.routes.entries()){
    const p=ref.routes[j](t).sub(local),q=route(t)
    const expected=vec(side*p.x*cos(a)-p.z*sin(a),p.y,side*p.x*sin(a)+p.z*cos(a)).add(actual)
    assert.ok(expected.distanceTo(q)<1e-12)
    for(const v of visited)assert.ok(v.distanceTo(q)>.132)
    visited.push(q)
   }
  }
 }
})

test('each refuge is among the tentacles, and even resting routes keep a continuous heading',()=>{
 const [host]=bubbleTip({grid,paint,material})
 const {position,tint,uv}=host.attributes,tips=[],axis=vec(0,1,0)
 for(let j=0;j<position.count;j++){
  if(tint.getX(j)===1&&uv.getX(j)>.75)
   tips.push(vec().fromBufferAttribute(position,j).applyAxisAngle(axis,Math.PI/2).add(center))
 }
 const family=colony()
 family.update(0,.4)
 for(const route of family.routes){
  const p=route(0)
  assert.ok(tips.some(q=>q.distanceTo(p)<.04))
  direction(route,0)
  assert.deepEqual(route(0),p)
 }
 for(const amount of [0,.25,.5,.75,1]){
  family.hidden.fill(amount)
  for(const route of family.routes){
   let prev=direction(route,0)
   for(let k=1;k<=30*60;k++){
    const d=direction(route,k/30)
    assert.ok(hypot(d.x,d.z)>.0016)
    assert.ok(prev.angleTo(d)*30<1.3)
    prev=d
   }
  }
 }
})

test('fresh fin probes, hysteresis, delayed departures and a brief false alarm',()=>{
 const fish=colony(),probe={x:center.x+1.8,y:center.y,z:center.z,r:.16}
 const visitor={length:7,o:{position:center.clone().add(vec(4,0,0)),visible:true},body:{time:1,balls:[probe]}}
 fish.update(1.01,[visitor])
 assert.ok(fish.hidden.every(x=>x===1))
 fish.update(2,1.94)
 fish.update(3,1.94)
 assert.ok(fish.hidden.every(x=>x===1))
 fish.update(4,[visitor]) // Old pose cannot pin the animals under the anemone.
 fish.update(4.57,Infinity)
 assert.ok(fish.hidden[0]<.98&&fish.hidden[1]===1)
 fish.update(5.8,Infinity)
 for(let i=1;i<5;i++)assert.ok(fish.hidden[i]>fish.hidden[i-1])
 fish.update(11,Infinity)
 assert.ok(fish.hidden.every(x=>x===0))
 visitor.o.position.copy(center)
 visitor.o.visible=false
 fish.update(12,[visitor])
 visitor.o.visible=true
 fish.update(13,[visitor])
 fish.update(13.04,Infinity)
 fish.update(13.2,Infinity)
 assert.ok(fish.hidden[0]>0&&fish.hidden[1]===0)
})

test('response timing is stable at different frame rates',()=>{
 const values=[30,60,120].map(hz=>{
  const family=colony(),samples=[]
  for(let k=0;k<12*hz;k++){
   const t=k/hz
   family.update(t,t>=1&&t<5?1:Infinity)
   if(k%(hz/10)===0)samples.push(...family.hidden)
  }
  return samples
 })
 for(const series of values.slice(1))assert.ok(series.every((v,i)=>Math.abs(v-values[0][i])<1e-12))
})

test('fish keep clearance and smooth turns around the full first ledge under repeated passes',()=>{
 const bottom=new Seabed(-4.6,R)
 bottom.column(center.x,center.z,Math.min(center.y-1,-3),center.y-.455,.48)
 const k=kit({mesh:g=>new T.Mesh(g),material,grid},null,4288)
 bottom.add(coralGarden({k,material,center,side:1}))
 bottom.bake()
 for(const hz of [30,60,120]){
  const sea=new SwimSpace(bottom,R,.96,2.735,8.75,true),family=colony()
  const fish=family.routes.map(route=>({route,o:new T.Object3D(),b:smallBody(route.size,.34),
   pos:vec(),q:new T.Quaternion(),last:vec(),rest:0,turn:0})).sort((a,b)=>b.route.size-a.route.size)
  const duration=90
  for(let k=0;k<duration*hz;k++){
   const t=k/hz
   family.update(t,t%18>=6&&t%18<=10?.45:Infinity)
   sea.begin(t)
   for(const f of fish){
    const {o,b,route}=f,dir=direction(route,t).normalize()
    o.position.copy(route(t))
    o.rotation.set(route.tilt+.067*sin(.72*t+route.size*27),Math.atan2(-dir.z,dir.x),Math.asin(dir.y),'YZX')
    sea.place(b,o)
    assert.ok(b.clearance>.11)
    if(o.position.y-center.y<.245)f.rest++
    if(k){
     const angle=f.q.angleTo(o.quaternion),v=vec().subVectors(o.position,f.pos).multiplyScalar(hz)
     f.turn+=angle
     assert.ok(angle*hz<3)
     assert.ok(v.length()<.42)
     if(k>1)assert.ok(v.distanceTo(f.last)<.075)
     f.last.copy(v)
    }
    f.pos.copy(o.position)
    f.q.copy(o.quaternion)
   }
   for(let i=0;i<fish.length;i++)for(let j=0;j<i;j++){
    for(const a of fish[i].b.balls)for(const b of fish[j].b.balls)
     assert.ok(hypot(a.x-b.x,a.y-b.y,a.z-b.z)-a.r-b.r>.02)
   }
  }
  for(const f of fish){
   assert.ok(f.rest>duration*hz*.32&&f.rest<duration*hz*.86)
   assert.ok(f.turn/duration<.75)
  }
 }
})
