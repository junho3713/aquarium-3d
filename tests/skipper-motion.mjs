import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {eastTank,eastPose,lengths} from '../src/east-tank.js'
import {byRoom,eastStops} from '../src/east-route.js'
import {tide} from '../src/archer-hunt.js'
import {landingRipple} from '../src/skipper-motion.js'

const group=new T.Group(),targets=new Map()
function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...point(i%(n+1)/n,Math.floor(i/(n+1))/m))
 return g
}
const material=(body,deform,opts,uniforms={})=>new T.ShaderMaterial({uniforms,side:T.DoubleSide})
const k=kit({grid,mesh:(g,m)=>new T.Mesh(g,m),material},null,1)
const context={group,k,motion:[],residents:[],material}
eastTank(byRoom.get(13),targets,{})(context)

const stops=eastStops(0)
test('skipping stays on local time when a replay moves the water clock',()=>{
 const clock=targets.get('archer').leap
 const pose=new T.Object3D(),expected=new T.Vector4()
 const active=new Set()
 try{
  clock.offset=16
  for(let n=0;n<64*20;n++){
   const t=n/20
   for(const frame of context.motion)frame(t)
   assert.ok(Math.abs(context.level.value-tide(t+16))<1e-6)
   for(const [side,id] of ['mudskipper','rockskipper'].entries()){
    const uniforms=targets.get(id).info.o.material.uniforms
    for(let j=0;j<lengths[id].length;j++){
     eastPose(id,t,pose,j)
     landingRipple(t+16,pose,expected)
     const i=2*side+j
     assert.ok(context.landings[i].equals(expected))
     if(expected.w>0)active.add(i)
     assert.equal(uniforms.skipLift.value[j],Math.fround(pose.userData.lift))
     assert.equal(uniforms.skipCurl.value[j],Math.fround(pose.userData.curl))
     assert.equal(uniforms.skipSail.value[j],Math.fround(pose.userData.sail))
    }
   }
  }
  assert.equal(active.size,4)
 }finally{clock.offset=0}
})

for(const id of ['mudskipper','rockskipper']){
 test(id+' lifts its nose on ascent, pitches down on return and eases into rest',()=>{
  const pose=new T.Object3D(),nose=new T.Vector3()
  for(const [j,size] of lengths[id].entries()){
   let checked=0
   for(let n=0;n<=24*120;n++){
    const previous=pose.position.y,{curl,sail}=pose.userData
    eastPose(id,n/120,pose,j)
    const state=pose.userData
    assert.ok(Math.abs(pose.position.y-1.782-.101*size-.168*state.lift)<1e-6)
    if(!n)continue
    assert.ok(Math.abs(state.curl-curl)<.039&&Math.abs(state.sail-sail)<.048)
    const vy=(pose.position.y-previous)*120
    nose.set(1,0,0).applyQuaternion(pose.quaternion)
    if(Math.abs(vy)>.08){
     assert.ok(vy*nose.y>0,'pitch at '+n/120)
     checked++
    }
   }
   assert.ok(checked>185)
  }
 })

 test(id+' starts one stationary, expanding ring at the actual flood crossing',()=>{
  const pose=new T.Object3D(),contact=new T.Object3D(),ring=new T.Vector4(),prev=new T.Vector4()
  for(const [j,size] of lengths[id].entries()){
   let samples=0
   for(const offset of [0,16]){
    prev.w=0
    for(let n=0;n<64*60;n++){
     const t=n/60
     eastPose(id,t,pose,j)
     landingRipple(t+offset,pose,ring)
     if(ring.w>0){
      const hit=t-(ring.z-.042)/.387
      eastPose(id,hit,contact,j)
      assert.ok(Math.abs(contact.position.y-.101*size-tide(hit+offset))<.00002)
      assert.ok(Math.abs(ring.x-contact.position.x-.034*Math.sign(pose.userData.step))<.00001)
      assert.ok(Math.abs(ring.y-contact.position.z-.007)<1e-6)
      if(prev.w>0){
       assert.ok(Math.abs(ring.x-prev.x)<1e-6&&ring.y===prev.y)
       assert.ok(ring.z>prev.z)
      }
      samples++
     }else assert.equal(ring.z,0)
     prev.copy(ring)
    }
   }
   assert.ok(samples>100)
  }
 })

 test(id+' keeps the fins and both ends of the leap in frame without bouncing the horizon',()=>{
  const view=targets.get(id),size=lengths[id][0],pose=new T.Object3D()
  const [x,d,,,,lift]=stops[id],focus=new T.Vector3(),point=new T.Vector3()
  const landmarks=[[.491,.04,0],[-.503,-.047,0],[.205,.194,0],[.166,-.11,.216]]
  for(const aspect of [16/9,9/16])for(const fixed of [true,false]){
   const cam=new T.PerspectiveCamera(60,aspect,.01,50),aim=new T.Vector3()
   cam.position.set(x-group.position.x,1.58+lift,-d-group.position.z)
   let low=Infinity,high=-Infinity,bound=0
   for(let n=0;n<=12*60;n++){
    const t=n/60
    eastPose(id,t,pose)
    view.aim(t,focus,fixed).sub(group.position)
    low=Math.min(low,focus.y)
    high=Math.max(high,focus.y)
    const [distance,h,w]=fixed?view.still:view.tracking
    cam.zoom=Math.min(16,2*Math.tan(Math.PI/6)*distance*Math.min(1/h,aspect/w))
    cam.updateProjectionMatrix()
    aim.lerp(focus,n?1-Math.exp(-15/60):1)
    cam.lookAt(aim)
    cam.updateMatrixWorld()
    for(const p of landmarks){
     point.set(...p).multiplyScalar(size).applyQuaternion(pose.quaternion).add(pose.position).project(cam)
     bound=Math.max(bound,Math.abs(point.x),Math.abs(point.y))
    }
   }
   assert.ok(high-low<=(fixed?0:.075))
   assert.ok(bound<.96,'screen bound '+bound)
  }
 })
}
