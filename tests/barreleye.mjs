import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {barreleye,barreleyeScan} from '../src/barreleye.js'
function grid(n,m,sample){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position,indices=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const s=j*(n+1)+i
  p.setXYZ(s,...sample(i/n,j/m))
  if(i*j)indices.push(s-n-2,s-n-1,s,s-n-2,s,s-1)
 }
 g.setIndex(indices)
 g.computeVertexNormals()
 return g
}
const group=new T.Group()
const material=(body,pose,opts)=>new T.ShaderMaterial({fragmentShader:body,vertexShader:pose,uniforms:{pickKey:{value:0}},side:T.DoubleSide,...opts})
const mesh=(g,m)=>{const o=new T.Mesh(g,m);group.add(o);return o}
const k=kit({mesh,grid,material},null,1526)
const fish=barreleye({k,material}),thin=fish.children[0]
const V=(...a)=>new T.Vector3(...a)
const tag=hit=>hit.object.geometry.attributes.uv.getX(hit.face.a)
function cast(p,d,obj=fish){
 return new T.Raycaster(p,d.clone().normalize()).intersectObject(obj,false)
}

test('one resident, two surfaces and a shared pick ID',()=>{
 assert.equal(group.children.length,1)
 assert.equal(fish.children.length,1)
 assert.equal(fish.material.transparent,false)
 assert.equal(thin.material.transparent,true)
 assert.equal(thin.material.depthWrite,false)
 assert.equal(thin.material.forceSinglePass,true)
 fish.userData.pickId=84
 assert.equal(thin.userData.pickId,84)
 assert.equal(thin.material.uniforms.pickKey,fish.material.uniforms.pickKey)
 assert.equal(k.flush(null,false),undefined)
 const basic=()=>new T.MeshBasicMaterial()
 assert.doesNotThrow(()=>barreleye({k:kit({grid,mesh:(g,m)=>new T.Mesh(g,m)},null,0),material:basic}))
})

test('the centered metre template and all fine membranes fit the swim envelope',()=>{
 const size=new T.Box3().setFromObject(fish)
 assert.ok(size.min.x>-.501&&size.min.x<-.498&&size.max.x<.501&&size.max.x>.498)
 assert.ok(size.min.y>-.174&&size.max.y<.193)
 assert.ok(size.min.z>-.234&&size.max.z<.234)
 let tris=0
 for(const o of [fish,thin]){
  const {index,attributes,boundingSphere}=o.geometry
  const {position,normal}=attributes
  tris+=index.count/3
  for(const attr of Object.values(attributes)){
   assert.equal(attr.count,position.count)
   assert.ok(attr.array.every(Number.isFinite))
  }
  assert.ok(index.array.every(i=>i<position.count))
  for(let i=0;i<position.count;i++){
   assert.ok(V().fromBufferAttribute(normal,i).lengthSq()>.999)
   assert.ok(boundingSphere.containsPoint(V().fromBufferAttribute(position,i)))
  }
 }
 assert.ok(tris<32000)
})

test('true eyes behind the shield, both nares and lips visible from each side',()=>{
 for(const s of [-1,1]){
  const side=V(.57,.174,.8*s)
  function aim(p,obj){
   return cast(p.clone().add(side),side.clone().negate(),obj)[0]
  }
  for(const z of [-.052,.052]){
   const p=V(.27,.119,z),lens=aim(p,fish),glass=aim(p,thin)
   assert.equal(tag(lens),3)
   assert.equal(Math.sign(lens.point.z),Math.sign(z))
   assert.ok(fish.geometry.attributes.tint.getY(lens.face.a)>.101)
   assert.equal(tag(glass),7)
   assert.ok(glass.face.normal.dot(side)<0&&glass.distance<lens.distance)
  }
  assert.equal(tag(aim(V(.438,.004,.043*s),fish)),4)
  assert.equal(tag(aim(V(.488,-.035,.012*s),fish)),5)
  assert.equal(tag(aim(V(.488,-.05,.012*s),fish)),6)
 }
})

test('eye tubes clear the actual shield mesh throughout the forward roll',()=>{
 const {uv,position}=fish.geometry.attributes
 const pivot=V(.27,.041,0),axis=V(0,0,1)
 // A cast from the tube towards the nearest flank must exit via the
 // inner face of the shield. Catch protrusions at intermediate angles.
 const eyes=[]
 for(let i=0;i<position.count;i++){
  if(uv.getX(i)===3&&position.getY(i)>.07&&i%13===0)eyes.push(V().fromBufferAttribute(position,i))
 }
 assert.ok(eyes.length>75)
 for(let step=0;step<=10;step++){
  for(const eye of eyes){
   const p=eye.clone().sub(pivot).applyAxisAngle(axis,-.125*step).add(pivot)
   const side=V(0,0,Math.sign(p.z))
   const exit=cast(p,side,thin)[0]
   assert.ok(exit&&tag(exit)===7&&exit.face.normal.dot(side)<0)
   assert.ok(exit.distance>.004)
  }
 }
 assert.equal(barreleyeScan(0),0)
 assert.equal(barreleyeScan(8),1)
 for(let i=1;i<=16*60;i++){
  const t=i/60,s=barreleyeScan(t)
  assert.ok(s>=0&&s<=1)
  assert.ok(Math.abs(s-barreleyeScan(t-1/60))<.015)
  assert.ok(Math.abs(s-barreleyeScan(t+16))<1e-12)
 }
})

test('all fin roots start inside the body',()=>{
 const {position,uv,tint}=thin.geometry.attributes
 const families=new Set()
 for(let i=0;i<position.count;i++){
  const part=uv.getX(i)
  if(part<8||tint.getY(i)!==0)continue
  const p=V().fromBufferAttribute(position,i)
  const trunk=cast(p,V(.032,.071,1)).filter(hit=>tag(hit)===0)
  assert.equal(trunk.length%2,1,'detached fin '+part)
  families.add(part)
 }
 assert.equal(families.size,4)
})
