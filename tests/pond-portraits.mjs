import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {freshwater} from '../src/freshwater.js'
import {eastTank} from '../src/east-tank.js'
import {byRoom,eastStops} from '../src/east-route.js'

// Build the actual pond so the portrait and instance batch share one pool.
// No WebGL context or other gallery is required.
const group=new T.Group(),targets=new Map(),life=freshwater(15423+21)
const motion=[],residents=[]
function grid(n,m,fn){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...fn(i%(n+1)/n,Math.floor(i/(n+1))/m))
 return g
}
const material=(body,deform,opts,uniforms={})=>new T.ShaderMaterial({uniforms})
const k=kit({grid,mesh:(g,m)=>new T.Mesh(g,m),material},null,1)
eastTank(byRoom.get(19),targets,{})({group,k,life,motion,residents,material})
life.bind(residents)
function frame(t){
 life.update(t,0,.98,targets.get('koi').leap.offset)
 for(const move of motion)move(t)
}
function localAim(id,t,fixed=false){
 return targets.get(id).aim(t,new T.Vector3(),fixed).sub(group.position)
}

test('a paused first visit has a real side profile before the first simulation frame',()=>{
 const focus=localAim('goldfish',0)
 frame(0)
 const school=life.byModel.goldfish
 const subject=school.find(a=>focus.distanceTo(a.pos)<1e-8)
 assert.ok(subject)
 assert.ok(-Math.sin(subject.yaw)>.1&&Math.abs(Math.cos(subject.yaw))>.8)
 const width=targets.get('goldfish').tracking[2]
 assert.ok(width>subject.length*1.65&&width<subject.length*1.95)
 // Entering a paused view, seeking and returning from overhead must
 // not choose a new individual as the others turn towards the pane.
 const still=localAim('goldfish',0,true)
 for(const t of [0,1.27,...Array.from({length:300},(_,i)=>1.27+i/30),83,0]){
  frame(t)
  assert.ok(localAim('goldfish',t).distanceTo(subject.pos)<1e-8)
  assert.ok(localAim('goldfish',t,true).distanceTo(still)<1e-8)
 }
})

test('the low softshell lens shows the full outline and keeps the raised head clear of the sill',()=>{
 const portrait=targets.get('softshell'),turtle=portrait.info.o
 const [x,d,,,,lift]=eastStops(0).softshell
 const [distance,h,w]=portrait.tracking
 const camera=new T.PerspectiveCamera(60,1.5,.02,30)
 camera.position.set(x-group.position.x,1.58+lift,-d-group.position.z)
 const point=new T.Vector3()
 for(const t of [0,6.4,19.2,25.6,38.46,51.3,67]){
  frame(t)
  camera.lookAt(localAim('softshell',t))
  camera.updateMatrixWorld()
  for(const aspect of [.55,1.5,1.78]){
   camera.aspect=aspect
   camera.zoom=2*Math.tan(Math.PI/6)*distance*Math.min(1/h,aspect/w)
   camera.updateProjectionMatrix()
   const bounds=new T.Box3()
   for(const [u,v,z] of [[.516,.083,0],[-.49,-.024,0],[-.076,.121,0],[.16,-.166,.394],[-.26,-.166,.394]]){
    for(const s of [-1,1]){
     point.set(u,v,s*z).applyMatrix4(turtle.matrix)
     const crossing=camera.position.y+(point.y-camera.position.y)*camera.position.z/(camera.position.z-point.z)
     assert.ok(crossing>.18)
     bounds.expandByPoint(point.project(camera))
    }
   }
   assert.ok(bounds.min.x>-.94&&bounds.max.x<.94&&bounds.min.y>-.94&&bounds.max.y<.94)
   assert.ok(bounds.max.x-bounds.min.x>1.08)
  }
 }
 assert.ok(camera.position.y<.62)
})
