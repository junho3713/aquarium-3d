import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {extension,section,stops,walkways} from '../src/annex-route.js'
import {otterNext,otterAction,otterShot,coveX,coveD,waterline,floatingOtter,pawFrame,pawZoom} from '../src/otter-cove.js'
import {feedingPose} from '../src/sea-otter.js'
import {OtterContact} from '../src/otter-contact.js'

test('the otter window cycles between the tank, the animal and its paws',()=>{
 let id='otters'
 for(const next of ['otter-close','otter-paws','otters']){
  assert.ok(otterAction(id).length>0)
  assert.equal(otterNext(id),next)
  assert.equal(otterShot(next),next!=='otters')
  const [x,d]=stops[next]
  assert.equal(section({x,d}),8)
  id=next
 }
})

test('the face, clam and dipping paw stay framed along the window on desktop and phone',()=>{
 const [,d,,,,lift]=stops['otter-paws'],height=1.58+lift,depth=d-extension
 const body=new T.Object3D(),contact=new OtterContact(floatingOtter,waterline)
 const q=new T.Vector3()
 for(const aspect of [16/9,4/3,.47]){
  const camera=new T.PerspectiveCamera(60+24*Math.max(0,1.18-aspect),aspect,.035,85)
  for(let i=0;i<=1800;i++){
   const t=i/10,p=floatingOtter(t),frame=pawFrame(p,depth,height)
   assert.ok(frame.x+coveX>walkways.otterLeft&&frame.x+coveX<walkways.otterRight)
   camera.position.set(frame.x,height,coveD-depth)
   camera.rotation.set(frame.pitch,frame.yaw,0,'YXZ')
   camera.zoom=pawZoom(frame,aspect,camera.fov)
   camera.updateProjectionMatrix()
   camera.updateMatrixWorld()
   body.position.fromArray(p)
   body.rotation.set(.027*Math.sin(t*1.78),p[3],p[4],'YXZ')
   body.updateMatrix()
   const [shift,turn,grip]=feedingPose(t)
   function visible(point,part){
    point.project(camera)
    assert.ok(Math.max(Math.abs(point.x),Math.abs(point.y))<.97&&Math.abs(point.z)<1,
     `${part} at ${t}s, aspect ${aspect} projected to ${point.toArray()}`)
   }
   for(const [x,y,z] of [[.058,.025,.099],[-.058,.025,.099],[0,-.01,.163],[0,.106,.01]]){
    const forward=z*turn.z+y*turn.w
    q.set(.377+shift.x+x*turn.x-forward*turn.y,.159+shift.y+y*turn.z-z*turn.w,
     -.008+shift.z+x*turn.y+forward*turn.x)
    visible(q.applyMatrix4(body.matrix),'head')
   }
   visible(q.set(.071+grip.x,.148+grip.y,.006+grip.z).applyMatrix4(body.matrix),'clam')
   visible(q.copy(contact.sample(t,false)),'paw')
  }
 }
})
