import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {reefPilot,advancePilot,joinPilot,pilotPoint} from '../src/reef-behavior.js'

function extremes(trait,kind='emperor'){
 const group=Array.from({length:128},(_,i)=>reefPilot(kind,42,-5.8,2,137*i))
 group.sort((a,b)=>a.traits[trait]-b.traits[trait])
 return [group[0],group.at(-1)]
}

// Give two residents the same stimulus and the same decision draw.
function decide(a,world,draw=.7){
 a.pick=()=>draw
 a.phase=0
 a.due=0
 advancePilot(a,1/24,world)
}

test('curiosity changes pane visits and caution changes the first response to a distant shark',()=>{
 const [reserved,curious]=extremes('curiosity')
 for(const fish of [reserved,curious])decide(fish,{station:42,offset:-1.6,eye:1.63})
 assert.notEqual(reserved.action,'inspect')
 assert.equal(curious.action,'inspect')
 const [bold,wary]=extremes('caution')
 for(const fish of [bold,wary]){
  const position=pilotPoint(fish,1/24,new Vector3())
  position.y+=3.39
  const o={visible:true,scale:{x:5},position}
  decide(fish,{obstacles:[{o,predator:true,axis:new Vector3(0,0,1),radius:2}]})
 }
 assert.notEqual(bold.action,'flee')
 assert.equal(wary.action,'flee')
})

test('active residents cover water faster, lingering ones rest longer and sardines glide instead',()=>{
 const [slow,active]=extremes('activity')
 for(const fish of [slow,active])decide(fish)
 assert.ok(active.pace>slow.pace)
 const [brief,long]=extremes('rest')
 for(const fish of [brief,long]){
  fish.nextRest=0
  decide(fish)
  assert.equal(fish.action,'rest')
 }
 assert.ok(long.due>brief.due)
 assert.ok(long.nextRest-long.due<brief.nextRest-brief.due)
 const [runner,glider]=extremes('rest','sardine')
 for(const fish of [runner,glider])decide(fish,undefined,.25)
 assert.equal(runner.action,'cruise')
 assert.equal(glider.action,'glide')
 assert.ok(glider.pace>0&&glider.pace<runner.pace)
})

test('schoolmates of the same rank have distinct, repeatable rhythms across seeks',()=>{
 function create(kind,seed){
  const members=Array.from({length:8},()=>({phase:1,u:0,x:0,y:0,beat:7}))
  const g={kind,s0:42,x0:-5.8,y0:2,members}
  joinPilot(g,seed)
  return g
 }
 for(const kind of ['anthias','damsel','mackerel','bannerfish','eel-catfish','sardine']){
  const g=create(kind,731)
  const {members,pilot}=g
  assert.equal(new Set(members.map(f=>f.beat)).size,members.length)
  assert.notDeepEqual(members,create(kind,732).members)
  if(pilot){
   assert.ok(members.every(f=>f.lag>0&&f.lag<2.5))
   assert.equal(new Set(members.map(f=>f.pace)).size,members.length)
   const start=pilot.traits
   advancePilot(pilot,.3)
   advancePilot(pilot,0)
   assert.equal(pilot.traits,start)
  }
  assert.deepEqual(members,create(kind,731).members)
 }
})
