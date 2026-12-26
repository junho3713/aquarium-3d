import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {stream,streamStops,cascadeZoom} from '../src/meadow-route.js'
import {streamBed} from '../src/stream-bed.js'
import {falls} from '../src/stream-water.js'
import {jumpingAyu} from '../src/ayu.js'
import {leapContacts,leapPeriod} from '../src/ayu-leap.js'

const V=(...p)=>new T.Vector3(...p)
function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m)
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++)g.attributes.position.setXYZ(j*(n+1)+i,...point(i/n,j/m))
 g.computeVertexNormals()
 return g
}
const material=(fragmentShader,vertexShader,opts,uniforms)=>new T.ShaderMaterial({
 vertexShader,fragmentShader,side:T.DoubleSide,uniforms,...opts
})
const residents=[],motion=[],mesh=(g,m)=>new T.Mesh(g,m)
const k=kit({grid,material,mesh},null,32426)
const terrain=streamBed({k,material})
const info=jumpingAyu({k,motion,residents,material})
const {o,length}=info,{station,current}=o.material.uniforms
const fish=station.value.slice(0,2).map(relative=>({
 relative,world:new T.Matrix4(),p:V(),q:new T.Quaternion(),scale:V()
}))
function frame(t){
 motion[0](t)
 for(const f of fish)f.world.multiplyMatrices(o.matrix,f.relative).decompose(f.p,f.q,f.scale)
}

test('two leaping ayu use one pickable low-detail school and the standard five-slot palette',()=>{
 assert.equal(residents.length,1)
 assert.equal(residents[0],info)
 assert.equal(info.model,'ayu')
 assert.equal(info.featured,false)
 assert.equal(motion.length,1)
 assert.equal(k.objects.length,2) // bed and school
 assert.ok(o.geometry.index.count/3<3000)
 assert.equal(station.value.length,5)
 assert.equal(current.value.length,5)
 const {uv,position}=o.geometry.attributes
 const slots=new Set(),v=V()
 for(let i=0;i<uv.count;i++){
  slots.add(uv.getY(i))
  assert.ok(v.fromBufferAttribute(position,i).length()<.53)
 }
 assert.deepEqual([...slots],[0,1])
})

test('the two spray pairs bracket true ballistic arcs across the waterfall view',()=>{
 assert.equal(leapContacts.length,4)
 const [x,d,yaw,pitch,,lift]=streamStops(0).cascade
 const [cx,crest,source,pool,width]=falls[0]
 for(const a of [.42,390/844,.62,1,16/9]){
  const camera=new T.PerspectiveCamera(60+24*Math.max(0,1.18-a),a,.035,85)
  camera.position.set(x-stream.x,1.58+lift,stream.glass-d)
  camera.rotation.set(.17+pitch,yaw,0,'YXZ')
  camera.zoom=cascadeZoom(a)
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld()
  for(const side of [-1,1]){
   for(const [y,z] of [[crest,source],[stream.water,pool]]){
    const point=V(cx+side*width*.5,y,-z).project(camera)
    assert.ok(Math.abs(point.x)<.85&&Math.abs(point.y)<.85&&Math.abs(point.z)<1)
   }
  }
  for(const [i,{p,world}] of fish.entries()){
   const launch=leapContacts[2*i],land=leapContacts[2*i+1]
   assert.equal(launch.entry,false)
   assert.equal(land.entry,true)
   if(i)assert.ok(launch.time>leapContacts[1].time+.3)
   const dt=land.time-launch.time,height=9.81*dt*dt/8
   assert.ok(height>.26&&height<.4&&launch.x-land.x>.8)
   for(let n=0;n<=20;n++){
    const u=n/20
    frame(launch.time+u*dt)
    const aim=V(launch.x,stream.water,launch.z).lerp(V(land.x,stream.water,land.z),u)
    aim.y+=4*height*u*(1-u)
    assert.ok(p.distanceTo(aim)<1e-9)
    for(const end of [-.5,.5]){
     const tip=V(end,0,0).applyMatrix4(world).project(camera)
     assert.ok(Math.abs(tip.x)<.74&&Math.abs(tip.y)<.81&&Math.abs(tip.z)<1)
    }
   }
  }
 }
})

