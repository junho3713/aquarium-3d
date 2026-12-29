import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {StudyCamera,studyWindow} from '../src/study-camera.js'
import {R,first,step,floorY,gates,insideGate,walkHalfWidth} from '../src/course.js'
import {tunaWindow} from '../src/tuna.js'
const loc=(a,x,h)=>new Vector3(R-(R-x)*Math.cos(a/R),h,-(R-x)*Math.sin(a/R))
const eye=(a,x)=>loc(a,x,floorY(a)+1.58)
const clear={at:()=>-8}

test('the observation window favours clear water over a foreground ledge or anemone',()=>{
 const side=first+.5*step
 const fish=a=>({length:1.36,route:t=>loc(a+t*.16,4.4,2.23)})
 const firstFish=fish(side),other=fish(side+step*4)
 const animals=[firstFish,other]
 const block={at:(x,z)=>z>-17?3.55:-6}
 assert.equal(studyWindow(animals,0,eye,block).info,other)
 const nests=[{center:loc(side,3.3,2.37)}]
 assert.equal(studyWindow(animals,0,eye,clear,nests).info,other)
 for(const gate of gates){
  const pane=studyWindow([fish(gate)],0,eye,clear)
  assert.ok(!insideGate(pane.station,1.7))
  assert.ok(Math.abs(pane.offset)<walkHalfWidth(pane.station))
 }
})

test('the five small-animal views follow a live turn without moving the observer',()=>{
 for(const id of ['mola','turtle','oar','puff','jelly']){
  const length={mola:1.65,turtle:1.43,puff:.42,oar:5.46,jelly:1.07}[id]
  const o={position:new Vector3()}
  const route=t=>loc(51+3.1*Math.cos(.174*t),5.26+.84*Math.sin(.174*t),3+.34*Math.sin(.47*t))
  const info={route,length,o}
  const {station,offset}=studyWindow([info],0,eye,clear)
  const origin=eye(station,offset),copy=origin.clone()
  for(const aspect of [.462,1,1.75]){
   const camera=new StudyCamera(id),fov=60+24*Math.max(0,1.18-aspect)
   const dt=1/30
   for(let frame=0;frame<1120;frame++){
    const t=frame*dt
    o.position.copy(route(t))
    const {yaw,pitch,zoom}=camera
    camera.update(info,origin,t,fov,aspect)
    assert.ok(camera.zoom>=1&&camera.zoom<=14)
    if(frame){
     assert.ok(Math.abs(camera.yaw-yaw)<=dt*.39+1e-7)
     assert.ok(Math.abs(camera.pitch-pitch)<=dt*.28+1e-7)
     assert.ok(Math.abs(camera.zoom/zoom-1)<=dt*.114+1e-7)
    }
    const v=o.position.clone().sub(origin)
    const err=Math.atan2(-v.x,-v.z)-camera.yaw
    assert.ok(Math.abs(Math.sin(err))<Math.tan(fov*Math.PI/360)*aspect/camera.zoom*.3)
   }
   assert.deepEqual(origin,copy)
  }
 }
})

test('both tracking directions settle smoothly outside the last arch across all laps',()=>{
 for(const gate of gates)for(const direction of [1,-1])for(const lap of [-1,0,1]){
  const stop=gate+lap*2*Math.PI*R
  let prev=stop-5*direction
  let speed=.05
  for(let i=1;i<=81;i++){
   const shot=tunaWindow(stop+direction*(.05*i-5),direction)
   const delta=direction*(shot.station-prev)
   assert.ok(Math.abs(delta-speed)<.001)
   assert.ok(delta>=-1e-9&&Math.abs(shot.station-stop)>=2.7-1e-8)
   prev=shot.station;speed=delta
   if(i===81)assert.ok(shot.done&&speed<1e-8)
  }
 }
})

test('a passing tuna or marlin can leave the frame without snapping the pan, tilt or zoom',()=>{
 for(const direction of [-1,1])for(const hz of [30,60,120,240])for(const aspect of [.55,16/9]){
  const marlin=direction>0,lead=marlin?.18:-.66,speed=marlin?2.37:1.96
  const lens=new StudyCamera(marlin?'marlin':'tuna')
  const fish={o:{position:null},length:marlin?2.64:1.94}
  const side=aspect<.92?-.8:marlin?.71:1.33
  let peak=0,prevRate=1,done=false
  for(let i=0;i<=3*hz;i++){
   // The final tracking frame is almost a full frame before the release.
   const time=i/hz,d=1+speed*(2-time-.01/hz)
   const station=gates[2]-direction*d,shot=tunaWindow(station,direction)
   assert.ok(shot.panRate>=0&&shot.panRate<=prevRate)
   if(d>=2.5)assert.equal(shot.panRate,1)
   prevRate=shot.panRate
   if(shot.done){assert.equal(shot.panRate,0);done=true;break}
   fish.o.position=loc(station-lead,marlin?4.96:7.45,3.3+.46*Math.sin(time))
   const {yaw,pitch,zoom}=lens
   lens.panRate=shot.panRate
   lens.update(fish,eye(shot.station,side),time,60,aspect)
   if(!i)continue
   const turn=Math.hypot(lens.yaw-yaw,lens.pitch-pitch)*hz
   peak=Math.max(peak,turn)
   assert.ok(turn<=.49*shot.panRate+1e-9)
   assert.ok(Math.abs(lens.zoom/zoom-1)*hz<=.114*shot.panRate+1e-9)
   if(i===2*hz-1)assert.ok(turn<.004)
  }
  assert.ok(done&&peak>.06)
 }
})
