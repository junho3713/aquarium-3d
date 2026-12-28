import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Vector3} from 'three'
import {eastPose,lengths} from '../src/east-tank.js'
import {mealPeriod} from '../src/pond-motion.js'

// Distances are measured along the local glass normal. Wide flippers,
// long tails and the narwhal's tusk need more space than a pond fish.
const passes={
 archer:[1,2.2],'island-turtle':[1.25,3],'lagoon-ray':[1.25,3],'reef-pup':[1.25,3],
 'mosa-pass':[3.9,9],elasmo:[4.1,9],archelon:[3.5,7],
 beluga:[1.45,3],narwhal:[2.1,4],goldfish:[1,2.5]
}
test('each eastern swimmer spends time at the pane and turns back into the tank',()=>{
 const o=new Object3D(),prev=new Object3D()
 for(const [id,[near,far]] of Object.entries(passes)){
  for(let j=0;j<lengths[id].length;j++){
   let close=0,away=0,run=0,back=0
   for(let frame=0;frame<120*30;frame++){
    eastPose(id,frame/30,o,j)
    const depth=-o.position.z
    assert.ok(depth>.55)
    close=depth<near?close+1:0
    away=depth>far?away+1:0
    run=Math.max(run,close)
    back=Math.max(back,away)
    if(frame){
     assert.ok(o.position.distanceTo(prev.position)*30<2.1,id)
     assert.ok(o.quaternion.angleTo(prev.quaternion)<.065,id)
    }
    prev.position.copy(o.position)
    prev.quaternion.copy(o.quaternion)
   }
   assert.ok(run>=60&&back>=60,id+' '+j)
  }
 }
})

test('the outer flippers and sweeping tail leave room for the silver shoals',()=>{
 const body=new Object3D(),tip=new Vector3()
 // Reach in body lengths including tail flex and blade sweep.
 const limits={
  'mosa-pass':[[-.50,-.13,.14],[-.44,.06,.118],[.51,-.01,.045]],
  elasmo:[[-.55,-.044,.359],[-.287,-.066,.425],[.675,.058,.162]],
  archelon:[[-.27,-.045,.767]]
 }
 for(const [id,points] of Object.entries(limits)){
  for(let step=0;step<3600;step++){
   eastPose(id,step/10,body)
   for(const [x,y,z] of points)for(const side of [-1,1]){
    tip.set(x,y,side*z).multiplyScalar(lengths[id][0]).applyQuaternion(body.quaternion).add(body.position)
    assert.ok(tip.z<-.3&&tip.z> -13&&Math.abs(tip.x)<11.1,id)
    if(tip.y>5.4)assert.ok(tip.z<-.6,id)
   }
  }
 }
})

test('each carp reaches the glass between meals, with space to turn away',()=>{
 const fish=lengths.koi.map(()=>new Object3D()),nose=new Vector3()
 for(let meal=-1;meal<8;meal++){
  const close=fish.map(()=>0)
  for(let tick=0;tick<mealPeriod*10;tick++){
   const t=meal*mealPeriod+7.16+tick/10
   for(const [j,o] of fish.entries()){
    eastPose('koi',t,o,j)
    const p=o.position
    if(-p.z<1.2)close[j]++
    nose.set(.53*lengths.koi[j],0,0).applyQuaternion(o.quaternion)
    assert.ok(-p.z-Math.abs(nose.z)>.13)
    for(let k=0;k<j;k++)assert.ok(p.distanceTo(fish[k].position)>.468)
   }
  }
  assert.ok(close.every(n=>n>=15),meal+' '+close)
 }
})
