import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Vector3} from 'three'
import {paddle,striderPose,waterY} from '../src/brook-strider.js'

test('all six contact patches stay under the moving feet on both courses',()=>{
 const feet=new Float32Array(48*4),lift=new Float32Array(48)
 const wakes=new Float32Array(16*4),swing=new Float32Array(16)
 const body=new Object3D(),tip=new Vector3(),aim=new Vector3(),prev=new Vector3()
 for(let i=0;i<8;i++){
  let fastest=0,slowest=1
  for(let n=0;n<720;n++){
   const t=n/30
   paddle(t,body,i,feet,lift,swing,wakes)
   assert.ok(striderPose(t,aim,i).distanceTo(body.position)<1e-7)
   if(n){
    prev.subVectors(body.position,prev)
    const speed=Math.hypot(prev.x,prev.z)*30
    fastest=Math.max(fastest,speed)
    slowest=Math.min(slowest,speed)
    assert.ok(speed<.29)
    assert.ok(prev.applyAxisAngle(tip.set(0,1,0),-body.rotation.y).x>0)
   }
   prev.copy(body.position)
   for(let j=0;j<6;j++){
    const leg=j>>1,side=j%2?1:-1,index=i*6+j
    const x=[.308,-.127+swing[i],-.596+side*swing[8+i]][leg]
    const z=side*[.254,.786,.639][leg]
    tip.set(x,lift[index],z).multiplyScalar(.067).applyQuaternion(body.quaternion).add(body.position)
    assert.ok(tip.distanceTo(aim.fromArray(feet,4*index))<.000001)
    assert.ok(Math.abs(tip.y-waterY(tip.x,tip.z,t))<.000001)
   }
  }
  assert.ok(fastest>5*slowest)
 }
})

test('the two wave origins stay at the paddles’ last push and survive seeking',()=>{
 const body=new Object3D(),feet=new Float32Array(48*4),lift=new Float32Array(48)
 const wakes=new Float32Array(16*4),swing=new Float32Array(16)
 const frame=t=>paddle(t,body,0,feet,lift,swing,wakes)
 frame(0)
 const initial=feet.slice()
 frame(12)
 frame(.58)
 for(let j=0;j<2;j++){
  assert.equal(wakes[4*j],initial[4*(2+j)])
  assert.equal(wakes[4*j+1],initial[4*(2+j)+2])
  assert.ok(wakes[4*j+2]>.48&&wakes[4*j+2]<.51)
  assert.ok(Math.abs(feet[4*(2+j)]-wakes[4*j])>.02)
 }
})
