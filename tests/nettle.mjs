import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {nettle,nettleLOD} from '../src/nettle.js'
import {R,floorY} from '../src/course.js'
import {Seabed,SwimSpace,bodyFor} from '../src/swim-space.js'

const {sin,cos,max,min,PI}=Math
const v=(...a)=>new T.Vector3(...a)
function grid(n,m,fn){
 const g=new T.PlaneGeometry(1,1,n,m),{position,uv}=g.attributes,indices=[]
 for(let i=0;i<position.count;i++){
  const u=i%(n+1)/n,w=Math.floor(i/(n+1))/m
  position.setXYZ(i,...fn(u,w))
  uv.setXY(i,u,w)
  if(u*w)indices.push(i-n-2,i-n-1,i,i-n-2,i,i-1)
 }
 g.setIndex(indices)
 g.computeVertexNormals()
 return g
}
const material=(fragmentShader,vertexShader,opts)=>new T.ShaderMaterial({
 fragmentShader,vertexShader,side:T.DoubleSide,...opts
})
const jelly=nettle({grid,material}),[high,mat]=jelly
const {position:p,normal,tint,uv}=high.attributes
const point=i=>v().fromBufferAttribute(p,i)
const tag=i=>tint.getX(i)
function resident(parent,length){
 const o=new T.Mesh(...jelly)
 if(parent)parent.add(o)
 o.scale.setScalar(length)
 return {o,model:jelly,length}
}
function geometries(){
 const camera=new T.PerspectiveCamera(90,1,.035,85),info=resident(null,1)
 const update=nettleLOD(jelly,[null,info])
 return [-2,-5,-12].map(z=>{
  info.o.position.z=z
  update(camera,960)
  return info.o.geometry
 })
}
const levels=geometries()

test('all three meshes share one transparent draw, bounds and finite non-degenerate surfaces',()=>{
 assert.equal(new Set(levels).size,3)
 assert.equal(levels[0],high)
 assert.equal(mat.transparent,true)
 assert.equal(mat.depthWrite,false)
 assert.equal(mat.forceSinglePass,true)
 assert.equal(high.userData.species,'jelly')
 const size=high.boundingBox.getSize(v())
 assert.ok(size.x>.98&&size.x<1.02&&size.y>1.51&&size.y<1.65)
 assert.equal(high.boundingSphere.center.length(),0)
 for(const a of Object.values(high.attributes))assert.ok(a.array.every(Number.isFinite))
 for(let i=0;i<p.count;i++)assert.ok(Math.abs(v().fromBufferAttribute(normal,i).length()-1)<1e-5)
 const a=v(),b=v(),c=v()
 for(const [n,g] of levels.entries()){
  assert.equal(g.groups.length,0)
  assert.equal(g.boundingSphere,high.boundingSphere)
  assert.equal(g.boundingBox,high.boundingBox)
  assert.equal(g.userData,high.userData)
  assert.ok(g.index.count/3<[26000,7600,2700][n])
  for(const [key,attr] of Object.entries(high.attributes))assert.equal(g.attributes[key],attr)
  const ids=g.index.array
  assert.ok(ids.every(i=>i<p.count))
  for(let i=0;i<ids.length;i+=3){
   assert.equal(tag(ids[i]),tag(ids[i+1]))
   assert.equal(tag(ids[i]),tag(ids[i+2]))
   a.fromBufferAttribute(p,ids[i])
   b.fromBufferAttribute(p,ids[i+1])
   c.fromBufferAttribute(p,ids[i+2])
   assert.ok(b.sub(a).cross(c.sub(a)).lengthSq()>0)
  }
 }
})

test('24 tentacles keep their roots on the rim and both edges of all four oral arms stay attached',()=>{
 for(const g of levels){
  const vertices=new Set(g.index.array),rim=[],arms=new Set(),axis=new Set(),roots=new Map()
  const key=i=>point(i).toArray().map(x=>x.toFixed(6)).join()
  for(const i of vertices){
   const id=tag(i)
   if(id===0&&uv.getY(i)===1)rim.push(point(i))
   if(id===1&&uv.getY(i)===0){
    const angle=tint.getZ(i),width=tint.getY(i)
    roots.set(angle,point(i).add(v(width*sin(angle),0,-width*cos(angle))))
   }
   if(id===2){
    arms.add(tint.getZ(i))
    axis.add(key(i))
   }
  }
  assert.equal(roots.size,24)
  assert.equal(arms.size,4)
  for(const p of roots.values())assert.ok(rim.some(q=>p.distanceTo(q)<1e-6))
  for(const i of vertices){
   if(tag(i)===5&&uv.getY(i)===0||tag(i)===6&&uv.getX(i)===0)assert.ok(axis.has(key(i)))
  }
 }
})

