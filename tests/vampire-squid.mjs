import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {vampireSquid} from '../src/vampire-squid.js'
import {kit} from '../src/landscapes.js'

const group=new T.Group()
function mesh(g,m){
 const o=new T.Mesh(g,m)
 group.add(o)
 return o
}
function material(fragmentShader,swim,opts,uniforms,decl,vertex){
 return new T.ShaderMaterial({fragmentShader,vertexShader:vertex+swim,uniforms,side:T.DoubleSide,...opts})
}
const k=kit({mesh,material},null,32)
const squid=vampireSquid({k,material}),g=squid.geometry
const {position,normal,uv,tint,bend,flare}=g.attributes
const V=(...a)=>new T.Vector3(...a)
const read=(a,i)=>V().fromBufferAttribute(a,i)
const point=i=>read(position,i)
const ids=Array.from({length:position.count},(_,i)=>i)
const part=tag=>ids.filter(i=>uv.getX(i)===tag)

test('single opaque batch with finite attributes, tight normals and no collapsed faces',()=>{
 assert.equal(group.children.length,1)
 assert.equal(group.children[0],squid)
 assert.equal(squid.material.transparent,false)
 assert.ok(g.index.count/3<50000)
 for(const a of Object.values(g.attributes)){
  assert.equal(a.count,position.count)
  assert.ok(a.array.every(Number.isFinite))
 }
 for(const id of ids){
  assert.ok(Math.abs(read(normal,id).lengthSq()-1)<1e-5)
  assert.ok(g.boundingSphere.containsPoint(point(id)))
 }
 const index=g.index.array
 for(let i=0;i<index.length;i+=3){
  const a=point(index[i]),b=point(index[i+1]),c=point(index[i+2])
  assert.ok(b.sub(a).cross(c.sub(a)).lengthSq()>1e-24)
 }
 const size=new T.Box3()
 for(const i of ids)if(uv.getX(i)<9)size.expandByPoint(point(i))
 assert.equal(size.min.x,-.5)
 assert.ok(size.max.x>.48&&size.max.x<.54)
})

test('eyes sit in the skin, the fins and all arm roots emerge from inside the body',()=>{
 const side=(x,y,sign)=>new T.Raycaster(V(x,y,sign),V(0,0,-sign))
 for(const sign of [-1,1]){
  const seen=(x,y)=>uv.getX(side(x,y,sign).intersectObject(squid,false)[0].face.a)
  assert.equal(seen(-.101,.001),1)
  assert.equal(seen(-.154,.001),0)
  assert.equal(seen(-.429,.063),0)
 }
 const core=Array.from(g.index.array).filter(i=>uv.getX(i)===0)
 const mantle=meshBody(core)
 function meshBody(indices){
  const surface=new T.BufferGeometry().setAttribute('position',position).setIndex(indices)
  return new T.Mesh(surface,squid.material)
 }
 for(const i of ids){
  const tag=uv.getX(i)
  if(tag===0||(tag>6&&tag!==9)||uv.getY(i)!==(tag===1?1:0))continue
  const p=point(i)
  const hits=side(p.x,p.y,1).intersectObject(mantle,false)
  assert.ok(hits.length>=2&&hits[0].point.z>p.z&&hits.at(-1).point.z<p.z)
 }
 assert.equal(part(2).filter(i=>uv.getY(i)===1).length,2)
})

test('the two corneas are spherical caps and fin twist vanishes at both ends',()=>{
 for(const i of part(1)){
  const p=point(i)
  const radius=Math.hypot((p.x+.101)/.055,(p.y-.001)/.052,(Math.abs(p.z)-.107)/.0555)
  assert.ok(Math.abs(radius-1)<.003)
 }
 for(const i of part(2)){
  const u=uv.getY(i)
  const chord=Math.hypot(tint.getX(i),tint.getY(i))
  assert.ok(chord<=Math.pow(4*u*(1-u),.41)+.00001)
 }
})

test('the eight flexible arms preserve length and carry both edges of every web panel',()=>{
 const angle=i=>Math.round(tint.getX(i)*4/Math.PI-.5)%8
 const arms=Array.from({length:8},()=>new Map())
 for(const i of part(5)){
  const rows=arms[angle(i)],s=uv.getY(i)
  if(!rows.has(s))rows.set(s,[])
  rows.get(s).push(i)
 }
 const seams=part(6).filter(i=>[0,1].includes(tint.getY(i)))
 assert.equal(seams.filter(i=>uv.getY(i)===0).length,16)
 const lengths=[]
 for(const f of [0,.25,.5,.75,1]){
  const at=i=>point(i).addScaledVector(read(bend,i),f).addScaledVector(read(flare,i),f*f)
  const axes=arms.map(rows=>Array.from(rows.values(),row=>
   row.reduce((p,i)=>p.add(at(i)),V()).multiplyScalar(1/row.length)))
  for(const [j,axis] of axes.entries()){
   const length=axis.slice(1).reduce((sum,p,i)=>sum+axis[i].distanceTo(p),0)
   if(f===0)lengths[j]=length
   assert.ok(length>.48&&length<.56&&Math.abs(length-lengths[j])<.005)
   const tip=axis.at(-1),radius=Math.hypot(tip.y+.012,tip.z)
   if(f===0)assert.ok(radius<.16)
   if(f===1)assert.ok(radius>.3)
  }
  for(const i of seams){
   const axis=axes[angle(i)],t=uv.getY(i)*(axis.length-1),j=Math.floor(t)
   const centre=axis[j].clone().lerp(axis[j+1],t-j)
   assert.ok(centre.distanceTo(at(i))<.005)
  }
 }
})

test('one extended dorsal filament carries marine snow at matching arclengths',()=>{
 const thread=part(9),end=thread.filter(i=>uv.getY(i)===1)
 assert.equal(end.length,1)
 assert.ok(point(end[0]).x>.6&&point(end[0]).y>.5)
 const line=Array.from(new Set(thread.map(i=>uv.getY(i))))
 const path=line.map(s=>read(bend,thread.find(i=>uv.getY(i)===s)))
 const specks=part(10)
 assert.ok(specks.length>0)
 for(const i of specks){
  const t=uv.getY(i)*(line.length-1),j=Math.floor(t)
  const centre=path[j].clone().lerp(path[j+1],t-j)
  assert.ok(centre.distanceTo(read(bend,i))<.001)
  assert.ok(centre.distanceTo(point(i))<.011)
 }
})
