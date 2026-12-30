import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Vector3} from 'three'
import {R,first,step,floorY,gates} from '../src/course.js'
import {dolphinRoute} from '../src/dolphins.js'
import {turtleCircuit,turtleLanes} from '../src/turtle-motion.js'
import {studyWindow} from '../src/study-camera.js'
import {GlassVisits} from '../src/glass-visits.js'

const eyeAt=(s,x)=>new Vector3(R-(R-x)*Math.cos(s/R),floorY(s)+1.58,-(R-x)*Math.sin(s/R))
const gap=p=>Math.abs(R-Math.hypot(R-p.x,p.z))
const face=(v,t,eye)=>v.route(t).sub(eye).normalize()
const pane=first+13.5*step

function pod(){
 const visits=new GlassVisits()
 const adults=[0,1,2,3].map(i=>visits.register('dolphin',i,{route:dolphinRoute(i)}))
 return {visits,adults}
}

test('a glimpse, a moving observer, a closed gate or an unrelated camera cannot summon the pod',()=>{
 for(const condition of ['brief','walk','gate','back','calf','absent']){
  const {visits,adults}=pod()
  for(let n=0;n<100;n++){
   const t=n/30,at=condition==='walk'?pane-2+2*t:pane,eye=eyeAt(at,-1.46)
   const gaze=face(adults[0],t,eye)
   if(condition==='back')gaze.negate()
   const hidden=condition==='absent'||condition==='brief'&&t>.3
   visits.advance(t,condition==='gate'?gates[0]:at,eye,hidden?null:gaze,condition==='calf'?dolphinRoute(4):undefined)
   assert.equal(visits.active,null,condition)
  }
 }
})

test('one curious adult coasts at the pane, then rejoins without chasing a moving viewer',()=>{
 for(const hz of [24,60,120]){
  const {visits,adults}=pod()
  const eye=eyeAt(pane,-1.46),base=dolphinRoute(0)
  for(let n=0;n<hz;n++){
   const t=n/hz
   visits.advance(t,pane,eye,face(adults[0],t,eye))
  }
  assert.equal(visits.active,adults[0])
  const mid=(.72+visits.end)/2,v=visits.active
  const prior=v.route(mid)
  for(const other of adults.slice(1))assert.equal(other.weight(mid),0)
  assert.ok(v.weight(mid)>.99)
  assert.ok(prior.distanceTo(eye)<base(mid).distanceTo(eye))
  const speed=f=>f(mid+.1).distanceTo(f(mid-.1))/.2
  assert.ok(speed(v.route)<speed(base)*.8)
  assert.ok(speed(v.route)>.4)
  const o=new Object3D()
  o.position.copy(prior)
  v.look(o,mid)
  assert.ok(Math.abs(o.rotation.y)>.09)
  for(let n=hz;n<10*hz;n++){
   const t=n/hz
   const moved=eyeAt(pane+1,.5)
   visits.advance(t,pane+1,moved,face(v,t,moved))
   assert.ok(v.route(mid).equals(prior))
   if(t>visits.end)assert.equal(visits.active,null)
  }
  for(const t of [0,visits.end,visits.end+2])assert.ok(v.route(t).equals(base(t)))
  visits.advance(.1,pane,eye,null)
  assert.ok(v.route(mid).equals(base(mid)),'seeking back clears future visits')
 }
})

test('a turtle window meets the approaching animal, leaving space for a gentle turn',()=>{
 const visits=new GlassVisits()
 const animals=turtleLanes.map((lane,i)=>{
  const v=visits.register('turtle',i,turtleCircuit(lane))
  return {route:v.route,turtlePose:v.pose,length:lane[0]}
 })
 const {station,offset,info}=studyWindow(animals,0,eyeAt,{at:()=>-20})
 const eye=eyeAt(station,offset)
 const index=animals.indexOf(info),v=visits.candidates[index]
 for(let n=0;n<60;n++){
  const t=n/60
  visits.advance(t,station,eye,face(v,t,eye),v.route)
 }
 assert.equal(visits.active,v)
 const mid=(.72+visits.end)*.5
 const base=turtleCircuit(turtleLanes[index]).route
 assert.ok(v.route(mid).distanceTo(eye)<v.route(0).distanceTo(eye)-.65)
 assert.ok(gap(v.route(mid))<gap(base(mid))-.3)
 assert.ok(v.route(visits.end).equals(base(visits.end)))
})

test('every turtle and adult dolphin can visit without spinning, stopping or crossing the glass',()=>{
 for(let k=0;k<7;k++){
  const turtle=k<3,index=turtle?k:k-3
  const base=turtle?turtleCircuit(turtleLanes[k]):{route:dolphinRoute(index)}
  const v=new GlassVisits().register(turtle?'turtle':'dolphin',index,base)
  let count=0
  for(let start=0;start<62;start+=1.25){
   v.reset()
   const p=base.route(start+(turtle?5:3))
   const at=R*Math.atan2(-p.z,R-p.x)
   const eye=eyeAt(at,1.4*Math.sign(R-Math.hypot(R-p.x,p.z)))
   if(!Number.isFinite(v.score(start,at,eye,face(v,start,eye))))continue
   count++
   const end=v.begin(start,eye),o=new Object3D(),q=o.quaternion.clone()
   let previous=null
   for(let n=-2;n<=(end-start)*40+2;n++){
    const t=start+n/40
    v.route(t,o.position)
    if(turtle)v.pose(o,t)
    else{
     o.position.copy(v.route(t))
     const d=v.route(t+.32).sub(v.route(t-.32))
     o.rotation.set(0,Math.atan2(-d.z,d.x),0,'YZX')
     v.look(o,t)
    }
    assert.ok(gap(o.position)>3.3)
    if(previous){
     const speed=previous.distanceTo(o.position)*40
     assert.ok(speed>(turtle?.045:.28)&&speed<(turtle?1.4:4.6))
     assert.ok(o.quaternion.angleTo(q)*40<1.55)
    }
    q.copy(o.quaternion)
    previous=o.position.clone()
   }
  }
  assert.ok(count>=5)
 }
})
