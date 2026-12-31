import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Vector3} from 'three'
import {eastPose,lengths} from '../src/east-tank.js'
import {eastAction,eastStops} from '../src/east-route.js'
import {addShelterView,hermitShelter,pupShadow,shelterPass} from '../src/hermit-shelter.js'

function beach(){
 const shelter=hermitShelter(eastPose,lengths.hermit,lengths['reef-pup'])
 const family=lengths.hermit.map(()=>({model:'hermit',o:new Object3D()})),pup=new Object3D()
 function frame(t){
  for(const [i,size] of lengths['reef-pup'].entries()){
   eastPose('reef-pup',t,pup,i)
   pupShadow(shelter.shadows[i],pup,size)
  }
  family.forEach(({o},i)=>eastPose('hermit',t,o,i))
  shelter.update(t)
  shelter.light(family)
 }
 return {shelter,family,frame}
}

test('a passing juvenile shades the actual occupied shell while the other crabs remain extended',()=>{
 const {shelter,family,frame}=beach()
 frame(shelterPass-3)
 assert.ok(shelter.pose[0].length()===0)
 assert.equal(shelter.shade[0],0)
 frame(shelterPass)
 const {position}=family[0].o,shadow=shelter.shadows[2]
 assert.ok(Math.hypot(shadow.x-position.x,shadow.y-position.z)<.017)
 assert.ok(shelter.shade[0]>.97)
 assert.deepEqual(shelter.pose[0].toArray(),[1,1,1,1])
 assert.ok(shelter.pose.slice(1).every(v=>v.length()===0))
 frame(shelterPass+2)
 assert.ok(shelter.pose[0].z<shelter.pose[0].y)
 frame(shelterPass+4.5)
 assert.ok(shelter.pose[0].length()===0)
})

test('only resting hermits tuck in, without discontinuities, even across cached shadow samples',()=>{
 const {shelter,family,frame}=beach()
 const previous=shelter.pose.map(v=>v.clone())
 const folded=new Set()
 for(let k=0;k<180*30;k++){
  frame(k/30)
  shelter.pose.forEach((v,j)=>{
   if(v.length()>0){
    assert.ok(family[j].o.userData.drive<.022)
    folded.add(j)
   }
   for(let i=0;i<4;i++){
    const s=v.getComponent(i)
    assert.ok(s>=0&&s<=1)
    if(k)assert.ok(Math.abs(s-previous[j].getComponent(i))<.226)
   }
   previous[j].copy(v)
  })
 }
 assert.ok(folded.size>=2)
})

test('a seek or paused replay uses the original island clock and deterministic shadow samples',()=>{
 const {shelter,frame,family}=beach()
 const base={leap:{offset:4.12},aim:(t,out)=>out.set(t,0,0)}
 const targets=new Map([['hermit',base]])
 addShelterView({residents:family,motion:[],shelter},targets,base.leap)
 const id=eastAction(14,'hermit').id
 assert.equal(id,'hermit-hide')
 assert.equal(eastAction(14,id).id,'reef-pup')
 const stops=eastStops(0)
 assert.deepEqual(stops[id],stops.hermit)
 const view=targets.get(id)
 assert.equal(view.leap,base.leap)
 frame(view.replay.peak)
 assert.equal(shelter.pose[0].w,1)
 const snapshot=()=>shelter.pose.flatMap(v=>v.toArray())
 frame(shelterPass+2.07)
 const old=snapshot()
 frame(-15)
 frame(310)
 frame(shelterPass+2.07)
 assert.deepEqual(snapshot(),old)
 frame(view.replay.start)
 assert.equal(shelter.pose[0].w,0)
 view.aim(view.replay.peak-base.leap.offset,new Vector3(),false)
 const narrow=view.tracking[2]
 view.aim(view.replay.start-base.leap.offset,new Vector3(),false)
 assert.ok(view.tracking[2]>narrow)
})
