import test from 'node:test'
import assert from 'node:assert/strict'
import {BoxGeometry,Mesh,Object3D,Vector3} from 'three'
import {Seabed,SwimSpace,smallBody} from '../src/swim-space.js'

// Two free swimmers in open water, far enough from the tunnel and floor
// that all deviations come from the encounter. Lengths and speeds in SI.
function encounter(hz,angle,speed,offset){
 const sea=new SwimSpace({columns:[],sand:-2,at:()=>-2},26,.96,2.735,8.75)
 const a=smallBody(.56),b=smallBody(.54)
 const first=new Object3D(),second=new Object3D()
 const forward=new Vector3(1,0,0),previous=new Vector3()
 let initialTurn=false,minForward=Infinity,maxStep=0,maxBend=0
 for(let i=-2*hz;i<=3*hz;i++){
  const s=i/hz
  sea.begin(s+2)
  first.position.set(-7+Math.cos(angle)*s,3,-Math.sin(angle)*s)
  first.rotation.set(0,angle,0)
  second.position.set(-7+s*speed,3,offset)
  second.rotation.set(0,speed<0?Math.PI:0,0)
  sea.place(a,first);sea.place(b,second)
  for(const p of a.balls)for(const q of b.balls)
   assert.ok(Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z)>=p.r+q.r-.00011,'body intersection')
  const axis=forward.clone().applyQuaternion(second.quaternion)
  const bend=Math.hypot(axis.y,axis.z)
  maxBend=Math.max(maxBend,bend)
  if(s<-.45&&bend>.025)initialTurn=true
  if(i>-2*hz){
   maxStep=Math.max(maxStep,previous.distanceTo(second.position)*hz)
   minForward=Math.min(minForward,Math.sign(speed)*(second.position.x-previous.x)*hz)
  }
  previous.copy(second.position)
 }
 assert.ok(b.shift.length()<.025,'failed to return to course')
 return {initialTurn,minForward,maxStep,maxBend}
}

for(const hz of [30,60,120]){
 for(const [name,angle,speed,offset] of [
  ['head on',0,-1,0],['crossing',Math.PI/2,.75,0],['passing',0,1.4,.06]
 ])test(name+' at '+hz+' Hz',()=>{
  const result=encounter(hz,angle,speed,offset)
  assert.ok(result.initialTurn,'no heading change before contact')
  assert.ok(result.minForward>0,'pushed backwards')
  assert.ok(result.maxStep<2.25,'sudden displacement')
 })
}
test('separated lanes stay straight',()=>{
 assert.ok(encounter(60,0,-1,.9).maxBend<1e-10)
})

for(const hz of [30,60,120])test('school member banks through a turn at '+hz+' Hz',()=>{
 const sea=new SwimSpace({columns:[],sand:-2,at:()=>-2},26,.96,2.735,8.75)
 const b=smallBody(.36),o=new Object3D(),last=new Vector3()
 let lastRate=0,angle=0
 for(let frame=0;frame<=5*hz;frame++){
  const t=frame/hz
  sea.begin(t)
  last.copy(o.position)
  o.position.set(-8+Math.sin(t),3,Math.cos(t))
  // A reused draw slot supplies no heading after the initial frame.
  o.rotation.set(0,0,0,'YZX')
  sea.place(b,o)
  if(frame){
   const travel=o.position.clone().sub(last).normalize()
   assert.ok(travel.dot(b.axis)>.94,'body slides across the path')
   assert.ok(Math.abs(b.yawRate-lastRate)*hz<13.001,'angular acceleration')
   angle+=b.yawRate/hz
  }
  lastRate=b.yawRate
 }
 assert.ok(angle>4.6,'turn lost at the wrap through pi')
 assert.ok(b.roll<-.06&&b.stroke.z<-.08,'tail and bank should follow the bend')
 const p=o.position.clone(),q=o.quaternion.clone(),stroke=b.stroke.clone()
 sea.begin(5)
 o.position.set(-8+Math.sin(5),3,Math.cos(5))
 o.rotation.set(0,0,0,'YZX')
 sea.place(b,o)
 assert.ok(o.position.distanceTo(p)<1e-8&&q.angleTo(o.quaternion)<1e-6,'paused pose changed')
 assert.deepEqual(b.stroke,stroke)
 sea.begin(1)
 o.position.set(-10,3,1)
 o.rotation.set(0,0,0,'YZX')
 sea.place(b,o)
 assert.ok(b.axis.x>.999&&b.yawRate===0&&b.stroke.z===0,'turn carried over a seek')
})

test('lowering the reef also lowers its collision surface',()=>{
 const bed=new Seabed(-4.6,50),rock=new Mesh(new BoxGeometry(2,2,2))
 rock.position.set(50,-2.25,0)
 rock.rotation.y=Math.PI/4
 bed.add(rock)
 bed.bake()
 assert.ok(Math.abs(bed.at(50,0)+1.25)<1e-5)
})
