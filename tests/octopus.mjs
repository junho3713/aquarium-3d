import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {pacificOctopus} from '../src/pacific-octopus.js'

function grid(n,m,fn){
 const g=new T.PlaneGeometry(1,1,n,m)
 const p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...fn(i%(n+1)/n,Math.floor(i/(n+1))/m))
 return g
}
function paint(g,tag){
 const p=g.attributes.position
 const colors=new Float32Array(p.count*3)
 for(let i=0;i<p.count;i++)colors.set(typeof tag==='function'?tag(p.getX(i),p.getY(i),p.getZ(i),i):tag,i*3)
 return g.setAttribute('tint',new T.BufferAttribute(colors,3))
}
const [body,mat]=pacificOctopus({grid,paint,material:()=>new T.MeshBasicMaterial({side:T.DoubleSide}),lighting:''})
const {position,tint}=body.attributes

test('the octopus has eight independently curled arms, each with its own suckers in a single batch',()=>{
 assert.ok(body.index.count/3<78000)
 assert.ok(position.array.every(Number.isFinite))
 const code=tag=>new Set(Array.from({length:tint.count},(_,i)=>i)
   .filter(i=>tint.getX(i)===tag).map(i=>tint.getZ(i)))
 const ids=new Set([0,1,2,3,4,5,6,7])
 assert.deepEqual(code(1),ids)
 assert.deepEqual(code(2),ids)
})
test('both corneas are exposed through the surrounding folds and brow',()=>{
 const model=new T.Mesh(body,mat)
 for(const sign of [-1,1]){
  const eye=new T.Vector3(sign*.232,.329,.175)
  for(const angle of [.68,1.03,1.38]){
   const axis=new T.Vector3(sign*Math.sin(angle),.08,Math.cos(angle)).normalize()
   const hits=new T.Raycaster(eye.clone().addScaledVector(axis,1),axis.negate(),0,1.05).intersectObject(model)
   assert.equal(tint.getX(hits[0].face.a),4)
  }
 }
})
