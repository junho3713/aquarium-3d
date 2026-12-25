import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {lagoon} from '../src/lagoon.js'

function grid(n,m,fn){
 const g=new T.PlaneGeometry(1,1,n,m)
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  g.attributes.position.setXYZ(j*(n+1)+i,...fn(i/n,j/m))
 }
 g.computeVertexNormals()
 return g
}

const material=(fragmentShader,vertexShader,opts,uniforms)=>new T.ShaderMaterial({
 fragmentShader,vertexShader,uniforms,side:T.DoubleSide,...opts
})
const k=kit({grid,material,mesh:(g,m)=>new T.Mesh(g,m)},null,8859)
const motion=[],fish=[],school=Array.from({length:6},()=>({}))
const discs=Array.from({length:3},()=>new T.Vector4())
function animal(model,size,x,y,d){
 const o=new T.Object3D()
 o.position.set(x,y,-d)
 o.scale.setScalar(size)
 fish.push(o)
 return o
}
const reef=lagoon({k,material,animal,school,motion,discs})
const g=reef.geometry
const {position:p,normal,uv}=g.attributes

test('lagoon banks share one finite mesh without growing the original triangle count',()=>{
 assert.equal(k.objects.length,1)
 assert.ok(g.index.count/3<=43628)
 assert.ok(g.index.array.every(i=>i<p.count))
 for(const attr of Object.values(g.attributes)){
  assert.equal(attr.count,p.count)
  assert.ok(attr.array.every(Number.isFinite))
 }
 const axis=new T.Vector3()
 for(let i=0;i<p.count;i++)assert.ok(axis.fromBufferAttribute(normal,i).length()>.99)
 // Preserve the next seed sample used by tropical schools downstream.
 assert.equal(k.rnd(),.8968470378313214)
})

test('the wing corridor and the scad lane clear the banks even at peak deflection',()=>{
 const colonies=new Set(),peaks=[0,0,0]
 for(let i=0;i<p.count;i++){
  const kind=uv.getX(i)
  if(kind===1||kind===2)continue
  const x=Math.abs(p.getX(i)),y=p.getY(i),d=-p.getZ(i)
  const reach=(kind===6?.092:kind===4||kind===5?.043:0)*uv.getY(i)**2
  const vx=1.34*reach,vz=.79*reach
  assert.ok(x+vx<7.796&&d-vz>20.81&&d+vz<31.24&&y<3.76)
  if(y<.47)continue
  assert.ok(x-vx>6.53||d-vz>29.8)
  if(x-vx<4.39&&d+vz>29.95)assert.ok(y<2.15)
  const bank=d>29.96?1:p.getX(i)<0?0:2
  peaks[bank]=Math.max(y,peaks[bank])
  colonies.add(kind)
 }
 for(const kind of [3,4,5,6,8])assert.ok(colonies.has(kind))
 assert.ok(peaks.every(y=>y>2.18))
})

test('the sandy centre remains continuous across the full ray pass',()=>{
 const down=new T.Vector3(0,-1,0)
 for(const x of [-5.5,-2.35,0,2.35,5.5])for(const d of [22.31,26.04,29.48]){
  const ray=new T.Raycaster(new T.Vector3(x,3.63,-d),down)
  const hits=ray.intersectObject(reef,false)
  assert.ok(hits.length&&hits[0].point.y<.47)
  assert.ok(hits.some(hit=>uv.getX(hit.face.a)===1&&hit.point.y>.26))
 }
})

test('soft shadows follow the original ray poses and all eight scad without new frame buffers',()=>{
 const uniforms=reef.material.uniforms
 assert.equal(uniforms.discs.value,discs)
 assert.equal(fish.length,8)
 assert.equal(uniforms.scad.value.length,fish.length)
 const last=fish.map(()=>new T.Vector3())
 for(let tick=0;tick<=1200;tick++){
  for(const step of motion)step(tick/30)
  fish.forEach((o,i)=>{
   assert.equal(uniforms.scad.value[i],o.position)
   assert.ok(o.position.y>2.41&&o.position.y<3.29)
   assert.ok(o.position.z< -30.13&&o.position.z> -30.95)
   assert.ok(Math.abs(o.position.x)<4.02)
   if(tick)assert.ok(last[i].distanceTo(o.position)<.041)
   last[i].copy(o.position)
  })
 }
})
