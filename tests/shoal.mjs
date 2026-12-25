import test from 'node:test'
import assert from 'node:assert/strict'
import {DoubleSide,Mesh,MeshBasicMaterial,PerspectiveCamera,Raycaster,Vector3} from 'three'
import {floorY,R,walkHalfWidth} from '../src/course.js'
import {baitWindow,buildShoal,jackShelf,schoolBank,shelfPoint} from '../src/shoal.js'

const {sin,cos,abs,min,max}=Math
const group={s0:jackShelf,x0:-6.19,y0:3.65,phase:5.267}
const lanes=Array.from({length:93},(_,i)=>({
 angle:i*2.399963,phase:i*1.012,u:2.18*(2*i/92-1),
 radius:.81+.33*sin(i*1.72),y:.88*cos(i*2.43+i*1.012)
}))

test('one indexed silver jack carries the existing atlas and fits the original instance budget',()=>{
 const texture={}
 const [g,mat]=buildShoal((fragment,vertex,opts,uniforms)=>uniforms,texture)
 assert.equal(mat.pattern.value,texture)
 const {position,normal,uv}=g.attributes
 assert.ok(g.index.count<=336*3&&position.count<=226)
 assert.equal(normal.count,position.count)
 assert.equal(uv.count,position.count)
 const point=i=>new Vector3().fromBufferAttribute(position,i)
 const span=g.boundingBox.getSize(new Vector3())
 assert.ok(abs(span.x-1)<.01&&span.z<.32)
 for(let i=0;i<position.count;i++){
  const p=point(i)
  assert.ok(abs(uv.getX(i)*1254-(936-p.x*604))<.001)
  assert.ok(abs(uv.getY(i)*1254-(615-p.y*604))<.001)
  assert.ok(abs(new Vector3().fromBufferAttribute(normal,i).length()-1)<.001)
 }
 for(let i=0;i<g.index.count;i+=3){
  const a=point(g.index.getX(i)),b=point(g.index.getX(i+1)),c=point(g.index.getX(i+2))
  assert.ok(b.sub(a).cross(c.sub(a)).length()>1e-7)
 }
 // Inspect the skin alone. Both corners of every root must lie inside,
 // including the two separate halves of the forked caudal membrane.
 g.setDrawRange(0,224*3)
 const mesh=new Mesh(g,new MeshBasicMaterial({side:DoubleSide}))
 for(const root of [114,130,140,146,162,172,178,188,198]){
  for(const i of [root,root+1]){
   const p=point(i),ray=new Raycaster(new Vector3(p.x,p.y,1),new Vector3(0,0,-1))
   const [front,back]=ray.intersectObject(mesh)
   assert.ok(front.point.z>p.z+.001&&back.point.z<p.z-.001,`root ${i}`)
  }
 }
 g.setDrawRange(0,Infinity)
 const atFork=new Raycaster(new Vector3(-.45,0,1),new Vector3(0,0,-1))
 assert.equal(atFork.intersectObject(mesh).length,0)
})

test('the school stays centered across tall and wide windows, below the skylight',()=>{
 const p=new Vector3()
 for(const aspect of [.42,.56,1,4/3,16/9,2.3]){
  const fov=60+24*max(0,1.18-aspect)
  const {station,offset,target,zoom}=baitWindow(aspect,fov)
  assert.ok(abs(offset)<walkHalfWidth(station))
  const c=new PerspectiveCamera(fov,aspect,.05,100)
  c.position.set(R-(R-offset)*cos(station/R),floorY(station)+1.58,-(R-offset)*sin(station/R))
  c.lookAt(target)
  c.zoom=zoom
  c.updateProjectionMatrix()
  c.updateMatrixWorld()
  assert.ok(c.getWorldDirection(p).y<.25)
  for(let t=0;t<75;t+=.43){
   let x0=1,y0=1,x1=-1,y1=-1,sx=0,sy=0
   for(const f of lanes){
    shelfPoint(group,f,t,p)
    assert.ok(p.y>1.57&&p.y<5.75)
    assert.ok(Math.hypot(p.x-R,p.z)>R+3.2)
    p.project(c)
    assert.ok(abs(p.x)<1&&abs(p.y)<1&&abs(p.z)<1,`crop at ${t} on ${aspect}`)
    sx+=p.x
    sy+=p.y
    x0=min(x0,p.x);x1=max(x1,p.x)
    y0=min(y0,p.y);y1=max(y1,p.y)
   }
   assert.ok(max(abs(sx),abs(sy))/lanes.length<.12)
   assert.ok(aspect<1.3?x1-x0>1.43:y1-y0>1.22)
  }
 }
})

test('current, wave and heading stay smooth on the innermost turn and across playback seeks',()=>{
 const a=new Vector3(),p=new Vector3(),b=new Vector3(),dt=.01
 for(const f of lanes){
  for(let t=0;t<120;t+=.15){
   shelfPoint(group,f,t+dt,b)
   shelfPoint(group,f,t-dt,a)
   shelfPoint(group,f,t,p)
   const speed=a.distanceTo(b)/(2*dt)
   assert.ok(speed>.065&&speed<1.52,`speed ${speed} at ${t}`)
   assert.ok(a.sub(p).negate().angleTo(b.sub(p))<dt*2.8)
   assert.ok(abs(schoolBank(f,t+dt)-schoolBank(f,t))<dt*1.6)
  }
  const here=shelfPoint(group,f,1,p).clone()
  shelfPoint(group,f,300,p)
  assert.ok(shelfPoint(group,f,1,p).equals(here))
 }
 // Adjacent rows tip into the same glint one after another.
 let previous=-1
 for(let i=1;i<=7;i++){
  const f={...lanes[0],angle:.75*i,y:0}
  let peak=0,at=0
  for(let t=0;t<6;t+=.01){
   const roll=schoolBank(f,t)
   if(roll>peak){peak=roll;at=t}
  }
  assert.ok(peak>.69&&at>previous+.38)
  previous=at
 }
})
