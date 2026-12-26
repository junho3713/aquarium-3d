import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {buildTrench} from '../src/spider-crabs.js'

const group=new T.Group(),motion=[],residents=[]
const V=(...args)=>new T.Vector3(...args)
function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...point((i%(n+1))/n,Math.floor(i/(n+1))/m))
 g.computeVertexNormals()
 return g
}
function mesh(g,m){
 const o=new T.Mesh(g,m)
 group.add(o)
 return o
}
const material=(body,pose='',opts={},uniforms={},frag='',vert='')=>new T.ShaderMaterial({
 side:T.DoubleSide,vertexShader:vert+pose,fragmentShader:frag+body,...opts,uniforms
})
const k=kit({grid,mesh,material},null,8261)
const school=Array.from({length:3},()=>[new T.BoxGeometry(),material('')])
buildTrench({k,group,material,residents,motion,animal:([g,m])=>mesh(g,m),school})
const crabs=residents.filter(r=>r.model==='spider-crab').map(r=>r.o)
const {geometry:g,material:skin}=crabs[0]
const {position:p,tint,uv}=g.attributes
const crab=new T.Mesh(g,skin)
const zAxis=V(0,0,1)
const front=(x,y)=>new T.Raycaster(V(x,y,-1.31),zAxis).intersectObject(crab,false)[0]

test('the paired eyes, rostrum and mouth brushes are visible from the portrait axis',()=>{
 for(const side of [-1,1]){
  const cornea=front(.16*side,.875)
  assert.equal(uv.getX(cornea.face.a),10)
  assert.ok(cornea.point.z<-.361)
  const horn=front(.056*side,.938)
  assert.equal(uv.getX(horn.face.a),1)
  assert.ok(horn.point.z<-.413)
  const brush=front(.025*side,.741)
  assert.equal(uv.getX(brush.face.a),9)
  assert.ok(brush.point.z<-.339)
 }
 // The front of the shield itself should have no open slot at the
 // antennal partition, including behind the mouthparts and their bases.
 for(let x=-.02;x<=.02;x+=.005)for(let y=.791;y<.87;y+=.008){
  const hits=new T.Raycaster(V(x,y,-1.31),zAxis).intersectObject(crab,false)
  assert.ok(hits.some(h=>h.faceIndex<54*48*2&&h.point.z<-.29))
 }
})

test('the two pairs of feelers and the brush independently reach beyond their attachment points',()=>{
 const reach=new Map()
 for(let i=0;i<p.count;i++){
  const tag=uv.getX(i)
  if(tag<7||tag>9)continue
  const id=tag*Math.sign(p.getX(i))
  if(!reach.has(id))reach.set(id,new T.Box3())
  reach.get(id).expandByPoint(V().fromBufferAttribute(p,i))
 }
 assert.equal(reach.size,6)
 for(const side of [-1,1]){
  const long=reach.get(7*side),short=reach.get(8*side),brush=reach.get(9*side)
  assert.ok(long.min.z<-.534&&long.max.z>-.282)
  assert.ok(short.min.z<-.449&&short.max.z>-.298)
  assert.ok(brush.min.z<-.35&&brush.max.z>-.289)
 }
 assert.equal(new Set(crabs.map(o=>o.material.uniforms.phase.value)).size,3)
 assert.match(skin.vertexShader,/part==7\.\|\|part==8\./)
 assert.match(skin.vertexShader,/part==2\.\|\|part==10\./)
 assert.match(skin.vertexShader,/part==9\./)
})

test('leg ridge coordinates never interpolate into an ordinary colour triangle',()=>{
 const limbs=new Set()
 for(let i=0;i<g.index.count;i+=3){
  const tube=uv.getY(g.index.getX(i))<-.5
  for(let j=0;j<3;j++){
   const k=g.index.getX(i+j)
   assert.equal(uv.getY(k)<-.5,tube)
   if(!tube)continue
   const radial=tint.getZ(k),axial=-uv.getY(k)-1
   assert.ok(radial>=0&&radial<=1&&axial>=0&&axial<=1)
   limbs.add(uv.getX(k))
   const blue=.124+.36*tint.getY(k)
   assert.ok(blue<tint.getX(k))
  }
 }
 assert.deepEqual(limbs,new Set([1,3,4,5,6,11,12,15,16]))
 assert.match(skin.fragmentShader,/raw=vec3\(B\.r,B\.g,\.124\+\.36\*B\.g\)/)
})
