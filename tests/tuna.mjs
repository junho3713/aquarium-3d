import test from 'node:test'
import assert from 'node:assert/strict'
import {Line3,Vector3} from 'three'
import {tunaCourse,tunaWindow,tunaFormation} from '../src/tuna.js'
import {podRoute,podStation} from '../src/pod-hunt.js'
import {gates,R} from '../src/course.js'

const clearCourse=tunaCourse({at:()=>-4})
function school(group){
 return tunaFormation.map(([behind,lane,depth,len],j)=>({
  route:clearCourse(group,behind,lane,depth,j),length:len-.07*group
 }))
}

test('the outside trailer keeps room to swim behind the second tuna',()=>{
 for(const group of [0,1]){
  const [,leader,,trailer]=school(group)
  const spacing=(leader.length+trailer.length)/2+.15
  for(let t=0;t<340;t+=.1)
   assert.ok(leader.route(t).distanceTo(trailer.route(t))>spacing)
 }
})

// Approximate each animal's centre line along its route, before the
// collision solver can move it away from a crossing.
function axis({route,length},time,dt){
 const p=route(time),v=route(time+dt).sub(route(time-dt)).setLength(.47*length)
 return new Line3(p.clone().sub(v),p.add(v))
}
test('both schools glide over hunting orcas without breaching the surface',()=>{
 const pod=[7.6,6.55,4.75].map((length,i)=>({route:podRoute(i),length}))
 const closest=new Vector3(),hz=15
 for(let pass=1;pass<=8;pass++){
  const at=(Math.PI*R*pass+26-podStation)/1.86
  const fish=school(pass%2)
  for(let k=-12*hz;k<=12*hz;k++){
   const t=at+k/hz,orcas=pod.map(o=>axis(o,t,.08))
   for(const f of fish){
    const line=axis(f,t,.045),p=line.getCenter(new Vector3())
    assert.ok(p.y<7.8)
    const accel=line.getCenter(new Vector3()).multiplyScalar(-2).add(f.route(t-1/hz)).add(f.route(t+1/hz))
    assert.ok(accel.length()*hz*hz<.5)
    for(const point of [line.start,p,line.end])for(const orca of orcas)
     assert.ok(orca.closestPointToPoint(point,true,closest).distanceTo(point)>.7,'pod crossing at '+t)
   }
  }
 }
})

test('the closest times on either side of the seam share a finite position',()=>{
 // The smallest negative stations wrap to exactly one circumference.
 // Find that crossing without depending on a particular sine implementation.
 for(const group of [0,1])for(const {route} of school(group)){
  let a=90*group,b=a+25
  assert.ok(route(a).z<0&&route(b).z>0)
  for(let i=0;i<60;i++){
   const t=(a+b)*.5
   if(route(t).z<0)a=t
   else b=t
  }
  assert.ok(route(a).distanceTo(route(b))<1e-10)
 }
})

test('every lane rounds a high reef without a vertical jolt at higher refresh rates',()=>{
 const course=tunaCourse({at:(x,z)=>Math.abs(z)<1.1&&x<R?3.35:-2})
 for(const [j,[behind,lane,depth]] of tunaFormation.entries()){
  const route=course(0,behind,lane,depth,j)
  for(const hz of [30,60,120,240]){
   let last=route(0),velocity,passed=false
   for(let i=1;i<=26*hz;i++){
    const point=route(i/hz),v=point.clone().sub(last).multiplyScalar(hz)
    if(Math.abs(point.z)<1.1){
     passed=true
     assert.ok(point.y>4.02)
    }
    // Measure acceleration in m/s² so the limit is independent of Hz.
    if(velocity)assert.ok(v.distanceTo(velocity)*hz<.4)
    velocity=v
    last=point
   }
   assert.ok(passed)
  }
 }
})

test('tracking coasts to the last open pane at each gate',()=>{
 for(const gate of gates){
  let p=tunaWindow(gate+5),speed=2
  for(let i=1;i<=81;i++){
   const next=tunaWindow(gate+5-i*.05),v=(p.station-next.station)*40
   assert.ok(Math.abs(v-speed)<.04)
   assert.ok(next.station>=gate+2.7-1e-9)
   p=next;speed=v
  }
  assert.ok(p.done&&Math.abs(speed)<.001)
 }
})
