import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Vector3} from 'three'
import {SwimSpace,smallBody} from '../src/swim-space.js'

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