test('the collision bell and arm probes stay on the renderer pressure cycle',()=>{
 const info=resident(null,1),{o}=info
 const body=bodyFor(info,'jelly')
 const space=new SwimSpace(new Seabed(-4.6,R),R,.96,2.735,8.75,true)
 assert.equal(body.balls.length,7)
 const destination=v(10,3.2,-8.32)
 const actual=v()
 for(let i=0;i<150;i++){
  const t=i/24
  o.position.copy(destination)
  space.begin(t)
  space.place(body,o)
  for(const probe of body.balls){
   const {x,y,z}=probe.local
   const cycle=t*2.22+destination.z,fall=max(0,-y)
   const pull=(.5+.5*sin(cycle-y*2.8))**2
   const scale=1.06-.255*pull
   actual.set(x*scale+fall*.145*sin(cycle*.71+fall*4.4),
    y+.073*sin(cycle+.43)+.22*max(0,y)*pull,
    z*scale+fall*.123*cos(cycle*.85+fall*5.1))
   assert.ok(actual.distanceTo(probe.offset)<1e-7)
  }
 }
 // Conservative component bounds, including arbitrary camera-facing
 // expansion and the extra lag at the ends of the thin appendages.
 for(let i=0;i<p.count;i++){
  const pt=point(i),fall=max(0,-pt.y)
  const y=Math.abs(pt.y)+.073+.22*max(0,pt.y)+.024
  const r=1.06*Math.hypot(pt.x,pt.z)+.191*fall+.071+.016
  assert.ok(Math.hypot(r,y)<high.boundingSphere.radius)
 }
})

test('zoom uses hysteresis and studying one jelly promotes only that animal',()=>{
 const camera=new T.PerspectiveCamera(90,1,.035,85),root=new T.Group()
 const swarm=[resident(root,1),resident(root,1)],update=nettleLOD(jelly,swarm)
 const {o}=swarm[0]
 for(const f of swarm)f.o.position.z=-15
 update(camera,1000,swarm[1])
 assert.equal(o.geometry,levels[2])
 assert.equal(swarm[1].o.geometry,high)
 for(const [z,k] of [[-7,1],[-8.8,1],[-2.95,0],[-3.42,0],[-4.1,1],[-3.42,1]]){
  o.position.z=z
  update(camera,1000)
  assert.equal(o.geometry,levels[k])
 }
 camera.zoom=2
 camera.updateProjectionMatrix()
 update(camera,1000)
 assert.equal(o.geometry,high)
})

test('24 outer-ring residents stay within the mobile and desktop budgets over a full minute',()=>{
 const loc=(s,x,y)=>v(R-(R-x)*cos(s/R),y,-(R-x)*sin(s/R))
 const root=new T.Group()
 const swarm=Array.from({length:24},(_,i)=>resident(root,i?.47+.29*cos(13.1*i):1.07))
 const update=nettleLOD(jelly,swarm)
 for(const [w,h,budget] of [[1280,720,150000],[390,844,124000],[844,390,108000],[3840,2160,230000]]){
  const aspect=w/h,camera=new T.PerspectiveCamera(60+max(0,1.18-aspect)*24,aspect,.035,85)
  camera.position.copy(loc(188,1.34,floorY(188)+1.58))
  for(let t=0;t<60;t++){
   for(let i=0;i<24;i++){
    const a=2.39996*i,s=i?189+sin(a)*(2.9+.35*i):188,x=i?6.95+cos(a)*2.15:5.31
    const y=i?2.29+2.4*sin(8.73*i):1.39
    swarm[i].o.position.copy(loc(s+.48*sin(.31*t+a),x+.37*sin(.29*t+i),y+.5*cos(t*.48+i)+.086*sin(t*2.31+a)))
   }
   camera.lookAt(swarm[0].o.position)
   camera.updateMatrixWorld(true)
   update(camera,h,swarm[0])
   const total=swarm.reduce((sum,f)=>sum+f.o.geometry.index.count/3,0)
   assert.ok(total<=budget,'triangle count '+total+' at '+w+'×'+h)
   assert.equal(swarm[0].o.geometry,high)
  }
 }
})
