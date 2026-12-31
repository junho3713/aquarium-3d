import test from 'node:test'
import assert from 'node:assert/strict'
import {PerspectiveCamera,Vector3} from 'three'
import {PivotFeed,pivotLead,lip} from '../src/pivot-feed.js'
import {feedingPoint,caseX,caseD,caseY} from '../src/macro-reef.js'
import {stops,extension} from '../src/annex-route.js'

const tip=f=>lip(new Vector3(),f.head,f.lean)
test('the pivot lifts the head, with lip, throat and gill expansion in sequence',()=>{
 const f=new PivotFeed()
 f.cue(0,false)
 f.sample(pivotLead-1.6)
 const start=tip(f)
 assert.ok(f.food.y>start.y+.06&&f.food.x>start.x)
 assert.equal(f.bite.x,0)
 f.sample(pivotLead-.32)
 assert.ok(f.bite.x>f.bite.y&&f.bite.y>f.bite.z)
 const before=f.sample(pivotLead-.0001).food.clone()
 f.sample(pivotLead)
 assert.ok(tip(f).y>start.y+.08)
 assert.ok(before.distanceTo(f.food)<1e-6)
 assert.ok(f.food.distanceTo(tip(f))<1e-7)
 assert.ok(f.bite.x===1&&f.bite.y>.8&&f.bite.z<.4)
 f.sample(pivotLead+.23)
 assert.ok(f.food.x<tip(f).x&&f.size>0)
 f.sample(pivotLead+1.6)
 assert.ok(!f.size&&f.bite.x===0&&f.bite.z>f.bite.y)
})

test('a paused replay and ordinary tank passage both survive photo recall and skipped frames',()=>{
 const f=new PivotFeed()
 for(const replay of [false,true]){
  if(replay)f.cue(6,true)
  const saved=f.snapshot(6)
  f.sample(6)
  const p=f.food.clone(),angle=f.head.clone(),time=f.time.value
  assert.ok(f.size>.02&&p.distanceTo(tip(f))>.011)
  f.sample(77.2)
  f.restore(320,saved)
  f.sample(320)
  assert.ok(p.distanceTo(f.food)<1e-10)
  assert.ok(angle.sub(f.head).length()<1e-10)
  assert.ok(Math.abs(f.time.value-time)<1e-10)
 }
 f.restore(320,{strike:Infinity})
 assert.ok(Number.isFinite(f.sample(320).age))
})

test('the eye, lip and approaching copepod fit desktop and portrait framing through the strike',()=>{
 const f=new PivotFeed(),[x,d]=stops['seahorse-strike']
 f.cue(0,false)
 const origin=new Vector3(-.088,.479,-.203)
 const up=new Vector3(0,1,0)
 for(const aspect of [.46,1,16/9,2.33])for(const fixed of [false,true]){
  const cam=new PerspectiveCamera(60,aspect,.035,80)
  cam.position.set(x-caseX,1.58-caseY,extension+caseD-d)
  for(let j=-24;j<=20;j++){
   const aim=new Vector3(...feedingPoint(f,pivotLead+j/10,[],fixed))
   cam.lookAt(aim)
   cam.zoom=f.zoom(aim.distanceTo(cam.position),cam.fov,aspect,fixed)
   cam.updateMatrixWorld()
   cam.updateProjectionMatrix()
   const eye=new Vector3(.093,.079,.055)
    .applyAxisAngle(new Vector3(0,0,1),Math.atan2(f.head.y,f.head.x))
    .applyAxisAngle(up,-Math.atan2(f.head.w,f.head.z))
    .add(new Vector3(-.081,.712,0))
    .applyAxisAngle(new Vector3(0,0,1),Math.atan2(f.lean.y,f.lean.x))
   for(const p of [eye,tip(f),...(f.size?[f.food.clone()]:[])]){
    p.applyAxisAngle(up,.17).multiplyScalar(.244).add(origin).project(cam)
    assert.ok(Math.abs(p.x)<.9&&Math.abs(p.y)<.89&&Math.abs(p.z)<1,JSON.stringify({aspect,j,p}))
   }
  }
 }
})
