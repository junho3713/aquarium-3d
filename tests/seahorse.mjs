import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {greatSeahorse} from '../src/seahorse.js'

const V=(...q)=>new T.Vector3(...q)
function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),{position,uv}=g.attributes
 for(let i=0;i<position.count;i++){
  const u=i%(n+1)/n,v=Math.floor(i/(n+1))/m
  position.setXYZ(i,...point(u,v))
  uv.setXY(i,u,v)
 }
 g.computeVertexNormals()
 return g
}
const material=(fragmentShader,vertexShader,opts,uniforms)=>new T.ShaderMaterial({
 fragmentShader,vertexShader,side:T.DoubleSide,uniforms,...opts
})
const make=greatSeahorse({grid,material}),mesh=make()
const g=mesh.geometry,{position,normal,tint,uv}=g.attributes
const cast=(origin,dir)=>new T.Raycaster(origin,dir).intersectObject(mesh,false)
const part=hit=>tint.getX(hit.face.a)

test('seahorses share a single indexed mesh with independent pigments and movement',()=>{
 const dark=make({tone:1,phase:2.5})
 assert.equal(dark.geometry,g)
 assert.equal(mesh.material.uniforms.seaTone.value,0)
 assert.equal(dark.material.uniforms.seaTone.value,1)
 assert.equal(dark.material.uniforms.seaPhase.value,2.5)
 assert.equal(mesh.material.uniforms.seaPhase.value,0)
 assert.ok(mesh.material.transparent&&mesh.material.forceSinglePass)
 assert.equal(g.groups.length,0)
 assert.ok(g.index.count/3<21000)
 g.computeBoundingBox()
 const {min,max}=g.boundingBox
 assert.ok(min.y>-.09&&max.y<.93&&max.y-min.y>.99)
 assert.ok(min.x>-.25&&max.x<.2&&max.z<.08&&min.z>-.08)
 for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
 const n=V()
 for(let i=0;i<normal.count;i++)assert.ok(n.fromBufferAttribute(normal,i).length()>.99)
})

test('tail winds around the strand without crossing its .035 radius',()=>{
 const segment=new T.Line3(),q=V(),origin=V(),sectors=new Set()
 let nearest=Infinity
 for(let i=0;i<g.index.count;i+=3){
  const k=g.index.getX(i)
  if(tint.getX(k)!==0||tint.getY(k)>23)continue
  const x=position.getX(k),y=position.getY(k)
  sectors.add(Math.floor(8*Math.atan2(y,x)/Math.PI))
  for(let j=0;j<3;j++){
   segment.start.fromBufferAttribute(position,g.index.getX(i+j)).z=0
   segment.end.fromBufferAttribute(position,g.index.getX(i+(j+1)%3)).z=0
   segment.closestPointToPoint(origin,true,q)
   nearest=Math.min(nearest,q.length())
  }
 }
 assert.ok(sectors.size>=14)
 assert.ok(nearest>.035&&nearest<.0365)
 assert.equal(cast(V(0,0,1),V(0,0,-1)).length,0)
})

test('eyes, gill covers, coronet, dorsal and pectoral fins are exposed',()=>{
 for(const s of [-1,1]){
  for(const [x,y,id] of [[.012,.791,2],[-.064,.771,5],[-.109,.897,3],
   [-.197,.338,6],[-.131,.718,7]]){
   const [hit]=cast(V(x,y,s),V(0,0,-s))
   assert.equal(part(hit),id)
  }
 }
 const axis=V(.898,-.442,0).normalize()
 const tip=V(.178,.697,0).addScaledVector(axis,.16)
 const [bore]=cast(tip,axis.negate())
 assert.equal(part(bore),1)
 assert.ok(bore.distance>.18,'snout bore must return inside the lip')
})

test('all fin roots are inserted into the body',()=>{
 const p=V()
 for(let i=0;i<tint.count;i++){
  if(tint.getX(i)<6||uv.getY(i)!==0)continue
  p.fromBufferAttribute(position,i)
  assert.ok(cast(p,V(0,0,p.z<0?-1:1)).some(hit=>part(hit)<6))
 }
})
