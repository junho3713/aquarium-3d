import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Euler,PerspectiveCamera,Vector3} from 'three'
import {walkways,extension,section} from '../src/annex-route.js'
import {diveAt,divePeriod} from '../src/penguin-path.js'
import {polarFrame,swimmerAt} from '../src/penguin-window.js'
import {programs} from '../src/discovery.js'

const toPoint=({x,y,z})=>new Vector3(x,y,z)
const forward=b=>new Vector3(0,1,0).applyEuler(new Euler(0,b.yaw,b.tilt,'YZX'))

test('the gentoo turns in its own direction of travel through both submerged arcs',()=>{
 for(let i=480;i<=1218;i++){
  const t=i/100,a=diveAt(t),b=diveAt(t+.001)
  const tangent=toPoint(b).sub(toPoint(a)).normalize()
  assert.ok(tangent.dot(forward(a))>.9,'backward slide at '+t)
  assert.ok(toPoint(a).distanceTo(toPoint(diveAt(t-2*divePeriod)))<1e-9)
 }
})

for(const swim of [true,false])for(const aspect of [390/844,16/9]){
 test((swim?'swim':'dive')+' lens stays on the public walk with the whole bird in frame at '+aspect,()=>{
  const fov=60+Math.max(0,1.18-aspect)*24
  const camera=new PerspectiveCamera(fov,aspect,.035,85)
  const pt=new Vector3(),delta=new Vector3(),tip=new Vector3()
  let last=polarFrame(0,swim,aspect,fov)
  for(let frame=1;frame<3*divePeriod*60;frame++){
   const t=frame/60,b=polarFrame(t,swim,aspect,fov)
   const d=extension-b.z
   assert.equal(section({x:b.x,d}),4)
   assert.ok(b.x<=walkways.glass&&b.x>=walkways.penguins)
   assert.ok(d>walkways.polarFront&&d<walkways.polarBack)
   assert.ok(Math.abs(b.z-last.z)*60<2.5)
   assert.ok(Math.abs(b.pitch-last.pitch)*60<.8)
   assert.ok(Math.abs(b.heading-last.heading)*60<.55)
   camera.position.set(b.x,b.y,b.z)
   camera.rotation.set(b.pitch+.17,b.heading,0,'YXZ')
   camera.zoom=b.zoom
   camera.updateProjectionMatrix()
   camera.updateMatrixWorld()
   if(swim)swimmerAt(t,0,pt,delta)
   else{
    const bird=diveAt(t)
    pt.copy(toPoint(bird))
    delta.copy(forward(bird))
   }
   assert.ok(Math.abs(pt.distanceTo(camera.position)-b.focus)<1e-7)
   for(const end of [-.55,.62]){
    tip.copy(pt).addScaledVector(delta,end).project(camera)
    assert.ok(Math.abs(tip.x)<.78&&Math.abs(tip.y)<.79&&Math.abs(tip.z)<1)
   }
   last=b
  }
 })
}

test('all swimming lanes stay inside the window and clear of the central diving point',()=>{
 const pts=Array.from({length:7},()=>new Vector3()),dir=new Vector3()
 for(let i=0;i<120*30;i++){
  const t=i/30,diver=toPoint(diveAt(t))
  for(let j=0;j<pts.length;j++){
   const p=pts[j]
   swimmerAt(t,j,p,dir)
   assert.ok(p.x>30.78&&p.y>.53&&p.y<1.44&&p.z< -10&&p.z> -27.74)
   assert.ok(p.distanceTo(diver)>.59)
   for(let n=0;n<j;n++)assert.ok(p.distanceTo(pts[n])>.65)
  }
 }
})

test('polar programme includes diving, one full swim, and the two coasts in different light',()=>{
 const p=programs.find(p=>p.id==='polar')
 assert.equal(p.shots.reduce((t,s)=>t+s.duration,0),174)
 assert.deepEqual(p.shots.filter(s=>s.light).map(s=>s.light),['day','dusk','night'])
 assert.ok(p.shots.find(s=>s.id==='penguin-swim').duration>1/.058+2.32)
 assert.ok(p.shots.find(s=>s.id==='penguin-dive').duration>divePeriod+11.36+2.32)
 assert.equal(p.shots.at(-1).id,'seals')
})
