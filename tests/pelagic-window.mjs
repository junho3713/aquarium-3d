import test from 'node:test'
import assert from 'node:assert/strict'
import {Box3,Ray,BoxGeometry,Mesh,Object3D,PerspectiveCamera,SphereGeometry,Vector3} from 'three'
import {R,first,step,floorY,walkHalfWidth,insideGate} from '../src/course.js'
import {pelagicWindow,PelagicLens} from '../src/pelagic-window.js'
import {sharkRoute,CoursePose} from '../src/large-swim.js'
import {squidRoute,SquidPose} from '../src/squid-motion.js'
import {bodyFor,SwimSpace,Seabed} from '../src/swim-space.js'
import {floorField} from '../src/coastal-light.js'

const {sin,cos,PI}=Math
const location=(s,x,y)=>new Vector3(R-(R-x)*cos(s/R),y,-(R-x)*sin(s/R))
const viewer=(s,x)=>location(s,x,floorY(s)+1.58)
const empty=new Seabed(-4.6,R)
const water=new SwimSpace(empty,R,.96,2.735,8.75,true)
const fov=aspect=>60+24*Math.max(0,1.18-aspect)

// Sample the same longitudinal bins as ordinary swimmers, plus the tips
// of the pectorals, high dorsal fin and hammerhead eyes.
function specimen(route,length,squid=false){
 const o=new Object3D()
 const g=o.geometry=new SphereGeometry(.5,22,10).scale(1,squid?.116:.18,squid?.117:.185)
 if(squid)o.userData.jet=new SquidPose(g)
 else{
  const p=g.attributes.position
  for(const side of [-1,1]){
   const j=side>0?0:3
   p.setXYZ(j,.11,-.046,.25*side)
   p.setXYZ(j+1,.462,0,.15*side)
   p.setXYZ(j+2,.013,.17,0)
  }
  o.userData.course=new CoursePose(length,'shark')
  o.userData.attack=new Vector3()
 }
 g.computeBoundingBox()
 o.scale.setScalar(length)
 const info={o,route,length}
 info.body=bodyFor(info,squid?'squid':'shark')
 return info
}

function swim({o,route,body},t,space=water){
 const p=o.position.copy(route(t))
 if(o.userData.course)o.userData.course.update(o,route,t,0)
 else{
  const dir=route(t+.94).sub(route(t-.94)).normalize()
  const ahead=route(t+2.6).sub(p).normalize()
  const bank=.19*Math.tanh((dir.z*ahead.x-dir.x*ahead.z)*2.16)
  o.rotation.set(bank+.048*sin(.84*t),Math.atan2(-dir.z,dir.x),Math.asin(dir.y),'YZX')
  o.userData.jet.update(t,route,o.quaternion,false)
 }
 space.begin(t)
 space.place(body,o)
}

const squid=specimen(squidRoute,10.1,true)
const shark=(s,length,rate,phase,seed,white)=>specimen(sharkRoute(s,length,rate,phase,seed,1.6,white),length)
const schools={
 white:[shark(-3.75,4.64,1,-.202,0,true),shark(77.43,4.15,1,-.202+2*PI/3,2.97,true),shark(152.8,3.79,1,-.202+4*PI/3,5.36,true)],
 hammer:[shark(57,4.14,.094,2.42,4.2),shark(206,3.55,-.101,4.17,4.29),shark(244,3.17,-.107,.71,7.1)],
 tip:[shark(272,1.7,-.117,1.83,2.74),shark(23.9,1.56,.116,2.13,7.83),shark(81.2,1.42,.128,3.61,3.5)],
 squid:[squid]
}

