import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {trimBuriedStones} from '../src/pond-culling.js'
import {kit} from '../src/landscapes.js'
import {landscape} from '../src/east-land.js'
import {byRoom} from '../src/east-route.js'

function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...point(i%(n+1)/n,Math.floor(i/(n+1))/m))
 return g
}

test('a dip under a face, an exposed tip and an uncovered edge all keep the stone',()=>{
 const bed=grid(2,2,(u,v)=>[2*u-1,u===.5&&v===.5?.25:1,-2*v])
 const g=new T.BufferGeometry(),xyz=[],uv=[],indices=[]
 function face(tag,y,tip=y,x=-.9){
  const i=xyz.length/3
  xyz.push(x,y,-.1,.9,y,-.1,0,tip,-1.9)
  uv.push(tag,1,tag,1,tag,1)
  indices.push(i,i+1,i+2)
 }
 face(1,.2)
 face(15,.5) // All three corners below ground but the centre crosses the dip.
 face(1,.2,.4)
 face(15,.246) // Within 5 mm of the bed.
 face(1,.2,.2,-1.01)
 face(15,.2)
 face(14,.2)
 face(17,.2)
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(indices)
 trimBuriedStones(g,bed,2)
 const first=g.index
 assert.deepEqual([...first.array],[...indices.slice(3,15),...indices.slice(18)])
 trimBuriedStones(g,bed,2)
 assert.equal(g.index,first)
})

test('the pond trims only static stones in place and leaves no drawable tail',()=>{
 const originals=new Map()
 const context={grid,level:{value:1.821},shadows:[],material:()=>new T.MeshBasicMaterial(),
  mesh(g,m){
   originals.set(g,{buffer:g.index.array.buffer,indices:g.index.array.slice(),normals:g.attributes.normal.array.slice()})
   return new T.Mesh(g,m)
  }}
 const k=context.k=kit(context,null,1756)
 landscape(context,4,byRoom.get(19))
 const g=k.objects.find(o=>o.name==='Golden pond garden').geometry
 const {buffer,indices,normals}=originals.get(g),after=g.index.array
 assert.equal(after.buffer,buffer)
 assert.equal(g.index.count,after.length)
 assert.deepEqual(g.attributes.normal.array,normals)
 assert.ok((indices.length-after.length)/3>4500)
 let j=0
 for(let i=0;i<indices.length;i+=3){
  if(indices[i]===after[j]&&indices[i+1]===after[j+1]&&indices[i+2]===after[j+2])j+=3
  else{
   const tag=g.attributes.uv.getX(indices[i])
   assert.ok(tag===1||tag===15)
  }
 }
 assert.equal(j,after.length)
})
