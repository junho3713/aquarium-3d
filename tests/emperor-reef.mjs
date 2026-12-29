import test from 'node:test'
import assert from 'node:assert/strict'
import {FrontSide,MeshBasicMaterial,Vector3} from 'three'
import {emperorReef} from '../src/emperor-reef.js'
import {Seabed} from '../src/swim-space.js'

const material=(_body,_deform,opts)=>new MeshBasicMaterial(opts)
const mesh=emperorReef({material})
const g=mesh.geometry
const {position,normal,uv,tint}=g.attributes

test('the emperor outcrop fits its footprint and one indexed draw',()=>{
 assert.equal(mesh.isMesh,true)
 assert.equal(mesh.children.length,0)
 assert.equal(mesh.material.side,FrontSide)
 assert.equal(g.groups.length,0)
 assert.ok(position.count<=16384) // Seabed.add indexed vertex cache
 assert.ok(g.index.count<=35000*3)
 const {min,max}=g.boundingBox
 assert.ok(min.x>=-2.4&&max.x<=2.4&&max.x-min.x>4.5)
 assert.ok(min.y<0&&min.y>=-.32&&max.y<=1.65&&max.y>1.45)
 assert.ok(min.z>=-.7&&max.z<=.45)
 assert.ok(g.boundingSphere.radius>0)
})

test('each reef surface is closed and carries consistent normals and material IDs',()=>{
 for(const a of [position,normal,uv,tint]){
  assert.equal(a.count,position.count)
  assert.ok(a.array.every(Number.isFinite))
 }
 const edges=new Set(),index=g.index.array,parts=new Set()
 const a=new Vector3(),b=new Vector3(),c=new Vector3()
 for(let i=0;i<position.count;i++){
  assert.ok(Math.abs(a.fromBufferAttribute(normal,i).length()-1)<1e-5)
 }
 for(let i=0;i<index.length;i+=3){
  const kind=uv.getX(index[i])
  parts.add(kind)
  a.fromBufferAttribute(position,index[i])
  b.fromBufferAttribute(position,index[i+1])
  c.fromBufferAttribute(position,index[i+2])
  assert.ok(b.sub(a).cross(c.sub(a)).lengthSq()>1e-16)
  for(let j=0;j<3;j++){
   const u=index[i+j],v=index[i+(j+1)%3]
   assert.equal(uv.getX(u),kind)
   if(edges.delete(v*position.count+u))continue
   const edge=u*position.count+v
   assert.ok(!edges.has(edge))
   edges.add(edge)
  }
 }
 assert.equal(edges.size,0)
 assert.deepEqual(parts,new Set([0,1,2,3])) // rock, sponge, staghorn, foliose
})

test('rebuilding the exhibit preserves all attachment positions and pigmentation',()=>{
 const repeat=emperorReef({material}).geometry
 assert.deepEqual(repeat.index.array,g.index.array)
 for(const key of ['position','uv','tint'])assert.deepEqual(repeat.attributes[key].array,g.attributes[key].array)
})

test('the collision sampler records both peaks, the lower channel and the clear foreground',()=>{
 const bed=new Seabed(0,0)
 bed.add(mesh)
 assert.ok(bed.at(-1.5,-.15)>1.4)
 assert.ok(bed.at(.75,-.15)>1.35)
 assert.ok(bed.at(0,-.15)<1.12)
 for(let x=-2;x<=2;x+=.25)assert.ok(bed.at(x,1.1)<=0)
})
