import test from 'node:test'
import assert from 'node:assert/strict'
import {PerspectiveCamera,Vector3} from 'three'
import {entrance,threshold,centre,tankRadius,fromRing,toRing,nearDoorLimit,stops,advance,areaName,nextStop,tour} from '../src/annex-route.js'
import {C,R,floorY,walkHalfWidth} from '../src/course.js'
import {viewScene} from '../src/landscapes.js'
import {tunnelCamera,annexYaw} from '../src/annex.js'
import {trackFor} from '../src/music.js'

const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} vs ${b}`)
const {abs,hypot,PI,cos,sin}=Math

test('one doorway at the wreck, with consistent coordinates after either lap',()=>{
 close(entrance,viewScene('wreck').station)
 for(const lap of [-1,0,1]){
  for(let side=-1.12;side<1.13;side+=.07){
   const {s,offset}=toRing(side,threshold)
   const p=fromRing(s+C*lap,offset)
   close(p.x,side);close(p.d,threshold)
  }
  for(let gap=-C/2;gap<C/2;gap+=.16){
   const s=entrance+gap+lap*C,width=walkHalfWidth(s)
   const edge=nearDoorLimit(s,width)
   if(abs(gap)>2.6)close(edge,width)
   if(abs(gap)>1.27&&abs(gap)<1.96)assert.ok(edge<1.4)
  }
 }
})
test('both branches reach the same rear tank, then the original doorway',()=>{
 for(const dir of [-1,1]){
  const p={x:0,d:threshold}
  const move=(f,r)=>assert.equal(advance(p,0,f,r),false)
  move(5.7,0)
  assert.equal(areaName(p),'별관 중앙홀')
  move(0,5*dir);move(6,0)
  const hall=dir<0?'해파리관':'산호초관'
  assert.equal(areaName(p),hall)
  move(5,0);move(0,-5*dir)
  assert.equal(areaName(p),'가오리관')
  move(0,-5*dir);move(-5,0)
  assert.notEqual(areaName(p),hall)
  move(-6,0);move(0,5*dir);move(-5,0)
  assert.equal(areaName(p),'연결 통로')
  assert.equal(advance(p,PI,1,0),true)
  close(toRing(p.x,p.d).s,entrance)
 }
})
test('long strides stop at the tank, side walls and both doorposts',()=>{
 const p={x:0,d:threshold}
 advance(p,0,28,0)
 close(p.d,centre-tankRadius-.59)
 for(const side of [-1,1]){
  const q={x:0,d:3}
  advance(q,0,0,side*7)
  close(q.x,side*1.12)
  advance(q,0,5,side*9)
  advance(q,0,26,side*26)
  close(q.d,20.22);close(q.x,side*7.16)
  assert.equal(advance(q,0,-30,0),false)
  close(q.d,5.97)
 }
})
test('automatic tour can join from all shortcuts and circles safely at variable frame rates',()=>{
 for(const [x,d] of [...Object.values(stops),[.82,2.5],[7.16,5.97],[-7.16,20.22]]){
  const p={x,d},zones=new Set()
  p.next=nextStop(p)
  for(let i=0;i<1600;i++){
   const dt=i%2?.046:1/60
   const before={...p}
   assert.ok(Number.isFinite(tour(p,dt)))
   assert.ok(hypot(p.x-before.x,p.d-before.d)<=1.22*dt+.00001)
   assert.ok(hypot(p.x,p.d-centre)>=tankRadius+.59-1e-8)
   assert.ok(p.d>=threshold)
   zones.add(areaName(p))
  }
  for(const name of ['해파리관','산호초관','가오리관','별관 중앙홀'])assert.ok(zones.has(name),name)
 }
})
test('exit hides the near reef and keeps the wreck aligned even at an angle',()=>{
 const a=entrance/R,origin=new Vector3(R*(1-cos(a)),floorY(entrance),-R*sin(a))
 const point=(x,d)=>new Vector3(x,1.58,-d).applyAxisAngle(new Vector3(0,1,0),annexYaw).add(origin)
 for(const [x,d] of [[0,5.98],[-2,9],[3,13],[0,17.8]]){
  const camera=new PerspectiveCamera(60,1.75,.035,85)
  camera.position.copy(point(x,d))
  camera.lookAt(point(0,threshold))
  camera.updateMatrixWorld()
  const projected=tunnelCamera(camera)
  const wreck=point(0,-13.4),original=wreck.clone().project(camera)
  const screen=wreck.project(projected)
  close(original.x,screen.x);close(original.y,screen.y)
  assert.ok(abs(screen.z)<1)
  assert.ok(point(0,threshold+.5).project(projected).z< -1)
  assert.ok(point(0,threshold-.1).project(projected).z> -1)
 }
})
test('habitats respect manual music, ambience and nighttime settings',()=>{
 for(const pos of Object.values(stops)){
  const [x,d]=pos,zone=areaName({x,d})
  for(const mode of ['water','reef2','abyss'])assert.equal(trackFor(mode,zone,'day'),mode)
  assert.equal(trackFor('auto',zone,'night'),'abyss')
  assert.equal(trackFor('auto',zone,'day'),x<0||d>17?'abyss':'reef')
 }
})
