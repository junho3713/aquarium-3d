import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D} from 'three'
import {C,R,floorY,depth01,halls,gates,expansion,walkHalfWidth,zoneIndex,zones,openStation,insideGate} from '../src/course.js'
import {SwimSpace,smallBody} from '../src/swim-space.js'

test('continuous grades, depth and section width at the seam',()=>{
 const dx=.001
 for(let k=0;k<2000;k++){
  const s=k*C/2000
  assert.ok(Math.abs(floorY(s+C)-floorY(s))<1e-10)
  assert.ok(Math.abs(floorY(s+dx)-floorY(s))/dx<.08)
  assert.ok(depth01(s)>=0&&depth01(s)<=1)
  assert.ok(Math.abs(walkHalfWidth(s-C)-walkHalfWidth(s))<1e-10)
 }
 assert.ok(Math.abs(floorY(dx)-2*floorY(0)+floorY(-dx))/dx<.00001)
 assert.equal(depth01(0),0)
 for(const s of halls){
  assert.equal(depth01(s),1)
  assert.equal(walkHalfWidth(s),3.2)
  assert.equal(walkHalfWidth(s-12),1.78)
  assert.equal(walkHalfWidth(s+12),1.78)
 }
})

test('zone links and corrected observation points stay outside the three gates',()=>{
 assert.equal(gates.length,3)
 zones.forEach(({to},index)=>{
  assert.equal(zoneIndex(to),index)
  assert.ok(!insideGate(to,2))
 })
 for(let s=-C;s<2*C;s+=.12){
  assert.ok(!insideGate(openStation(s),1.8))
 }
})

test('shoals clear the sloping sidewalls and raised roof at every station',()=>{
 const sea=new SwimSpace({columns:[],sand:-4.6,at:()=>-4.6},R,.96,2.735,8.75,true)
 for(let i=0;i<320;i++){
  const s=C*i/320,a=s/R
  for(const side of [-1,0,1]){
   const fish=smallBody(.61),o=new Object3D()
   const r=R-side*2.91
   o.position.set(R-r*Math.cos(a),floorY(s)+(side?1.14:3.48),-r*Math.sin(a))
   sea.begin(i*3+side)
   sea.place(fish,o)
   for(const q of fish.balls){
    const arc=R*Math.atan2(-q.z,R-q.x)
    const gap=Math.hypot(q.x-R,q.z)-R
    const y=Math.max(0,q.y-floorY(arc)-.96)
    assert.ok(Math.hypot(gap,y)>2.69+expansion(arc)+q.r)
   }
  }
 }
})
