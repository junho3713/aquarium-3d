import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {ammoniteModel,ammoniteShader} from '../src/ammonite.js'

const g=ammoniteModel()
const {position,normal,tissue,uv}=g.attributes
const vec=(...a)=>new T.Vector3(...a)
const mesh=new T.Mesh(g,ammoniteShader({value:0},{value:0}))
function hit(p,direction){
 return new T.Raycaster(p,direction.normalize()).intersectObject(mesh,false)[0]
}

test('one indexed draw with a centred, unit-diameter shell and no open edges',()=>{
 assert.ok(g.index.count/3<40000)
 assert.equal(g.groups.length,0)
 const shell=new T.Box3()
 for(const attr of Object.values(g.attributes)){
  assert.equal(attr.count,position.count)
  assert.ok(attr.array.every(Number.isFinite))
 }
 for(let i=0;i<position.count;i++){
  const p=vec().fromBufferAttribute(position,i)
  if(tissue.getX(i)===0)shell.expandByPoint(p)
  assert.ok(g.boundingSphere.containsPoint(p))
  assert.ok(Math.abs(vec().fromBufferAttribute(normal,i).lengthSq()-1)<1e-5)
 }
 assert.ok(shell.getCenter(vec()).length()<1e-6)
 assert.ok(Math.abs(shell.max.y-shell.min.y-1)<1e-6)
 assert.ok(shell.max.z<.18&&shell.max.z>.1&&shell.max.x>.42)
 assert.ok(g.boundingBox.max.x<1&&g.boundingBox.max.x>.85)
 // Every directed edge must have exactly one reverse on the same part.
 const index=g.index.array,count=position.count,edges=new Set()
 for(let i=0;i<index.length;i++){
  const a=index[i],b=index[i%3===2?i-2:i+1]
  assert.ok(a<count&&a!==b&&tissue.getX(a)===tissue.getX(b))
  edges.add(a*count+b)
 }
 assert.equal(edges.size,index.length)
 for(const key of edges)assert.ok(edges.has(key%count*count+Math.floor(key/count)))
})

test('the exposed whorls coil inward without daylight through the shell',()=>{
 const whorls=new Map()
 for(let i=0;i<position.count;i++){
  if(tissue.getX(i)!==0||uv.getY(i)!==1)continue
  const age=uv.getX(i)
  if(Number.isInteger(age)&&!whorls.has(age))whorls.set(age,vec().fromBufferAttribute(position,i))
 }
 assert.ok(whorls.size>=5)
 // Adjacent turns shrink by the same factor along the aperture radius.
 const gap=i=>whorls.get(i).distanceTo(whorls.get(i+1))
 for(let i=1;i<whorls.size-2;i++)assert.ok(Math.abs(gap(i+1)/gap(i)-.507)<.03)
 for(const r of [.036,.17,.28])for(let j=0;j<18;j++){
  const a=j*Math.PI/9
  const probe=hit(vec(r*Math.cos(a),r*Math.sin(a),1),vec(0,0,-1))
  assert.ok(probe&&tissue.getX(probe.face.a)===0)
 }
})

test('both corneas are exposed, the siphon has a lumen and eight arms taper independently',()=>{
 for(const s of [-1,1]){
  const eye=hit(vec(.51,-.165,s),vec(0,0,-s))
  assert.equal(tissue.getX(eye.face.a),3)
 }
 const throat=hit(vec(.671,-.412,0),vec(-1,.326,0))
 assert.equal(tissue.getX(throat.face.a),4)
 assert.ok(tissue.getZ(throat.face.a)<.05&&throat.point.x<.55)
 const arms=new Map()
 for(let i=0;i<position.count;i++){
  if(tissue.getX(i)!==6)continue
  const angle=tissue.getY(i),u=uv.getY(i)
  if(!arms.has(angle))arms.set(angle,[new T.Box3(),new T.Box3()])
  if(u===0||u===1)arms.get(angle)[u].expandByPoint(vec().fromBufferAttribute(position,i))
 }
 assert.equal(arms.size,8)
 for(const [base,tip] of arms.values()){
  assert.ok(base.getSize(vec()).length()>.05&&tip.getSize(vec()).length()<.004)
  assert.ok(tip.min.x>base.max.x+.1)
 }
})

test('individual phase and pick ID are independent of the shared lighting and clock',()=>{
 const time={value:15},night={value:.2}
 const a=ammoniteShader(time,night),b=ammoniteShader(time,night,3.75)
 assert.equal(a.uniforms.time,time)
 assert.equal(b.uniforms.night,night)
 assert.equal(a.uniforms.phase.value,0)
 assert.equal(b.uniforms.phase.value,3.75)
 b.uniforms.picking.value=1
 b.uniforms.pickKey.value=769
 assert.equal(a.uniforms.picking.value,0)
 assert.equal(a.uniforms.pickKey.value,0)
 assert.equal(a.transparent,false)
})
