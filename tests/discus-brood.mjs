import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Vector3,PerspectiveCamera} from 'three'
import {residents,motion} from './river-school-fixture.js'
import {broodSites,fryPose} from '../src/discus-brood.js'
import {selectRiverFish,riverAction,riverTarget,riverSubject,shoalZoom} from '../src/river-camera.js'
import {stops} from '../src/annex-route.js'

const adult=residents.find(f=>f.model==='discus'&&f.featured)
const points=broodSites(adult.o.geometry)

test('fry alternate between hovering and feeding on both triangulated flanks',()=>{
 const o=new Object3D(),heads=points.map(()=>new Vector3())
 const previous=points.map(()=>new Vector3()),touched=new Set(),away=new Set()
 for(const sign of [1,-1])assert.equal(points.filter(p=>p.side===sign).length,11)
 for(let step=0;step<30*40;step++){
  for(const [i,p] of points.entries()){
   assert.ok(p.side*p.anchor.z>.045)
   fryPose(step/30,p,o)
   const gap=p.side*(o.position.z-p.anchor.z)
   assert.ok(gap>.003&&gap<.17)
   if(gap<.0032){
    assert.ok(Math.hypot(o.position.x-p.anchor.x,o.position.y-p.anchor.y)<.0006)
    touched.add(i)
   }
   if(gap>.11)away.add(i)
   if(step)assert.ok(previous[i].distanceTo(o.position)<.021)
   previous[i].copy(o.position)
   const head=heads[i].set(-.23,0,0).applyMatrix4(o.matrix)
   assert.ok((head.z-o.position.z)*p.side>0)
   for(let j=0;j<i;j++)assert.ok(head.distanceTo(heads[j])>.022)
  }
 }
 assert.equal(touched.size,points.length)
 assert.equal(away.size,points.length)
})

test('the nursery follows the parent even from another school member or a saved photo',()=>{
 const wing={view:riverAction({view:'discus'}).id}
 assert.equal(wing.view,'discus-fry')
 selectRiverFish(wing,{residents},0,{shoalSlot:12},false,false,true)
 assert.equal(wing.shoalSlot,0)
 assert.deepEqual(residents.filter(f=>riverSubject(wing,f)),[adult])
 assert.equal(riverAction(wing).id,'amazon')
 const [x,,,,,lift]=stops[wing.view]
 const focus=new Vector3(),fry=new Object3D(),eye=new Vector3()
 for(const aspect of [390/844,16/9])for(const fixed of [true,false]){
  const camera=new PerspectiveCamera(60+24*Math.max(0,1.18-aspect),aspect,.035,85)
  for(let step=0;step<480;step++){
   const t=step*.25
   for(const move of motion)move(t)
   focus.fromArray(riverTarget(wing,t,null,aspect,fixed))
   if(!fixed)assert.ok(focus.distanceTo(adult.o.position)<1e-6)
   camera.position.set(wing.paneOffset,1.58+lift,x+17.8)
   camera.lookAt(focus)
   wing.focusRange=camera.position.distanceTo(focus)
   camera.zoom=shoalZoom(wing,camera.fov,aspect)
   camera.updateProjectionMatrix()
   camera.updateMatrixWorld()
   for(const p of points){
    fryPose(t,p,fry)
    eye.set(-.16,.03,0).applyMatrix4(fry.matrix).applyMatrix4(adult.o.matrix).project(camera)
    assert.ok(Math.max(Math.abs(eye.x),Math.abs(eye.y))<.97)
   }
  }
 }
})
