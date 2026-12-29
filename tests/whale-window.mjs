import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,PerspectiveCamera,Vector3} from 'three'
import {WhaleLens,whaleViews,whaleTitles} from '../src/whale-window.js'
import {SubCamera} from '../src/sub-camera.js'
import {R} from '../src/course.js'
import {nextWindow} from '../src/feeding-camera.js'
import {programs} from '../src/discovery.js'
import {CoursePose,largeRoutes} from '../src/large-swim.js'
import {readFileSync} from 'node:fs'

const pass=largeRoutes()
const point=()=>new Vector3()
function whale(length,route,tilt){
 const object=new Object3D()
 object.scale.setScalar(length)
 const course=object.userData.course=new CoursePose(length,'cetacean')
 return t=>{
  object.position.copy(route(t))
  course.update(object,route,t,tilt)
  return object
 }
}
const mother=whale(16.6,pass.whale,-.098)
const calf=whale(6.2,pass.calf,-.036)
const blue=whale(28.4,pass.blue,.055)
const bed={at:(x,z)=>.59+.83*Math.cos(x*.32)*Math.sin(z*.36)}
const html=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8')
const tour=programs.find(p=>p.id==='whales')
for(const [i,id] of whaleViews.entries()){
 const solo=i===1,host=solo?blue:mother,base=solo?'blue':'whale'
 test(id+' has a return shortcut and a full-length tracking shot in the theme',()=>{
  assert.equal(nextWindow(id)[0],base)
  assert.equal(nextWindow(base)[0],id)
  assert.ok(html.includes('value="'+id+'">'+whaleTitles[i]+'</option>'))
  assert.equal(tour.shots.find(s=>s.id===id).duration,new WhaleLens(solo,0).period)
 })
 test(id+' stays in the water throughout banked turns with a dragged camera',()=>{
  const lens=new WhaleLens(solo,0,false,bed),sub=new SubCamera(id,lens)
  const camera=new PerspectiveCamera(60,1.78,.035,85)
  const {eye,target}=lens
  for(let j=0;j<1761;j++){
   const t=j*.557
   lens.start=t-(j*1.627)%lens.period
   const a=host(t),b=!solo&&calf(t)
   for(const sign of [1,-1,0]){
    lens.update(a,b,t,camera)
    sub.restore([sign,sign*(j%2?-1:1),1])
    const zoom=sub.compose()
    assert.ok(zoom>=.32&&zoom<5.2)
    const radius=Math.hypot(eye.x-R,eye.z)
    assert.ok(solo?radius<R-4.9:radius>R+4.9)
    assert.ok(eye.y>bed.at(eye.x,eye.z)+.65&&eye.y<8.43)
    assert.ok(eye.distanceTo(target)>1.9)
   }
  }
 })
 test(id+' holds the near eye through changes of roll and aspect ratio',()=>{
  const lens=new WhaleLens(solo,0)
  for(const aspect of [.42,1.5,2.39]){
   const camera=new PerspectiveCamera(60+Math.max(0,1.18-aspect)*24,aspect,.035,85)
   for(let j=0;j<160;j++){
    const time=j*2.378,o=host(time)
    lens.start=time-(solo?18.8:29.6)
    lens.update(o,!solo&&calf(time),time,camera).confine()
    camera.position.copy(lens.eye);camera.lookAt(lens.target)
    camera.zoom=lens.zoom;camera.updateProjectionMatrix();camera.updateMatrixWorld()
    const p=solo?point().set(.28085,.0069,-.07):point().set(.27407,.02222,-.08004)
    o.userData.course.deform(p)
    p.multiply(o.scale).applyQuaternion(o.quaternion).add(o.position).project(camera)
    assert.ok(Math.abs(p.x)<.44&&Math.abs(p.y)<.44&&Math.abs(p.z)<1)
   }
  }
 })
 test(id+' has no cut or change in velocity at the loop boundary',()=>{
  const lens=new WhaleLens(solo,0),camera=new PerspectiveCamera(60,1.78,.035,85)
  const step=1/300,near=[]
  for(const t of [lens.period-step,lens.period,lens.period+step]){
   lens.update(host(t),!solo&&calf(t),t,camera).confine()
   near.push([lens.eye.clone(),lens.target.clone(),point().setScalar(lens.zoom)])
  }
  for(let k=0;k<3;k++){
   const [a,b,c]=near.map(row=>row[k])
   assert.ok(c.distanceTo(a)<.05)
   assert.ok(a.lerp(c,.5).distanceTo(b)<.0001)
  }
 })
 test(id+' glides across spine joints, focus holds and changes of framing axis',()=>{
  // The blue whale reaches a tight turn on the second camera lap.
  // At 120 Hz even a one-frame change in velocity is easy to detect.
  const hz=120,lens=new WhaleLens(solo,solo?68:0)
  for(const aspect of [1.58,.45]){
   const camera=new PerspectiveCamera(60+Math.max(0,1.18-aspect)*24,aspect,.035,85)
   const delta=point(),prev=point(),older=point()
   const aim=point(),prevAim=point(),olderAim=point()
   let zoom=0,lastZoom=0,travel=0,turn=0,framing=0
   for(let frame=0;frame<=hz*lens.period;frame++){
    const t=lens.start+frame/hz
    lens.update(host(t),!solo&&calf(t),t,camera).confine()
    aim.subVectors(lens.target,lens.eye).normalize()
    if(frame>=2){
     travel=Math.max(travel,delta.addVectors(lens.eye,older).addScaledVector(prev,-2).length()*hz*hz)
     turn=Math.max(turn,delta.addVectors(aim,olderAim).addScaledVector(prevAim,-2).length()*hz*hz)
     framing=Math.max(framing,Math.abs(lens.zoom-2*zoom+lastZoom)*hz*hz)
    }
    older.copy(prev);prev.copy(lens.eye)
    olderAim.copy(prevAim);prevAim.copy(aim)
    lastZoom=zoom;zoom=lens.zoom
   }
   assert.ok(travel<(solo?3:9),'camera acceleration '+travel)
   assert.ok(turn<(solo?.25:.9),'direction acceleration '+turn)
   assert.ok(framing<.45,'zoom acceleration '+framing)
  }
 })
}
