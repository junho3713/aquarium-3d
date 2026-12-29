import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {buildRiverFish,riverPass,riverBreaths,riverPeriod,gulpAt} from '../src/pirarucu.js'
import {pirarucuZoom,riverTarget} from '../src/river-camera.js'

function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...point(i%(n+1)/n,Math.floor(i/(n+1))/m))
 g.computeVertexNormals()
 return g
}
const material=(body,deform,opts,uniforms)=>new T.ShaderMaterial({uniforms,fragmentShader:body,vertexShader:deform})
const k=kit({grid,material,mesh:(g,m)=>new T.Mesh(g,m)},null,6098)
const residents=[],motion=[],life={large:[]}
const currentLip=buildRiverFish({k,group:new T.Group(),material,residents,motion,life})

const silver=residents.filter(r=>r.model==='arowana')
const giant=residents.find(r=>r.model==='pirarucu')
const g=silver[0].o.geometry
const body=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide}))
const ray=new T.Raycaster()
function cast(x,y,side){
 ray.ray.origin.set(x,y,side)
 ray.ray.direction.set(0,0,-side)
 return ray.intersectObject(body,false)
}
const part=h=>Math.round(h.uv.x)

test('silver arowanas share a single skin and keep a clean snout',()=>{
 assert.ok(silver.length>1)
 assert.ok(silver.every(r=>r.o.geometry===g))
 assert.notEqual(giant.o.geometry,g)
 assert.equal(g.groups.length,0)
 assert.ok(g.index.count<=23000*3)
 const {uv}=g.attributes
 for(let i=0;i<uv.count;i++)assert.notEqual(uv.getX(i),13)
 for(const attr of Object.values(g.attributes))assert.ok(attr.array.every(Number.isFinite))
})

test('a pair of tapered barbels grows from inside the lower jaw',()=>{
 for(const side of [-1,1]){
  const root=cast(.485,.041,side)
  const barb=root.find(h=>part(h)===17),jaw=root.find(h=>part(h)===2)
  assert.ok(barb&&jaw&&barb.distance>jaw.distance)
  const stem=cast(.512,.054,side),tip=cast(.542,.066,side)
  for(const hit of [stem,tip]){
   assert.equal(hit.length,4)
   assert.ok(hit.every(h=>part(h)===17))
   assert.ok(hit[0].point.z*side>0&&hit[3].point.z*side<0)
  }
  assert.ok(tip[1].distance-tip[0].distance<.55*(stem[1].distance-stem[0].distance))
 }
})

test('both tilted corneas face outward beyond their sockets',()=>{
 for(const side of [-1,1]){
  const [eye,socket,skull]=cast(.429,.041,side)
  assert.deepEqual([eye,socket,skull].map(part),[11,12,1])
  assert.ok(socket.distance-eye.distance>.003)
  assert.ok(socket.distance-eye.distance<.012)
 }
})

test('the pirarucu has a broad upper lip, projecting chin and exposed eyes',()=>{
 const shape=giant.o.geometry
 const {uv,position}=shape.attributes
 assert.ok(shape.index.count/3<21000&&g.index.count/3<17500)
 for(const tag of [1,2]){
  let end=-Infinity,width=0
  const sides=new Set()
  for(let i=0;i<position.count;i++){
   if(uv.getX(i)!==tag)continue
   const x=position.getX(i),z=position.getZ(i)
   end=Math.max(x,end)
   if(x>(tag===1?.485:.493)){
    width=Math.max(width,Math.abs(z))
    sides.add(Math.sign(z))
   }
  }
  assert.ok(width>.028&&sides.has(1)&&sides.has(-1))
  assert.ok(Math.abs(end-(tag===1?.492:.5))<1e-5)
 }
 const skull=new T.Mesh(shape,body.material)
 for(const side of [-1,1]){
  ray.ray.origin.set(.436,.021,side)
  ray.ray.direction.set(0,0,-side)
  const hits=ray.intersectObject(skull,false)
  assert.equal(part(hits[0]),11)
  assert.ok(hits.some(h=>part(h)===12))
  assert.ok(hits.some(h=>part(h)===1))
 }
})

test('one live pose supplies the selected shoulder, lip and breathing ring between visits',()=>{
 const lip=[]
 for(const {slot,advance} of riverBreaths){
  const wing={view:'pirarucu',riverSlot:slot}
  life.large[slot]={side:.4,lag:-.74}
  for(const t of [22,22.5,30,gulpAt-advance,riverPeriod+gulpAt-advance]){
   motion[slot](t)
   currentLip(slot,lip)
   assert.deepEqual(lip,riverPass(t,slot,[],life))
   const center=residents[slot].o.position.toArray()
   const target=riverTarget(wing,t,life,.52)
   const lead=.112+.359*wing.breathLook
   for(let i=0;i<3;i++)assert.ok(Math.abs(target[i]-center[i]-lead*(lip[i]-center[i]))<1e-8)
  }
 }
})

test('the breathing close-up keeps the moving lip in view and returns to a full-length pass',()=>{
 const p=new T.Vector3(),goal=new T.Vector3(),aim=new T.Vector3(),lip=[]
 for(const aspect of [.52,16/9,2.3])for(const {slot} of riverBreaths){
  const cam=new T.PerspectiveCamera(60,aspect,.01,90)
  const wing={view:'pirarucu',riverSlot:slot}
  const {o,length}=residents[slot],joints=o.material.uniforms.riverSpine.value
  life.large[slot]={side:.391,lag:-.69}
  let previous=0,close=0,wide=0
  for(let j=0;j<3*riverPeriod*30;j++){
   const t=j/30
   motion[slot](t)
   goal.fromArray(riverTarget(wing,t,life,aspect))
   cam.position.set(wing.paneOffset,1.97,1.93)
   wing.focusRange=cam.position.distanceTo(goal)
   const zoom=pirarucuZoom(wing,60,aspect)
   if(j)assert.ok(Math.abs(zoom/previous-1)<.025)
   previous=zoom
   cam.zoom=j?cam.zoom+(zoom-cam.zoom)*(1-Math.exp(-13/30)):zoom
   cam.updateProjectionMatrix()
   aim.lerp(goal,j?1-Math.exp(-15/30):1)
   cam.lookAt(aim)
   cam.updateMatrixWorld()
   p.fromArray(currentLip(slot,lip)).project(cam)
   assert.ok(Math.max(Math.abs(p.x),Math.abs(p.y))<.8)
   if(wing.breathLook===0){
    p.copy(joints[24]).multiplyScalar(length).add(o.position).project(cam)
    assert.ok(Math.abs(p.x)<.94)
    wide++
   }
   if(wing.breathLook>.98){
    assert.ok(zoom>1.36*wing.focusRange*Math.tan(Math.PI/6)*Math.min(1,aspect/1.7))
    close++
   }
  }
  assert.ok(close>45&&wide>2100)
 }
})

test('zoom slows gradually at the end of the two far-bank approaches',()=>{
 for(const [riverSlot,start] of [[0,111],[3,135]]){
  const wing={view:'pirarucu',riverSlot}
  let previous,rate
  for(let i=0;i<480;i++){
   const [x,y,z]=riverTarget(wing,start+i/120,null,16/9)
   wing.focusRange=Math.hypot(wing.paneOffset-x,1.97-y,1.93-z)
   const zoom=pirarucuZoom(wing,60,16/9)
   const speed=(zoom-previous)*120
   if(i>1)assert.ok(Math.abs(speed-rate)*120<10)
   assert.ok(zoom<5)
   previous=zoom
   rate=speed
  }
 }
})
