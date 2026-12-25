import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {galleries,exterior} from '../src/galleries.js'
import {shoreGlass,shoreX,shoreY,shoreD,shoreViews} from '../src/shore-cases.js'

const scene=new T.Scene()
const mesh=(g,m)=>{const o=new T.Mesh(g,m);scene.add(o);return o}
const k=kit({mesh},null,47)
const ink=[.059,.087,.116],metal=[.213,.294,.351],light=[.469,.901,1]
const solid=new T.MeshBasicMaterial()
const panel=(x,y,d,w,h,l,c=ink,id=2)=>k.box(x,y,-d,w,h,l,c,id)
function sign(_,x,y,d,w,h,title,english,accent,rotation=0){
 const o=mesh(new T.PlaneGeometry(w,h),solid)
 o.position.set(x,y,-d);o.rotation.y=rotation
 o.userData={title,english}
}
exterior(panel,metal)
galleries({k,panel,scene,sign,metal,ink,light})
const walls=k.flush(null,false,solid)
shoreGlass(k)
const glass=k.flush(null,false,new T.MeshBasicMaterial({transparent:true}))
scene.updateMatrixWorld()
const P=(x,y,d)=>new T.Vector3(x,y,-d)
function first(from,to){
 return new T.Raycaster(from,to.clone().sub(from).normalize(),0,from.distanceTo(to)).intersectObjects(scene.children,false)[0]
}

test('two west-facing panes share a glass batch at the advertised habitat coordinates',()=>{
 assert.equal(shoreX,20.49)
 assert.equal(shoreY,.93)
 assert.deepEqual(shoreD,{cuttlefish:15.405,'garden-eel':22.495})
 assert.deepEqual(shoreViews,{cuttlefish:'cuttle-reef','garden-eel':'eel-garden'})
 const {attributes:{uv,normal},index}=glass.geometry
 assert.equal(index.count,12)
 for(let i=0;i<uv.count;i++){
  assert.equal(uv.getX(i),7)
  assert.equal(normal.getX(i),-1)
 }
 for(const d of Object.values(shoreD)){
  for(const dz of [-1.249,-.71,0,.58,1.249])for(const y of [.931,1.53,2.129]){
   const hit=first(P(17.23,y,d+dz),P(21.57,y,d+dz))
   assert.equal(hit.object,glass)
   assert.ok(Math.abs(hit.point.x-shoreX)<1e-5)
  }
  for(const z of [13.91,18.95,23.85]){
   const hit=first(P(17.8,1.58,z),P(20.58,1.53,d))
   assert.equal(hit.object,glass)
  }
 }
})

test('frames, recessed lights, signs and the original floor remain visible',()=>{
 for(const [id,d] of Object.entries(shoreD)){
  for(const [y,dz] of [[.845,0],[2.217,1.22],[1.53,-1.34],[1.53,1.34]]){
   const hit=first(P(18.1,y,d+dz),P(20.59,y,d+dz))
   assert.equal(hit.object,walls)
   assert.ok(hit.point.x<shoreX)
  }
  const label=first(P(18.1,1.58,d),P(20.411,2.51,d)).object.userData
  assert.equal(label.title,id==='cuttlefish'?'넓적갑오징어':'가든일 정원')
  assert.equal(label.english,id==='cuttlefish'?'BROADCLUB CUTTLEFISH':'GARDEN EELS')
  const lamp=first(P(20.393,1.6,d),P(20.393,2.25,d))
  assert.equal(lamp.object.geometry.attributes.uv.getX(lamp.face.a),3)
  const floor=first(P(20.14,1.58,d),P(20.14,-.2,d))
  assert.equal(floor.object.geometry.attributes.uv.getX(floor.face.a),1)
  assert.ok(Math.abs(floor.point.y)<1e-5)
 }
 const door=first(P(17.8,1.58,18.95),P(24,1.58,18.95))
 assert.equal(door,undefined)
})

test('no wall, slat, light or exterior geometry intrudes into either tank or the visitor lane',()=>{
 const empty=[
  new T.Box3(P(18,.02,23.85),P(20.14,2.62,13.91)),
  new T.Box3(P(20.14,.02,19.94),P(23.91,2.62,17.97))
 ]
 for(const d of Object.values(shoreD)){
  empty.push(new T.Box3(P(shoreX+.0001,shoreY+.0001,d+1.2499),P(21.57,shoreY+1.1999,d-1.2499)))
 }
 const tri=new T.Triangle(),bounds=new T.Box3()
 for(const o of scene.children){
  const {attributes:{position},index}=o.geometry
  for(let i=0;i<index.count;i+=3){
   tri.setFromAttributeAndIndices(position,index.getX(i),index.getX(i+1),index.getX(i+2))
   for(const v of [tri.a,tri.b,tri.c])v.applyMatrix4(o.matrixWorld)
   bounds.setFromPoints([tri.a,tri.b,tri.c])
   for(const box of empty)if(box.intersectsBox(bounds))assert.ok(!box.intersectsTriangle(tri))
  }
 }
})
