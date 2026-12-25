import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {medusa} from '../src/abyss-medusa.js'

function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...point(i%(n+1)/n,Math.floor(i/(n+1))/m))
 g.computeVertexNormals()
 return g
}
function build(small){
 const k=kit({grid,mesh:g=>new T.Mesh(g)},null,7281)
 medusa(k,small)
 const g=k.flush(null,false).geometry
 assert.equal(k.objects.length,1)
 return g
}
const forms=[build(false),build(true)]
const read=(attribute,i)=>new T.Vector3().fromBufferAttribute(attribute,i)
const vertices=(g,tag)=>Array.from({length:g.attributes.uv.count},(_,i)=>i)
 .filter(i=>g.attributes.uv.getX(i)===tag)

test('both detail levels fit the existing deep-sea shot in a single indexed mesh',()=>{
 const [large,small]=forms
 assert.ok(large.index.count/3<=12500)
 assert.ok(small.index.count/3<=4000&&small.index.count<large.index.count*.5)
 for(const g of forms){
  const {position,normal}=g.attributes
  assert.ok(g.index.array.every(index=>index<position.count))
  for(const attribute of Object.values(g.attributes)){
   assert.equal(attribute.count,position.count)
   assert.ok(attribute.array.every(Number.isFinite))
  }
  for(let i=0;i<normal.count;i++)assert.ok(Math.abs(read(normal,i).length()-1)<1e-5)
  g.computeBoundingBox()
  const size=g.boundingBox.getSize(new T.Vector3()).toArray()
  size.forEach((d,i)=>assert.ok(Math.abs(d-[.714,1.025,.714][i])<.043))
 }
})

test('the returning inner lining meets the entire outer lip and the swinging filaments start there',()=>{
 for(const g of forms){
  const {position,tint,normal,uv}=g.attributes
  const lip=tag=>vertices(g,tag).filter(i=>uv.getY(i)===1)
  const outer=lip(20),inner=lip(21)
  assert.ok(outer.length>=48&&outer.length===inner.length)
  outer.forEach((i,j)=>{
   assert.ok(read(position,i).equals(read(position,inner[j])))
   assert.ok(read(normal,i).equals(read(normal,inner[j])))
  })
  const strands=vertices(g,24)
  const roots=strands.filter(i=>uv.getY(i)===-1)
  assert.ok(roots.length>=24)
  for(const i of roots){
   const anchor=read(position,i).sub(read(tint,i))
   assert.ok(outer.some(j=>read(position,j).distanceTo(anchor)<1e-6))
   assert.ok(read(position,i+1).sub(read(tint,i+1)).distanceTo(anchor)<1e-6)
  }
  for(const i of strands){
   const offset=read(tint,i)
   assert.ok(offset.length()>.0003&&offset.length()<.004)
   assert.ok(Math.abs(read(normal,i).dot(offset.normalize()))<.16)
  }
 }
})

test('the folded organs close at their seams and all four oral arms taper into the current',()=>{
 for(const g of forms){
  const {position,tint,normal,uv}=g.attributes
  for(const tag of [20,21,22,25]){
   let start
   for(const i of vertices(g,tag)){
    if(tint.getX(i)===0)start=i
    if(tint.getX(i)!==1)continue
    assert.ok(read(position,start).distanceTo(read(position,i))<1e-6)
    assert.ok(read(normal,start).equals(read(normal,i)))
   }
  }
  const arms=vertices(g,23)
  for(let j=0;j<4;j++){
   const arm=arms.filter(i=>tint.getY(i)===j)
   const tip=arm.filter(i=>uv.getY(i)===1)
   assert.ok(position.getY(arm[0])>.08&&position.getY(tip[0])<-.65)
   assert.ok(read(position,tip[0]).distanceTo(read(position,tip.at(-1)))<.004)
  }
 }
})
