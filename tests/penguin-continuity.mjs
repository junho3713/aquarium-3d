import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {diveAt,divePeriod,splashAt,level} from '../src/penguin-path.js'
import {swimmerAt,polarFrame} from '../src/penguin-window.js'

// A velocity discontinuity can pass all per-frame displacement limits.
// Its measured acceleration grows with the sample rate, unlike a smooth turn.
for(const hz of [60,120])test('swimming and tracking remain smooth across turns at '+hz+' Hz',()=>{
 const pt=new Vector3(),dir=new Vector3(),last=new Vector3(),v=new Vector3(),oldV=new Vector3()
 const frame={}
 let z=0,zoom=0,vz=0,zoomRate=0
 let swimPeak=0,slidePeak=0,zoomPeak=0,maxZoom=0
 for(let i=0;i<=160*hz;i++){
  const t=i/hz
  swimmerAt(t,0,pt,dir)
  polarFrame(t,true,16/9,60,frame)
  v.subVectors(pt,last).multiplyScalar(hz)
  const nextVz=(frame.z-z)*hz,nextRate=(frame.zoom-zoom)*hz
  if(i>1){
   swimPeak=Math.max(swimPeak,v.distanceTo(oldV)*hz)
   slidePeak=Math.max(slidePeak,Math.abs(nextVz-vz)*hz)
   zoomPeak=Math.max(zoomPeak,Math.abs(nextRate-zoomRate)*hz)
   assert.ok(v.angleTo(dir)<.05,'heading drift at '+t)
  }
  last.copy(pt)
  oldV.copy(v)
  z=frame.z
  zoom=frame.zoom
  vz=nextVz
  zoomRate=nextRate
  maxZoom=Math.max(maxZoom,zoom)
 }
 assert.ok(swimPeak<9,'swimmer acceleration '+swimPeak)
 assert.ok(slidePeak<8,'camera acceleration '+slidePeak)
 assert.ok(zoomPeak<8,'zoom acceleration '+zoomPeak)
 assert.ok(Math.abs(maxZoom-3.64)<1e-8)
})

test('weight transfer keeps full stride without bouncing the dive camera',()=>{
 const hz=240,bird={},frame={}
 const pitch=polarFrame(0,false,16/9,60).pitch
 let y=0,vy=0,peak=0,maxStep=0,minStep=0
 for(let i=0;i<=hz*divePeriod;i++){
  const t=i/hz
  diveAt(t,bird)
  const nextVy=(bird.y-y)*hz
  if(i>1&&(t<3.45||t>13.75)){
   peak=Math.max(peak,Math.abs(nextVy-vy)*hz)
   maxStep=Math.max(maxStep,bird.step)
   minStep=Math.min(minStep,bird.step)
   assert.ok(Math.abs(bird.y-2.531-.015*Math.abs(bird.step))<1e-8)
  }
  // On the final turn on the rock the centre stays fixed horizontally.
  if(t>14.41){
   polarFrame(t,false,16/9,60,frame)
   assert.ok(Math.abs(frame.pitch-pitch)<1e-8,'footfall in lens at '+t)
  }
  y=bird.y
  vy=nextVy
 }
 assert.ok(maxStep>.99&&minStep<-.99)
 assert.ok(peak<8,'vertical walking acceleration '+peak)
})

test('the lens follows the water crossing on both entry and return without a jump',()=>{
 const hz=120
 for(const aspect of [16/9,390/844]){
  const frame={},at=t=>polarFrame(t,false,aspect,60,frame)
  assert.ok(at(3.7).y>level+.45)
  assert.ok(Math.abs(at(splashAt).y-level)<.08)
  assert.ok(at(6.8).y<level-.5)
  assert.ok(Math.abs(at(12.485).y-level)<.1)
  assert.ok(at(13.36).y>level+.45)
  let y=0,zoom=0,vy=0,rate=0
  for(let i=0;i<=divePeriod*hz;i++){
   const p=at(i/hz),dy=(p.y-y)*hz,dz=(p.zoom-zoom)*hz
   if(i>1){
    assert.ok(Math.abs(dy)<1.56)
    assert.ok(Math.abs(dy-vy)*hz<6)
    assert.ok(Math.abs(dz-rate)*hz<7)
   }
   y=p.y;zoom=p.zoom;vy=dy;rate=dz
  }
 }
})

test('long offsets between the repeated dive and the seven swimming lanes stay clear',()=>{
 const pts=Array.from({length:7},()=>new Vector3()),dir=new Vector3(),diver={}
 let peers=Infinity,dive=Infinity
 for(let i=0;i<=1800*20;i++){
  const t=i/20
  diveAt(t,diver)
  for(let j=0;j<pts.length;j++){
   swimmerAt(t,j,pts[j],dir)
   dive=Math.min(dive,pts[j].distanceToSquared(diver))
   for(let n=0;n<j;n++)peers=Math.min(peers,pts[j].distanceToSquared(pts[n]))
  }
 }
 assert.ok(peers>.79**2,'swimmer centres '+Math.sqrt(peers))
 assert.ok(dive>.74**2,'diver clearance '+Math.sqrt(dive))
})