test('swimming and recovery remain clear of the bank, the midwater lane and each other',()=>{
 // Retain only the actual stream triangles in reach of either swept body.
 const {index,attributes:{position}}=terrain.geometry
 const region=new T.Box3(V(-5.6,.8,-5.1),V(-2.75,2.2,-4.3))
 const tri=new T.Triangle(),near=[],q=V()
 for(let i=0;i<index.count;i+=3){
  tri.setFromAttributeAndIndices(position,index.getX(i),index.getX(i+1),index.getX(i+2))
  if(region.intersectsTriangle(tri))near.push(tri.clone())
 }
 assert.ok(near.length>0)
 for(let i=-1;i<=120*leapPeriod;i++){
  const t=i/120
  frame(t)
  assert.ok(fish[0].p.distanceTo(fish[1].p)>length*1.16)
  for(const [j,f] of fish.entries()){
   const {p,scale,relative}=f
   assert.ok(Math.abs(scale.x-length)<1e-7)
   assert.ok(q.setFromMatrixPosition(relative).length()+.56<o.geometry.boundingSphere.radius)
   assert.ok(p.z< -4.5&&p.z> -4.94)
   assert.ok(p.x> -5.4&&p.x< -3&&p.y>1&&p.y<2.1)
   for(const face of near)assert.ok(face.closestPointToPoint(p,q).distanceTo(p)>.56*length)
   if(t>=0){
    const airborne=t>leapContacts[2*j].time&&t<leapContacts[2*j+1].time
    if(Math.abs(p.y-stream.water)>1e-7)assert.equal(p.y>stream.water,airborne)
   }
   if(f.last){
    assert.ok(f.last.distanceTo(p)<3.4/120)
    assert.ok(f.rotation.angleTo(f.q)<6.1/120)
   }
   f.last=p.clone();f.rotation=f.q.clone()
  }
 }
})

test('scrubbing and wrapping preserve every pose and the visible tail stroke',()=>{
 function sample(t){
  frame(t)
  return fish.flatMap(({world},i)=>{
   const {x,y,z,w}=current.value[i]
   return [...world.elements,Math.sin(x),Math.cos(x),y,z,w]
  })
 }
 for(const time of [0,3.11,10.95,...leapContacts.map(e=>e.time)]){
  const a=sample(time)
  sample(time+7.3)
  assert.deepEqual(sample(time),a)
  const b=sample(time-leapPeriod)
  assert.ok(a.every((v,i)=>Math.abs(v-b[i])<1e-9))
 }
})

test('the head turns smoothly through the surface and follows the ballistic arc',()=>{
 const hz=240,heading=V(),rate=V(),tangent=V()
 const previous=fish.map(()=>({forward:V(),velocity:V()}))
 let peak=0
 for(let tick=0;tick<=leapPeriod*hz;tick++){
  const t=tick/hz
  frame(t)
  for(const [i,{world}] of fish.entries()){
   const old=previous[i],a=leapContacts[2*i],b=leapContacts[2*i+1]
   heading.set(1,0,0).transformDirection(world)
   rate.subVectors(heading,old.forward).multiplyScalar(hz)
   if(tick>=2)peak=Math.max(peak,rate.distanceTo(old.velocity)*hz)
   if(t>=a.time&&t<=b.time){
    const dt=b.time-a.time
    tangent.set((b.x-a.x)/dt,9.81*(dt*.5-(t-a.time)),(b.z-a.z)/dt)
    assert.ok(heading.angleTo(tangent)<.052,'nose drift at '+t)
   }
   old.forward.copy(heading)
   old.velocity.copy(rate)
  }
 }
 assert.ok(peak<85,'rapid heading change at the waterline '+peak)
})
