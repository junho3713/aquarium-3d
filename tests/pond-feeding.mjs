import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Vector3} from 'three'
import {lengths} from '../src/east-tank.js'
import {koiPose,mealPeriod} from '../src/pond-motion.js'
import {pondFeeding,pelletCount,pondLevel} from '../src/pond-feeding.js'

function meal(){
 const fish=lengths.koi.map((length,plan)=>({
  o:new Object3D(),length,plan,lag:0,up:0,side:0,turn:0,lip:new Vector3()
 }))
 const bites=new Float32Array(fish.length)
 const {pellets,rings,update}=pondFeeding(fish,bites)
 function draw(time){
  fish.forEach((a,i)=>koiPose(time,a.o,i,a))
  update(time)
  fish.forEach(({o,length,lip},i)=>{
   // Centre between the parted upper and lower lining, in pond metres.
   lip.set(.484+.011*bites[i],-.029-.006*bites[i],0)
    .multiplyScalar(length).applyQuaternion(o.quaternion).add(o.position)
  })
 }
 return {fish,bites,pellets,rings,draw,update}
}

test('each landing launches one expanding ripple at the actual point of impact',()=>{
 const {pellets,rings,draw,update}=meal()
 const before=rings.map(p=>p.clone())
 const landed=new Set()
 let peak=0
 for(let i=0;i<=11*120;i++){
  const t=i/120
  draw(t)
  let count=0
  for(let j=0;j<rings.length;j++){
   const r=rings[j],old=before[j]
   if(r.w){
    count++
    if(old.w){
     assert.ok(old.x===r.x&&old.y===r.y&&r.z>old.z)
    }else{
     const p=pellets.find(p=>p.w&&Math.hypot(r.x-p.x,r.y-p.z)<.005)
     assert.ok(p&&!landed.has(p))
     landed.add(p)
     const water=pondLevel+.013*Math.sin(4.3*p.x+3.7*p.z-1.72*t)+.008*Math.sin(5.1*p.z-2.36*t)
     assert.ok(Math.abs(p.y-water)<p.w*1.13)
    }
   }
   old.copy(r)
  }
  peak=Math.max(peak,count)
 }
 assert.equal(landed.size,pelletCount)
 assert.equal(peak,4)
 update(6.13,52)
 const ripples=rings.map(r=>r.clone())
 update(27)
 assert.ok(rings.every(r=>!r.w))
 update(6.13,52)
 assert.deepEqual(rings,ripples)
})

test('each visible pellet reaches one open mouth before disappearing, even at 15 Hz',()=>{
 for(const hz of [15,30,60,120]){
  const {fish,bites,pellets,draw}=meal()
  for(const visit of [-1,0,1]){
   const flights=pellets.map(()=>({visible:0,owner:-1}))
   const counts=new Int32Array(fish.length)
   const p=new Vector3()
   for(let i=0;i<=11*hz;i++){
    draw(visit*mealPeriod+i/hz)
    for(let j=0;j<pellets.length;j++){
     const pellet=pellets[j],flight=flights[j]
     if(!pellet.w){
      if(flight.visible)assert.ok(flight.owner>=0)
      continue
     }
     flight.visible++
     p.copy(pellet)
     if(flight.visible===1)assert.ok(p.y>4)
     for(const [index,a] of fish.entries()){
      if(bites[index]<.75||a.lip.distanceTo(p)>.001)continue
      if(flight.owner<0){
       flight.owner=index
       counts[index]++
      }
      assert.equal(flight.owner,index)
     }
    }
   }
   assert.equal(flights.length,pelletCount)
   assert.ok(flights.every(f=>f.visible>hz&&f.owner>=0))
   assert.ok(counts.every(n=>n>=2&&n<=3))
   assert.ok(pellets.every(p=>p.w===0)&&bites.every(n=>n===0))
  }
 }
})

test('a pause, live pose correction and return to mealtime preserve the same bite',()=>{
 const {fish,bites,pellets,draw,update}=meal()
 // Look for an actual bite, independent of the pellet ordering.
 for(let frame=0;frame<=11*60;frame++){
  const t=frame/60
  draw(t)
  const j=pellets.findIndex(p=>p.w>0&&p.w<.006)
  if(j<0)continue
  const food=pellets[j],before=food.clone(),opening=bites.slice()
  const owner=fish.find(a=>a.lip.distanceTo(food)<1e-6)
  assert.ok(owner)
  update(t)
  assert.ok(before.equals(food))
  assert.deepEqual(opening,bites)
  owner.o.position.x+=.085
  update(t)
  assert.ok(Math.abs(food.x-before.x-.085)<1e-6)
  owner.o.position.x-=.085
  update(t+17)
  assert.ok(pellets.every(p=>!p.w)&&bites.every(n=>!n))
  update(t)
  assert.ok(before.sub(food).lengthSq()<1e-12)
  assert.deepEqual(opening,bites)
  return
 }
 assert.fail('No visible bite')
})
