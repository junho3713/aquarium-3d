import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {buildDolphin} from '../src/dolphin-detail.js'
import {DolphinPose,dolphinJointCount,dolphinFlex} from '../src/dolphins.js'
import {section} from '../src/anatomy.js'
import {bodyFor} from '../src/swim-space.js'

function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),index=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const k=j*(n+1)+i
  g.attributes.position.setXYZ(k,...point(i/n,j/m))
  g.attributes.uv.setXY(k,i/n,j/m)
  if(i*j)index.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
 }
 g.setIndex(index)
 g.computeVertexNormals()
 return g
}
function paint(g,colour){
 const p=g.attributes.position,data=new Float32Array(p.count*3)
 for(let i=0;i<p.count;i++)data.set(colour(p.getX(i),p.getY(i),p.getZ(i),i),3*i)
 return g.setAttribute('tint',new T.BufferAttribute(data,3))
}
const material=(fragmentShader,flex,opts,uniforms,decl,vertex)=>
 new T.ShaderMaterial({side:T.DoubleSide,fragmentShader,vertexShader:vertex+flex,uniforms})
const mesh=new T.Mesh(...buildDolphin({grid,paint,material,line:section}))
const g=mesh.geometry,{position,normal,tint,uv}=g.attributes
const V=(...xyz)=>new T.Vector3(...xyz)
const cast=(p,d)=>new T.Raycaster(p,d).intersectObject(mesh,false)
const side=(x,y,s=1)=>cast(V(x,y,s),V(0,0,-s))
const tag=h=>tint.getX(h.face.a)
g.computeBoundingBox()

test('one indexed bottlenose fits the pod pose and existing puffer contact probe',()=>{
 assert.equal(g.userData.species,'dolphin')
 assert.equal(g.groups.length,0)
 assert.ok(g.index.count/3<=30000)
 const {min,max}=g.boundingBox
 assert.equal(min.x,-.5)
 assert.equal(max.x,.5)
 assert.ok(min.y>-.11&&max.y<.17&&max.z<.195&&min.z>-.195)
 for(const attr of Object.values(g.attributes))assert.ok(attr.array.every(Number.isFinite))
 const n=V()
 for(let i=0;i<normal.count;i++)assert.ok(n.fromBufferAttribute(normal,i).length()>.99)
 const {vertexShader,uniforms}=mesh.material
 assert.ok(vertexShader.includes('joints['+dolphinJointCount+']')&&vertexShader.includes(dolphinFlex))
 assert.equal(uniforms.joints.value,null)
 const body=bodyFor({o:mesh,length:1},'dolphin')
 const nose=body.balls.find(p=>p.local.x===.479)
 assert.ok(nose&&nose.local.beak&&nose.local.r>.021&&nose.local.r<.028)
 assert.ok(body.balls.some(p=>p.local.flipper===1))
})

test('the lip turns around the rostrum beneath the melon, with eyes set in the cheeks',()=>{
 const front=y=>cast(V(1,y,.0002),V(-1,0,0))[0].point.x
 assert.ok(front(-.034)-front(-.027)>.004)
 assert.ok(front(-.03)<front(-.027))
 assert.ok(front(.02)>.4&&front(.06)<.38)
 for(const s of [-1,1]){
  const eye=side(.326,-.007,s)
  assert.equal(tag(eye[0]),6)
  assert.equal(tag(eye[1]),0)
  assert.ok(eye[0].point.distanceTo(eye[1].point)<.004)
  for(const y of [-.0024,-.012])assert.equal(tag(side(.326,y,s)[0]),9)
  const z=.007*s,x=.299+.0046*(z/.013)**2
  const valve=cast(V(x,1,z),V(0,-1,0))
  assert.equal(tag(valve[0]),2)
  assert.equal(tag(valve[1]),0)
  assert.equal(tag(valve[2]),2)
 }
})

test('the flippers stay buried at the shoulder under opposite trim and bank, flukes are notched',()=>{
 const pose=new DolphinPose()
 for(const s of [-1,1]){
  assert.equal(tag(side(.197,-.068,s)[0]),7)
  pose.update(4,2.89,s>0?2.5:.22,.49,s*.27)
  for(let i=0;i<position.count;i++){
   if(tint.getX(i)!==7||uv.getX(i)!==0)continue
   const p=V().fromBufferAttribute(position,i)
   p.applyMatrix4(pose.palette.at(p.z<0?-2:-1))
   const skin=side(p.x,p.y).find(h=>tag(h)===0)
   assert.ok(skin.point.z>Math.abs(p.z)+.01)
  }
  assert.equal(tag(cast(V(-.449,1,.04*s),V(0,-1,0))[0]),8)
 }
 assert.equal(cast(V(-.449,1,0),V(0,-1,0)).length,0)
})
