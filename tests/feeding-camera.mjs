import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,PerspectiveCamera,Vector3,Vector4} from 'three'
import {FilterLens,filterStroke,feedingViews,feedingPeriod,nextWindow} from '../src/feeding-camera.js'
import {SubCamera} from '../src/sub-camera.js'
import {CoursePose,largeRoutes} from '../src/large-swim.js'
import {programs} from '../src/discovery.js'
import {readFileSync} from 'node:fs'

const v=()=>new Vector3()
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' differs from '+b)
const d=1/60

test('the two underwater circuits lead to working stops and include a complete feeding pass',()=>{
 const html=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8')
 const route=programs.find(p=>p.id==='open')
 assert.equal(nextWindow('__proto__'),null)
 for(const sequence of [['whaleshark','whale-feed','remora'],['manta','manta-feed']]){
  const active=route.shots.find(s=>s.id===sequence[1])
  assert.ok(active.duration>=17)
  const names=new Set()
  let id=sequence[0]
  for(const expected of sequence){
   assert.equal(id,expected)
   assert.equal(html.split('value="'+id+'"').length,2)
   const [stop,name]=nextWindow(id)
   names.add(name);id=stop
  }
  assert.equal(names.size,sequence.length)
  assert.equal(id,sequence[0])
 }
})

test('fins guide water before the jaw opens and the gills finish a passage after the mouth shuts',()=>{
 const shark=new Vector4(),ray=new Vector4(),prev=new Vector4(0,0,0,0)
 let full=0,peaks=0
 for(let i=0;i<=feedingPeriod*60;i++){
  const t=i*d
  filterStroke(shark,t,false);filterStroke(ray,t,true)
  close(shark.x,ray.x);close(shark.y,ray.y)
  for(const channel of ['x','y','z']){
   assert.ok(shark[channel]>=0&&shark[channel]<=1)
   assert.ok(ray[channel]>=0&&ray[channel]<=1)
   assert.ok(Math.abs(shark[channel]-prev[channel])<.036)
  }
  if(shark.x>.83){
   close(ray.z,1)
   if(prev.x<=.83)peaks++
   full+=d
  }
  if(shark.z>.89)assert.ok(shark.x<.09)
  if(t===3||t===18)assert.ok(ray.z>ray.x)
  if(t===0||t===feedingPeriod)assert.deepEqual(shark.toArray(),[0,0,0,t])
  prev.copy(shark)
 }
 assert.equal(peaks,2)
 assert.ok(full>10)
})

function rig(manta){
 const o=new Object3D(),route=largeRoutes()[manta?'manta':'whaleshark']
 o.scale.setScalar(manta?1.18:10.6/1.019)
 const course=o.userData.course=manta?null:new CoursePose(10.6,'whaleshark')
 function move(t){
  o.position.copy(route(t))
  if(course)course.update(o,route,t,-.052)
  else{
   const trail=route(t-.35),heading=route(t+.35).sub(trail).normalize()
   o.rotation.set(.23*Math.sin(t*.47),Math.atan2(-heading.z,heading.x),Math.asin(heading.y),'YZX')
  }
  o.updateMatrixWorld()
 }
 return {o,course,move}
}
for(const [i,id] of feedingViews.entries()){
 const manta=i===1
 test(id+' keeps the lip in shot on narrow and ultrawide screens at independent camera and route times',()=>{
  const {o,course,move}=rig(manta)
  const v1=v(),u=new Vector4()
  for(const aspect of [.41,390/844,1,16/9,2.33])for(const fixed of [false,true]){
   const camera=new PerspectiveCamera(60+24*Math.max(0,1.18-aspect),aspect,.035,85)
   const lens=new FilterLens(manta,0,fixed),sub=new SubCamera(id,lens)
   for(let j=0;j<620;j++){
    const t=j*.433,age=(j*1.667)%feedingPeriod
    lens.start=t-age
    move(t)
    lens.update(o,t,camera)
    camera.zoom=sub.compose()
    camera.position.copy(lens.eye);camera.lookAt(lens.target)
    camera.updateProjectionMatrix();camera.updateMatrixWorld()
    assert.ok(lens.eye.y<8.3&&lens.eye.distanceTo(lens.target)>1.31)
    const g=filterStroke(u,age,manta).x
    for(let p=0;p<32;p++){
     const a=p*Math.PI/16
     if(manta)v1.set(.832,.014-.046*g+(.0335+.1315*g)*Math.sin(a),.269*Math.cos(a))
     else{
      v1.set(.4993975-.0065*g,-.0045604-.015*g+(.010161+.031*g)*Math.sin(a),.077*Math.cos(a))
      course.deform(v1)
     }
     v1.applyMatrix4(o.matrixWorld).project(camera)
     assert.ok(Math.max(Math.abs(v1.x),Math.abs(v1.y))<.99&&Math.abs(v1.z)<1,
      'clipped lip at '+[age,aspect,fixed,v1.x,v1.y])
    }
   }
  }
 })
 test(id+' loops without discontinuity and preserves the framing across a saved shot',()=>{
  const {o,move}=rig(manta)
  move(5.2)
  const camera=new PerspectiveCamera(60,16/9,.035,85)
  const lens=new FilterLens(manta,41),sub=new SubCamera(id,lens)
  close(lens.age(9),0);close(lens.age(-1),22)
  sub.orbit(.2,-.12);sub.magnify(1.61)
  const before=sub.snapshot()
  const eye=v(),a=v(),b=v(),c=v()
  for(let j=-1;j<=1;j++){
   lens.update(o,41+j*.0001,camera);sub.compose()
   ;[a,b,c][j+1].copy(lens.eye)
  }
  assert.ok(b.distanceTo(a)<.001&&b.distanceTo(c)<.001)
  assert.ok(a.add(c).multiplyScalar(.5).distanceTo(b)<1e-6)
  lens.update(o,59,camera)
  const power=sub.compose()
  eye.copy(lens.eye)
  sub.reset()
  assert.deepEqual(sub.snapshot(),[0,0,1])
  sub.restore(before)
  lens.update(o,59+feedingPeriod,camera)
  close(power,sub.compose())
  close(eye.distanceTo(lens.eye),0)
  sub.restore([Infinity,1,3])
  assert.deepEqual(sub.snapshot(),[0,0,1])
 })
}
