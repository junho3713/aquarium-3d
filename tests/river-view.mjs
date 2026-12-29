import test from 'node:test'
import assert from 'node:assert/strict'
import {riverView} from '../src/river-view.js'
import {gulpAt,riverBreaths,riverCenter,riverPass,riverPeriod,silverAge,silverFocus,silverSlots} from '../src/pirarucu.js'
import {SilverHunt,nextFeedingFish} from '../src/silver-hunt.js'

const species=[['pirarucu',riverBreaths.map(b=>b.slot)],['arowana',silverSlots]]

test('picking a fish or reopening its portrait keeps the individual and the aquarium time',()=>{
 for(const [model,slots] of species)for(const slot of slots){
  const time=677.36
  for(const flags of [{},{still:true},{direct:true},{direct:true,fromPhoto:true}]){
   assert.deepEqual(riverView(model,time,{slot,...flags}),{slot,time})
  }
 }
 // The second giant is breathing at the far end while the first is submerged.
 const {time,slot}=riverView('pirarucu',677.36,{slot:3})
 assert.equal(riverPass(time,slot)[3],1)
 assert.equal(riverPass(time,0)[3],0)
 assert.ok(Math.abs(riverPass(time,slot)[0]-riverPass(time,0)[0])>10)
})

test('old photos and invalid cross-species IDs fall back without cueing a new event',()=>{
 for(const time of [-89,0,17.38,151.53]){
  const photo={direct:true,fromPhoto:true}
  assert.deepEqual(riverView('pirarucu',time,photo),{slot:0,time})
  assert.deepEqual(riverView('pirarucu',time,{...photo,slot:2}),{slot:0,time})
  assert.deepEqual(riverView('arowana',time,{...photo,slot:3}),{slot:silverFocus(time),time})
 }
})

test('switching lenses in the live forest chooses the next event without seeking',()=>{
 for(let visit=-30;visit<=30;visit++){
  for(const {slot,advance} of riverBreaths){
   const at=gulpAt-advance+visit*riverPeriod
   for(const time of [at-11,at-.025,at]){
    assert.deepEqual(riverView('pirarucu',time),{slot,time})
    assert.deepEqual(riverView('arowana',time),{slot:nextFeedingFish(time),time})
   }
   assert.notEqual(riverView('pirarucu',at+.7).slot,slot)
  }
 }
})

test('a stationary lens already at the tank chooses the fish nearest the pane now',()=>{
 const life={large:Array.from({length:6},(_,i)=>({side:.3*Math.cos(i),lag:.53*Math.sin(i)}))}
 for(const [model,slots] of species)for(let time=-9;time<90;time+=.739){
  const pick=riverView(model,time,{still:true,life})
  assert.equal(pick.time,time)
  const front=Math.max(...slots.map(id=>riverCenter(time,id,life)[2]))
  assert.equal(riverCenter(time,pick.slot,life)[2],front)
 }
})

test('arrivals cue a real strike or breath with a short lead or the exact still frame',()=>{
 const hunt=new SilverHunt()
 for(const [model,slots] of species)for(const still of [true,false]){
  const seen=new Set()
  for(let t=-420;t<600;t+=1.731){
   const {time,slot}=riverView(model,t,{direct:true,still})
   seen.add(slot)
   assert.ok(time>=t-1e-9&&time<t+riverPeriod)
   const at=time+(still?0:model==='arowana'?4.2:2.48)
   if(model==='arowana'){
    assert.ok(Math.abs(silverAge(at,slot))<1e-9)
    hunt.sample(at)
    assert.equal(hunt.slot,slot)
    assert.equal(hunt.mass,1)
    assert.ok(hunt.prey.distanceTo(hunt.lip)<1e-8)
   }else{
    assert.equal(riverPass(at,slot)[3],1)
    assert.ok(riverPass(at,slot)[1]>2.46)
   }
  }
  assert.deepEqual(seen,new Set(slots))
 }
})
