import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {nudibranch} from '../src/nudibranch.js'

function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m)
 const {position,uv}=g.attributes
 for(let row=0;row<=m;row++)for(let col=0;col<=n;col++){
  const i=row*(n+1)+col
  position.setXYZ(i,...point(col/n,row/m))
  uv.setXY(i,col/n,row/m)
 }
 g.computeVertexNormals()
 return g
}
function material(fragmentShader,vertexShader,opts,uniforms){
 return new T.ShaderMaterial({fragmentShader,vertexShader,side:T.DoubleSide,...opts,uniforms})
}
const make=nudibranch({grid,material})
const animal=make(),g=animal.geometry
const {position:p,normal,tint,uv}=g.attributes

test('the macro display shares the indexed body and keeps the animation and palette independent',()=>{
 const companion=make({phase:2.4,tone:.81})
 assert.equal(companion.geometry,g)
 assert.notEqual(companion.material,animal.material)
 assert.deepEqual(companion.material.uniforms.dorid.value.toArray(),[2.4,.81])
 assert.deepEqual(animal.material.uniforms.dorid.value.toArray(),[0,0])
 assert.equal(g.groups.length,0)
 assert.ok(g.index.count/3<=26000)
 assert.ok(g.index.array.every(i=>i<p.count))
 for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
 const a=new T.Vector3(),b=a.clone(),c=a.clone()
 for(let i=0;i<p.count;i++)assert.ok(Math.abs(a.fromBufferAttribute(normal,i).length()-1)<1e-5)
 for(let j=0;j<g.index.count;j+=3){
  a.fromBufferAttribute(p,g.index.getX(j))
  b.fromBufferAttribute(p,g.index.getX(j+1))
  c.fromBufferAttribute(p,g.index.getX(j+2))
  assert.ok(b.sub(a).cross(c.sub(a)).lengthSq()>0)
 }
})

test('only the broad sole touches the ground and all appendages start within their host tissue',()=>{
 g.computeBoundingBox()
 const {min,max}=g.boundingBox
 assert.equal(min.x,-.5)
 assert.equal(max.x,.5)
 assert.equal(min.y,0)
 assert.ok(max.y>.28&&max.y<.33)
 assert.ok(max.z<.18&&min.z>-.18)
 const contact=new T.Box3(),tip=new T.Vector3()
 const ray=new T.Raycaster(),up=new T.Vector3(0,1,0)
 const sockets=new Set()
 for(let i=0;i<p.count;i++){
  tip.fromBufferAttribute(p,i)
  const part=tint.getX(i)
  if(tip.y===0){
   assert.equal(part,0)
   contact.expandByPoint(tip)
  }
  if(uv.getX(i)!==0||![2,3,6].includes(part))continue
  ray.set(tip,up)
  const host=part===6?0:1
  const crossings=ray.intersectObject(animal,false).filter(hit=>tint.getX(hit.face.a)===host)
  assert.equal(crossings.length,1,'root outside body at vertex '+i)
  sockets.add(part+'-'+tint.getZ(i))
 }
 assert.equal(sockets.size,12)
 assert.ok(contact.max.x-contact.min.x>.86&&contact.max.z-contact.min.z>.14)
})

test('gill pinnae begin on the matching axis and share its motion phase',()=>{
 const axes=new Map(),origins=[]
 for(let i=0;i<p.count;i++){
  const part=tint.getX(i),phase=tint.getZ(i)
  if(part!==3&&part!==4)continue
  if(part===4&&uv.getX(i)>0)continue
  const v=new T.Vector3().fromBufferAttribute(p,i)
  if(part===3){
   if(!axes.has(phase))axes.set(phase,[])
   axes.get(phase).push(v)
  }else origins.push([phase,v])
 }
 assert.equal(axes.size,8)
 assert.ok(origins.length>=220*5)
 for(const [phase,p] of origins){
  assert.ok(axes.get(phase).some(v=>v.distanceToSquared(p)<.013**2))
 }
})
