import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {leafBatch} from '../src/amazon-understory.js'
import {kit} from '../src/landscapes.js'
import {buildForest} from '../src/flood-forest.js'

const V=(...coords)=>new T.Vector3(...coords)
function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...point(i%(n+1)/n,Math.floor(i/(n+1))/m))
 g.computeVertexNormals()
 return g
}
const material=(_body,_deform,_opts,uniforms)=>new T.ShaderMaterial({uniforms})
const k=kit({grid,material,mesh:(g,m)=>new T.Mesh(g,m)},null,4822)
buildForest({k,material})
const [,floor,canopy]=k.objects

test('the live Amazon exhibit keeps the old draw budget and downstream fish seed',()=>{
 assert.equal(k.objects.length,3)
 let triangles=0
 for(const {geometry:g} of k.objects){
  assert.ok(g.attributes.position.count<65535)
  assert.ok(g.index.array instanceof Uint16Array)
  triangles+=g.index.count/3
 }
 assert.ok(triangles<110000)
 // First value after the original forest, before placing fish and motes.
 assert.equal(k.rnd(),.8961284952238202)
})

test('tapered blades have two single tips, consistent winding and no zero-area faces',()=>{
 let shape
 const batch=leafBatch({add:g=>{shape=g}})
 const rows=5
 batch.blade(rows,(side,t)=>V(side*Math.sin(t*Math.PI),t,0),[.17,.48,.2],5)
 batch.finish()
 const {position:p,uv}=shape.attributes,ix=shape.index.array
 assert.equal(p.count,3*rows-1)
 assert.equal(ix.length/3,4*rows-4)
 for(const i of [0,p.count-1])assert.equal(uv.getX(i),5)
 const at=i=>V().fromBufferAttribute(p,i)
 for(let i=0;i<ix.length;i+=3){
  const a=at(ix[i]),b=at(ix[i+1]),c=at(ix[i+2])
  assert.ok(b.sub(a).cross(c.sub(a)).z>0)
 }
})

test('the bank has a low middle beneath the log, with taller eroded shoulders and contact shade',()=>{
 const {position:p,uv}=floor.geometry.attributes
 let middle=0,left=0,right=0
 for(let i=0;i<p.count;i++){
  if(uv.getX(i)!==2)continue
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  assert.ok(z<-5.44||Math.abs(x)>6.92)
  if(Math.abs(x)<1)middle=Math.max(middle,y)
  if(x< -4)left=Math.max(left,y)
  if(x>4)right=Math.max(right,y)
 }
 assert.ok(middle>.29&&middle<.98)
 assert.ok(left>1.5&&right>1.15)
 const {data}=floor.material.uniforms.riverShade.value.image
 assert.ok(data.some(shade=>shade<64))
 assert.ok(data.some(shade=>shade===255))
})

test('bank leaves and litter clear the swimming lane even at full shader displacement',()=>{
 const g=canopy.geometry,{position:p,uv}=g.attributes,ix=g.index.array
 const lane=new T.Box3(V(-6.92,.39,-5.44),V(6.92,2.82,0))
 const box=new T.Box3(),point=V(),drift=V(.028,0,.011)
 let wet=0,dry=0
 for(let i=0;i<ix.length;i+=3){
  const tag=uv.getX(ix[i])
  if(tag<3.5)continue
  box.makeEmpty()
  for(let j=i;j<i+3;j++)box.expandByPoint(point.fromBufferAttribute(p,ix[j]))
  if(tag<6.5){
   wet++
   box.expandByVector(drift)
  }else{
   dry++
   assert.ok(box.max.y<.35)
  }
  assert.ok(!lane.intersectsBox(box))
 }
 assert.ok(wet>0&&dry>0)
})
