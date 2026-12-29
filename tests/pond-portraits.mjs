import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {freshwater} from '../src/freshwater.js'
import {eastTank} from '../src/east-tank.js'
import {mealHold,mealPeriod} from '../src/pond-motion.js'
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
const context={group,k,life,motion,residents,material}
eastTank(byRoom.get(19),targets,{})(context)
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

test('koi lens opens for feeding and passes between the two near lanes inside the glass',()=>{
 const view=targets.get('koi'),fixed=localAim('koi',0,true)
 const carp=residents.filter(f=>f.model==='koi')
 const [,d,,,,lift]=eastStops(0).koi
 const cam=new T.PerspectiveCamera(60,16/9,.02,30)
 const last=new T.Vector3(),point=new T.Vector3()
 let zoom
 for(let n=0;n<30*3*mealPeriod;n++){
  const t=n/30
  frame(t)
  const centre=localAim('koi',t),[,h,w]=view.tracking
  cam.position.set(centre.x,1.58+lift,-d-group.position.z)
  cam.lookAt(centre)
  cam.updateMatrixWorld()
  cam.zoom=2*Math.tan(Math.PI/6)*centre.distanceTo(cam.position)*Math.min(1/h,cam.aspect/w)
  cam.updateProjectionMatrix()
  if(n){
   assert.ok(centre.distanceTo(last)*30<2.5,'pan '+t)
   assert.ok(Math.abs(cam.zoom/zoom-1)*30<.56,'zoom '+t)
  }
  last.copy(centre)
  zoom=cam.zoom
  const subject=Math.floor((t-mealHold)/mealPeriod)%2?9:4
  const meal=t%mealPeriod>=5&&t%mealPeriod<=9
  if(t%mealPeriod>16)assert.ok(w<1.5&&centre.distanceTo(carp[subject].o.position)<1e-7)
  if(meal)assert.ok(w>4.6&&centre.x===0)
  for(const [j,{o}] of carp.entries()){
   if(!meal&&j!==subject)continue
   for(const [x,y,z] of [[.49,-.029,0],[-.49,.133,.1],[-.49,-.116,-.1],[.078,.19,0],[.11,-.13,.19]]){
    point.set(x,y,z).applyMatrix4(o.matrix).project(cam)
    assert.ok(Math.max(Math.abs(point.x),Math.abs(point.y))<.96,'koi '+j+' at '+t)
   }
  }
 }
 assert.deepEqual(localAim('koi',3*mealPeriod,true),fixed)
})

test('planted feet stay fixed on the bed while the shell turns, even across pauses and seeking',()=>{
 const turtles=residents.filter(r=>r.model==='softshell')
 assert.equal(turtles.length,2)
 const {ankleHeight,ankleTurn,shellPivot}=turtles[0].batch.material.uniforms
 const anchors=Array.from({length:8},()=>new T.Vector3())
 const prev=turtles.map(()=>new T.Vector3())
 const feet=new T.Vector3(),travel=new T.Vector3(),forward=new T.Vector3()
 const state=new Uint8Array(8),rest=[0,0],moving=[0,0]
 for(let n=0;n<30*100;n++){
  frame(n/30)
  for(const [j,{o,length}] of turtles.entries()){
   const yaw=o.rotation.y
   forward.set(Math.cos(yaw),0,-Math.sin(yaw))
   travel.subVectors(o.position,prev[j]).setY(0)
   const distance=travel.length()
   if(n&&distance>1e-6){
    assert.ok(distance<.004&&travel.normalize().dot(forward)>.999)
    moving[j]++
   }else if(n)rest[j]++
   prev[j].copy(o.position)
   let planted=0
   for(let leg=0;leg<4;leg++){
    const id=4*j+leg,pivot=shellPivot.value[j]
    const pad=context.contacts[id],a=ankleTurn.value[id]
    const x=leg>=2?-.265:.178,z=(leg&1?.358:-.358)-pivot
    feet.set(x*Math.cos(a)-z*Math.sin(a),ankleHeight.value[id]-.118,
     pivot+z*Math.cos(a)+x*Math.sin(a)).applyMatrix4(o.matrix)
    assert.ok(Math.hypot(feet.x-pad.x,feet.z-pad.y)<1e-6)
    const gap=feet.y-context.pondHeight(feet.x,feet.z)
    assert.ok(Math.abs(gap-(1-pad.w)*.057*length)<1e-6)
    if(pad.w===1){
     if(state[id])assert.ok(anchors[id].distanceTo(feet)<1e-6)
     anchors[id].copy(feet)
     planted++
    }
    state[id]=pad.w===1?1:0
   }
   assert.ok(planted>=2)
   if(n&&distance===0)assert.equal(planted,4)
  }
 }
 assert.ok(rest.every(n=>n>420)&&moving.every(n=>n>1300))
 frame(5.93)
 const saved=context.contacts.map(p=>p.clone())
 frame(115)
 frame(5.93)
 assert.deepEqual(context.contacts,saved)
})

test('the low softshell lens shows the full outline and keeps the raised head clear of the sill',()=>{
 const portrait=targets.get('softshell'),turtle=portrait.info.o
 const [x,d,,,,lift]=eastStops(0).softshell
 const [,h,w]=portrait.tracking
 assert.ok(portrait.glide)
 const camera=new T.PerspectiveCamera(60,1.5,.02,30)
 camera.position.set(x-group.position.x,1.58+lift,-d-group.position.z)
 const point=new T.Vector3()
 for(let t=0;t<135;t+=.2){
  frame(t)
  // Follow across the glass, as watchBloom and bayZoom do for a glide.
  const centre=localAim('softshell',t)
  camera.position.x=centre.x
  const distance=camera.position.distanceTo(centre)
  camera.lookAt(centre)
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
