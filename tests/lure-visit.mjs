import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {esca} from '../src/angler.js'
import {LureVisit,visitPeriod,lureZoom,lureView,approachCue,hoverCue} from '../src/lure-visit.js'
import {deepViews,nextDeepView} from '../src/deep-sea.js'
import {findAnimals} from '../src/animal-index.js'

const {abs,sin,cos,max}=Math

test('both animals, the halo and the light on the shell agree after an arbitrary seek',()=>{
 const visit=new LureVisit(),a=new T.Object3D(),b=new T.Object3D()
 const anchor=new T.Vector3(),reflected=new T.Vector3()
 for(const time of [approachCue,hoverCue,8.73,9.38,-3.64,16.47]){
  visit.offset=0
  visit.animate(time,a,b)
  const expected=b.position.clone(),kick=visit.kick.value
  visit.animate(242.4,a,b)
  visit.offset=time-437
  visit.animate(437,a,b)
  assert.ok(expected.distanceTo(b.position)<1e-10)
  assert.ok(abs(visit.kick.value-kick)<1e-10)
  anchor.fromArray(esca).add(visit.bulb.value).applyQuaternion(a.quaternion).add(a.position)
  reflected.copy(visit.lampLocal.value).applyQuaternion(b.quaternion).add(b.position)
  assert.ok(anchor.distanceTo(visit.lamp)<1e-10&&reflected.distanceTo(visit.lamp)<1e-10)
 }
})

test('a steady approach, two quick tail flicks and no jump at the loop boundary',()=>{
 const visit=new LureVisit(),a=new T.Object3D(),b=new T.Object3D()
 const prev=new T.Vector3(),tip=new T.Vector3()
 let count=0,last=0
 for(let i=-1;i<visitPeriod*30*48;i++){
  const t=i/30,u=t-visitPeriod*Math.floor(t/visitPeriod)
  visit.animate(t,a,b)
  const kick=visit.kick.value
  if(kick>.5&&last<=.5)count++
  last=kick
  if(i>=0)assert.ok(prev.distanceTo(b.position)*30<(u<8.46?.23:1.51))
  prev.copy(b.position)
  assert.ok(visit.lamp.distanceTo(b.position)>.22)
  // Reconstruct both moving pairs of antenna tips near the esca.
  for(const side of [-1,1])for(const high of [0,1]){
   const wave=2.93*t+.74*side+1.61*high-2.38
   const reach=1-.32*high
   tip.set(high?.148:.212,(high?.052:-.003)+reach*(.013*sin(wave)-.012*kick),
    (high?.031:.086)*side+reach*(.018*cos(wave*.73+side)-.017*side*kick))
   assert.ok(tip.distanceTo(visit.lampLocal.value)>.036)
  }
 }
 assert.equal(count,96)
})

test('the new stop frames the eye, bulb and approaching shrimp in landscape and portrait',()=>{
 assert.equal(nextDeepView('angler'),'lure-shrimp')
 assert.equal(nextDeepView('lure-shrimp'),'isopod')
 assert.equal(findAnimals('심해 새우',6)[0].id,'angler')
 assert.deepEqual(deepViews['lure-shrimp'],lureView)
 const visit=new LureVisit(),a=new T.Object3D(),b=new T.Object3D(),p=new T.Vector3()
 for(const aspect of [390/844,4/3,16/9]){
  const camera=new T.PerspectiveCamera(60+24*max(0,1.18-aspect),aspect,.035,85)
  camera.lookAt(lureView[0],lureView[1],lureView[2])
  camera.zoom=lureZoom(aspect,camera.fov)
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld()
  function visible(v){
   p.copy(v).project(camera)
   assert.ok(max(abs(p.x),abs(p.y))<.942&&abs(p.z)<1)
  }
  for(let i=0;i<5400;i++){
   const t=i/10,u=t-visitPeriod*Math.floor(t/visitPeriod)
   visit.animate(t,a,b)
   visible(visit.lamp)
   visible(p.set(.225,.208,.186).applyQuaternion(a.quaternion).add(a.position))
   if(u>=6.15&&u<=8.59){
    visible(b.position)
    visible(p.set(-.119,-.03,0).applyQuaternion(b.quaternion).add(b.position))
   }
  }
 }
})
