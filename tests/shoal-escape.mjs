import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {Vector3} from 'three'
import {R,expansion,floorY} from '../src/course.js'
import {selectSchool,schoolOrbit} from '../src/tunnel-schools.js'
import {advancePilot} from '../src/reef-behavior.js'
import {sharkField,splitShoal} from '../src/shoal-escape.js'

const clamp=(a,b,x)=>Math.max(a,Math.min(b,x))
const forward=new Vector3(1,0,0)
const fieldFor=len=>sharkField(len,clamp(1.45,3.8,.39*len+.58))

test('a cruising shark parts the school before contact and leaves a longer taper behind it',()=>{
 for(const len of [1.7,3.4,4.8,16]){
  const field=fieldFor(len)
  const at=(along,phase=0)=>{
   const offset=new Vector3(along,0,0)
   return splitShoal(field,forward,offset,{phase})?offset.z:0
  }
  assert.equal(at(field.reach),0)
  assert.ok(at(field.nose+1)<-.7)
  assert.ok(at(0,Math.PI)-at(0)>1.8*field.radius)
  assert.ok(Math.abs(at(-field.tail-1.5))>Math.abs(at(field.nose+1.5)))
  let previous=0
  for(let i=0;i<=360;i++){
   const x=field.reach*(1-i/180),z=at(x)
   assert.ok((x>=0?z-previous:previous-z)<1e-10)
   assert.ok(Math.abs(z-previous)<.15)
   previous=z
  }
  assert.equal(previous,0)
 }
})

test('escape remains transverse on dives and is stable when replaying a heading sample',()=>{
 const field=fieldFor(4.8),fish={phase:1.23}
 for(const axis of [new Vector3(3,-2,4).normalize(),new Vector3(0,1,0)]){
  const route=axis.clone().multiplyScalar(2).add(new Vector3(.13,.1,.3))
  const p=route.clone(),q=route.clone()
  assert.ok(splitShoal(field,axis,p,fish))
  assert.ok(Math.abs(p.dot(axis))<1e-9)
  assert.ok(p.length()>1)
  splitShoal(field,axis,route.clone().addScaledVector(axis,.2),fish)
  splitShoal(field,axis,q,fish)
  assert.deepEqual(p,q)
  const far=new Vector3(field.reach+2,0,0),before=far.clone()
  assert.equal(splitShoal(field,axis,far,fish),false)
  assert.deepEqual(far,before)
 }
})

// Exercise the same obstacle and glass checks as the renderer, without WebGL.
const source=readFileSync(new URL('../src/ocean.js',import.meta.url),'utf8')
function approach(shark){
 const makeRoom=source.slice(source.indexOf('function makeRoom('),source.indexOf('function schoolTime('))
 const keep=source.slice(source.indexOf('function keepOutside('),source.indexOf('function scatter('))
 const eased=(a,b,x)=>{const t=clamp(0,1,(x-a)/(b-a));return t*t*(3-2*t)}
 const {abs,min,max,sqrt,cos,sin}=Math
 return runInNewContext(makeRoom+keep+'\nmakeRoom',{
  R,expansion,floorY,eased,abs,min,max,sqrt,cos,sin,clamp,splitShoal,
  delta:new Vector3(),localObstacles:[shark]
 })
}

test('observation schools and autonomous shoals open both flanks, then recover their original routes',()=>{
 const warning=fieldFor(4.8),o={position:new Vector3(),scale:{x:4.8}}
 const axis=new Vector3(),shark={o,warning,axis,predator:true,radius:warning.radius,lead:0}
 const steer=approach(shark)
 for(const kind of ['mackerel','sardine']){
  const g={phase:.3,members:Array.from({length:40},(_,i)=>({
   u:(i-20)*.07,x:.42*Math.sin(i),y:.4*Math.cos(i),phase:i*2.399,
   angle:i*2.4,radius:.74,len:.28,gold:1,beat:7
  }))}
  selectSchool(g,kind,40,true,735)
  if(g.pilot)advancePilot(g.pilot,.25)
  const routes=g.members.map(f=>schoolOrbit(g,f,.25,new Vector3()))
  const centre=routes.reduce((p,q)=>p.add(q),new Vector3()).divideScalar(routes.length)
  axis.set(Math.cos(g.s0/R),0,-Math.sin(g.s0/R))
  const side=new Vector3(axis.z,0,-axis.x)
  o.position.copy(centre)
  const spread=g.members.map((f,i)=>{
   const p=routes[i].clone()
   steer(g,f,p)
   assert.ok(p.y<=8.62)
   return p.sub(routes[i]).dot(side)
  })
  assert.ok(spread.filter(d=>d>.5).length>=6,kind)
  assert.ok(spread.filter(d=>d<-.5).length>=6,kind)
  o.position.addScaledVector(axis,warning.reach+6)
  for(const [i,f] of g.members.entries()){
   const p=routes[i].clone()
   steer(g,f,p)
   assert.deepEqual(p,routes[i])
  }
 }
})

test('a split stays outside the glass and below the surface',()=>{
 const warning=fieldFor(16),o={position:new Vector3(),scale:{x:16}}
 const steer=approach({o,axis:new Vector3(0,0,-1),predator:true,radius:warning.radius,warning})
 const p=new Vector3(5.1,2,0)
 o.position.copy(p)
 steer({},{phase:0},p)
 assert.ok(p.x>=3.07+expansion(0))
 p.set(7,8,0)
 o.position.copy(p)
 steer({},{phase:Math.PI/2},p)
 assert.equal(p.y,8.62)
})

test('the bite target and scripted bait ball retain their original clearance',()=>{
 const warning=fieldFor(4.8),o={position:new Vector3(8,4,1),scale:{x:4.8}}
 const obstacle={o,axis:forward,predator:true,radius:warning.radius,lead:0,warning}
 const before=approach({...obstacle,warning:null}),after=approach(obstacle)
 for(const [g,f] of [[{}, {phase:1.2,chase:{}}],[{pod:true},{phase:.4}]]){
  const a=o.position.clone().add(new Vector3(.7,.2,.4)),b=a.clone()
  before(g,f,a)
  after(g,f,b)
  assert.deepEqual(a,b)
 }
})
