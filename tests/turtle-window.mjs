import assert from 'node:assert/strict'
import test from 'node:test'
import {Object3D,PerspectiveCamera,Vector3} from 'three'
import {R,floorY} from '../src/course.js'
import {SubCamera} from '../src/sub-camera.js'
import {turtleCircuit,turtleLanes} from '../src/turtle-motion.js'
import {TurtleLens} from '../src/turtle-window.js'
import {nextWindow} from '../src/feeding-camera.js'
import {programs} from '../src/discovery.js'

const lane=turtleLanes[0],{route,pose}=turtleCircuit(lane)
const turtle=new Object3D()
turtle.scale.setScalar(lane[0])
function swim(t){
 route(t,turtle.position)
 pose(turtle,t)
 turtle.updateMatrix()
}

const landmarks=[[-.47,-.045,0],[.52,.08,0]]
for(const sign of [-1,1]){
 landmarks.push([.52,0,.04*sign],[-.1,.02,.25*sign],[.17,-.05,.55*sign])
 // The corners enclose both tangs, including their approaches.
 for(const x of [-.45,.16])for(const y of [.06,.39])landmarks.push([x,y,.26*sign])
}
for(const aspect of [390/844,16/9]){
 test('both cleaning fish and the turtle fit through the turns at aspect '+aspect,()=>{
  const c=new PerspectiveCamera(60+Math.max(0,1.18-aspect)*24,aspect,.035,85)
  const lens=new TurtleLens(0),sub=new SubCamera('turtle-clean',lens)
  const p=new Vector3(),prev=new Vector3(),axis=new Vector3()
  for(let i=0;i<3600;i++){
   const t=i/30
   swim(t)
   lens.update(turtle,t,c)
   c.zoom=sub.compose()
   c.position.copy(lens.eye);c.lookAt(lens.target)
   c.updateProjectionMatrix();c.updateMatrixWorld()
   axis.subVectors(lens.eye,lens.target).normalize()
   assert.ok(axis.y>.42&&axis.y<.54)
   if(i)assert.ok(prev.angleTo(axis)<.021)
   prev.copy(axis)
   for(const point of landmarks){
    p.set(...point).applyMatrix4(turtle.matrix).project(c)
    assert.ok(Math.abs(p.x)<.98&&Math.abs(p.y)<.98&&Math.abs(p.z)<1)
   }
  }
 })
}

test('manual orbit clears the tunnel ribs and stays submerged',()=>{
 const c=new PerspectiveCamera(),lens=new TurtleLens(3),sub=new SubCamera('turtle-clean',lens)
 const p=new Vector3()
 for(let i=0;i<600;i++){
  const t=i*.2
  swim(t)
  for(const yaw of [-1,0,1])for(const pitch of [-1,0,1]){
   sub.restore([yaw,pitch,1])
   lens.update(turtle,t,c)
   assert.ok(Number.isFinite(sub.compose()))
   assert.ok(lens.eye.distanceTo(lens.target)>2&&lens.eye.y<8.23)
   for(let j=0;j<=8;j++){
    p.lerpVectors(lens.eye,lens.target,j/8)
    const gap=R-Math.hypot(p.x-R,p.z),s=R*Math.atan2(-p.z,R-p.x)
    assert.ok(Math.hypot(gap,p.y-floorY(s)-.96)>2.735)
   }
  }
 }
})

test('reduced motion locks the angle relative to the swimming turtle',()=>{
 const lens=new TurtleLens(5,true),c=new PerspectiveCamera()
 swim(8)
 const start=lens.update(turtle,5,c).eye.clone()
 lens.update(turtle,13,c)
 assert.ok(start.equals(lens.eye))
 assert.equal(lens.age(4),lens.period-1)
})

test('the coral garden includes a full grazing pass and a way back to the turtle',()=>{
 const [id]=nextWindow('turtle')
 assert.equal(id,'turtle-clean')
 assert.equal(nextWindow(id)[0],'turtle')
 const reef=programs.find(f=>f.id==='reef')
 assert.ok(reef.shots.find(s=>s.id===id).duration>=10)
})
