import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Vector3} from 'three'
import {freshwater} from '../src/freshwater.js'
import {brookLife} from '../src/brook-life.js'
import {koiPose,mealHold} from '../src/pond-motion.js'

test('individuals keep their own traits when the gallery pauses, seeks or reloads',()=>{
 function pond(){
  const life=freshwater(188)
  life.bind(Array.from({length:9},()=>({model:'koi',o:new Object3D(),length:.62})))
  return life
 }
 const pool=pond()
 const snapshot=p=>p.byModel.koi.map(a=>({...a.traits}))
 const traits=snapshot(pool)
 for(const key of ['curiosity','caution','activity','rest']){
  const values=traits.map(a=>a[key])
  assert.ok(values.every(v=>v>=0&&v<=1))
  assert.ok(Math.max(...values)-Math.min(...values)>.45)
 }
 for(const t of [0,.125,.125,340,0])pool.update(t,0,1)
 assert.deepEqual(snapshot(pool),traits)
 assert.deepEqual(snapshot(pond()),traits)
})

test('visitor interest changes the next koi excursion without missing the feeding spot',()=>{
 function trip(curiosity){
  const pool=freshwater(100)
  const o=new Object3D()
  pool.bind([{model:'koi',o,length:.62}])
  const a=pool.byModel.koi[0]
  a.traits.curiosity=curiosity
  a.pick=()=>.53
  pool.update(mealHold,0,1)
  koiPose(mealHold,o,0,a)
  const feed=o.position.clone()
  koiPose(mealHold+16,o,0,a)
  return {feed,bank:o.position}
 }
 const shy=trip(.05),curious=trip(.95)
 assert.ok(shy.feed.distanceTo(curious.feed)<1e-6)
 assert.ok(shy.bank.distanceTo(curious.bank)>.1)
})

// Pair the same route and the same dice rolls, varying one trait at a time.
function discus(traits){
 const pool=freshwater(219)
 const o=new Object3D()
 pool.bind([{model:'discus',o,length:.14,refuge:new Vector3(0,1.27,-.47)}])
 const a=pool.byModel.discus[0]
 Object.assign(a.traits,{curiosity:.95},traits)
 a.pick=()=>.53
 const step=(t,eye=0)=>{
  pool.update(t,eye,1)
  pool.shoal('discus',0,t,o.position,o.rotation)
 }
 step(0)
 return {a,step}
}

test('a curious discus inspects a visitor but can still startle more than its neighbour',()=>{
 assert.equal(discus({curiosity:.05}).a.action,'explore')
 const bold=discus({caution:.05}),shy=discus({caution:.95})
 for(const fish of [bold,shy]){
  assert.equal(fish.a.action,'inspect')
  fish.step(.125,.277)
 }
 assert.equal(shy.a.action,'shelter')
 assert.equal(bold.a.action,'inspect')
 assert.ok(shy.a.goal.z<bold.a.goal.z)
})

test('activity changes travel speed, rest changes time spent at a leaf within species limits',()=>{
 const slow=discus({activity:.05,rest:.05}),fast=discus({activity:.95,rest:.05})
 slow.step(.125)
 fast.step(.125)
 assert.ok(fast.a.speed>1.2*slow.a.speed)
 const long=discus({activity:.05,rest:.95})
 long.step(.125)
 for(const fish of [slow,long]){
  fish.a.pick=()=>.12
  fish.a.restAfter=fish.a.due=0
  fish.step(.25)
  assert.equal(fish.a.action,'hover')
  assert.ok(fish.a.due-.25>=6&&fish.a.due-.25<=15)
 }
 assert.ok(long.a.due>slow.a.due+3)
})

test('a passing visitor affects stream trout at different ranges without changing escape thrust',()=>{
 function pass(caution,eye){
  const pool=brookLife(741)
  const trout=pool.swimmer('amago',[.1,1.1,-1.26],.31)
  trout.traits.caution=caution
  pool.update(0,0,1)
  pool.update(.09,0,1)
  pool.update(.13,eye,1)
  return trout
 }
 const near=pass(.01,.67),shy=pass(.99,1.55)
 assert.notEqual(pass(.01,1.55).mode,'escape')
 assert.equal(near.mode,'escape')
 assert.equal(shy.mode,'escape')
 assert.equal(near.pace,shy.pace)
 assert.ok(shy.alarm>near.alarm)
})
