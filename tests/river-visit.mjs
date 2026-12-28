import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Quaternion,Vector3} from 'three'
import {koiPose,goldfishPose,mealPeriod} from '../src/pond-motion.js'
import {riverCenter,riverPass,gulpAt,riverPeriod,riverBreaths,silverFocus} from '../src/pirarucu.js'
import {backgroundRooms,galleryPaint} from '../src/gallery-paint.js'

test('koi hold at the food, disperse to the banks and turn without snapping',()=>{
 const fish=Array.from({length:10},()=>new Object3D())
 const prev=new Quaternion()
 for(let pass=0;pass<4;pass++){
  const start=fish.map(()=>new Vector3()),range=fish.map(()=>0)
  for(let frame=0;frame<mealPeriod*30;frame++){
   const t=4.51+pass*mealPeriod+frame/30
   for(const [i,o] of fish.entries()){
    prev.copy(o.quaternion)
    koiPose(t,o,i)
    if(pass||frame)assert.ok(prev.angleTo(o.quaternion)<.14)
    if(!frame)start[i].copy(o.position)
    const d=start[i].distanceTo(o.position)
    if(frame/30<5.29)assert.ok(d<.68)
    range[i]=Math.max(range[i],d)
    for(let j=0;j<i;j++)assert.ok(o.position.distanceTo(fish[j].position)>.468)
   }
  }
  assert.ok(range.every(d=>d>1.2))
 }
})

test('the carp choose new feeding excursions and seeking restores each one',()=>{
 const o=new Object3D(),p=new Object3D()
 for(let j=0;j<10;j++){
  for(let visit=0;visit<6;visit++){
   let change=0
   for(let i=12;i<mealPeriod;i++){
    const t=visit*mealPeriod+i
    koiPose(t,o,j)
    koiPose(t+mealPeriod,p,j)
    change=Math.max(change,o.position.distanceTo(p.position))
    koiPose(t,p,j)
    assert.ok(o.position.equals(p.position)&&o.quaternion.equals(p.quaternion))
   }
   assert.ok(change>1.1)
  }
 }
})

test('goldfish glide through changes of direction without a sudden pivot',()=>{
 const o=new Object3D(),prev=new Quaternion()
 for(let j=0;j<10;j++){
  for(let frame=0;frame<90*30;frame++){
   prev.copy(o.quaternion)
   goldfishPose(frame/30,o,j)
   if(frame)assert.ok(prev.angleTo(o.quaternion)<.11)
  }
 }
})

test('breathing no longer restarts the same trip along the glass',()=>{
 for(const {slot,advance} of riverBreaths){
  const places=[]
  for(let i=0;i<11;i++){
   const lip=riverPass(gulpAt-advance+riverPeriod*i,slot)
   assert.equal(lip[3],1)
   places.push(lip[0])
  }
  assert.ok(Math.max(...places)-Math.min(...places)>6)
  const left=[],right=[]
  for(let pass=0;pass<6;pass++){
   const xs=Array.from({length:riverPeriod*2},(_,i)=>riverCenter(pass*riverPeriod+i*.5,slot)[0])
   left.push(Math.min(...xs))
   right.push(Math.max(...xs))
  }
  for(const edge of [left,right])assert.ok(Math.max(...edge)-Math.min(...edge)>1.6)
 }
})

test('arowanas make separate passes under both banks of the flooded forest',()=>{
 for(const slot of [1,2,4,5]){
  let near=Infinity,far=0
  for(let i=0;i<720;i++){
   const x=riverCenter(i/10,slot)[0]*(slot<3?1:-1)
   near=Math.min(near,x)
   far=Math.max(far,x)
  }
  assert.ok(near>0&&near<1&&far>4)
 }
})

test('each silver arowana lingers at the front pane and returns to the roots',()=>{
 // The tank faces local +Z. Checking X alone only measures lateral travel.
 for(const slot of [1,2,4,5])for(let cycle=0;cycle<12;cycle++){
  let front=0,back=0
  for(let tick=0;tick<riverPeriod*10;tick++){
   const depth=-riverCenter(cycle*riverPeriod+tick/10,slot)[2]
   if(depth<.8)front++
   if(depth>4)back++
  }
  assert.ok(front>=40&&back>=40,'slot '+slot+' missed a bank')
 }
})

test('the silver close-up keeps its subject, and a fresh selection gets a near pass',()=>{
 for(let t=0;t<riverPeriod*6;t+=.5){
  const slot=silverFocus(t)
  assert.equal(silverFocus(t+8,slot),slot)
  let nearest=Infinity
  for(let i=0;i<=24;i++)nearest=Math.min(nearest,-riverCenter(t+i/4,slot)[2])
  assert.ok(nearest<.8)
 }
})

test('turning toward a loading gallery queues one task and repaints when ready',async()=>{
 const paint=galleryPaint({},{}),jobs=[]
 const room=1<<2
 let release,refreshes=0
 paint.register(room,()=>new Promise(resolve=>{release=resolve}))
 const pending=backgroundRooms(paint,job=>jobs.push(job),()=>refreshes++)
 assert.equal(pending(room),room)
 assert.equal(pending(room),room)
 assert.equal(jobs.length,1)
 jobs.shift()()
 assert.equal(pending(room),room)
 assert.equal(jobs.length,0)
 assert.equal(refreshes,0)
 release()
 await paint.load(room)
 assert.equal(refreshes,1)
 assert.equal(pending(room),0)
})

test('failed background preparation still allows an explicit visit to retry',async()=>{
 const paint=galleryPaint({},{}),room=1<<3
 let tries=0
 paint.register(room,async()=>{if(!tries++)throw Error('unavailable')})
 const pending=backgroundRooms(paint,run=>run(),()=>{})
 pending(room)
 await assert.rejects(paint.load(room),/unavailable/)
 assert.equal(pending(room),room)
 await paint.load(room)
 assert.equal(tries,2)
 assert.equal(pending(room),0)
})
