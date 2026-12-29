import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {pufferSkin} from '../src/puffer-play.js'
import {shadowLOD} from '../src/mesh-lod.js'
import {pufferAtlas as atlas,pufferRelief,pufferFace,pufferSections as outline,pufferCols as cols,pufferRows as rows,pufferWindow,pufferFins} from '../src/puffer-detail.js'

// The same loft and UV mapping as the aquarium.
const spline=points=>new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)),false,'catmullrom',.43)
function body(){
 const line=spline(outline),width=spline(outline.map(p=>[p[3],0,0]))
 const p=[],uv=[],idx=[]
 for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
  const a=2*Math.PI*j/rows,u=i/cols
  const {x,y:top,z:bottom}=line.getPoint(u)
  const y=top+(bottom-top)*(.5-.5*Math.cos(a)),z=width.getPoint(u).x*Math.sin(a)
  p.push((1156-x)/720,(535-y)/720,z/720)
  uv.push(x/atlas.size[0],y/atlas.size[1])
  const k=j*(cols+1)+i
  if(i*j)idx.push(k-cols-2,k-cols-1,k,k-cols-2,k,k-1)
 }
 const g=new T.BufferGeometry().setIndex(idx)
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setAttribute('tint',new T.Float32BufferAttribute(new Float32Array(p.length),3))
 g.computeVertexNormals()
 return g
}
const source=body(),shape=pufferSkin(source),g=shape.geometry
const {position:p,uv,tint}=g.attributes
const count=source.attributes.position.count
test('spine placement tests a fraction of the hull and keeps the first hit of a full ray scan',()=>{
 let checks=0
 const intersect=T.Ray.prototype.intersectTriangle
 let skin
 try{
  T.Ray.prototype.intersectTriangle=function(...args){
   checks++
   return intersect.apply(this,args)
  }
  skin=pufferSkin(source)
 }finally{
  T.Ray.prototype.intersectTriangle=intersect
 }
 skin.update(1)
 const {position,uv}=skin.geometry.attributes
 const sides=7,stride=4*sides,spines=(position.count-count)/stride
 assert.equal(spines,134)
 assert.ok(checks>0&&checks<spines*source.index.count/3*.15,'triangle tests: '+checks)
 const ray=new T.Ray(new T.Vector3(.078,0,0)),tri=new T.Triangle(),hit=new T.Vector3()
 const point=new T.Vector3(),root=new T.Vector3(),idx=source.index.array
 for(let i=count;i<position.count;i+=stride){
  root.set(0,0,0)
  for(let k=0;k<sides;k++)root.add(point.fromBufferAttribute(position,i+k))
  root.divideScalar(sides)
  ray.direction.subVectors(root,ray.origin).normalize()
  let j=0
  for(;j<idx.length;j+=3){
   tri.setFromAttributeAndIndices(position,idx[j],idx[j+1],idx[j+2])
   if(ray.intersectTriangle(tri.a,tri.b,tri.c,false,hit))break
  }
  assert.ok(j<idx.length)
  assert.ok(root.addScaledVector(ray.direction,.009).distanceTo(hit)<1e-6)
  assert.equal(uv.getX(i),uv.getX(idx[j]))
  assert.equal(uv.getY(i),uv.getY(idx[j]))
 }
})

test('folded spines leave the draw range and each raised tip has one triangle per side',()=>{
 const {geometry,update}=pufferSkin(source)
 const {index,attributes:{position}}=geometry
 const bodyCount=source.index.count,spines=(position.count-count)/(4*7)
 assert.equal(index.count,bodyCount+spines*7*5*3)
 assert.deepEqual(index.array.slice(0,bodyCount),source.index.array)
 for(const amount of [0,.13,.14,1,.13,0,1]){
  update(amount)
  assert.equal(geometry.drawRange.start,0)
  assert.equal(geometry.drawRange.count,amount>.13?index.count:bodyCount)
  assert.equal(shadowLOD(geometry),geometry)
 }
 const tri=new T.Triangle()
 for(let j=bodyCount;j<index.count;j+=3){
  tri.setFromAttributeAndIndices(position,index.getX(j),index.getX(j+1),index.getX(j+2))
  assert.ok(tri.getArea()>1e-9)
 }
})

test('the lips close along the sagittal plane and the observing fish cruises at eye level',()=>{
 const {route,station,offset}=pufferWindow((a,x,y)=>new T.Vector3(a,y,x))
 for(let j=0;j<=rows;j++){
  const i=j*(cols+1)
  assert.ok(Math.abs(p.getZ(i))<1e-6&&Math.abs(p.getZ(i+cols))<1e-6)
 }
 for(let i=0;i<960;i++){
  const t=i/24,point=route(t)
  assert.ok(point.y>2.24&&point.y<2.66)
  assert.ok(Math.abs(point.x-station)<.86&&point.z-offset>2.11)
  const velocity=route(t+.01).sub(point).multiplyScalar(100)
  assert.ok(velocity.length()>.025&&velocity.length()<.36)
 }
})
function at([x,y],side){
 const tri=new T.Triangle(),weights=new T.Vector3(),target=new T.Vector3(x,y,0)
 for(let k=0;k<source.index.count;k+=3){
  const [a,b,c]=source.index.array.subarray(k,k+3)
  if(Math.sign(p.getZ(a)+p.getZ(b)+p.getZ(c))!==side)continue
  for(const [point,i] of [[tri.a,a],[tri.b,b],[tri.c,c]])point.set(uv.getX(i)*atlas.size[0],uv.getY(i)*atlas.size[1],0)
  if(!tri.containsPoint(target))continue
  tri.getBarycoord(target,weights)
  tri.setFromAttributeAndIndices(p,a,b,c)
  return tri.a.multiplyScalar(weights.x).addScaledVector(tri.b,weights.y).addScaledVector(tri.c,weights.z)
 }
}

