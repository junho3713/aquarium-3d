import test from 'node:test'
import assert from 'node:assert/strict'
import {Mesh,MeshBasicMaterial,DoubleSide,Vector3,Object3D,PlaneGeometry,Raycaster,Box3} from 'three'
import {ray,rayTurn} from '../src/east-benthos.js'
import {kit} from '../src/landscapes.js'
import {sculpt} from '../src/brook-kit.js'
import {gridNormals} from '../src/mesh-build.js'
import {eastPose,lengths} from '../src/east-tank.js'
import {bedHeight} from '../src/east-land.js'
import {sandbar} from '../src/intertidal.js'

function grid(n,m,at){
 const g=new PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...at(i%(n+1)/n,Math.floor(i/(n+1))/m))
 gridNormals(g)
 return g
}
const k=kit({grid,mesh:g=>new Mesh(g)},null,1)
ray.shape(sculpt(k))
const geometry=k.flush(null,false,{}).geometry
const {position,normal,uv,tint}=geometry.attributes
const vertices=Array.from({length:position.count},(_,i)=>({
 p:new Vector3().fromBufferAttribute(position,i),part:uv.getX(i),
 r:uv.getY(i),u:tint.getX(i),j:tint.getY(i)
}))
const parts=(tag,sign=0)=>vertices.filter(({p,part})=>part===tag&&p.z*sign>=0)
const bounds=(tag,sign)=>new Box3().setFromPoints(parts(tag,sign).map(v=>v.p))

test('one ribbon-tail batch stays within the previous mesh budget at its measured disc width',()=>{
 assert.ok(position.count<=6877&&geometry.index.count<=12488*3)
 const n=new Vector3()
 for(let i=0;i<position.count;i++)assert.ok(Math.abs(n.fromBufferAttribute(normal,i).length()-1)<1e-5)
 const size=bounds(0).getSize(n)
 assert.ok(Math.abs(size.z-1)<.015&&size.x>size.z&&size.x<1.2*size.z)
 assert.ok(size.y<.16)
})

test('the curved lids and valves tuck into the dorsal skin and all five pairs of gills open underneath',()=>{
 const body=geometry.clone().setIndex(Array.from(geometry.index.array).filter(i=>vertices[i].part===0))
 const disc=new Mesh(body,new MeshBasicMaterial({side:DoubleSide}))
 const probe=new Raycaster(),point=new Vector3(),direction=new Vector3()
 function clearance(p,side){
  probe.set(point.set(p.x,side,p.z),direction.set(0,-side,0))
  const [hit]=probe.intersectObject(disc)
  assert.ok(hit)
  return side*(p.y-hit.point.y)
 }
 for(const s of [-1,1]){
  const eye=bounds(21,s),vent=bounds(3,s)
  assert.ok(eye.min.x>vent.max.x&&vent.max.x>eye.min.x-.013)
  assert.ok(vent.max.x-vent.min.x>1.3*(eye.max.x-eye.min.x))
  for(const tag of [21,3])for(const {p,r} of parts(tag,s)){
   const gap=clearance(p,1)
   if(r===1)assert.ok(gap<0)
   else if(r<.8)assert.ok(gap>(tag===3?.0022*(1-r):0))
  }
  const gills=parts(7,s)
  assert.equal(new Set(gills.map(v=>v.j)).size,5)
  for(const {p,r,u} of gills){
   if(Math.abs(r)===1)assert.ok(clearance(p,-1)<0)
   if(Math.abs(r)<.3&&u>.9)assert.ok(clearance(p,-1)>.0014)
  }
 }
 assert.ok(bounds(8).min.x>bounds(7).max.x)
})

test('the two spines overlap at the base of the lower ribbon and the ribbon reaches the tail tip',()=>{
 const a=bounds(5,-1),b=bounds(5,1),fold=bounds(4),tail=bounds(2)
 assert.ok(a.min.x<b.min.x&&a.max.x>b.min.x&&a.max.x<b.max.x)
 assert.ok(a.min.y<0&&b.min.y<0)
 assert.ok(fold.max.x>b.max.x&&fold.min.y<tail.min.y-.039&&fold.min.y>tail.min.y-.053)
 assert.ok(Math.abs(fold.min.x-tail.min.x)<.002)
})

test('the transverse spiracles sit across the head without loose orbital filaments',()=>{
 assert.equal(parts(1).length,0)
 for(const s of [-1,1]){
  const vent=bounds(3,s),eye=bounds(21,s)
  const span=vent.getSize(new Vector3())
  assert.ok(span.z>.9*span.x&&span.z<1.23*span.x)
  assert.ok(vent.min.z<eye.min.z&&vent.max.z>eye.max.z)
 }
})

test('ribbon drag follows signed turns across the yaw seam and clears on a time jump',()=>{
 for(const dir of [-1,1]){
  const o=new Object3D()
  o.rotation.y=dir*(Math.PI-.012)
  assert.equal(rayTurn(o,2),0)
  o.rotation.y=dir*(-Math.PI+.012)
  const bend=rayTurn(o,2.03)
  assert.ok(dir*bend>.07&&dir*bend<.1)
  assert.equal(rayTurn(o,2.03),bend)
  const decay=rayTurn(o,2.06)
  assert.ok(decay*dir>0&&Math.abs(decay)<Math.abs(bend))
  assert.equal(rayTurn(o,3),0)
  o.rotation.y+=dir*.2
  assert.ok(rayTurn(o,3.1)*dir>.25)
  assert.equal(rayTurn(o,0),0)
 }
})

test('both rays clear the sand and glass with their fins fully swept down',()=>{
 const point=new Vector3(),o=new Object3D(),id='lagoon-ray'
 const reach=[[-.966,-.096,.1],[-1.221,-.041,.103],[.564,-.01,.015],[.01,-.128,.498],[-.14,-.094,.464],[.18,-.093,.458]]
 for(const [i,size] of lengths[id].entries())for(let t=0;t<360;t+=.2){
  eastPose(id,t,o,i)
  for(const [x,y,z] of reach)for(const s of [-1,1]){
   point.set(x,y,z*s).multiplyScalar(size).applyQuaternion(o.quaternion).add(o.position)
   const ground=sandbar(point.x,point.z,bedHeight(point.x,point.z))
   assert.ok(point.y>ground+.15&&point.z<-.3)
  }
 }
})