for(const [id,group] of Object.entries(schools)){
 test(id+' keeps its posed body inside one fixed view before the camera coasts to rest',()=>{
  const camera=new PerspectiveCamera(),point=new Vector3()
  for(const [start,aspect] of [[0,16/9],[12,.43],[24,1],[37,2.1],[48,.46],[69,1.58]]){
   const {info,station,offset}=pelagicWindow(group,start,viewer,empty,aspect)
   assert.ok(group.includes(info))
   assert.ok(!insideGate(station,1.65)&&Math.abs(offset)<walkHalfWidth(station))
   const rib=(station-first)/step
   assert.ok(Math.abs(rib-Math.round(rib))*step>.3)
   const lens=new PelagicLens(start),eye=viewer(station,offset)
   camera.aspect=aspect;camera.fov=fov(aspect);camera.position.copy(eye)
   for(let frame=0;frame<=421;frame++){
    const t=start+frame/30
    swim(info,t)
    const {yaw,pitch,zoom}=lens
    lens.update(info,eye,t,camera.fov,aspect)
    assert.ok(lens.zoom>=.54&&lens.zoom<=5.18)
    if(frame){
     assert.ok(Math.abs(lens.yaw-yaw)<.361/30)
     assert.ok(Math.abs(lens.pitch-pitch)<.291/30)
     assert.ok(Math.abs(lens.zoom/zoom-1)<.531/30)
    }
    assert.equal(lens.done,frame>=420)
    if(frame>420)assert.deepEqual([lens.yaw,lens.pitch,lens.zoom],[yaw,pitch,zoom])
    if(frame>342)continue
    camera.rotation.set(lens.pitch,lens.yaw,0,'YXZ')
    camera.zoom=frame?camera.zoom+(lens.zoom-camera.zoom)*(1-Math.exp(-13/30)):lens.zoom
    camera.updateMatrixWorld();camera.updateProjectionMatrix()
    for(const ball of info.body.balls){
     point.copy(info.o.position).add(ball.offset).project(camera)
     assert.ok(Math.max(Math.abs(point.x),Math.abs(point.y),Math.abs(point.z))<1,
      'probe outside at '+t+' with aspect '+aspect)
    }
   }
   assert.ok(camera.position.equals(eye))
  }
 })
}

test('a visitor who stays at the glass sees the entire return pass on phone and desktop',()=>{
 const camera=new PerspectiveCamera(),point=new Vector3()
 // The hammerhead returns above a pane and the squid approaches the
 // narrowest window on the next lap, well after the first 14 seconds.
 for(const [id,group] of Object.entries(schools)){
  for(const [start,aspect] of [[0,16/9],[id==='squid'?24:84,.43]]){
   const {info,station,offset}=pelagicWindow(group,start,viewer,empty,aspect,null,null,true)
   const lens=new PelagicLens(start,false,true),eye=viewer(station,offset)
   camera.aspect=aspect;camera.fov=fov(aspect);camera.position.copy(eye)
   for(let frame=0;frame<=1800;frame++){
    const t=start+frame/20
    swim(info,t)
    const {yaw,pitch,zoom}=lens
    lens.update(info,eye,t,camera.fov,aspect)
    assert.ok(!lens.done)
    if(frame){
     assert.ok(Math.abs(lens.yaw-yaw)<.361/20)
     assert.ok(Math.abs(lens.pitch-pitch)<.291/20)
     assert.ok(Math.abs(lens.zoom/zoom-1)<.531/20)
    }
    camera.rotation.set(lens.pitch,lens.yaw,0,'YXZ')
    camera.zoom=frame?camera.zoom+(lens.zoom-camera.zoom)*(1-Math.exp(-13/20)):lens.zoom
    camera.updateMatrixWorld();camera.updateProjectionMatrix()
    for(const b of info.body.balls){
     point.copy(info.o.position).add(b.offset).project(camera)
     assert.ok(Math.max(Math.abs(point.x),Math.abs(point.y),Math.abs(point.z))<1,
      id+' out of frame at '+t+' with aspect '+aspect)
    }
   }
   assert.ok(camera.position.equals(eye))
  }
 }
})

