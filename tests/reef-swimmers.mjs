import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3} from 'three'
import {contours} from '../src/reef-contours.js'
import {reefProfiles,reefIds} from '../src/reef-profiles.js'
import {reefSwimmer} from '../src/reef-swimmers.js'
import {stockReefWindows,schoolOrbit} from '../src/tunnel-schools.js'
import {advancePilot} from '../src/reef-behavior.js'
import {R,expansion,zoneIndex,insideGate} from '../src/course.js'
import {programs} from '../src/discovery.js'

test('the reef tour follows one live member of each group before moving to another species',()=>{
 const {shots}=programs.find(p=>p.id==='reef-colors')
 assert.equal(shots.length,12)
 assert.deepEqual(new Set(shots.map(s=>s.id)),new Set(reefIds))
 for(let i=0;i<shots.length;i+=2){
  assert.equal(shots[i].id,shots[i+1].id)
  assert.ok(!shots[i].followFish&&shots[i+1].followFish)
 }
})

function stock(seed){
 const groups=[]
 let state=seed
 const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)
 stockReefWindows((n,s0,x0,y0,speed,len,span,depth,height)=>{
  const members=Array.from({length:n},(_,i)=>{
   const u=2*(i+rnd())/n-1,theta=i*2.4,r=Math.sqrt(rnd()*(1-u*u))
   return {u:u*span,x:depth*r*Math.cos(theta),y:height*r*Math.sin(theta),phase:6.28*rnd(),len,beat:7}
  })
  const g={s0,x0,y0,speed,span,members}
  groups.push(g)
  return g
 },seed)
 return groups
}

test('reef fish have distinct silhouettes, complete fins and a bounded walk-by mesh',()=>{
 const heights=new Set()
 for(const id of reefIds){
  const far=reefSwimmer(id),near=reefSwimmer(id,true)
  assert.ok(far.index.count/3<=600&&near.index.count/3<=7600,id)
  assert.ok(near.index.count>far.index.count*9)
  for(const g of [near,far]){
   const {uv,position,normal}=g.attributes
   assert.equal(uv.count,position.count)
   for(const a of [uv,position,normal])assert.ok(a.array.every(Number.isFinite))
   const tag=new Set()
   for(let i=0;i<uv.count;i++)tag.add(Math.floor(uv.getX(i)))
   for(const key of [0,1,2,3,4,5])assert.ok(tag.has(key),id)
   assert.equal(tag.has(6),id==='banggai')
   for(const key of [7,8])assert.equal(tag.has(key),g===near)
   for(const key of [9,10])assert.equal(tag.has(key),id==='unicornfish')
   assert.ok(Math.abs(g.boundingBox.getSize(new Vector3()).x-1)<.015)
  }
  const size=near.boundingBox.getSize(new Vector3())
  heights.add(size.y.toFixed(3))
  assert.ok(size.distanceTo(far.boundingBox.getSize(new Vector3()))<.015)
  near.dispose()
  far.dispose()
 }
 assert.equal(heights.size,6)
})

test('the reef study and both sides of each portrait share the same eye and fin landmarks',()=>{
 const study=readFileSync(new URL('../docs/assets/reef-colors.webp',import.meta.url))
 assert.equal(study.toString('ascii',8,12),'WEBP')
 assert.ok(study.length<512*1024)
 // The contours are in source pixels. Resizing the atlas moves every marking.
 const size=study.toString('ascii',12,16)==='VP8X'
  ?[study.readUIntLE(24,3)+1,study.readUIntLE(27,3)+1]
  :[study.readUInt16LE(26),study.readUInt16LE(28)]
 assert.deepEqual(size,[1254,1254])
 for(const id of reefIds){
  const {bounds:[left,right,line],eye:[ex,ey],paddle:[px,py]}=contours[id]
  const g=reefSwimmer(id,true),{position,uv}=g.attributes
  const eyes=new Set(),roots=new Set(),tips=new Set()
  for(let i=0;i<uv.count;i++){
   const x=(left+right)/2-position.getX(i)*(right-left)
   const y=line-position.getY(i)*(right-left)
   const z=position.getZ(i),side=Math.sign(z),tag=Math.floor(uv.getX(i))
   assert.ok(x>0&&y>0&&x<size[0]&&y<size[1],id+' inside study')
   if(tag===7&&uv.getY(i)===0){
    assert.ok(Math.hypot(x-ex,y-ey)<.01,id+' eye centre')
    eyes.add(side)
   }
   if(tag===4&&Math.abs(x-px)<10&&Math.abs(y-py)<18)roots.add(side)
   if(tag===4&&Math.abs(z)>.14)tips.add(side)
  }
  for(const pair of [eyes,roots,tips])assert.deepEqual(pair,new Set([-1,1]),id)
  g.dispose()
 }
})

test('live guide groups and roaming groups share their model and occupy both sides across the five zones',()=>{
 const groups=stock(21)
 assert.equal(groups.length,23)
 assert.equal(new Set(groups.map(g=>zoneIndex(g.s0))).size,5)
 for(const id of reefIds){
  const local=groups.filter(g=>g.kind===id)
  assert.equal(local.filter(g=>g.showcase===id).length,1)
  assert.equal(new Set(local.map(g=>Math.sign(g.x0))).size,2)
  assert.ok(local.every(g=>g.pilot&&g.members.length===reefProfiles[id].count&&!insideGate(g.s0,1.9)))
  if(id==='foxface')for(const {members:[a,b]} of local){
   assert.ok(a.lag<b.lag&&a.cross<0&&b.cross>0&&a.lane*b.lane<0)
  }
 }
})

test('foraging, resting and turning leave room for the widened hall without snapping',()=>{
 const point=new Vector3(),next=new Vector3()
 const rests=new Set()
 for(const g of stock(68)){
  const a=g.pilot,world={station:g.s0,offset:Math.sign(g.x0),eye:g.y0}
  const positions=g.members.map(()=>new Vector3())
  let low=Infinity,high=-Infinity
  for(let tick=0;tick<=24*45;tick++){
   const t=tick/24
   advancePilot(a,t,world)
   if(a.action==='rest')rests.add(g.kind)
   low=Math.min(a.p.y,low)
   high=Math.max(a.p.y,high)
   for(const [i,f] of g.members.entries()){
    schoolOrbit(g,f,t,point)
    const s=R*Math.atan2(-point.z,R-point.x)
    const distance=Math.abs(R-Math.hypot(point.x-R,point.z))
    assert.ok(distance-expansion(s)>3.03,g.kind+' pane at '+s)
    if(tick)assert.ok(positions[i].distanceTo(point)<.044,g.kind)
    positions[i].copy(point)
    schoolOrbit(g,f,t+.016,next)
    assert.ok(next.distanceTo(point)<.019,g.kind)
   }
  }
  assert.ok(high-low>.26*a.profile.rise,g.kind)
 }
 assert.deepEqual(rests,new Set(reefIds))
})
