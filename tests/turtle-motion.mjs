import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Vector3} from 'three'
import {R} from '../src/course.js'
import {turtleCircuit,turtleLanes} from '../src/turtle-motion.js'

const {sin,cos,hypot,atan2,abs,PI}=Math
const shortest=a=>atan2(sin(a),cos(a))

test('skirting fish and turtles share the same undisturbed path at every station',()=>{
 for(const lane of turtleLanes){
  const {route}=turtleCircuit(lane)
  const [length,s,x,h,rx,rs,f,phase,rise]=lane
  const center=new Vector3(),seed=length*21
  for(let i=0;i<=2400;i++){
   const t=i*.125,beat=t*(1.86+.093*cos(seed))+seed
   const a=phase+f*(t-.108*sin(beat)-.23*cos(.296*beat+.8))
   const arc=(s+rs*cos(a))/R,span=R-x-rx*sin(a)
   const height=h+rise*sin(1.9*a+.13)+.023*sin(beat-.68)
   const reference=new Vector3(R-span*cos(arc),height,-span*sin(arc))
   const point=route(t)
   assert.ok(reference.distanceTo(point)<1e-10)
   assert.equal(route(t,center),center)
   assert.ok(center.equals(point))
   route(t+.15,center)
   assert.ok(reference.distanceTo(point)<1e-10)
  }
 }
})

for(const hz of [30,120])test('the shell glides through both ends of each turn at '+hz+' Hz',()=>{
 for(const lane of turtleLanes){
  const {route,pose}=turtleCircuit(lane)
  const animal=new Object3D(),front=new Vector3(),velocity=new Vector3()
  pose(animal,0)
  let lastYawRate,banked=0
  for(let i=1;i<=hz*145;i++){
   const time=i/hz
   const {x:roll,y:yaw,z:pitch}=animal.rotation
   pose(animal,time)
   const now=animal.rotation
   const yawRate=shortest(now.y-yaw)*hz
   if(lastYawRate!==undefined)assert.ok(abs(yawRate-lastYawRate)*hz<.26)
   lastYawRate=yawRate
   assert.ok(abs(yawRate)<.6)
   assert.ok(abs(now.z)<.33&&abs(now.z-pitch)*hz<.22)
   assert.ok(abs(now.x)<.28&&abs(now.x-roll)*hz<.19)
   // The blade on the inside of a tight bend must be the one braking.
   if(abs(yawRate)>.34){
    assert.ok(yawRate*animal.userData.turtleTurn<0&&yawRate*now.x<0)
    banked++
   }
   front.set(1,0,0).applyQuaternion(animal.quaternion)
   velocity.subVectors(route(time+.01),route(time-.01))
   const alignment=(front.x*velocity.x+front.z*velocity.z)/(hypot(front.x,front.z)*hypot(velocity.x,velocity.z))
   assert.ok(alignment>cos(7.1*PI/180))
  }
  assert.ok(banked>hz*2)
 }
})
