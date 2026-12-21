import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Vector3} from 'three'
import {CoursePose,largeRoutes,sharkRoute} from '../src/large-swim.js'

const pass=largeRoutes()
const routes=[
 ['blue whale',28.4,pass.blue],['Livyatan',20,pass.liv],
 ['humpback',16.6,pass.whale],['second humpback',13,pass.second],
 ['mega',16,pass.mega],['whaleshark',10.6,pass.whaleshark],
 ...pass.orcas.map((route,i)=>['orca '+i,[7.6,6.55,4.75][i],route]),
 ['white',4.64,sharkRoute(-4.63,4.64,1,-.202,0,.9,true)],
 ['hammerhead',4.14,sharkRoute(57,4.14,.094,2.42,4.2,.9)],
 ['blacktip',1.7,sharkRoute(272,1.7,-.117,1.83,2.74,.9)]
]

for(const [name,length,route] of routes){
 test(name+' keeps advancing through the tightest turn',()=>{
  const dt=.1,o=new Object3D(),pose=new CoursePose(length,name)
  let last=route(0),heading
  const forward=new Vector3()
  for(let i=1;i<=4000;i++){
   const time=i*dt,p=route(time),delta=p.clone().sub(last)
   const step=delta.length()
   assert.ok(step>.46*dt&&step<2*dt)
   delta.normalize()
   if(heading){
    // Bound curvature in body lengths, not degrees per frame. Slowing
    // the playback of a stationary rotation can't make this test pass.
    assert.ok(heading.angleTo(delta)*length < step*1.82)
   }
   pose.update(o,route,time,0)
   forward.set(1,0,0).applyQuaternion(o.quaternion)
   assert.ok(forward.dot(delta)>.86)
   last=p;heading=delta
  }
 })
}

test('the spine preserves length, with the head and tail on different tangents',()=>{
 for(const [name,length,route] of routes){
  const o=new Object3D(),pose=new CoursePose(length,name)
  let bend=0
  for(let t=0;t<120;t+=.37){
   pose.update(o,route,t,0)
   const {axes,points}=pose
   const step=1/(points.length-1)
   for(let i=1;i<points.length;i++)
    assert.ok(Math.abs(points[i].distanceTo(points[i-1])-step)<1e-9)
   const eye=pose.deform(new Vector3(.41,.03,.05))
   const nose=pose.deform(new Vector3(.5,.03,.05))
   assert.ok(Math.abs(eye.distanceTo(nose)-.09)<1e-8)
   bend=Math.max(bend,axes[0].angleTo(axes.at(-1)))
  }
  assert.ok(bend>.17,name)
 }
})

test('a paused or replayed hunting pose does not depend on prior frames',()=>{
 const o=new Object3D(),pose=new CoursePose(16,'mega')
 const snap=()=>{
  pose.update(o,pass.mega,17,0,19,.72,3.2)
  return [o.quaternion.toArray(),...pose.points.map(p=>p.toArray())]
 }
 const expected=snap()
 pose.update(o,pass.mega,289,0)
 assert.deepEqual(snap(),expected)
 assert.deepEqual(snap(),expected)
})
