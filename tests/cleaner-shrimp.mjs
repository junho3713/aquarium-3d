import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {cleanerShrimp} from '../src/cleaner-shrimp.js'

function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m)
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  g.attributes.position.setXYZ(j*(n+1)+i,...point(i/n,j/m))
  g.attributes.uv.setXY(j*(n+1)+i,i/n,j/m)
 }
 g.computeVertexNormals()
 return g
}
function paint(g,tint){
 const p=g.attributes.position,c=new Float32Array(3*p.count)
 for(let i=0;i<p.count;i++){
  c.set(typeof tint==='function'?tint(p.getX(i),p.getY(i),p.getZ(i),i):tint,3*i)
 }
 g.setAttribute('tint',new T.BufferAttribute(c,3))
 return g
}
const material=(fragmentShader,vertexShader,opts)=>new T.ShaderMaterial({
 vertexShader,fragmentShader,side:T.DoubleSide,...opts
})
const [g,m]=cleanerShrimp({grid,paint,material})
const {position,tint,uv}=g.attributes
const point=i=>new T.Vector3().fromBufferAttribute(position,i)
const mesh=new T.Mesh(g,m)

test('one detailed shrimp keeps its scale and picking geometry',()=>{
 assert.equal(g.userData.species,'cleaner')
 assert.ok(g.index.count/3<11000)
 assert.ok(g.index.array.every(i=>i<position.count))
 assert.ok(m.transparent&&m.forceSinglePass)
 const body=new T.Box3()
 for(const attr of Object.values(g.attributes))assert.ok(attr.array.every(Number.isFinite))
 for(let i=0;i<position.count;i++){
  const v=point(i)
  if([0,7].includes(tint.getX(i)))body.expandByPoint(v)
  assert.ok(v.x>-.083&&v.x<.172&&v.y>-.035&&v.y<.117&&Math.abs(v.z)<.106)
 }
 const length=body.max.x-body.min.x
 assert.ok(length>.132&&length<.146)
})

test('the shell is a single closed surface from the head through all six plates',()=>{
 // Count edges after welding vertices that share the same position on
 // opposite sides of the shading seam, ignoring other appendages.
 const edges=new Map(),index=g.index
 const key=i=>point(i).toArray().map(x=>Math.round(x*1e7)).join(',')
 for(let i=0;i<index.count;i+=3){
  const a=index.getX(i)
  if(tint.getX(a)!==0)continue
  const tri=[a,index.getX(i+1),index.getX(i+2)].map(key)
  for(let j=0;j<3;j++){
   const edge=[tri[j],tri[(j+1)%3]].sort().join('/')
   edges.set(edge,(edges.get(edge)||0)+1)
  }
 }
 assert.ok(edges.size>1000)
 for(const count of edges.values())assert.equal(count,2)
})

test('eyes remain visible and the fine antennae, legs and claws taper at the tips',()=>{
 for(const side of [-1,1]){
  const ray=new T.Raycaster(new T.Vector3(.052,.01554,side*.4),new T.Vector3(0,0,-side))
  const [hit]=ray.intersectObject(mesh,false)
  assert.equal(tint.getX(hit.face.a),2)
 }
 for(const kind of [1,4,9]){
  let count=0
  for(let i=0;i<position.count;i++){
   if(tint.getX(i)!==kind||uv.getY(i)!==0||uv.getX(i)!==0)continue
   count++
   let stride=1
   while(uv.getX(i+stride)!==0)stride++
   const first=[],last=[]
   for(let j=i;uv.getY(j)<1;j+=stride){
    first.push(point(j))
    last.push(point(j+stride-1))
   }
   const radius=ring=>new T.Sphere().setFromPoints(ring).radius
   assert.ok(radius(last)<.32*radius(first))
  }
  assert.equal(count,kind===9?8:6)
 }
})
