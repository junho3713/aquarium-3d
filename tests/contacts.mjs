import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {Seabed,SwimSpace,smallBody} from '../src/swim-space.js'

const center=new Vector3(50,3,1)
function water(bed={columns:[]}){
  const sea=new SwimSpace(bed,50,.96,2.735,8.75)
  sea.begin(0)
  sea.begin(1/60)
  return sea
}
// Isolate a single sphere with an exactly representable radius.
function swimmer(r=.125){
  const fish=smallBody(.5)
  fish.balls.length=1
  fish.balls[0].r=r
  return fish
}
function obstacle(sea,dx,vx){
  const fish=swimmer(),ball=fish.balls[0]
  ball.articulated=vx!==undefined
  ball.vx=vx??0
  sea.reserve(fish,new Vector3(50+dx,3,1))
  return fish
}

test('column sides, rounded caps and excluded terrain keep their distinct vertical distances',()=>{
  const bed=new Seabed(-4,50)
  bed.column(50,1,2,4,.375)
  const sea=water(bed),fish=swimmer()
  for(const y of [1.625,2,3,4,4.375]){
    const p=new Vector3(50.25,y,1)
    const dy=y-Math.min(4,Math.max(2,y))
    const d=Math.sqrt(.25**2+dy**2)
    assert.equal(sea.contact(fish,p,null),.5-d)
    assert.deepEqual(sea.push,new Vector3(.25/d,dy/d,0))
    assert.equal(sea.contact(fish,p,bed),0)
  }
  assert.equal(sea.contact(fish,new Vector3(50,4.5,1),null),0)
})

test('an approaching fin warns before contact, unless its owner is excluded',()=>{
  const sea=water(),fish=swimmer()
  const fin=obstacle(sea,-.4375,1.5)
  assert.equal(sea.contact(fish,center,null,.0625),0)
  assert.ok(fish.wake.x>0)
  assert.equal(sea.contact(fish,center,fin,.0625),0)
  assert.equal(fish.wake.lengthSq(),0)
  const nearer=obstacle(sea,.0625,-2)
  assert.equal(sea.contact(fish,center,null,.0625),.25)
  assert.ok(fish.wake.x<0)
  assert.equal(sea.contact(fish,center,nearer,.0625),0)
  assert.ok(fish.wake.x>0)
  assert.equal(sea.escape.lengthSq(),0)
  assert.equal(sea.contact(fish,center,nearer),0)
})

test('equal penetrations retain the first normal, excluding one leaves the other',()=>{
  const sea=water(),fish=swimmer()
  const left=obstacle(sea,-.1875)
  obstacle(sea,.1875)
  assert.equal(sea.contact(fish,center,null),.0625)
  assert.equal(sea.push.x,1)
  assert.equal(sea.contact(fish,center,left),.0625)
  assert.equal(sea.push.x,-1)
})

test('fin warnings and column clearance are independent in a shared cell',()=>{
  const bed=new Seabed(-4,50)
  bed.column(50,1.25,2,4,.125)
  const sea=water(bed),fish=swimmer()
  const fin=obstacle(sea,-.4375,1.5)
  assert.equal(sea.contact(fish,center,null,.0625),.0625)
  assert.deepEqual(sea.push,new Vector3(0,0,-1))
  assert.ok(fish.wake.x>0)
  assert.equal(sea.contact(fish,center,fin,.0625),.0625)
  assert.equal(fish.wake.lengthSq(),0)
  assert.equal(sea.contact(fish,center,bed,.0625),0)
  assert.ok(fish.wake.x>0)
})

test('soft pressure preserves the contributions on either side of a cell boundary',()=>{
  const sea=water(),fish=swimmer(.25)
  // The .375 m search radius covers two cells. The left sphere appears
  // in both of them and the right one only in the second.
  obstacle(sea,-.4375)
  obstacle(sea,.453125)
  assert.equal(sea.contact(fish,center,null,.125),.0625)
  const left=2*.0625**2,right=.046875**2
  assert.deepEqual(sea.escape,new Vector3(left-right,0,0))
  const u=((left-right)/(left+right)-.76)/(.18-.76)
  const squeeze=u*u*(3-2*u)
  assert.equal(sea.push.x,1+(left-right)*(2.15*squeeze/(left-right)))
})
