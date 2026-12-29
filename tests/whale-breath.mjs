import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {buildBaleen} from '../src/baleen-detail.js'
import {largeRoutes,CoursePose} from '../src/large-swim.js'
import {WhaleLens,familyPeriod} from '../src/whale-window.js'
import {whaleBreath} from '../src/whale-breath.js'

function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...point(i%(n+1)/n,Math.floor(i/(n+1))/m))
 g.computeVertexNormals()
 return g
}
const [hump]=buildBaleen({grid,material:()=>null,map:{},kind:'whale'})
const {tint,position}=hump.attributes
const valves=[-1,1].map(sign=>{
 for(let i=0;i<tint.count;i++){
  if(tint.getX(i)===5&&tint.getY(i)===0&&sign*position.getZ(i)>0){
   return new T.Vector3().fromBufferAttribute(position,i)
  }
 }
 throw Error('missing valve')
})

function rig(y=3.42){
 const scene=new T.Scene(),scale={value:1},breath=whaleBreath(scene,scale)
 const [mesh]=scene.children,g=mesh.geometry,{bubble,shape}=g.attributes
 const route=largeRoutes().whale
 function whale(length){
  const o=new T.Object3D()
  o.scale.setScalar(length)
  o.userData.course=new CoursePose(length,'cetacean')
  return {o,length}
 }
 const calf=whale(6.2),adult=whale(16.6)
 function frame(age,dark=0){
  const t=101.87+age
  for(const {o} of [calf,adult]){
   o.userData.course.update(o,route,t,-.084)
   o.position.copy(route(t))
   o.position.y=y
   o.rotateY(.028)
  }
  breath.update(adult,calf,age,dark,t)
  return g.instanceCount
 }
 return {scene,scale,breath,mesh,g,bubble,shape,frame,adult,calf}
}

function opening(valve,o,time){
 const p=valve.clone(),u=.5-p.x,len=o.scale.x
 const course=o.userData.course
 const phase=.89*time*(.92+.12*Math.sin(44*len))+len*188+.37*Math.sin(.99*time+22*len)+course.motion.x
 p.y+=.099*course.motion.y*(.035+(u-.125)**2)*Math.sin(phase-5.5*u)
 return o.localToWorld(course.deform(p))
}

for(const [name,start,end] of [['calf',8,10],['adult',23,26]]){
 test(name+' releases from both real valves on the deformed, steered head',()=>{
  const trial=rig(),{o}=trial[name],{bubble,frame}=trial
  // In this low test lane the calf's smallest bubbles can still be
  // approaching the surface when the adult starts to exhale.
  trial[name==='calf'?'adult':'calf'].o.visible=false
  const counts=[0,0],p=new T.Vector3()
  let last=0
  for(let tick=start*120;tick<=end*120;tick++){
   const t=tick/120,n=frame(t)
   const [left,right]=valves.map(v=>opening(v,o,101.87+t))
   for(let i=last;i<n;i++){
    p.fromBufferAttribute(bubble,i)
    const a=p.distanceTo(left),b=p.distanceTo(right)
    assert.ok(Math.min(a,b)<.033+.004*o.scale.x,'origin diverged from a valve')
    counts[a<b?0:1]++
   }
   last=n
  }
  assert.ok(counts[0]>50)
  assert.equal(counts[0],counts[1])
 })

 test(name+' leaves a drifting trail at the same locations on fast and slow displays',()=>{
  const snapshots=[24,60,120].map(rate=>{
   const {frame,bubble,g}=rig()
   for(let i=start*rate;i<=end*rate;i++)frame(i/rate)
   return bubble.array.slice(0,4*g.instanceCount)
  })
  const [slow,regular,fast]=snapshots
  for(const snapshot of [slow,regular]){
   assert.equal(snapshot.length,fast.length)
   for(let j=0;j<snapshot.length;j++)assert.ok(Math.abs(snapshot[j]-fast[j])<.003)
  }
 })
}

