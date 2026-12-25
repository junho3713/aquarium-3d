import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {armillary} from '../src/armillary.js'

const V=(...q)=>new T.Vector3(...q)
const blocks=[]
armillary((g,x,y,z,c)=>{
 assert.ok(c.length===3&&c.every(t=>t>=0&&t<=1))
 assert.ok(g.index&&g.attributes.uv&&g.attributes.normal)
 g.translate(x,y,z)
 g.computeBoundingBox()
 blocks.push(g)
})
const geometry=mergeGeometries(blocks)

test('the armillary fits the old court and one indexed relic batch',()=>{
 assert.ok(blocks.length<1000&&geometry.index.count/3<30000)
 const {position,normal}=geometry.attributes,n=V()
 for(const attr of Object.values(geometry.attributes)){
  assert.equal(attr.count,position.count)
  assert.ok(attr.array.every(Number.isFinite))
 }
 for(let i=0;i<normal.count;i++)assert.ok(n.fromBufferAttribute(normal,i).length()>.99)
 geometry.computeBoundingBox()
 const {min,max}=geometry.boundingBox
 assert.ok(min.x>-1.22&&max.x<1.9&&min.z>-12.1&&max.z< -9.1)
 assert.ok(min.y>.81&&max.y>3.74&&max.y<3.94)
})

test('the socket sits on the stone and every fitting overlaps the assembly',()=>{
 const base=blocks[0].boundingBox
 const top=.31+2*.21+.211/2
 assert.ok(base.min.y<top&&base.max.y>top)
 assert.ok(base.min.x>.34-.64&&base.max.x<.34+.64)
 const joined=[base],loose=new Set(blocks.slice(1).map(g=>g.boundingBox))
 for(const box of joined)for(const other of loose){
  if(box.intersectsBox(other)){
   joined.push(other)
   loose.delete(other)
  }
 }
 assert.equal(loose.size,0)
})

test('a central globe, an open sky and a continuous graduated rim face the steps',()=>{
 const mesh=new T.Mesh(geometry,new T.MeshBasicMaterial({side:T.DoubleSide}))
 const direction=V(0,0,-1)
 const cast=(x,y)=>new T.Raycaster(V(.34+x,2.33+y,-8),direction).intersectObject(mesh,false)
 assert.ok(cast(0,0).some(hit=>Math.abs(hit.point.z+10.6-.307)<.021))
 let open=0
 for(let i=0;i<48;i++){
  const a=i*Math.PI/24,x=Math.cos(a),y=Math.sin(a)
  assert.ok(cast(1.37*x,1.37*y).length>0)
  if(!cast(.72*x,.72*y).length)open++
 }
 assert.ok(open>15)
})
