import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {crabStops,section,stops,entrance} from '../src/annex-route.js'
import {crabFrame} from '../src/crab-window.js'
import {otterShot} from '../src/otter-cove.js'
import {shoreAnimal} from '../src/shore-cases.js'
import {CuttleHunt} from '../src/cuttle-hunt.js'

// Run the actual drag, resize and album handlers without starting WebGL.
const source=readFileSync(new URL('../src/ocean.js',import.meta.url),'utf8')
function handler(name){
 const start=source.indexOf(name)
 assert.ok(start>=0,name)
 return source.slice(start,source.indexOf('\n}',start)+2)
}
const code=['baseZoom','zoomLimit','resize','magnify','inRiverLens','travel','photoSubject','captureView','revisit']
 .map(id=>handler('function '+id+'(')).concat(handler('canvas.onpointermove=')).join('\n')
const noop=()=>{}
function reader(id,reduced,width,height){
 const aspect=width/height,fov=60+Math.max(0,1.18-aspect)*24
 const zoom=crabFrame(6,id==='crab-feed',aspect,fov,reduced).zoom
 const makeWing=view=>({view,x:stops[view][0],d:stops[view][1],lift:stops[view][5]})
 const env={
  otterShot,shoreAnimal,abs:Math.abs,t:0,
  camera:{aspect,fov,zoom,updateProjectionMatrix:noop},zoom,zoomGoal:zoom,
  innerWidth:width,innerHeight:height,resizeBuffer:noop,canvas:{},themes:{stop:noop},upper:{},
  fingers:new Map([[1,{x0:0,y0:0,x:0,y:0}]]),reduced,wing:makeWing(id),watch:null,
  min:Math.min,max:Math.max,clamp:(lo,hi,x)=>Math.max(lo,Math.min(x,hi)),section,
  isCrabShot:view=>Object.hasOwn(crabStops,view),isCloseView:view=>Object.hasOwn(crabStops,view),
  s:0,offset:0,yaw:0,pitch:0,tarYaw:0,tarPitch:0,branchYaw:0,stepInside:noop,
  riverViews:new Set(),brookViews:[],nearCase:noop,caseOverviews:new Set(),
  eastWing:[],byRoom:new Map(),annex:{targets:new Map(),cuttleHunt:new CuttleHunt()},streamViews:[],bayViews:[],spiralWindows:[],bloomWindows:[],
  dive:null,deepViews:{},portal:{},walk:noop,hints:noop,roomGate:{},$:()=>({textContent:''}),
  lightMode:{value:'day',onchange:noop},lighting:{value:{copy:noop}},targetLight:{},FilterLens:class{},
  feedingViews:[],whaleViews:[],sharkViews:[],whaleTitles:[],sharkTitles:[],intertidal:{targets:new Map()},
  captureFrame:({view})=>structuredClone(view),lookAtAnimal(view){env.wing=makeWing(view);env.zoomGoal=1}
 }
 runInNewContext(code,env)
 env.drag=x=>env.canvas.onpointermove({pointerId:1,clientX:x,clientY:0})
 return env
}

test('leaving the feeding follow view preserves its long lens through repeated drags and rotation',()=>{
 for(const reduced of [false,true]){
  const c=reader('crab-feed',reduced,1600,900)
  if(!reduced)assert.ok(c.camera.zoom>5)
  c.drag(3)
  assert.equal(c.wing.view,'crab-feed')
  c.drag(8)
  assert.equal(c.wing.view,'saved')
  assert.equal(c.wing.freeLens,true)
  assert.equal(c.zoomLimit(),16)
  c.resize()
  if(!reduced)assert.ok(c.camera.zoom>5)
  c.magnify(10/c.zoomGoal)
  c.zoom=c.camera.zoom=c.zoomGoal
  c.drag(19)
  c.innerWidth=390;c.innerHeight=844
  c.resize()
  assert.ok(Math.abs(c.camera.zoom-10)<1e-8)
  assert.equal(c.zoomGoal,c.camera.zoom)
  c.travel(.01,0)
  assert.equal(c.wing.view,null)
  assert.equal(c.zoomLimit(),5)
  assert.equal(c.zoomGoal,c.baseZoom())
 }
})

test('a cuttlefish photograph returns to the same slow-motion stroke and manual zoom',()=>{
 const c=reader('cuttle-strike',false,1280,720)
 c.isCloseView=id=>id==='cuttle-strike'
 c.nearCase=()=>shoreAnimal(c.wing.view)
 c.wing.freeLens=true
 c.camera.zoom=4.7
 const hunt=c.annex.cuttleHunt
 hunt.cue(8,true)
 c.t=8.91
 const point=hunt.sample(c.t).food.clone()
 const photo=c.captureView()
 assert.equal(photo.subject,'cuttle-strike')
 c.t=71
 hunt.cue(c.t,false)
 c.revisit(photo)
 assert.ok(hunt.sample(c.t).food.distanceTo(point)<1e-8)
 assert.equal(c.camera.zoom,4.7)
})

