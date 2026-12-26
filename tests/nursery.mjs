import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {buildBaleen} from '../src/baleen-detail.js'
import {CoursePose,largeRoutes,preparePectorals} from '../src/large-swim.js'
import {Seabed,SwimSpace,bodyFor} from '../src/swim-space.js'
import {R} from '../src/course.js'

const pass=largeRoutes()
const vec=()=>new T.Vector3()

test('the calf glides through both turns and rises beside the head on every lap',()=>{
 const o=new T.Object3D(),course=new CoursePose(6.2,'cetacean')
 const forward=vec(),dt=.125
 let last=pass.calf(-dt),velocity=last.clone().sub(pass.calf(-2*dt)).divideScalar(dt)
 let high=0,low=0
 for(let j=0;j<12000;j++){
  const t=j*dt,p=pass.calf(t),v=p.clone().sub(last).divideScalar(dt)
  // The calf covers the longer, outside arc and sprints past the shoulder.
  assert.ok(v.length()>1.2&&v.length()<2.25)
  assert.ok(v.distanceTo(velocity)<dt*.35)
  course.update(o,pass.calf,t,-.036)
  forward.set(1,0,0).applyQuaternion(o.quaternion)
  assert.ok(forward.dot(v)>.98*v.length())
  if(p.y>6.7)high=t
  if(p.y<.5)low=t
  assert.ok(t-high<70&&t-low<70)
  last=p
  velocity=v
 }
})

function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...point(i%(n+1)/n,Math.floor(i/(n+1))/m))
 return g
}

test('the animated calf clears both full humpback rigs, including the steering flippers',()=>{
 const [g]=buildBaleen({grid,material:()=>null,map:{},kind:'whale'})
 g.computeBoundingBox()
 preparePectorals(g,'cetacean')
 const span=g.boundingBox.getSize(vec()).x
 const space=new SwimSpace(new Seabed(-4.6,R),R,.96,2.735,8.75,true)
 function rig(length,route,tilt){
  const o=new T.Mesh(g),course=o.userData.course=new CoursePose(length,'cetacean')
  o.scale.setScalar(length/span)
  const body=bodyFor({o,length},'whale')
  assert.ok(body.balls.some(b=>b.local.flipper>.9))
  return t=>{
   o.position.copy(route(t))
   course.update(o,route,t,tilt)
   space.place(body,o)
   assert.ok(body.shift.lengthSq()<1e-12,'a contact moved the '+length+'m animal at '+t)
   return {o,body}
  }
 }
 const mother=rig(16.6,pass.whale,-.098),companion=rig(13,pass.second,.072)
 const calf=rig(6.2,pass.calf,-.036),local=vec(),inverse=new T.Quaternion()
 let close=false,ahead=false
 // Break continuity between samples to test unsmoothed poses, including
 // a direct camera jump after several hours of animation.
 for(let i=0;i<1800;i++){
  const t=i*.293+(i%29)*1049
  space.begin(t)
  const parent=mother(t)
  companion(t)
  const {o,body}=calf(t)
  local.subVectors(o.position,parent.o.position).applyQuaternion(inverse.copy(parent.o.quaternion).invert())
  assert.ok(local.z>2&&local.z<7.6&&local.x>4&&local.x<9.5)
  close||=local.x<5
  ahead||=local.x>8.3
  for(const b of body.balls){
   assert.ok(b.y+b.r<8.5&&b.y-b.r>-2)
   assert.ok(Math.hypot(b.x-R,b.z)>R+4.155+b.r)
   for(const a of parent.body.balls){
    const distance=(a.x-b.x)**2+(a.y-b.y)**2+(a.z-b.z)**2
    assert.ok(distance>(a.r+b.r+body.margin)**2,'flipper or fluke in contact at '+t)
   }
  }
 }
 assert.ok(close&&ahead)
})