test('return from the overhead deck frames the current pose without chasing a stale bearing',()=>{
 const fish=schools.white[0],eye=viewer(1.31,0)
 const lens=new PelagicLens(0,false,true)
 swim(fish,0)
 lens.update(fish,eye,0,60,1.7)
 swim(fish,29)
 const args=[fish,eye,29,60,1.7]
 const {yaw,pitch,zoom}=new PelagicLens(29).update(...args)
 assert.equal(lens.update(...args).reframe,true)
 assert.deepEqual([lens.yaw,lens.pitch,lens.zoom],[yaw,pitch,zoom])
 assert.equal(lens.update(...args).reframe,false)
 assert.equal(new PelagicLens(0,true,true).update(...args).done,true)
})

test('a chosen individual takes precedence, but a menu selection avoids a blocked pane',()=>{
 const route=a=>t=>location(a+t*.38,6.41,2.3)
 const front=specimen(route(7),4.14),other=specimen(route(55),4.14)
 const reef={at:(x,z)=>z>-23&&x>2.75&&x<4.4?6:-6}
 const group=[front,other]
 assert.equal(pelagicWindow(group,0,viewer,reef,1.72).info,other)
 assert.equal(pelagicWindow(group,0,viewer,reef,1.72,front).info,front)
})

test('a ridge below the squid changes placement and the lens follows that lift without moving the animal',()=>{
 const bed=new Seabed(-4.6,R)
 const time=62 // crossing the lower shelf on the return
 const rock=new Mesh(new BoxGeometry(4,8,7))
 rock.position.copy(squid.route(time));rock.position.y=-.7
 bed.add(rock)
 const field=floorField(bed)
 bed.bake()
 const space=new SwimSpace(bed,R,.96,2.735,8.75,true)
 const p=squid.route(time)
 swim(squid,time,space)
 assert.ok(squid.o.position.y>p.y+2)
 const actual=squid.o.position.clone(),verts=squid.o.geometry.attributes.position.version
 const {station,offset}=pelagicWindow([squid],time,viewer,bed,1.6,null,field)
 const eye=viewer(station,offset)
 const pan=new PelagicLens(time,true).update(squid,eye,time,60,1.6)
 assert.ok(pan.done)
 assert.ok(pan.pitch>Math.atan2(p.y-eye.y,Math.hypot(p.x-eye.x,p.z-eye.z)))
 assert.equal(verts,squid.o.geometry.attributes.position.version)
 assert.ok(squid.o.position.equals(actual))
})

test('a pause holds still, while resizing or seeking backwards reframes immediately',()=>{
 const info=schools.hammer[1],lens=new PelagicLens(0)
 const eye=viewer(204,1.55),state=({yaw,pitch,zoom})=>[yaw,pitch,zoom]
 for(const [t,aspect] of [[11,1.6],[4,1.6],[4,.43],[5,2.1]]){
  swim(info,t)
  const args=[info,eye,t,fov(aspect),aspect]
  const expected=state(new PelagicLens(t).update(...args))
  assert.deepEqual(state(lens.update(...args)),expected)
  assert.deepEqual(state(lens.update(...args)),expected)
 }
})

test('the canyon relief steers the initial view around a buttress blocking the mantle',()=>{
 const start=47
 const pane=pelagicWindow([squid],start,viewer,empty,1.75)
 const before=viewer(pane.station,pane.offset)
 const dir=squid.route(start+.94).sub(squid.route(start-.94)).normalize()
 const head=squid.route(start).addScaledVector(dir,squid.length*.27)
 const rock=new Mesh(new BoxGeometry(2.4,9,2.4))
 rock.position.lerpVectors(before,head,.52)
 const bed=new Seabed(-4.6,R)
 bed.add(rock)
 const field=floorField(bed)
 bed.bake()
 const {station,offset}=pelagicWindow([squid],start,viewer,bed,1.75,null,field)
 const box=new Box3().setFromObject(rock)
 const crosses=eye=>new Ray(eye,head.clone().sub(eye).normalize()).intersectsBox(box)
 assert.ok(crosses(before))
 assert.ok(!crosses(viewer(station,offset)))
})
