import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,PerspectiveCamera,Vector3} from 'three'
import {SharkLens,sharkViews,sharkPeriod} from '../src/shark-window.js'
import {SubCamera} from '../src/sub-camera.js'
import {CoursePose,largeRoutes,sharkRoute} from '../src/large-swim.js'
import {floorY,expansion,R} from '../src/course.js'

const {abs,hypot,max,PI,sin,cos}=Math
const hosts=[
 [4.64,-.025,sharkRoute(-3.75,4.64,1,-.202,0,1,true)],
 [4.15,-.07,sharkRoute(77.43,4.15,1,-.202+2*PI/3,2.97,2,true)],
 [3.79,.11,sharkRoute(152.8,3.79,1,-.202+4*PI/3,5.36,3,true)],
 [16,-.032,largeRoutes().mega]
]
const cameraFor=a=>new PerspectiveCamera(60+24*max(0,1.18-a),a,.035,85)
for(const [length,tilt,route] of hosts){
 const mega=length===16,id=sharkViews[+mega],side=mega?-1:1
 const o=new Object3D(),course=o.userData.course=new CoursePose(length,mega?'mega':'shark')
 const attack=o.userData.attack=new Vector3()
 o.scale.setScalar(length)
 function swim(t){
  o.position.copy(route(t))
  course.update(o,route,t,tilt)
  attack.x=(mega?.4:.46)+.031*sin(.73*t)
  return o
 }
 test(id+' '+length+'m retains the live face, gills, and the full broadside at their stops',()=>{
  const lens=new SharkLens(mega,0),p=new Vector3()
  for(const a of [.42,16/9,2.37]){
   const camera=cameraFor(a)
   function visible(x,y,z,limit=1){
    course.deform(p.set(x,y,z)).multiply(o.scale).applyQuaternion(o.quaternion).add(o.position).project(camera)
    assert.ok(abs(p.x)<limit&&abs(p.y)<limit&&abs(p.z)<1,`point ${[x,y,z]} at ${a} projected to ${p.toArray()}`)
   }
   for(let i=0;i<103;i++){
    const t=i*1.435
    swim(t)
    for(const age of [0,9.3,16,27]){
     lens.start=t-age
     lens.update(o,t,camera).confine()
     camera.position.copy(lens.eye);camera.lookAt(lens.target)
     camera.zoom=lens.zoom;camera.updateProjectionMatrix();camera.updateMatrixWorld()
     if(!age){
      visible(.496,0,0,.91)
      visible(.42,-.059,side*.028,.91)
     }
     if(age<10){
      visible(mega?.434:.428,mega?.012:.008,side*.052,age?.25:.56)
     }else if(age===16){
      visible(.29,.042,side*.074,.89)
      visible(.22,-.049,side*.071,.89)
     }else{
      visible(.5,0,0)
      visible(.026,.136,0)
      visible(-.496,.121,0)
      visible(-.482,-.107,0)
      for(const flank of [-1,1])visible(.085,mega?-.109:-.137,.266*flank)
     }
    }
   }
  }
 })

 test(id+' '+length+'m clears the roof, seabed, pillars and surface when orbiting',()=>{
  const bed={
   at:(x,z)=>-.78+.48*cos(.72*x)*sin(z*.47),
   columns:[{x:-7.81,z:-1.02,hi:6.234,r:.56},{x:-7.81,z:-1.02,hi:6.966,r:1.035}]
  }
  const lens=new SharkLens(mega,0,false,bed),sub=new SubCamera(id,lens),camera=cameraFor(.46)
  const {eye,target}=lens
  for(let i=0;i<1100;i++){
   const t=i*.67
   lens.start=t-i*1.797%sharkPeriod
   swim(t)
   for(const sign of [-1,0,1]){
    lens.update(o,t,camera)
    sub.restore([sign,i%2?sign:-sign,1])
    const zoom=sub.compose()
    assert.ok(zoom>=.32&&zoom<6)
    assert.ok(eye.distanceTo(target)>.16*length)
    assert.ok(eye.y<8.34&&eye.y>bed.at(eye.x,eye.z)+.55)
    const s=R*Math.atan2(-eye.z,R-eye.x)
    const gap=hypot(eye.x-R,eye.z)-R
    assert.ok(hypot(gap,max(0,eye.y-floorY(s)-.96))>2.74+expansion(s))
    for(const c of bed.columns)assert.ok(hypot(eye.x-c.x,eye.z-c.z,max(0,eye.y-c.hi))>c.r)
   }
  }
 })

 test(id+' '+length+'m loops without a cut and holds the first portrait in reduced motion',()=>{
  const lens=new SharkLens(mega,0),camera=cameraFor(1.82)
  const fixed=new SharkLens(mega,0,true),samples=[]
  swim(14.2)
  for(const t of [-.002,0,.002]){
   lens.update(o,t,camera).confine()
   samples.push([lens.eye.clone(),lens.target.clone(),lens.zoom])
  }
  for(const k of [0,1]){
   const [a,b,c]=samples.map(row=>row[k])
   assert.ok(a.distanceTo(c)<.02)
   assert.ok(a.lerp(c,.5).distanceTo(b)<.0001)
  }
  fixed.update(o,sharkPeriod*.5,camera).confine()
  assert.deepEqual([fixed.eye,fixed.target,fixed.zoom],samples[1])
 })
}
