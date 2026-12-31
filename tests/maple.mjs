import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {streamMaple} from '../src/maple.js'
import {driftPeriod} from '../src/maple-drift.js'
import {stream} from '../src/meadow-route.js'

const V=(...p)=>new T.Vector3(...p)
const group=new T.Group(),stems=[]
const material=(fragmentShader,vertexShader,opts={})=>
 new T.ShaderMaterial({vertexShader,fragmentShader,side:T.DoubleSide,...opts})
const mesh=(g,m)=>{const o=new T.Mesh(g,m);group.add(o);return o}
function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m)
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++)g.attributes.position.setXYZ(j*(n+1)+i,...point(i/n,j/m))
 g.computeVertexNormals()
 return g
}
const k=kit({grid,material,mesh},null,6)
const add=k.add
// Recover the physical centre of each stem ring from its actual vertices,
// skipping the duplicated seam. No access to the authored splines is needed.
k.add=function(g,tint,tag,ao){
 if(g.isPlaneGeometry||g.type==='PlaneGeometry'){
  const {widthSegments:n,heightSegments:m}=g.parameters
  const rings=[]
  for(let i=0;i<=n;i++){
   const centre=V()
   for(let j=0;j<m;j++)centre.add(V().fromBufferAttribute(g.attributes.position,j*(n+1)+i))
   rings.push(centre.multiplyScalar(1/m))
  }
  stems.push({tag,rings})
 }
 return add(g,tint,tag,ao)
}
const tree=streamMaple({k,material}),g=tree.geometry
const {position:p,tint:b,uv:u,normal:n}=g.attributes

test('the two boughs and their foliage share a single opaque draw',()=>{
 assert.deepEqual(group.children,[tree])
 assert.equal(tree.material.transparent,false)
 assert.ok(g.index.count<=17000*3)
 assert.equal(g.groups.length,0)
 for(const attr of Object.values(g.attributes))assert.ok(attr.array.every(Number.isFinite))
 for(let i=0;i<p.count;i++)assert.ok(V().fromBufferAttribute(n,i).length()>.99)
 for(let i=0;i<g.index.count;i+=3){
  const triangle=new T.Triangle(...[0,1,2].map(j=>V().fromBufferAttribute(p,g.index.getX(i+j))))
  assert.ok(triangle.getArea()>1e-11)
 }
})

test('three actual leaves clear the canopy, touch their rings and float with the ripples',()=>{
 const motion=[],ripple=new T.Vector4(),k=kit({grid,material,mesh},null,6)
 const tree=streamMaple({k,motion,material:(fs,vs,opts,uniforms)=>Object.assign(material(fs,vs,opts),{uniforms})},ripple)
 assert.equal(k.objects.length,1)
 assert.equal(tree.geometry.index.count,g.index.count)
 assert.equal(motion.length,1)
 const flight=tree.material.uniforms.leafFlight.value
 const a=tree.geometry.attributes
 const stems=flight.map(()=>new Set())
 for(let i=0;i<a.position.count;i++){
  const tag=a.tint.getZ(i)-2
  if(tag<0)continue
  assert.equal(a.uv.getX(i),3)
  if(a.tint.getX(i)===0)stems[tag].add(V().fromBufferAttribute(a.position,i).toArray().join())
 }
 const sources=stems.map(s=>{
  assert.equal(s.size,1,'select a single connected blade per matrix')
  return V(...[...s][0].split(',').map(Number))
 })
 const [sample]=motion,p=V()
 for(const [i,hit] of [7.9,18.5,31.4].entries()){
  const start=sources[i]
  sample(hit+.001)
  const origin=ripple.clone()
  assert.ok(origin.w>.99&&origin.z<.002)
  p.copy(start).applyMatrix4(flight[i])
  assert.ok(Math.hypot(p.x-origin.x,p.z-origin.y)<.002)
  const end=[34.7,12.8,35.94][i]
  let previous=p.x
  for(let j=1;j<end*20;j++){
   sample(hit+j/20)
   p.copy(start).applyMatrix4(flight[i])
   assert.ok(Math.abs(p.y-stream.water)<.05)
   assert.ok(tree.geometry.boundingSphere.distanceToPoint(p)<-.14,'tip stays inside the culling sphere')
   assert.ok(p.z> -4.35&&p.z< -1.31)
   assert.ok(p.x>previous&&p.x-previous<.027)
   previous=p.x
  }
  assert.ok(previous>8.37,'fully behind the side return before recycling')
  for(const loop of [2,87,-3]){
   sample(hit+loop*driftPeriod+.001)
   assert.ok(ripple.clone().sub(origin).lengthSq()<1e-8)
  }
 }
})

