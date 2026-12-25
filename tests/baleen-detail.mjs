import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {buildBaleen} from '../src/baleen-detail.js'
import {preparePectorals} from '../src/large-swim.js'

function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...point(i%(n+1)/n,Math.floor(i/(n+1))/m))
 g.computeVertexNormals()
 return g
}
const material=()=>new T.MeshBasicMaterial({side:T.DoubleSide})
const V=(...xyz)=>new T.Vector3(...xyz)

for(const kind of ['blue','whale']){
 const mesh=new T.Mesh(...buildBaleen({grid,material,map:{},kind}))
 const g=mesh.geometry,{position,normal,tint,uv}=g.attributes
 const blue=kind==='blue'
 const cast=(p,d)=>new T.Raycaster(p,d).intersectObject(mesh,false)[0]
 const part=hit=>tint.getX(hit.face.a)

 test(kind+' keeps its original envelope and fits one indexed draw',()=>{
  g.computeBoundingBox()
  const {min,max}=g.boundingBox
  assert.ok(Math.abs(max.x-min.x-1)<.01)
  assert.ok(min.y>-.104&&max.y<.096)
  assert.ok(Math.abs(max.z-(blue?.143:.305))<.006)
  assert.ok(Math.abs(min.z+max.z)<.001)
  assert.ok(g.index.count/3<31000)
  assert.equal(g.groups.length,0)
  const n=V()
  for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
  for(let i=0;i<normal.count;i++)assert.ok(n.fromBufferAttribute(normal,i).length()>.99)
 })

 test(kind+' has exposed corneas, paired nasal valves and a recessed mouth line',()=>{
  const [x,y,length]=blue?[1086,341,2172]:[1081,197,2160]
  const [eyeX,eyeY,noseX]=blue?[476,326,508]:[489,149,539]
  const [jawX,jawY]=blue?[253,290]:[259,116]
  for(const s of [-1,1]){
   const view=(a,b)=>cast(V((x-a)/length,(y-b)/length,s),V(0,0,-s))
   assert.equal(part(view(eyeX,eyeY)),4)
   assert.equal(part(cast(V((x-noseX)/length,1,.0097*s),V(0,-1,0))),5)
   const reach=dy=>s*view(jawX,jawY+dy).point.z
   assert.ok((reach(-6)+reach(6))/2-reach(0)>.001)
  }
 })

 test(kind+' steers only the paired flippers and keeps a notched fluke',()=>{
  preparePectorals(g,'cetacean')
  const trim=g.attributes.pectoral
  let bumps=0
  const blades=new Set()
  for(let i=0;i<trim.count;i++){
   if(trim.getX(i)>0){
    assert.equal(tint.getX(i),2)
    if(trim.getX(i)>.91)blades.add(Math.sign(position.getZ(i)))
   }
   if(tint.getX(i)===2&&uv.getY(i)>.65)bumps++
  }
  assert.equal(blades.size,2)
  assert.equal(bumps>0,!blue)
  assert.equal(cast(V(-.485,1,0),V(0,-1,0)),undefined)
  for(const s of [-1,1]){
   assert.equal(part(cast(V(-.467,1,s*.112),V(0,-1,0))),3)
  }
 })
}