// Undo the two-dimensional pupil mapping at a requested point and
// recover its actual 3D position on the deformed triangles.
function irisAt(u,v,side,amount){
 const [x,y]=atlas.eye
 let point
 for(let i=0;i<4;i++){
  const [a,b,c]=atlas.rest.map((k,j)=>k+amount*(atlas.round[j]-k))
  const dy=v*atlas.iris[1]/c,dx=(u*atlas.iris[0]-b*dy)/a
  point=at([x+dx,y+dy],side)
  amount=Math.max(0,Math.min(1,(720*point.y/Math.max(4,535-y-dy)-1)/1.42))
 }
 return point
}

test('the UV landmarks are on both sides of the actual puffer atlas, clear of spines at the eyes and lips',()=>{
 const png=readFileSync(new URL('../docs/assets/mola.png',import.meta.url))
 assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],atlas.size)
 assert.ok(p.count>count)
 const original=uv.array.slice()
 for(const amount of [0,.25,.5,.75,1,0]){
  shape.update(amount)
  assert.deepEqual(uv.array,original)
  for(const landmark of [atlas.eye,atlas.mouth,atlas.gill]){
   const left=at(landmark,-1),right=at(landmark,1)
   assert.ok(left.z<0&&right.z>0)
   assert.ok(left.setZ(-left.z).distanceTo(right)<.001)
   if(landmark===atlas.gill)continue
   const spine=new T.Vector3()
   for(let i=count;i<p.count;i++){
    spine.fromBufferAttribute(p,i)
    spine.z=Math.abs(spine.z)
    assert.ok(spine.distanceToSquared(right)>.055**2)
   }
  }
 }
})

test('the pupil stays round and the iris keeps its diameter through inflation on both flanks',()=>{
 for(let k=0;k<=10;k++){
  const amount=k/10
  shape.update(amount)
  for(const side of [-1,1]){
   const axis=(u,v)=>irisAt(u,v,side,amount).sub(irisAt(-u,-v,side,amount))
   const a=axis(1,0),b=axis(0,1)
   assert.ok(Math.abs(1-a.length()/b.length())<.04)
   assert.ok(Math.abs(a.length()-.064)<.002)
   assert.ok(Math.abs(a.normalize().dot(b.normalize()))<.04)
  }
 }
})

test('fragment snippets use existing UVs and guard the fin and spine tags',()=>{
 const glsl=pufferRelief+pufferFace
 assert.doesNotMatch(glsl,/undefined|NaN|Infinity|\buniform\b|\bdiscard\b/)
 assert.match(glsl,/vec2\(907\.50,491\.60\)/)
 for(const src of [pufferRelief,pufferFace])assert.match(src,/if\(B\.r<\.5\)/)
 assert.equal(tint.getX(0),0)
 for(let i=count;i<tint.count;i++)assert.equal(tint.getX(i),3)
})

test('each fin joins the skin across the entire base at five stages of inflation',()=>{
 const hull=new T.BufferGeometry().setIndex(source.index)
 hull.setAttribute('position',p)
 const shell=new T.Mesh(hull,new T.MeshBasicMaterial({side:T.DoubleSide}))
 const ray=new T.Raycaster(),root=new T.Vector3(),origin=new T.Vector3()
 const anchors=[]
 pufferFins((n,m,sample)=>{
  const points=[]
  for(let i=0;i<=n;i++)points.push(sample(i/n,0))
  anchors.push(points)
 },points=>{
  const path=spline(points)
  return u=>path.getPoint(u)
 })
 assert.equal(anchors.length,5)
 for(const amount of [0,.25,.5,.75,1]){
  shape.update(amount)
  hull.computeBoundingSphere()
  for(const [part,points] of anchors.entries())for(const [x,y,z,tag] of points){
   root.set((1156-x)/720,(535-y)/720,z/720)
   if(tag===2)root.z+=Math.sign(z)*.234*amount
   else if(root.x>-.26)root.y+=Math.sign(root.y)*.218*amount
   origin.set(part===0?.04:root.x,.0013,.0021)
   const radius=root.distanceTo(origin)
   ray.set(origin,root.sub(origin).normalize())
   const hit=ray.intersectObject(shell)[0]
   assert.ok(hit&&hit.distance>radius+.01)
  }
 }
})
