import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,PerspectiveCamera,Vector3} from 'three'
import {PassCamera,passWindow,whaleZoomFloor} from '../src/pass-camera.js'
import {CoursePose,largeRoutes} from '../src/large-swim.js'
import {R,first,step,floorY,walkHalfWidth,insideGate} from '../src/course.js'

const routes=largeRoutes()
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
for(const [species,length] of [['whaleshark',10.6],['manta',4.22],['mega',16],['liv',20],['whale',16.6],['blue',28.4],['mosa',14.2]]){
 test(species+' stays framed from a fixed pane and the lens coasts to a stop',()=>{
  const disc=species==='manta',whale=species==='blue'||species==='whale',route=routes[species],o=new Object3D()
  const info={o,length}
  o.scale.setScalar(disc?1.18:length)
  const course=disc?null:new CoursePose(length,species)
  o.userData.course=course
  for(const [aspect,start] of [[1.75,0],[.462,15],[1.33,34],[.462,53],[2.2,73],[1,96]]){
   const pan=new PassCamera(start,disc,whale)
   const minimum=whale&&aspect<1?whaleZoomFloor(aspect):1
   const {station,offset}=passWindow(route,start,length,aspect)
   const rib=(station-first)/step
   assert.ok(Math.abs(offset)<walkHalfWidth(station)&&!insideGate(station))
   assert.ok(Math.abs(rib-Math.round(rib))>.32)
   const eye=new Vector3(R-(R-offset)*Math.cos(station/R),floorY(station)+1.58,-(R-offset)*Math.sin(station/R))
   const fov=60+24*Math.max(0,1.18-aspect)
   let yaw,pitch,zoom
   for(let i=0;i<=450;i++){
    const t=start+i/30
    o.position.copy(route(t))
    if(course)course.update(o,route,t,0)
    else{
     const d=route(t+.1).sub(route(t-.1)).normalize()
     o.rotation.set(0,Math.atan2(-d.z,d.x),Math.asin(d.y),'YZX')
    }
    pan.update(info,eye,t,fov,aspect)
    assert.ok(pan.zoom>=minimum&&pan.zoom<=(disc?7.68:3.1)&&Number.isFinite(pan.yaw+pan.pitch))
    if(i){
     assert.ok(Math.abs(pan.yaw-yaw)<.18/30&&Math.abs(pan.pitch-pitch)<.12/30)
     const zoomRate=disc?Math.max(.205,.082*zoom):.205
     assert.ok(Math.abs(pan.zoom-zoom)<zoomRate/30)
    }
    if(i<=150){
     const d=o.position.clone().sub(eye)
     const hf=Math.atan(Math.tan(fov*Math.PI/360)*aspect/pan.zoom)
     const offset=Math.abs(wrap(Math.atan2(-d.x,-d.z)-pan.yaw))
     assert.ok(offset<hf,'centre outside view at '+t+' on aspect '+aspect)
    }
    assert.equal(pan.done,t>=start+14)
    if(i>420)assert.deepEqual([pan.yaw,pan.pitch,pan.zoom],[yaw,pitch,zoom])
    ;({yaw,pitch,zoom}=pan)
   }
  }
 })
}
for(const [species,length,tilt] of [['blue',28.4,.055],['whale',16.6,-.098]]){
 test(species+' on a phone holds both eyes and jaw, including on turns, with room for distant flukes',()=>{
  const aspect=390/844,fov=60+24*(1.18-aspect),blue=species==='blue'
  const camera=new PerspectiveCamera(fov,aspect,.035,85),p=new Vector3()
  const route=routes[species],o=new Object3D(),info={o,length}
  o.scale.setScalar(length)
  const course=o.userData.course=new CoursePose(length,'cetacean')
  function bound(x,y,z){
   course.deform(p.set(x,y,z)).multiply(o.scale).applyQuaternion(o.quaternion).add(o.position).project(camera)
   return Math.max(Math.abs(p.x),Math.abs(p.y))
  }
  let far=0,whole=0
  for(let start=0;start<131;start+=5){
   const {station,offset}=passWindow(route,start,length,aspect)
   const r=R-offset
   camera.position.set(R-r*Math.cos(station/R),floorY(station)+1.58,-r*Math.sin(station/R))
   const pan=new PassCamera(start,false,true)
   for(let i=0;i<=360;i++){
    const t=start+i/30
    o.position.copy(route(t))
    course.update(o,route,t,tilt)
    pan.update(info,camera.position,t,fov,aspect)
    camera.zoom+=i?(pan.zoom-camera.zoom)*(1-Math.exp(-13/30)):pan.zoom-camera.zoom
    if(i%15)continue
    camera.rotation.set(pan.pitch,pan.yaw,0,'YXZ')
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    assert.ok(bound(.5,0,0)<.93)
    for(const side of [-1,1]){
     assert.ok(bound(.49,0,side*.031)<.93)
     assert.ok(bound(blue?.281:.274,blue?.007:.022,side*(blue?.07:.08))<.93)
    }
    if(camera.position.distanceTo(o.position)>=length){
     far++
     const tip=blue?.144:.191
     if(Math.max(bound(-.5,.01,tip),bound(-.5,.01,-tip))<1)whole++
    }
   }
  }
  assert.ok(whole>.9*far,`distant flukes in frame ${whole}/${far}`)
 })
}
test('returning from the deck starts a fresh pass at the current pane and only snaps automatic zoom once',()=>{
 const route=routes.blue,o=new Object3D(),length=28.4,info={o,route,length}
 o.scale.setScalar(length)
 const course=o.userData.course=new CoursePose(length,'cetacean')
 const eye=new Vector3(),pan=new PassCamera(0,false,true)
 function pose(t,{station,offset}){
  const r=R-offset
  eye.set(R-r*Math.cos(station/R),floorY(station)+1.58,-r*Math.sin(station/R))
  o.position.copy(route(t))
  course.update(o,route,t,.055)
 }
 pose(0,passWindow(route,0,length,1.8))
 assert.equal(pan.update(info,eye,0,60,1.8).reframe,false)
 for(const [time,aspect,manual] of [[75,390/844,false],[145,1.8,true],[220,.54,false]]){
  const fov=60+24*Math.max(0,1.18-aspect)
  pan.freeLens=manual
  const pane=pan.resume(info,time,aspect)
  assert.deepEqual(pane,passWindow(route,time,length,aspect))
  pose(time,pane)
  const fresh=new PassCamera(time,false,true).update(info,eye,time,fov,aspect)
  pan.update(info,eye,time,fov,aspect)
  assert.equal(pan.freeLens,manual)
  assert.equal(pan.reframe,!manual)
  assert.deepEqual([pan.yaw,pan.pitch,pan.zoom],[fresh.yaw,fresh.pitch,fresh.zoom])
  assert.equal(pan.done,false)
  assert.equal(pan.update(info,eye,time,fov,aspect).reframe,false)
  assert.equal(pan.update(info,eye,time+13.99,fov,aspect).done,false)
  assert.equal(pan.update(info,eye,time+14,fov,aspect).done,true)
 }
})
test('an offshore manta still fills a broad pane at the far end of its circuit',()=>{
 const o=new Object3D(),route=routes.manta,time=33,length=4.2244
 const {station,offset}=passWindow(route,time,length,16/9)
 const eye=new Vector3(R-(R-offset)*Math.cos(station/R),floorY(station)+1.58,-(R-offset)*Math.sin(station/R))
 o.position.copy(route(time));o.scale.setScalar(1.18)
 const d=route(time+.1).sub(route(time-.1)).normalize()
 o.rotation.set(.05,Math.atan2(-d.z,d.x),Math.asin(d.y),'YZX')
 const lens=new PassCamera(time,true).update({o,length},eye,time,60,16/9)
 const spread=length*lens.zoom/(2*Math.tan(Math.PI/6)*o.position.distanceTo(eye)*16/9)
 assert.ok(lens.zoom>4.5&&spread>.47&&spread<.85)
})
test('a pan across the azimuth seam never spins the camera',()=>{
 const pan=new PassCamera(0),o=new Object3D(),eye=new Vector3()
 const info={o,length:4}
 const yaw=[]
 for(let i=0;i<270;i++){
  o.position.set(5-i/27,0,15)
  yaw.push(pan.update(info,eye,i/30,60,1.6).yaw)
 }
 assert.ok(yaw.at(-1)<-Math.PI&&yaw[0]>-Math.PI)
 assert.ok(yaw.every((a,i)=>!i||Math.abs(a-yaw[i-1])<.006))
})
