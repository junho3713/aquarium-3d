import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {gridNormals,walkwaySectors} from '../src/mesh-build.js'
import {architecture} from '../src/architecture.js'
import {R} from '../src/course.js'

function grid(n,m,fn){
 const count=(n+1)*(m+1)
 const pos=new Float32Array(count*3),uv=new Float32Array(count*2)
 const index=count>65535?new Uint32Array(6*n*m):new Uint16Array(6*n*m)
 let i=0,j=0
 for(let y=0;y<=m;y++)for(let x=0;x<=n;x++,i++){
  const v=fn(x/n,y/m)
  if(v.isVector3)v.toArray(pos,3*i)
  else pos.set(v,3*i)
  uv[i*2]=x/n;uv[i*2+1]=y/m
  if(x*y){
   index[j++]=i-n-2;index[j++]=i-n-1;index[j++]=i
   index[j++]=i-n-2;index[j++]=i;index[j++]=i-1
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(pos,3))
 g.setAttribute('uv',new T.BufferAttribute(uv,2))
 g.setIndex(new T.BufferAttribute(index,1))
 return g
}

function sameBuffer(a,b){
 assert.equal(a.itemSize,b.itemSize)
 assert.equal(a.normalized,b.normalized)
 assert.equal(a.array.constructor,b.array.constructor)
 const bytes=t=>Buffer.from(t.array.buffer,t.array.byteOffset,t.array.byteLength)
 assert.ok(bytes(a).equals(bytes(b)),'attribute bytes differ')
}

test('new grid normals match Three byte for byte at folds, collapsed rows and both index widths',()=>{
 for(const g of [
  grid(1,1,()=>[0,0,0]),
  grid(36,12,(u,v)=>[v*Math.cos(u*6.28),v*Math.sin(u*6.28),v*v]),
  grid(31,8,(u,v)=>[128.2+u*.0001,Math.sin(v*10+u)*.00004,v]),
  grid(257,257,(u,v)=>[u,Math.sin(58*u-7*v)*Math.cos(v*8),v])
 ]){
  const stock=g.clone()
  stock.computeVertexNormals()
  gridNormals(g)
  sameBuffer(g.index,stock.index)
  sameBuffer(g.attributes.position,stock.attributes.position)
  sameBuffer(g.attributes.normal,stock.attributes.normal)
  assert.equal(g.attributes.normal.version,stock.attributes.normal.version)
 }
})

// Independent reference implementation. Group by source and sector
// with Maps, then let Three merge the reordered pieces.
function reference(stone){
 const groups=Array.from({length:32},()=>[])
 for(const g of stone){
  const pieces=new Map(),p=g.attributes.position,indices=g.index.array
  for(let i=0;i<indices.length;i+=3){
   const a=Math.atan2(-p.getZ(indices[i]),R-p.getX(indices[i]))
   const sector=Math.floor((a/(2*Math.PI)+1)*groups.length)%groups.length
   if(!pieces.has(sector))pieces.set(sector,{vertices:new Map(),indices:[]})
   const piece=pieces.get(sector)
   for(const j of [indices[i],indices[i+1],indices[i+2]]){
    if(!piece.vertices.has(j))piece.vertices.set(j,piece.vertices.size)
    piece.indices.push(piece.vertices.get(j))
   }
  }
  for(const [sector,{vertices,indices}] of pieces){
   const part=new T.BufferGeometry().setIndex(indices)
   for(const [key,attr] of Object.entries(g.attributes)){
    const a=new Float32Array(vertices.size*attr.itemSize)
    for(const [src,dst] of vertices)for(let i=0;i<attr.itemSize;i++)
     a[dst*attr.itemSize+i]=attr.array[src*attr.itemSize+i]
    part.setAttribute(key,new T.BufferAttribute(a,attr.itemSize))
   }
   part.userData.joint=g.userData.joint
   groups[sector].push(part)
  }
 }
 return groups.filter(group=>group.length).map(group=>{
  const fixed=group.filter(g=>!g.userData.joint)
  const shell=mergeGeometries([...fixed,...group.filter(g=>g.userData.joint)])
  return {shell,clear:fixed.reduce((a,g)=>a+g.index.count,0)}
 })
}

test('every real ring sector matches the former index, vertex data and tracking cut',()=>{
 const stone=[]
 const loc=(s,x,y)=>new T.Vector3(R-(R-x)*Math.cos(s/R),y,-(R-x)*Math.sin(s/R))
 architecture({T,stone,loc,mesh:()=>({}),grid(...args){
  const g=grid(...args)
  g.computeVertexNormals()
  return g
 }})
 const expected=reference(stone),actual=walkwaySectors(stone)
 assert.equal(actual.length,32)
 assert.equal(actual.length,expected.length)
 assert.ok(actual.some(({clear,shell})=>clear<shell.index.count))
 for(let i=0;i<expected.length;i++){
  const {shell,clear}=actual[i],before=expected[i].shell
  assert.equal(clear,expected[i].clear)
  sameBuffer(shell.index,before.index)
  assert.deepEqual(Object.keys(shell.attributes),Object.keys(before.attributes))
  for(const name in before.attributes)sameBuffer(shell.attributes[name],before.attributes[name])
 }
})

test('multiple input grids can require a wider destination index and keep steel joints last',()=>{
 const sheet=h=>grid(192,174,(u,v)=>[u,h,-.5-v])
 const joint=sheet(.7),floor=sheet(.2)
 joint.userData.joint=true
 assert(joint.index.array instanceof Uint16Array)
 const result=walkwaySectors([joint,floor])
 assert.equal(result.length,1)
 const {shell,clear}=result[0]
 assert(shell.index.array instanceof Uint32Array)
 assert.equal(clear,floor.index.count)
 const [{shell:expected}]=reference([joint,floor])
 assert.equal(shell.attributes.position.getY(shell.index.getX(0)),Math.fround(.2))
 assert.equal(shell.attributes.position.getY(shell.index.getX(clear)),Math.fround(.7))
 sameBuffer(shell.index,expected.index)
 sameBuffer(shell.attributes.position,expected.attributes.position)
 sameBuffer(shell.attributes.uv,expected.attributes.uv)
})
