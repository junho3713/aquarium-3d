import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Box3,PerspectiveCamera,Scene,ShaderMaterial,Triangle,Vector3} from 'three'
import {BurrowPair,pistolSize} from '../src/burrow-life.js'
import {burrowWindow,BurrowLens} from '../src/burrow-window.js'
import {emperorGarden} from '../src/emperor-window.js'
import {R} from '../src/course.js'
import {SubCamera} from '../src/sub-camera.js'

const loc=(s,x,y)=>new Vector3(R-(R-x)*Math.cos(s/R),y,-(R-x)*Math.sin(s/R))
function material(a,b,opts,uniforms){
 return new ShaderMaterial({...opts,uniforms:{...uniforms,stroke:{value:new Vector3()}}})
}
const window=()=>burrowWindow({scene:new Scene(),material,loc})

test('the inner antenna tracks a moving flank in shrimp space until the alert',()=>{
 const life=new BurrowPair(),world=new Vector3()
 let contacts=0,alarms=0
 for(let i=0;i<=60*151;i++){
  life.advance(i/60)
  if(life.ready){
   assert.equal(life.contact,1)
   world.copy(life.touch).multiplyScalar(pistolSize).applyQuaternion(life.shrimp.rotation).add(life.shrimp.position)
   assert.ok(world.distanceTo(life.anchor)<1e-7)
   assert.ok(life.touch.length()<1.11)
   contacts++
  }
  if(life.visit!==alarms){
   assert.ok(life.visit===alarms+1)
   alarms++
  }
 }
 assert.ok(contacts>6000&&alarms>=4)
})

test('shrimp withdraws first, the fish emerges first, and no second alarm restarts a retreat',()=>{
 const p=new BurrowPair()
 p.advance(0)
 assert.ok(p.warn())
 p.advance(.084)
 assert.ok(Math.abs(p.watchman.stroke.z)>.3)
 assert.equal(p.contact,1)
 p.advance(.29)
 assert.ok(p.withdraw>0&&p.hide===0)
 assert.equal(p.warn(),false)
 for(let i=3;i<=68;i++){
  p.advance(i*.1)
  assert.ok(p.withdraw>=p.hide)
  if(i===13)assert.ok(p.hide===1&&p.withdraw===1&&p.contact===0)
  if(i===39)assert.ok(p.hide<.2&&p.withdraw===1)
 }
 assert.ok(p.ready&&p.warn())
})

test('time away from the camera cannot skip an event or create a burst of work',()=>{
 const p=new BurrowPair()
 p.advance(1);p.warn();p.advance(1.22)
 const x=p.shrimp.position.clone()
 for(const t of [1.22,1.22,57,113,0])p.advance(t)
 assert.ok(x.equals(p.shrimp.position))
 assert.equal(p.visit,1)
})

function firstIntersection(mesh,frame,lo,hi,ignore=()=>false){
 const box=new Box3(new Vector3(...lo),new Vector3(...hi))
 const rel=frame.matrix.clone().invert().multiply(mesh.matrix)
 const {attributes:{position,uv},index}=mesh.geometry
 const tri=new Triangle(),v=[tri.a,tri.b,tri.c]
 for(let i=0;i<index.count;i+=3){
  if(ignore(uv.getX(index.getX(i))))continue
  for(let j=0;j<3;j++)v[j].fromBufferAttribute(position,index.getX(i+j)).applyMatrix4(rel)
  if(box.intersectsTriangle(tri))return i/3
 }
 return -1
}

test('original emperor corals and red sponge stay outside the sandy terrace and both cameras',()=>{
 const {batch}=window(),reef=emperorGarden(material,loc).batch
 assert.equal(firstIntersection(reef,batch,[-.17,-.026,-.08],[.164,.156,.235]),-1)
 // The cave is open from its mouth to the point where the fish hides.
 // Ignore the moving scoop, whose vertices are placed by the shader.
 assert.equal(firstIntersection(batch,batch,[-.136,.0006,-.025],[.072,.032,.026],flag=>flag>3.5),-1)
 assert.notEqual(firstIntersection(reef,batch,[-.153,-.482,-.088],[.153,-.07,.05]),-1)
})

test('paired lenses retain framing, paused poses and travel limits on phones and desktop',()=>{
 const win=window()
 for(const close of [false,true]){
  const specimen=close?win.shrimp:win.fish
  for(const aspect of [.46,1.67,2.19]){
   const camera=new PerspectiveCamera(60,aspect,.035,70)
   const lens=new BurrowLens(win,close,false),sub=new SubCamera(specimen.model,lens)
   win.update(0,camera,{specimen,quiet:true})
   lens.update(specimen.o,0,camera)
   camera.zoom=sub.compose()
   camera.position.copy(lens.eye);camera.lookAt(lens.target)
   camera.updateMatrixWorld();camera.updateProjectionMatrix()
   assert.ok(lens.focus()>.15)
   const point=specimen.o.position.clone().project(camera)
   assert.ok(Math.abs(point.x)<.56&&Math.abs(point.y)<.48)
   sub.orbit(100,-100)
   sub.compose()
   assert.ok(lens.eye.y-win.batch.position.y>.035)
   assert.ok(win.shrimp.o.visible&&win.fish.o.visible)
  }
 }
 win.update(1,new PerspectiveCamera(),null)
 assert.ok(!win.fish.o.visible&&!win.shrimp.o.visible&&!win.batch.visible)
})