test('a water-level crop keeps all travelling blades even without their parent branches',()=>{
 const motion=[],ripple=new T.Vector4()
 const tree=streamMaple({k:kit({grid,material,mesh},null,6),motion,material},ripple)
 const {index,attributes:{tint},drawRange}=tree.geometry
 const moving=Array.from(index.array).filter(i=>tint.getZ(i)>1.5)
 assert.deepEqual([...new Set(moving.map(i=>tint.getZ(i)))].sort(),[2,3,4])
 for(const aspect of [16/9,375/812]){
  const camera=new T.PerspectiveCamera(60,aspect,.035,85)
  camera.zoom=8
  for(const t of [7.901,18.501,31.401]){
   motion[0](t)
   camera.position.set(ripple.x,stream.water,.69)
   camera.updateMatrixWorld()
   for(const pick of [false,true]){
    if(pick)camera.setViewOffset(1280*aspect,1280,640*aspect-3,637,7,7)
    else camera.clearViewOffset()
    tree.onBeforeRender(null,null,camera)
    assert.equal(drawRange.count,moving.length)
    assert.deepEqual([...index.array.slice(drawRange.start)],moving)
   }
  }
 }
 const top=new T.OrthographicCamera(-9,9,5,-5,.01,60)
 top.position.set(0,10,-4.2)
 top.up.set(0,0,-1)
 top.lookAt(0,0,-4.2)
 top.updateMatrixWorld()
 tree.onBeforeRender(null,null,top)
 assert.deepEqual(drawRange,{start:0,count:index.count})
})

test('both wall roots are flush and the inward sprays stay clear through the full breeze',()=>{
 const wanted=[V(-8.248,4.42,-2.78),V(8.248,4.6,-3.51)]
 const roots=stems.filter(s=>Math.abs(s.rings[0].x)>8.247)
 assert.equal(roots.length,2)
 for(const w of wanted)assert.ok(roots.some(s=>s.rings[0].distanceTo(w)<1e-6))
 for(const side of [-1,1]){
  const extents=new T.Box3()
  for(let i=0;i<p.count;i++){
   const v=V().fromBufferAttribute(p,i)
   if(v.x*side<0)continue
   v.x*=side
   extents.expandByPoint(v)
  }
  assert.ok(extents.max.x<=8.248001)
  assert.ok(Math.abs(extents.min.x-(side<0?4.05:3.9))<.04)
  assert.ok(extents.min.y-.0202>=3.25&&extents.max.y+.0202<=5.3)
  assert.ok(extents.min.z-.016>=-4.9&&extents.max.z+.016<=-1.85)
 }
})

test('every fork, opposite leaf pair and lobe has a physical attachment',()=>{
 const base=new Map()
 for(let i=0;i<p.count;i++)if(u.getX(i)===3&&b.getX(i)===0){
  const v=V().fromBufferAttribute(p,i),key=v.toArray().join()
  if(!base.has(key))base.set(key,{v,lobes:0})
  base.get(key).lobes++
 }
 const shoots=[],nodes=[],petioles=[]
 for(const {tag,rings} of stems){
  const start=rings[0]
  if(tag===2){
   assert.ok(shoots.some(v=>v.distanceTo(start)<1e-6))
   petioles.push(rings)
  }else{
   if(Math.abs(start.x)<8.247)assert.ok(nodes.some(v=>v.distanceTo(start)<1e-6))
   if(tag===1)shoots.push(...rings.slice(1))
   nodes.push(...rings)
  }
 }
 assert.equal(base.size,petioles.length)
 assert.ok(base.size>200)
 for(const node of shoots)assert.equal(petioles.filter(r=>node.distanceTo(r[0])<1e-6).length,2)
 for(const {v,lobes} of base.values()){
  assert.ok(lobes===5||lobes===7)
  assert.ok(petioles.some(r=>v.distanceTo(r.at(-1))<1e-6))
 }
})
