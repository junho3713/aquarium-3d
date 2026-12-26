import test from 'node:test'
import assert from 'node:assert/strict'
import {advance,areaName,circuit,extension,nextStop,section,stops,tour} from '../src/annex-route.js'
import {eastEnd,eastStart,span} from '../src/east-route.js'
import {bay,stream} from '../src/meadow-route.js'
import {bloom} from '../src/bloom-route.js'
import {spiral,spiralAnimals,spiralWindows} from '../src/spiral-route.js'

const {abs,hypot,atan2}=Math
const entrance=extension+bloom.back,exit=entrance-.578
const inner=extension+spiral.front+.59,back=extension+spiral.back-.609
const left=spiral.left+.61,right=spiral.right-.61,half=spiral.half-.59
const mid=(inner+exit)/2
const names=['앵무조개 수조','암모나이트 수조']
const move=(p,d,x=0)=>assert.equal(advance(p,0,d,x),false)
const close=(a,b)=>assert.ok(abs(a-b)<1e-7,`${a} vs ${b}`)

test('the six shortcuts land in room 10 and identify the correct display',()=>{
 for(const id of ['spirals','chambers',...spiralAnimals,...spiralWindows]){
  const [x,d]=stops[id],p={x,d}
  move(p,0)
  close(p.x,x);close(p.d,d)
  assert.equal(section(p),10)
  const index=Math.max(spiralAnimals.indexOf(id),spiralWindows.indexOf(id))
  assert.equal(areaName(p),index<0?'껍데기 단면':names[index])
  if(index>=0)close(x,spiral.windows[index])
  move(p,30)
  close(p.d,back)
  move(p,0,-30);close(p.x,left)
  move(p,0,30);close(p.x,right)
  move(p,-30);close(p.d,inner)
 }
})

test('both passages are continuous at both exact jamb limits, in both directions',()=>{
 for(const [i,axis] of spiral.doors.entries())for(const x of [axis-half,axis,axis+half]){
  const p={x,d:exit-.39}
  const waypoints=[exit-.39,entrance-.01,entrance+.01,mid,inner+.29]
  for(const d of [...waypoints,...waypoints.reverse()]){
   move(p,d-p.d)
   close(p.x,x);close(p.d,d)
   assert.equal(section(p),d<entrance?9:10)
   if(d>entrance)assert.equal(areaName(p),d<inner?'나선의 바다 통로':names[i])
  }
 }
})

test('a long oblique stride clears the doors and wall contact slides along each jamb',()=>{
 for(const axis of spiral.doors)for(const side of [-1,1])for(const sign of [-1,1]){
  const start=sign>0?exit:inner,end=sign>0?inner:exit
  const p={x:axis-side*.45,d:start-sign*.34}
  const dx=side*.9,dd=end+sign*.34-p.d
  assert.equal(advance(p,atan2(-dx,dd),hypot(dx,dd),0),false)
  close(p.x,axis+side*.45);close(p.d,end+sign*.34)

  // Stop just outside the clear span, then slide into it and press
  // sideways until the wall of the passage catches the stride.
  const q={x:axis+side*(half+.01),d:start-sign*.19}
  move(q,sign*12);close(q.d,start)
  move(q,sign*.32,-.03*side)
  assert.ok(sign*(q.d-start)>.13)
  move(q,mid-q.d,side*4)
  close(q.d,mid);close(q.x,axis+side*half)
  move(q,0,-side*20)
  close(q.d,mid);close(q.x,axis-side*half)
  move(q,end-q.d+sign*.23)
  close(q.d,end+sign*.23);close(q.x,axis-side*half)
 }
})

function stride(p,step){
 const {x,d}=p,dt=[1/60,.046,.028,1/120][step%4]
 assert.ok(Number.isFinite(tour(p,dt)))
 close(hypot(p.x-x,p.d-d),dt*1.22)
 if(p.d>exit&&p.d<inner)assert.ok(spiral.doors.some(axis=>abs(p.x-axis)<half+1e-7))
 if(p.d>=inner){
  if(p.x<=stream.right-.61)assert.ok(p.d>=extension+stream.front+.61&&p.d<=extension+stream.glass-.62&&p.x>=stream.left+.61)
  else if(p.x<left)assert.ok(abs(p.d-extension-stream.axis)<=stream.half-.6+1e-7)
  else if(p.x<=right)assert.ok(p.d<=back)
  else if(p.x<bay.left+.61)assert.ok(abs(p.d-extension-bay.axis)<=bay.half-.6+1e-7)
  else {
   assert.ok(p.d>=extension+bay.front+.61&&p.d<=extension+bay.glass-.62&&p.x<=eastEnd-.61)
   const post=eastStart+Math.round((p.x-eastStart)/span)*span
   if(p.x>bay.right-.61&&(p.x<eastStart||abs(p.x-post)<.61))assert.ok(abs(p.d-extension-bay.axis)<=bay.half-.6+1e-7)
  }
 }
 if(p.d<=exit)assert.ok(hypot(p.x-bloom.x,p.d-extension-bloom.d)>=bloom.r+.59-1e-7)
}

function join(x,d){
 const p={x,d,next:nextStop({x,d})}
 const [tx,td]=circuit[p.next],probe={x,d}
 move(probe,td-d,tx-x)
 close(probe.x,tx);close(probe.d,td)
 let count=0
 for(let i=0;i<710&&count<4;i++){
  const last=p.next
  stride(p,i)
  if(p.next!==last)count++
 }
 assert.equal(count,4,`tour stalled at ${x}, ${d}`)
}

test('automatic walking can rejoin from corners, either side of all eight jambs and the middle of each passage',()=>{
 for(const x of [stream.left+.61,stream.x,stream.right-.61])for(const d of [stream.front+.61,stream.glass-.62])join(x,d+extension)
 for(const x of [left,...spiral.windows,spiral.centre,right])for(const d of [inner,back])join(x,d)
 for(const axis of spiral.doors)for(const side of [-1,1]){
  for(const [limit,sign] of [[exit,1],[inner,-1]]){
   for(const d of [limit,limit-.002*sign])join(axis+side*(half+.002),d)
   for(const d of [limit,limit+.002*sign,mid])for(const edge of [half-.002,half])join(axis+side*edge,d)
  }
 }
})

test('the guided visit enters from the west, reaches both windows, and returns east to the jelly gallery',()=>{
 const [west,east]=spiral.doors,p={x:west,d:exit-.13}
 p.next=nextStop(p)
 const rooms=[section(p)],labels=new Set(),seen=new Set()
 for(let i=0;i<11000;i++){
  stride(p,i)
  const id=section(p)
  if(id!==rooms.at(-1)){
   rooms.push(id)
   if(id>=11||rooms.at(-2)>=11)assert.ok(abs(p.d-extension-bay.axis)<=bay.half-.6)
   else assert.ok(abs(p.x-(id===10?west:east))<half)
  }
  if(id===10){
   labels.add(areaName(p))
   for(const name of spiralAnimals){
    const [x,d]=stops[name]
    if(hypot(x-p.x,d-p.d)<1.6)seen.add(name)
   }
  }
  if(rooms.length===17&&p.d<exit-.3)break
 }
 assert.deepEqual(rooms,[9,10,12,10,11,13,14,16,17,19,17,16,14,13,11,10,9])
 assert.ok(p.d<exit-.3)
 assert.deepEqual([...seen],spiralAnimals)
 assert.deepEqual(labels,new Set(['나선의 바다 통로','껍데기 단면',...names]))
})
