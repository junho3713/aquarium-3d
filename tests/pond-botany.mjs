import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {landscape,bedHeight} from '../src/east-land.js'
import {gardenBed} from '../src/pond-garden.js'
import {byRoom} from '../src/east-route.js'

// Match the grid's top-left to bottom-right diagonal in ocean.js.
function grid(n,m,point){
 const positions=[],indices=[]
 for(let y=0;y<=m;y++)for(let x=0;x<=n;x++){
  const i=positions.length/3
  positions.push(...point(x/n,y/m))
  if(x*y)indices.push(i-n-2,i-n-1,i,i-n-2,i,i-1)
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(positions,3)).setIndex(indices)
 g.computeVertexNormals()
 return g
}
const level=1.821
const context={grid,mesh:(g,m)=>new T.Mesh(g,m),material:()=>new T.MeshBasicMaterial(),
 level:{value:level},shadows:[new T.Vector4(),new T.Vector4()]}
const k=context.k=kit(context,null,1756)
landscape(context,4,byRoom.get(19))
const g=k.objects.find(o=>o.name==='Golden pond garden').geometry
const {position:p,normal,uv}=g.attributes,ix=g.index.array
const kind=i=>Math.floor(uv.getX(i)+.1)

test('the pond keeps one terrain draw, the budget and the downstream fish seed',()=>{
 assert.equal(k.objects.length,2) // Backdrop and terrain
 assert.ok(ix.length/3<83556)
 assert.ok(p.count<94810)
 assert.equal(k.rnd(),.3142986793536693)
})

test('indexed stones, petals and tapered blades have no collapsed faces or mixed shader tags',()=>{
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3()
 for(let i=0;i<p.count;i++){
  assert.ok(Math.abs(a.fromBufferAttribute(normal,i).lengthSq()-1)<1e-5)
 }
 for(let i=0;i<ix.length;i+=3){
  const u=ix[i],v=ix[i+1],w=ix[i+2]
  assert.equal(kind(u),kind(v))
  assert.equal(kind(u),kind(w))
  a.fromBufferAttribute(p,u)
  b.fromBufferAttribute(p,v)
  c.fromBufferAttribute(p,w)
  assert.ok(b.sub(a).cross(c.sub(a)).lengthSq()>1e-18)
 }
})

test('broad blades cup around their midrib and the current stays outside the feeding lane',()=>{
 const left=new T.Vector3(),rib=new T.Vector3(),right=new T.Vector3()
 let folds=0
 for(let i=0;i<p.count;i++){
  const tag=kind(i),x=p.getX(i),y=p.getY(i),z=p.getZ(i),u=uv.getY(i)
  if(tag!==14&&tag!==17)continue
  const sway=(.011+.016*T.MathUtils.smoothstep(y,.381,1.16))*u*u*1.321
  if(z> -4.1&&Math.abs(x)-sway<6.74)assert.ok(y<.47)
  if(tag!==17||u===1||Math.abs(uv.getX(i)-17.33)>.001)continue
  assert.equal(uv.getY(i-1),u)
  assert.equal(uv.getY(i+1),u)
  left.fromBufferAttribute(p,i-1)
  rib.fromBufferAttribute(p,i)
  right.fromBufferAttribute(p,i+1)
  const fold=rib.distanceTo(left.lerp(right,.5))
  assert.ok(fold>.001&&fold<.033)
  folds++
 }
 assert.ok(folds>=700)
})

test('pads curl above the water and blossoms rise clear of the feeding channel',()=>{
 let rim=0,notch=0,petals=0
 for(let i=0;i<p.count;i++){
  const tag=kind(i)
  if(tag!==4&&tag!==5)continue
  assert.ok(Math.abs(p.getX(i))>1.72)
  const y=p.getY(i)-level
  if(tag===4){
   assert.ok(y>.006&&y<.07)
   if(uv.getY(i)===1)rim++
   if(uv.getX(i)===4&&uv.getY(i)===0)notch++
  }else{
   assert.ok(y>.041&&y<.19)
   if(uv.getY(i)===1)petals++
  }
 }
 assert.equal(notch,41)
 assert.ok(rim>17*notch)
 assert.equal(petals,5*(21+8))
})

test('the marginal plants follow the bed with contact shade and stay below autonomous goldfish',()=>{
 let shadows=0,rooted=0,visible=0
 for(let i=0;i<p.count;i++){
  const tag=kind(i),x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  if(tag===0){
   assert.ok(uv.getY(i)>.5&&uv.getY(i)<=1)
   if(uv.getY(i)<.8)shadows++
  }
  if(tag===14||tag===17){
   // Include the two side panes used by the AI, well beyond the
   // fallback circuit. The autonomous fish turn at z = -3.94 m.
   if(z> -4.1&&Math.abs(x)<6.74)assert.ok(y<.47)
  }
  if(tag!==17)continue
  assert.ok(Math.abs(x)<7.08&&y<level)
  assert.ok(Math.abs(x)>1.2)
  assert.ok(z< -3.37||Math.abs(x)>4.7)
  const ground=gardenBed(x,z,bedHeight(x,z))
  if(uv.getY(i)===0){
   assert.ok(y<=ground)
   rooted++
  }
  if(uv.getY(i)===1&&y>ground)visible++
 }
 assert.ok(shadows>120)
 assert.ok(rooted>1000)
 assert.ok(visible>.45*rooted)
})
