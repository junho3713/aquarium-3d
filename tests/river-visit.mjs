import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Quaternion,Vector3} from 'three'
import {koiPose} from '../src/pond-motion.js'
import {riverCenter} from '../src/pirarucu.js'
import {backgroundRooms,galleryPaint} from '../src/gallery-paint.js'

test('koi hold at the food, disperse to the banks and turn without snapping',()=>{
 const fish=Array.from({length:10},()=>new Object3D())
 const prev=new Quaternion()
 for(let pass=0;pass<4;pass++){
  const start=fish.map(()=>new Vector3()),range=fish.map(()=>0)
  for(let frame=0;frame<23*30;frame++){
   const t=4.51+pass*23+frame/30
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
