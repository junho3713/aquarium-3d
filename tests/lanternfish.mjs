import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {lanternfish} from '../src/lanternfish.js'
import {twilightViews} from '../src/twilight.js'
function grid(n,m,fn){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...fn(i%(n+1)/n,Math.floor(i/(n+1))/m))
 g.computeVertexNormals()
 return g
}
const material=(fragmentShader,vertexShader,opts)=>new T.ShaderMaterial({vertexShader,fragmentShader,side:T.DoubleSide,...opts})
const k=kit({grid,mesh:(g,m)=>new T.Mesh(g,m)},null,7281)

for(const distant of [false,true]){
 const size=distant?'shoal':'portrait'
 const o=lanternfish({k,material},distant)
 const g=o.geometry,{position:p,normal,tint,uv}=g.attributes
 const point=i=>new T.Vector3().fromBufferAttribute(p,i)
 const lights=[],eyes=[]
 for(let i=0;i<p.count;i++){
  const r=Math.hypot(tint.getX(i),tint.getY(i))
  if(uv.getX(i)===1&&r<.001)lights.push(point(i))
  if(uv.getX(i)===2&&r<.015)eyes.push(point(i))
 }

 test(size+' has a single opaque indexed draw with a forked tail and nine independent webs',()=>{
  assert.ok(o.isMesh)
  assert.equal(o.material.transparent,false)
  assert.equal(o.material.alphaToCoverage,true)
  assert.equal(o.material.depthWrite,true)
  assert.equal(g.groups.length,0)
  assert.ok(g.index.count/3<(distant?1800:15000))
  assert.ok(g.index.array.every(i=>i<p.count))
  for(const a of Object.values(g.attributes)){
   assert.equal(a.count,p.count)
   assert.ok(a.array.every(Number.isFinite))
  }
  g.computeBoundingBox()
  assert.equal(g.boundingBox.min.x,-.5)
  assert.equal(g.boundingBox.max.x,.5)
  const edges=new Set(),parts=new Set()
  for(let i=0;i<p.count;i++){
   const v=point(i)
   assert.ok(g.boundingSphere.containsPoint(v))
   assert.ok(Math.abs(v.y)<.16&&Math.abs(v.z)<.111)
   assert.ok(new T.Vector3().fromBufferAttribute(normal,i).length()>.99)
   if(v.x<-.49){
    assert.ok(Math.abs(v.y)>.07)
    edges.add(Math.sign(v.y))
   }
   const type=uv.getX(i)
   if(type>=4&&!(type===4&&v.y===0))parts.add(type+':'+(type===4?Math.sign(v.y):type===7||type===8?Math.sign(v.z):0))
  }
  assert.equal(edges.size,2)
  assert.deepEqual(parts,new Set(['4:1','4:-1','5:0','6:0','7:-1','7:1','8:-1','8:1','9:0']))
 })

 test(size+' keeps the photophores directly on the body, including the thin caudal peduncle',()=>{
  const body=new T.Mesh(g.clone(),o.material)
  body.geometry.setIndex(Array.from(g.index.array).filter(i=>uv.getX(i)===0))
  assert.equal(lights.length,84)
  for(const side of [-1,1]){
   const sockets=lights.filter(q=>Math.sign(q.z)===side)
   assert.equal(sockets.length,42)
   assert.equal(sockets.filter(q=>q.y<0&&q.x<-.275).length,4)
   assert.ok(sockets.filter(q=>q.y<-.035).length>20)
   for(const q of sockets){
    const ray=new T.Raycaster(q,new T.Vector3(0,-q.y,-q.z).normalize())
    const hit=ray.intersectObject(body)[0]
    assert.ok(hit&&hit.distance<.003,'lamp seat at '+q.toArray())
   }
  }
 })

 test(size+' tapers the jaw below the cheek without turning its corner upward',()=>{
  for(const side of [-1,1]){
   const lip=[]
   for(let i=0;i<p.count;i++){
    if(uv.getX(i)===3&&tint.getZ(i)===0&&p.getZ(i)*side>0&&tint.getY(i)===.5)lip.push(point(i))
   }
   assert.ok(lip.length>=8&&lip[0].x>.49&&lip.at(-1).x<.31)
   for(let i=1;i<lip.length;i++){
    assert.ok(lip[i].x<lip[i-1].x)
    assert.ok(lip[i].y<lip[i-1].y)
   }
  }
 })

 test(size+' retains a luminous footprint in the 720p twilight wide view',()=>{
  const [x,y,z,length]=twilightViews.lanternfish
  const school=twilightViews['lantern-school'].slice(0,3)
  const camera=new T.PerspectiveCamera(60,16/9,.035,85)
  camera.zoom=1.2;camera.lookAt(...school)
  camera.updateProjectionMatrix();camera.updateMatrixWorld()
  const pose=new T.Object3D()
  pose.position.set(...(distant?school:[x,y,z]))
  pose.rotation.set(-.116,Math.atan2(-x,-z)-.172,.093,'YZX')
  pose.scale.setScalar(distant?.114:length)
  pose.updateMatrixWorld()
  const clip=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(pose.matrixWorld)
  const diameters=[]
  let spill=0
  for(let i=0;i<p.count;i++){
   if(uv.getX(i)===0&&p.getY(i)<0&&tint.getY(i)>.11)spill++
   if(uv.getX(i)!==1||p.getZ(i)<0||tint.getX(i)!==0||tint.getY(i)!==0)continue
   // The centre row of each patch runs between its outer lens margins.
   let j=1
   while(tint.getX(i+j)<1)j++
   const a=point(i+j).applyMatrix4(clip),b=point(i-j).applyMatrix4(clip)
   diameters.push(Math.hypot((a.x-b.x)*640,(a.y-b.y)*360))
  }
  assert.equal(diameters.length,42)
  assert.ok(diameters.sort((a,b)=>a-b)[21]>(distant?.95:2.3))
  assert.ok(spill>80)
 })

 test(size+' exposes the pupils and paired lights from just below either flank',()=>{
  for(const side of [-1,1]){
   const origin=new T.Vector3(1.7,-2.44,4.8*side)
   const visible=(centre,tag)=>{
    // Offset slightly to miss the shared central vertex of a radial patch.
    const path=centre.clone().addScalar(.00042).sub(origin).normalize()
    const hit=new T.Raycaster(origin,path).intersectObject(o)[0]
    return hit&&uv.getX(hit.face.a)===tag
   }
   const near=v=>Math.sign(v.z)===side
   assert.ok(visible(eyes.find(near),2))
   const shown=lights.filter(v=>near(v)&&visible(v,1))
   assert.ok(shown.length>=39)
   assert.ok(shown.some(v=>v.x>.45)&&shown.some(v=>v.x<-.32))
  }
 })
}

test('the habitat can build both templates without a shader uniform dictionary',()=>{
 const api={k,material:()=>new T.MeshBasicMaterial()}
 for(const low of [false,true])assert.ok(lanternfish(api,low).isMesh)
 assert.equal(k.objects.length,4)
})