test('one batch rises independently of its source, forming brief caps below the waterline',()=>{
 const {scene,mesh,g,bubble,shape,frame,scale}=rig(5.4)
 assert.equal(scene.children.length,1)
 assert.ok(!mesh.visible&&mesh.isMesh&&g.isInstancedBufferGeometry)
 assert.ok(mesh.material.transparent&&mesh.material.depthTest&&!mesh.material.depthWrite)
 assert.equal(mesh.material.uniforms.scale,scale)
 let caps=0,peak=0,trails=0,live=false
 for(let i=0;i<48*30;i++){
  const count=frame(i/30)
  if(!live&&count)trails++
  live=count>0
  assert.equal(mesh.visible,live)
  peak=Math.max(count,peak)
  for(let j=0;j<count;j++){
   const r=bubble.getW(j),y=bubble.getY(j)
   assert.ok(y>5&&r>0&&r<.26)
   assert.ok(y+r*shape.getX(j)<8.8)
   assert.ok(shape.getZ(j)>=0&&shape.getZ(j)<=1)
   if(shape.getW(j)>.57){
    assert.ok(y>8.79&&shape.getX(j)<.02)
    caps++
   }
  }
 }
 assert.equal(trails,2)
 assert.ok(caps>150)
 assert.equal(g.instanceCount,0)
 assert.ok(peak*g.index.count/3<24000)
})

test('each animal opens its own valves briefly and a paused return restores the same aperture',()=>{
 const {frame,breath,calf}=rig()
 const {valves}=breath
 for(const [key,start,end] of [['calf',8.18,9.5],['mother',23.28,25.16]]){
  frame(start-.21)
  assert.equal(valves[key],0)
  frame(start-.09)
  assert(Math.abs(valves[key]-.5)<1e-6)
  frame(start+.28)
  assert.equal(valves[key],1)
  assert.equal(valves[key==='calf'?'mother':'calf'],0)
  breath.hide()
  assert.equal(valves[key],0)
  frame(start+.28)
  assert.equal(valves[key],1)
  frame(end+.25)
  assert.equal(valves[key],0)
 }
 breath.update(null,calf,24)
 assert.equal(valves.mother,0)
})

test('pause and hide avoid uploads, rewind and loop discard old trails',()=>{
 const {mesh,breath,adult,calf,frame,bubble,g}=rig()
 assert.ok(frame(25.25)>0)
 const v=bubble.version
 breath.hide()
 assert.ok(!mesh.visible)
 frame(25.25,.89)
 assert.ok(mesh.visible)
 assert.equal(mesh.material.uniforms.night.value,.89)
 assert.equal(v,bubble.version)
 const p=new T.Vector3().fromBufferAttribute(bubble,0)
 adult.o.position.x+=20
 breath.update(adult,calf,25.35,.89,101.87+25.35)
 const q=new T.Vector3().fromBufferAttribute(bubble,0)
 assert.ok(p.distanceTo(q)<.1&&q.y>p.y)
 assert.equal(frame(7),0)
 assert.ok(!mesh.visible)
 assert.ok(frame(8.84)>0)
 assert.equal(frame(48),0)
 assert.equal(g.instanceCount,0)
})

test('both clouds cross the family lens on a phone and a wide display as the whales turn',()=>{
 const {adult,calf,breath,g,bubble}=rig()
 const paths=largeRoutes(),p=new T.Vector3()
 for(const start of [0,17,36,70]){
  const lens=new WhaleLens(false,start)
  for(let i=0;i<familyPeriod*24;i++){
   const age=i/24,t=start+age
   for(const {o} of [adult,calf]){
    const path=o===adult.o?paths.whale:paths.calf
    o.position.copy(path(t))
    o.userData.course.update(o,path,t,o===adult.o?-.098:-.036)
   }
   breath.hide()
   breath.update(adult.o,calf.o,lens.age(t),0,t)
   if(age!==9.5&&age!==25)continue
   for(const aspect of [16/9,390/844]){
    const camera=new T.PerspectiveCamera(60+Math.max(0,1.18-aspect)*24,aspect,.035,85)
    lens.update(adult.o,calf.o,t,camera).confine()
    camera.position.copy(lens.eye)
    camera.lookAt(lens.target)
    camera.zoom=lens.zoom
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    let visible=0
    for(let j=0;j<g.instanceCount;j++){
     p.fromBufferAttribute(bubble,j).project(camera)
     if(Math.abs(p.x)<1&&Math.abs(p.y)<1&&Math.abs(p.z)<1)visible++
    }
    assert.ok(visible>(age<10?100:170))
   }
  }
 }
})