test('a cove photo restores the same bite and lens even after time has passed',()=>{
 for(const id of ['otter-close','otter-paws','otters']){
  const c=reader(id,false,1600,900)
  c.annex.otterClock={offset:-5.25}
  c.t=14.5
  c.wing.freeLens=true
  c.camera.zoom=id==='otter-paws'?8.2:1.7
  const photo=c.captureView()
  assert.equal(photo.subject,id==='otters'?null:id)
  assert.equal(photo.otterTime,9.25)
  c.t=237.5
  c.annex.otterClock.offset=0
  c.revisit(photo)
  assert.equal(c.annex.otterClock.offset+c.t,9.25)
  assert.equal(c.camera.zoom,photo.zoom)
  assert.equal(c.wing.view,photo.subject||'saved')
 }
})

test('the deep window keeps its manually framed view and the moment of the shrimp escape',()=>{
 const c=reader('crab-feed',false,1440,900)
 c.wing=null
 c.dive='lure-shrimp'
 Object.assign(c,{entrance,wreckStation:31,orca:{}})
 c.deepViews[c.dive]=[]
 c.observatory={visit:{offset:-4.25}}
 c.t=13
 c.camera.zoom=5.84
 c.yaw=.76
 const photo=c.captureView()
 assert.equal(photo.lureTime,8.75)
 c.dive=null
 c.t=211
 c.yaw=0
 c.revisit(photo)
 assert.equal(c.observatory.visit.offset+c.t,8.75)
 assert.equal(c.t,211)
 assert.equal(c.dive,'lure-shrimp')
 assert.equal(c.yaw,.76)
 assert.equal(c.camera.zoom,5.84)
})

test('an album revisit follows the same shark with the visitor’s chosen zoom',()=>{
 const c=reader('crab-feed',false,1600,900)
 const model={},sharks=[{model},{model},{model}]
 Object.assign(c,{
  wing:null,watch:{family:model,pan:{freeLens:true},specimen:sharks[1]},followStops:new Map([[model,'white']]),
  orca:{},dolphin:{},clown:{},tuna:{},marlin:{},pelagicModels:{white:model},pelagicGroups:{white:sharks},
  burrowViews:[],nestViews:[],studyModels:new Map(),riverViews:new Set()
 })
 c.zoom=c.camera.zoom=c.zoomGoal=4.1
 const shot=c.captureView()
 assert.equal(shot.subject,'white')
 assert.equal(shot.pelagicIndex,1)
 c.lookAtAnimal=(id,fromPhoto,specimen)=>{
  assert.equal(id,'white')
  c.watch={family:model,pan:{},specimen}
  c.zoomGoal=1
 }
 c.revisit(shot)
 assert.equal(c.watch.specimen,sharks[1])
 assert.equal(c.watch.pan.freeLens,true)
 assert.equal(c.camera.zoom,4.1)
})

test('a drag releases a tunnel animal without dropping its wide or telephoto framing',()=>{
 for(const zoom of [.54,4.8]){
  const c=reader('crab-feed',false,1600,900)
  c.wing=null
  c.watch={family:{},clear:true,specimen:{},pan:{}}
  c.camera.zoom=c.zoom=c.zoomGoal=zoom
  c.drag(3)
  assert.ok(c.watch.specimen)
  c.drag(9)
  assert.ok(!c.watch.specimen&&!c.watch.pan)
  c.drag(19)
  c.resize()
  assert.equal(c.zoomGoal,zoom)
  const photo=c.captureView()
  assert.equal(photo.subject,null)
  c.revisit(photo)
  c.drag(24)
  assert.equal(c.camera.zoom,zoom)
  assert.equal(c.baseZoom(),.54)
  assert.equal(c.zoomLimit(),5.18)
 }
})

test('a wide mobile spider crab portrait stays wide after a drag, photo and resize',()=>{
 const c=reader('spider-crab',false,390,844)
 const original=c.camera.zoom
 assert.ok(original<.63)
 c.drag(12)
 const photo=c.captureView()
 assert.equal(photo.subject,null)
 c.revisit(photo)
 c.innerWidth=1600;c.innerHeight=900
 c.resize()
 assert.equal(c.camera.zoom,original)
 assert.equal(c.baseZoom(),.36)
 assert.equal(c.zoomLimit(),16)
})

test('photos preserve manual zoom both before and after drag, including older detached shots',()=>{
 const c=reader('crab-feed',true,1600,900)
 c.magnify(11/c.zoomGoal)
 c.camera.zoom=c.zoom=c.zoomGoal
 const guided=c.captureView()
 assert.equal(guided.subject,'crab-feed')
 c.revisit(guided)
 assert.equal(c.wing.view,'crab-feed')
 assert.equal(c.wing.freeLens,true)
 assert.ok(Math.abs(c.camera.zoom-11)<1e-8)
 c.drag(9)
 const manual=c.captureView()
 c.revisit(manual)
 assert.equal(c.wing.view,'saved')
 assert.equal(c.zoomLimit(),16)
 delete manual.annexLens
 c.revisit(manual)
 assert.ok(Math.abs(c.camera.zoom-11)<1e-8)
})
