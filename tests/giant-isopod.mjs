import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {isopod,carapace,steps} from '../src/giant-isopod.js'
import {deepSea} from '../src/deep-sea.js'

function grid(n,m,fn){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...fn(i%(n+1)/n,Math.floor(i/(n+1))/m))
 g.computeVertexNormals()
 return g
}
const material=()=>new T.MeshBasicMaterial({side:T.DoubleSide})
const k=kit({grid,mesh:(g,m)=>new T.Mesh(g,m)},null,7281)
isopod(k)
const bug=k.flush(null,false,material(carapace,steps)),g=bug.geometry
const {position:p,uv}=g.attributes
const contacts=new Map()
for(let i=0;i<p.count;i++){
 const key=uv.getX(i)*Math.sign(p.getZ(i))
 if(p.getY(i)<.002&&(!contacts.has(key)||p.getY(i)<contacts.get(key).y)){
  assert.ok(Math.abs(key)>=3&&Math.abs(key)<=9)
  assert.equal(uv.getY(i),1)
  contacts.set(key,new T.Vector3().fromBufferAttribute(p,i))
 }
}

test('the overlapping shields, limbs and mouthparts fit a single indexed draw',()=>{
 assert.equal(k.objects.length,1)
 assert.ok(g.index.count/3<=23000)
 assert.ok(g.index.array.every(i=>i<p.count))
 for(const attr of Object.values(g.attributes)){
  assert.equal(attr.count,p.count)
  assert.ok(attr.array.every(Number.isFinite))
 }
 g.computeBoundingBox()
 const size=g.boundingBox.getSize(new T.Vector3()).toArray()
 for(const [i,limit] of [.89,.23,.53].entries())assert.ok(size[i]<=limit&&size[i]>.85*limit)
 assert.ok(g.boundingBox.min.y>=0)
 assert.equal(contacts.size,14)
 const crowns=new Map()
 for(let i=0;i<p.count;i++){
  const tag=uv.getX(i)
  if(tag<11||tag>22||Math.abs(p.getZ(i))>.001)continue
  if(!crowns.has(tag))crowns.set(tag,new T.Box3())
  crowns.get(tag).expandByPoint(new T.Vector3().fromBufferAttribute(p,i))
 }
 assert.equal(crowns.size,12)
 for(let j=11;j<22;j++){
  assert.ok(crowns.get(j).min.x<crowns.get(j+1).max.x)
  assert.ok(crowns.get(j).max.y-crowns.get(j).min.y>.009)
 }
})

test('eyes sit inside their orbital margins and both pairs of feelers respond independently',()=>{
 for(const side of [-1,1]){
  for(const x of [.219,.245,.268]){
   const ray=new T.Raycaster(new T.Vector3(x,.11,.31*side),new T.Vector3(0,0,-side))
   const [lens,head]=ray.intersectObject(bug)
   assert.ok(Math.abs(lens.uv.x-1)<.0001)
   assert.ok(Math.abs(head.uv.x-24)<.0001)
   assert.ok(head.distance-lens.distance<.019)
  }
  const tips=[0,0]
  for(let i=0;i<p.count;i++){
   if(uv.getX(i)!==2||side*p.getZ(i)<=0)continue
   const index=uv.getY(i)>0?1:0
   tips[index]=Math.max(tips[index],p.getX(i))
  }
  assert.ok(tips[0]>.395&&tips[0]<.42&&tips[1]>.5)
 }
})

test('all fourteen planted claws stay on the actual basalt shelf including during yaw',()=>{
 const {scene,residents,animate}=deepSea({grid,material,squid:[new T.BufferGeometry()],t:{value:0},scale:{value:1}})
 const moving=residents.find(f=>f.model==='isopod').o
 // Keep only the local rock triangles for the downward rays. A flat
 // plane would miss feet stepping into the eroded lip of the shelf.
 const vertices=[]
 for(const tile of scene.children){
  const {position:v}=tile.geometry.attributes
  if(!v||!tile.geometry.index||residents.some(f=>f.o===tile))continue
  const ix=tile.geometry.index.array
  const near=j=>v.getX(j)>.03&&v.getX(j)<1.48&&v.getZ(j)>-3.6&&v.getZ(j)<-2.39&&v.getY(j)>-1.57&&v.getY(j)<-1.38
  for(let i=0;i<ix.length;i+=3){
   if(!near(ix[i])&&!near(ix[i+1])&&!near(ix[i+2]))continue
   for(let j=0;j<3;j++)vertices.push(v.getX(ix[i+j]),v.getY(ix[i+j]),v.getZ(ix[i+j]))
  }
 }
 const bed=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 const rock=new T.Mesh(bed,material())
 const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0))
 const axis=new T.Vector3(0,1,0)
 // One whole joint period of the crawl and turn, plus the critical
 // front-foot approach to the shelf edge between 118 and 121 seconds.
 const period=2*Math.PI/(.31*.04)
 for(let t=0;t<period;t+=t>117&&t<122?.125:2.23){
  animate(t)
  const a=.31*t
  assert.ok(moving.position.distanceTo(new T.Vector3(.723+.155*Math.sin(a*.64),-1.463,-2.96+.049*Math.cos(a)))<1e-8)
  assert.ok(Math.abs(moving.rotation.y-(-.54+.184*Math.sin(a)))<1e-8)
  let grounded=0
  for(const [key,foot] of contacts){
   const shift=.338*(Math.abs(key)-3)+(key>0?.5:0)
   const phase=.78*t+shift
   if(phase%1>=.652)continue
   grounded++
   const at=.31*(Math.floor(phase)+.326-shift)/.78
   const home=new T.Vector3(.723+.155*Math.sin(at*.64),-1.463,-2.96+.049*Math.cos(at))
   const p=foot.clone().applyAxisAngle(axis,-.54+.184*Math.sin(at)).add(home)
   ray.ray.origin.set(p.x,0,p.z)
   const [surface]=ray.intersectObject(rock)
   assert.ok(surface)
   const air=p.y-surface.point.y
   assert.ok(air>=0&&air<.001,`foot ${key} at ${t} gap ${air}`)
  }
  assert.ok(grounded>=7)
 }
})
