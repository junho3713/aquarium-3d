import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {DolphinPose,dolphinJointCount,dolphinRoute} from '../src/dolphins.js'

test('the five dolphins keep moving and have room through both turns',()=>{
 const pod=[0,1,2,3,4].map(dolphinRoute)
 const dt=1/30
 let last=pod.map(route=>route(-dt)),velocity=[]
 for(let frame=0;frame<360/dt;frame++){
  const points=pod.map(route=>route(frame*dt))
  for(const [i,p] of points.entries()){
   const v=p.clone().sub(last[i]).divideScalar(dt)
   assert.ok(v.length()>.6&&v.length()<3)
   if(velocity[i])assert.ok(velocity[i].distanceTo(v)<1.8*dt)
   velocity[i]=v
   for(let k=0;k<i;k++)assert.ok(p.distanceTo(points[k])>2.2)
   assert.ok(p.y>4.5&&p.y<7.96)
  }
  last=points
 }
})

test('the beak is rigid and the stroke keeps the distance between joints',()=>{
 const pose=new DolphinPose()
 const at=x=>pose.deform(new Vector3(x,0,0),false)
 let low=Infinity,high=-Infinity
 for(let i=0;i<420;i++){
  pose.update(i/60,2.89,2,.39,.16)
  assert.equal(pose.palette.length,dolphinJointCount)
  assert.ok(Math.abs(at(.5).distanceTo(at(.33))-.17)<1e-6)
  for(let j=1;j<20;j++){
   const x=.24-.04*j
   const d=at(x).distanceTo(at(x+.04))
   assert.ok(d>.0395&&d<.0401)
  }
  const y=at(-.407).y
  low=Math.min(low,y);high=Math.max(high,y)
 }
 assert.ok(high-low>.10)
})

test('seeking or pausing restores the same flipper and fluke poses',()=>{
 const pose=new DolphinPose()
 const sample=t=>{
  pose.update(t,2.69,1.91,-.22,-.13)
  return [pose.deform(new Vector3(.09,-.09,-.14),true),pose.deform(new Vector3(-.45,-.01,.13),false)]
 }
 const a=sample(4.37)
 assert.deepEqual(sample(4.37),a)
 assert.notDeepEqual(sample(10),a)
 assert.deepEqual(sample(4.37),a)
})
