import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Scene} from 'three'
import {largeRoutes,CoursePose} from '../src/large-swim.js'
import {whaleBreath} from '../src/whale-breath.js'

function rig(){
 const path=largeRoutes().calf,calf=new Object3D()
 const scene=new Scene(),fx=whaleBreath(scene,{value:1})
 const [{geometry}]=scene.children,{bubble,shape}=geometry.attributes
 calf.scale.setScalar(6.2)
 calf.userData.course=new CoursePose(6.2,'cetacean')
 function frame(t,above=true){
  calf.position.copy(path(t))
  calf.userData.course.update(calf,path,t,-.036)
  fx.hide()
  fx.update(null,calf,t,0,t,above)
  const waves=[]
  for(let i=0;i<geometry.instanceCount;i++)if(shape.getW(i)<0){
   waves.push({id:shape.getW(i),x:bubble.getX(i),z:bubble.getZ(i),
    age:shape.getY(i),front:shape.getX(i),opacity:shape.getZ(i)})
  }
  return waves
 }
 return {scene,frame,bubble,shape,geometry}
}

test('ripples originate at the rising caps, drift with the current and fade in the same batch',()=>{
 const {scene,frame,bubble,shape,geometry}=rig(),seen=new Map()
 for(let tick=8*60;tick<=18*60;tick++){
  const t=tick/60,waves=frame(t)
  for(const wave of waves){
   assert(wave.opacity>0&&wave.opacity<=1)
   const before=seen.get(wave.id)
   if(!before){
    let gap=Infinity
    for(let i=0;i<geometry.instanceCount;i++){
     if(shape.getW(i)<=0||bubble.getY(i)<8.75)continue
     gap=Math.min(gap,Math.hypot(wave.x-bubble.getX(i),wave.z-bubble.getZ(i)))
    }
    assert(gap<.018)
   }else{
    assert(wave.front>before.front)
    assert(Math.hypot(wave.x-before.x,wave.z-before.z)<.001)
    if(wave.age>.21)assert(wave.opacity<before.opacity)
   }
   seen.set(wave.id,wave)
  }
 }
 assert.equal(scene.children.length,1)
 assert.equal(seen.size,6)
 for(const last of seen.values())assert(last.opacity<.01)
 assert.equal(frame(18).length,0)
})

test('surface contacts agree at low and high frame rates and stay off the tunnel lens',()=>{
 const snapshots=[24,120].map(rate=>{
  const {frame,bubble}=rig()
  for(let tick=8*rate;tick<14*rate;tick++)frame(tick/rate)
  const waves=frame(14),version=bubble.version
  assert(waves.length>=4)
  assert.deepEqual(frame(14),waves)
  assert.equal(bubble.version,version)
  assert.equal(frame(14,false).length,0)
  assert.deepEqual(frame(14),waves)
  assert.equal(frame(7).length,0)
  assert.equal(frame(48).length,0)
  return waves
 })
 const [slow,fast]=snapshots
 assert.equal(slow.length,fast.length)
 for(const [i,w] of slow.entries()){
  const v=fast[i]
  assert.equal(w.id,v.id)
  assert(Math.hypot(w.x-v.x,w.z-v.z)<.003)
  assert(Math.abs(w.front-v.front)<.003)
 }
})
