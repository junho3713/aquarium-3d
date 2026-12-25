import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {first,step,R,floorY} from '../src/course.js'
import {kit} from '../src/landscapes.js'
import {cleaningLedge} from '../src/cleaning-ledge.js'
import {cleanerPose} from '../src/reef-life.js'
import {Seabed} from '../src/swim-space.js'

const {sin,cos,PI}=Math
const home=first+4.5*step+.45
const den=(s,x,y)=>new T.Vector3(R-(R-x)*cos((home+s)/R),y,-(R-x)*sin((home+s)/R))
const eye=den(-.55,1.74,floorY(home-.55)+1.58)
const aim=den(-.71,4.21,2.305)

function grid(n,m,at){
 const g=new T.PlaneGeometry(1,1,n,m)
 for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
  g.attributes.position.setXYZ(j*(n+1)+i,...at(i/n,j/m))
 }
 g.computeVertexNormals()
 return g
}

const material=()=>new T.MeshBasicMaterial({side:T.DoubleSide})
const seabed=new Seabed(-4.6,R)
const k=kit({grid,material,mesh:(g,m)=>new T.Mesh(g,m),seabed},null,8291)
const reef=cleaningLedge({k,material,den})

test('the complete cleaning station is one indexed solid in the seabed',()=>{
 assert.equal(k.objects.length,1)
 const g=reef.geometry
 // Original limestone and colonies plus at most 18k more triangles
 // for the folded sponge rims and individual polyp tentacles.
 assert.ok(g.index.count/3<=38052+18000)
 assert.ok(g.index.array.every(i=>i<g.attributes.position.count))
 for(const attr of Object.values(g.attributes))assert.ok(attr.array.every(Number.isFinite))
 const high=den(-.51,5.27,3)
 assert.ok(seabed.at(high.x,high.z)>2.71)
 g.computeBoundingBox()
 assert.ok(g.boundingBox.min.y< -4.6&&g.boundingBox.max.y<3.65)
})

test('the close view has a continuous reef behind the head, with attached colonies',()=>{
 const camera=new T.PerspectiveCamera(60,16/9,.035,85)
 camera.position.copy(eye)
 camera.lookAt(aim)
 camera.zoom=eye.distanceTo(aim)*2*Math.tan(PI/6)/.76
 camera.updateProjectionMatrix()
 camera.updateMatrixWorld()
 const ray=new T.Raycaster(),parts=new Set()
 for(let j=-6;j<=6;j++)for(let i=-11;i<=11;i++){
  ray.setFromCamera(new T.Vector2(i/11,j/6),camera)
  const [hit]=ray.intersectObject(reef,false)
  assert.ok(hit&&hit.distance>1.52)
  parts.add(reef.geometry.attributes.uv.getX(hit.face.a))
 }
 assert.deepEqual(parts,new Set([0,1,2,3]))
})

test('sponge mouths have uneven lips and a recess below each rim',()=>{
 const {position,uv}=reef.geometry.attributes
 const index=i=>new T.Vector3().fromBufferAttribute(position,i)
 const mean=points=>points.reduce((sum,p)=>sum.add(p),new T.Vector3()).divideScalar(points.length)
 let count=0
 for(let i=0;i<position.count;i++){
  if(uv.getX(i)!==1)continue
  const ring=j=>Array.from({length:18},(_,k)=>index(i+13*k+j))
  const lip=ring(8),tip=mean(lip),root=mean(ring(0)),bore=mean(ring(12))
  const axis=tip.clone().sub(root).normalize()
  const height=lip.map(p=>p.sub(tip).dot(axis))
  assert.ok(Math.max(...height)-Math.min(...height)>.001)
  assert.ok(tip.sub(bore).dot(axis)>.006)
  i+=19*13-1
  count++
 }
 assert.equal(count,29)
})

test('every polyp bears a crown of separate fine tapered tentacles',()=>{
 const {position,uv}=reef.geometry.attributes
 const point=i=>new T.Vector3().fromBufferAttribute(position,i)
 const counts=[]
 for(let i=0;i<position.count;i++){
  if(uv.getX(i)===2&&uv.getX(i-1)!==2)counts.push(0)
  if(uv.getX(i)!==3)continue
  const root=point(i).distanceTo(point(i+10))
  const tip=point(i+4).distanceTo(point(i+14))
  assert.ok(tip<.14*root)
  assert.ok(point(i).distanceTo(point(i+4))>.003)
  counts[counts.length-1]++
  i+=24
 }
 assert.equal(counts.length,19)
 assert.ok(counts.every(n=>n>=11))
 assert.ok(new Set(counts).size>1)
})

test('the opening clears the cleaner and moving jaw for two visits',()=>{
 const eel=new T.Object3D(),shrimp=new T.Object3D(),ray=new T.Raycaster()
 eel.position.copy(den(0,4.55,2.29))
 eel.rotation.set(.028,-home/R-2.16,.062,'YZX')
 eel.scale.setScalar(1.92)
 for(let j=0;j<70;j++){
  const t=j*.403
  cleanerPose(shrimp,eel,t)
  const lip=eel.localToWorld(new T.Vector3(.466+.034*sin(t*.61),.049+.032*sin(t*.71),
   -.028*sin(t*.53+.466*4)))
  for(const target of [shrimp.position,lip]){
   ray.set(eye,target.clone().sub(eye).normalize())
   ray.far=eye.distanceTo(target)+.014
   assert.equal(ray.intersectObject(reef,false).length,0)
  }
 }
})

test('the moray has a sheltered passage from the cheeks through the tail',()=>{
 const down=new T.Vector3(0,-1,0),up=new T.Vector3(0,1,0)
 // Centreline samples include the lateral bend under the overhang.
 for(const [s,x,y,clearance] of [
  [-.816,4.097,2.416,.203],[-.516,4.226,2.406,.214],
  [-.219,4.401,2.368,.216],[-.04,4.561,2.311,.177],
  [.181,4.904,2.245,.133],[.379,5.106,2.197,.106],[.601,5.254,2.138,.071]
 ]){
  for(const axis of [down,up]){
   const ray=new T.Raycaster(den(s,x,y),axis)
   const [hit]=ray.intersectObject(reef,false)
   // The nose protrudes beyond the roof into open water.
   if(s<-.8&&axis===up)assert.equal(hit,undefined)
   else assert.ok(hit?.distance>clearance)
  }
 }
})
