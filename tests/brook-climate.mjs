import test from 'node:test'
import assert from 'node:assert/strict'
import {brookClimate,seasons} from '../src/brook-climate.js'
import {brookLife} from '../src/brook-life.js'

test('forest palettes blend continuously, including a change mid-fade',()=>{
 const c=brookClimate()
 assert.equal(c.season,'summer')
 c.set('autumn',0)
 c.update(.8)
 const halfway=c.weights.clone()
 assert.deepEqual(halfway.toArray(),[0,.5,.5,0])
 c.set('winter',.8)
 assert.ok(c.weights.equals(halfway))
 for(let j=8;j<30;j++){
  c.update(j/10)
  const sum=c.weights.toArray().reduce((a,b)=>a+b)
  assert.ok(Math.abs(sum-1)<1e-8)
 }
 assert.equal(c.weights.w,1)
 for(const [i,key] of seasons.entries()){
  c.set(key,3,true)
  assert.equal(c.weights.getComponent(i),1)
 }
 c.set('unknown',5,true)
 assert.equal(c.season,'winter')
})

test('the menu can finish a transition without moving the simulation forward',()=>{
 let seconds=10
 const c=brookClimate(()=>seconds)
 c.set('winter',27)
 seconds+=2
 c.update(27)
 assert.equal(c.weights.w,1)
 assert.equal(c.phase(27),27)
 c.set('spring',27,true)
 assert.deepEqual(c.weights.toArray(),[1,0,0,0])
})

test('clouds lead the shower, sun returns before the bank dries, winter mutes rain',()=>{
 const c=brookClimate()
 c.seek(121,20)
 assert.ok(c.sky.x>0&&c.rain(121)===0)
 c.update(130)
 assert.equal(c.rain(130),1)
 c.set('winter',130,true)
 assert.equal(c.rain(130),0)
 assert.equal(c.sky.w,1)
 c.seek(130,47)
 assert.ok(c.sky.x===0&&c.sky.y===1&&c.sky.z>.9)
 for(const invalid of [undefined,NaN,86,-1])c.seek(130,invalid)
 assert.equal(c.phase(216),47)
 c.update(164)
 assert.equal(c.sky.z,0)
})

function shoal(c){
 const pool=brookLife(14401,c)
 for(let i=0;i<12;i++)if(![1,2].includes(i%6)){
  pool.swimmer('chub',[(i<6?1:-1)*(1.94+.446*(i%6)),1.483,-1.42+.224*(i%3)],
   .191+.018*Math.cos(i*2.48),6+Math.floor(i/6))
 }
 return pool
}
test('a surface rise needs an adult close enough to feed at different frame rates',()=>{
 for(const fps of [12,30,60,120]){
  const c=brookClimate(),pool=shoal(c)
  let caught=0
  for(let j=0;j<45*fps;j++){
   const t=j/fps
   c.update(t)
   pool.update(t)
   if(c.sky.w>.34)assert.equal(pool.mayfly.w,0)
   if(pool.sip.w===1&&pool.sip.z===0){
    assert.equal(pool.mayfly.w,0)
    assert.ok(pool.fish.some(a=>a.p.y>1.44&&Math.hypot(a.p.x-pool.sip.x,a.p.z-pool.sip.y)<.195))
    caught++
   }
  }
  assert.ok(caught>0)
 }
})
test('a bird splash interrupts a rise and snow keeps the pool quiet',()=>{
 const c=brookClimate(),pool=shoal(c)
 let t=0,a
 while(!a&&t<6){
  t+=.05
  pool.update(t)
  a=pool.fish.find(f=>f.mode==='rise')
 }
 assert.ok(a)
 const clocks=[{period:23,offset:3.71-t,splashes:new Map([[3.71,a.p.clone()]])},{period:29,offset:0}]
 pool.update(t+.09,0,4,clocks)
 pool.update(t+.18,0,4,clocks)
 assert.equal(a.mode,'escape')
 assert.equal(pool.sip.w,0)
 assert.equal(pool.mayfly.w,0)
 c.set('winter',t,true)
 for(let j=1;j<270;j++){
  pool.update(t+.18+j*.06)
  assert.equal(pool.mayfly.w,0)
 }
})
