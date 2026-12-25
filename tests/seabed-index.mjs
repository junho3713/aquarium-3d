import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {Seabed} from '../src/swim-space.js'

// An independent reference over a triangle list. Apply the scene's Y
// rotations and translations with Three and mark every overlapping cell.
function reference(bed,mesh,count){
 mesh.updateMatrix()
 const g=mesh.geometry.index?mesh.geometry.toNonIndexed():mesh.geometry
 const p=g.attributes.position,width=Math.sqrt(bed.heights.length)
 const point=new T.Vector3(),cell=x=>Math.floor(4*x)+width/2
 for(let i=0;i<(count??p.count);i+=3){
  let top=-Infinity,x0=width,z0=width,x1=-1,z1=-1
  for(let j=i;j<i+3;j++){
   point.fromBufferAttribute(p,j).applyMatrix4(mesh.matrix)
   top=Math.max(top,point.y)
   const x=cell(point.x-bed.center),z=cell(point.z)
   x0=Math.min(x0,x);x1=Math.max(x1,x)
   z0=Math.min(z0,z);z1=Math.max(z1,z)
  }
  if(top<=bed.sand)continue
  for(let z=Math.max(0,z0);z<=Math.min(width-1,z1);z++){
   for(let x=Math.max(0,x0);x<=Math.min(width-1,x1);x++){
    const k=z*width+x
    bed.heights[k]=Math.max(bed.heights[k],top)
   }
  }
 }
}
function setup(){
 const bed=new Seabed(-4.6,50),expected=new Seabed(-4.6,50)
 const actualBits=new Uint32Array(bed.heights.buffer),referenceBits=new Uint32Array(expected.heights.buffer)
 function check(){
  for(let i=0;i<actualBits.length;i++)if(actualBits[i]!==referenceBits[i]){
   assert.fail(`height cell ${i}: ${bed.heights[i]} vs ${expected.heights[i]}`)
  }
 }
 function add(mesh,count){
  bed.add(mesh,count)
  reference(expected,mesh,count)
  check()
 }
 return {bed,add,bake(){bed.bake();expected.bake();check()}}
}

test('rotated and lowered reef copies reuse bounded scratch while preserving every height bit',()=>{
 const {bed,add,bake}=setup()
 const geo=new T.SphereGeometry(4.28,48,28).translate(-42.7,1.2,-11.6)
 const rock=new T.Mesh(geo)
 rock.position.set(50,-3.75,0)
 add(rock)
 const X=bed._cellX,Z=bed._cellZ
 assert.ok(X.byteLength+Z.byteLength<=65536)
 for(let i=1;i<8;i++){
  rock.rotation.y=-i*Math.PI/4
  rock.position.y=-3.75-(i%3)*1.48
  add(rock)
  assert.equal(bed._cellX,X)
  assert.equal(bed._cellZ,Z)
 }
 // Reuse after changing vertex data and after moving to another mesh.
 geo.translate(24,1,0)
 add(rock)
 const small=new T.Mesh(new T.TorusGeometry(.97,.3,8,24))
 small.position.set(61,-.53,8.15)
 small.rotation.y=.7
 add(small)
 assert.equal(bed._cellX,X)
 assert.equal(bed._cellZ,Z)
 assert.ok(bed.heights.some(h=>h>bed.sand))
 bake()
})

test('the map clips straddling faces without wrapping distant cells onto the border',()=>{
 const {add}=setup()
 const cube=new T.Mesh(new T.BoxGeometry(1,2,1,3,3,3))
 for(const side of [-1,1]){
  for(const distance of [2**20,113,112,.25]){
   for(const [x,z] of [[side*distance,0],[0,side*distance],[side*distance,side*distance]]){
    cube.position.set(50+x,1,z)
    add(cube)
   }
  }
 }
 cube.position.set(50,-5.6,10)
 add(cube)
})

test('partial ruin batches, oversized meshes and triangle lists preserve the direct path',()=>{
 const {bed,add}=setup()
 const wall=new T.Mesh(new T.BoxGeometry(1,3,6,12,17,13))
 wall.position.set(69,.37,-9.83)
 wall.rotation.y=-.42
 add(wall,0)
 add(wall,wall.geometry.index.count-30)
 const large=new T.Mesh(new T.PlaneGeometry(9,5,137,131).rotateX(-Math.PI/2))
 large.position.set(28,2.123,7)
 add(large)
 const plain=new T.Mesh(wall.geometry.toNonIndexed())
 plain.position.set(42,.5,15.6)
 plain.rotation.y=.91
 add(plain,486)
 plain.position.x+=12
 add(plain)
 assert.equal(bed._cellX,undefined)
 assert.equal(bed._cellZ,undefined)
})
