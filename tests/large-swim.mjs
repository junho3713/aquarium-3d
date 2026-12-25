import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Vector3,BufferGeometry,Float32BufferAttribute} from 'three'
import {CoursePose,largeRoutes,sharkRoute,preparePectorals} from '../src/large-swim.js'

const pass=largeRoutes()
const routes=[
 ['blue whale',28.4,pass.blue],['Livyatan',20,pass.liv],
 ['humpback',16.6,pass.whale],['second humpback',13,pass.second],
 ['mega',16,pass.mega],['whaleshark',10.6,pass.whaleshark],
 ...pass.orcas.map((route,i)=>['orca '+i,[7.6,6.55,4.75][i],route]),
 ['white',4.64,sharkRoute(-4.63,4.64,1,-.202,0,.9,true)],
 ['hammerhead',4.14,sharkRoute(57,4.14,.094,2.42,4.2,.9)],
 ['blacktip',1.7,sharkRoute(272,1.7,-.117,1.83,2.74,.9)],
 ['mosa',14.2,pass.mosa]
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
  return [o.quaternion.toArray(),pose.motion.toArray(),...pose.points.map(p=>p.toArray())]
 }
 const expected=snap()
 pose.update(o,pass.mega,289,0)
 assert.deepEqual(snap(),expected)
 assert.deepEqual(snap(),expected)
})

test('tail effort eases into a glide and returns to full power for a strike',()=>{
 for(const [kind,length,route] of [
  ['shark',4.64,routes[9][2]],['mega',16,pass.mega],
  ['cetacean',28.4,pass.blue],['whaleshark',10.6,pass.whaleshark]
 ]){
  const pose=new CoursePose(length,kind),o=new Object3D()
  let low=1,high=0,spread=0,prev
  for(let i=0;i<=60*30;i++){
   const t=i/60
   pose.update(o,route,t,0)
   const {x,y,z,w}=pose.motion
   low=Math.min(low,y);high=Math.max(high,y)
   spread=Math.max(spread,Math.abs(z-w))
   assert.ok(y>.18&&y<=1)
   assert.ok(Math.abs(z)<.45&&Math.abs(w)<.45)
   if(prev){
    assert.ok(Math.abs(y-prev.y)<.025)
    assert.ok(Math.abs(x-prev.x)<.01)
    assert.ok(Math.abs(z-prev.z)<.015&&Math.abs(w-prev.w)<.015)
   }
   prev=pose.motion.clone()
  }
  assert.ok(low<.4&&high>.96&&spread>.12,kind)
  pose.update(o,route,9,0,9,1)
  assert.equal(pose.motion.y,1)
 }
})

test('pectoral flex leaves roots, tail flukes and body fixed',()=>{
 const geo=new BufferGeometry()
 geo.setAttribute('position',new Float32BufferAttribute([
  .23,-.031,.062, .05,-.082,.21, .05,-.082,-.21,
  -.15,-.031,.083, -.44,.001,.17, .3,0,.08
 ],3))
 geo.setAttribute('tint',new Float32BufferAttribute([
  2,0,1, 2,1,0, 2,-1,0, 2,1,0, 3,1,0, 0,1,0
 ],3))
 preparePectorals(geo,'cetacean')
 assert.deepEqual(Array.from(geo.attributes.pectoral.array),[0,1,1,0,0,0])
 const pose=new CoursePose(16.6,'cetacean')
 pose.motion.set(0,1,.25,-.12)
 for(const side of [-1,1]){
  const p=new Vector3(.05,-.082,.21*side)
  const socket=new Vector3(.05,-.031,.062*side),span=p.distanceTo(socket)
  pose.trimFin(p,1)
  assert.ok(Math.abs(p.distanceTo(socket)-span)<1e-8)
  assert.ok(side<0?p.y>-.082:p.y<-.082)
 }
})
