import test from 'node:test'
import assert from 'node:assert/strict'
import {areaName,advance,tour,section,nextStop,circuit,walkways as w,stops,extension as e} from '../src/annex-route.js'
import {bloom as b,bloomAnimals,bloomWindows,bloomNames} from '../src/bloom-route.js'

const {abs,hypot,PI,cos,sin}=Math
const mid=e+b.axis,near=mid-.716,far=mid+.716
const front=e+b.front+.57,back=e+b.back-.578,left=b.west+.61,right=b.east-.61
const radius=b.r+.59,cx=b.x,cd=b.d+e
const clearance=p=>hypot(p.x-cx,p.d-cd)
const move=(p,d,x)=>assert.equal(advance(p,0,d,x),false)
function close(a,b){
 if(abs(a-b)<1e-7)return
 assert.fail(`${a} vs ${b}`)
}
const passages=[[w.otterRight,left,1],[w.arcticLeft,right,-1]]

test('a continuous two-way walk from the otter room to the seal room, even along the door jambs',()=>{
 for(const d of [near,mid,far]){
  const p={x:w.otterLeft,d}
  const cuts=[[w.otterRight,8],[b.doorWest-.03,8],[b.doorWest+.03,9],
   [left,9],[cx,9],[right,9],[b.doorEast-.03,9],[b.doorEast+.03,5],[w.arcticLeft,5]]
  for(const sign of [1,-1]){
   for(const [x,room] of sign===1?cuts:cuts.slice().reverse()){
    move(p,0,x-p.x)
    close(p.x,x)
    close(p.d,d)
    assert.equal(section(p),room)
   }
   move(p,0,100*sign)
   close(p.x,sign===1?w.arcticRight:w.otterLeft)
   close(p.d,d)
  }
 }
})

test('neither side wall admits shortcuts and both narrow passages contain long diagonal strides',()=>{
 for(const [outer,inner,dir] of passages){
  for(const [edge,side] of [[near,-1],[far,1]]){
   const p={x:outer-dir*.5,d:edge+side*.002},q={x:inner+dir*.5,d:p.d}
   move(p,0,dir*30)
   close(p.x,outer)
   move(q,0,-dir*30)
   close(q.x,inner)
   move(p,-side*.004,dir*.002)
   move(p,side*8,(inner-outer)*.5)
   close(p.d,edge)
   close(p.x,(inner+outer)*.5)
   move(p,0,inner-p.x+dir*.25)
   close(p.x,inner+dir*.25)
   move(p,side*20,0)
   close(p.d,side===1?back:front)
  }
 }
})

test('radial approaches stop at a circular guard and oblique motion glides along either side',()=>{
 for(let i=0;i<64;i++){
  const a=i*PI/32,p={x:cx+2.72*cos(a),d:cd+2.72*sin(a)}
  move(p,-3*sin(a),-3*cos(a))
  close(p.x,cx+radius*cos(a))
  close(p.d,cd+radius*sin(a))
  move(p,.36*sin(a),.36*cos(a))
  close(clearance(p),radius+.36)
 }
 for(const side of [1,-1])for(const dir of [1,-1]){
  const p={x:cx-4*dir,d:cd+side*radius*.5}
  let contacts=0
  for(let i=0;i<180;i++){
   const x=p.x
   move(p,0,.054*dir)
   assert.ok((p.x-x)*dir>0)
   assert.ok(clearance(p)>=radius-1e-8)
   if(clearance(p)<radius+1e-8)contacts++
  }
  assert.ok(contacts>20)
  assert.ok((p.x-cx)*dir>3)
  assert.ok((p.d-cd)*side>radius-.003)
 }
})

test('all seven shortcuts are walkable and both views of each species show its tank name',()=>{
 for(const name of ['jelly-gallery',...bloomWindows,...bloomAnimals]){
  const [x,d]=stops[name],p={x,d}
  move(p,0,0)
  close(p.x,x)
  close(p.d,d)
  assert.equal(section(p),9)
  const i=Math.max(bloomAnimals.indexOf(name),bloomWindows.indexOf(name))
  assert.equal(areaName(p),i===-1?'해파리 회랑':bloomNames[i])
 }
})

// Exercise real navigation, including the handover from the first target
// selected by nextStop to the following segments of the tour.
function step(p,i){
 const {x,d}=p,dt=i%2?.046:1/60
 assert.ok(Number.isFinite(tour(p,dt)))
 close(hypot(p.x-x,p.d-d),1.22*dt)
 assert.ok(clearance(p)>=radius-1e-8)
}
function join(x,d){
 const p={x,d,next:nextStop({x,d})}
 const [tx,td]=circuit[p.next],q={x,d}
 move(q,td-d,tx-x)
 close(q.x,tx)
 close(q.d,td)
 let count=0
 for(let i=0;i<450&&count<3;i++){
  const previous=p.next
  step(p,i)
  if(previous!==p.next)count++
 }
 assert.equal(count,3,`stalled at ${x}, ${d}`)
}

test('nextStop can rejoin from either cheek of each doorway, hall corners and the entire cylinder',()=>{
 for(const [outer,inner,dir] of passages){
  for(const x of [outer-dir*.002,outer,(outer+inner)/2,inner,inner+dir*.002]){
   for(const d of [near,near+.002,mid,far-.002,far])join(x,d)
   if(x!==(outer+inner)/2)for(const d of [near-.002,far+.002])join(x,d)
  }
 }
 for(const x of [left,b.left,cx,b.right,right])for(const d of [front,back])join(x,d)
 for(const r of [radius,radius+.003])for(let i=0;i<72;i++){
  const a=i*PI/36
  join(cx+r*cos(a),cd+r*sin(a))
 }
})

test('one full tour enters from the west, circles once, exits east and returns via the main hall',()=>{
 const p={x:w.otterRight-.13,d:mid}
 p.next=nextStop(p)
 const visits=new Set(),rooms=[section(p)]
 let sweep=0
 for(let i=0;i<18500&&visits.size<circuit.length;i++){
  const x=p.x-cx,d=p.d-cd
  step(p,i)
  visits.add(p.next)
  const room=section(p)
  if(room!==rooms.at(-1))rooms.push(room)
  if(clearance(p)<3.05){
   const u=p.x-cx,v=p.d-cd
   sweep+=Math.atan2(x*v-d*u,x*u+d*v)
  }
 }
 assert.equal(visits.size,circuit.length)
 assert.deepEqual(rooms,[8,9,10,12,10,11,13,14,16,17,19,17,16,14,13,11,10,9,5,4,3,2,7,8])
 // Include the entry/exit arcs, excluding distant crossings of the same axis.
 assert.ok(sweep>1.8*PI&&sweep<2.6*PI,`angular sweep ${sweep}`)
})
