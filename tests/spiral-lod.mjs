import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {nautilusModel} from '../src/nautilus.js'
import {ammoniteModel} from '../src/ammonite.js'
import {spiralLOD} from '../src/spiral-lod.js'

for(const ancient of [false,true]){
 const name=ancient?'ammonite':'nautilus'
 const high=ancient?ammoniteModel():nautilusModel(),before=high.index.array.slice()
 const low=spiralLOD(high,ancient)
 const index=low.index.array,used=new Set(index)
 const {position,tissue,uv}=low.attributes
 const point=i=>new T.Vector3().fromBufferAttribute(position,i)

 test(name+' distant mesh reuses all shader data and keeps the projected outline',()=>{
  assert.deepEqual(high.index.array,before)
  assert.ok(index.length<before.length*.25)
  assert.ok(used.size<position.count*.3)
  assert.equal(low.boundingSphere,high.boundingSphere)
  assert.equal(low.boundingBox,high.boundingBox)
  for(const [key,attr] of Object.entries(high.attributes))assert.equal(low.attributes[key],attr)
  // Less than a pixel lost at a displayed shell diameter of 80 px.
  const dir=new T.Vector3()
  const edge=points=>points.reduce((h,p)=>Math.max(h,dir.dot(p)),-Infinity)
  const full=Array.from(new Set(before),point),far=Array.from(used,point)
  for(let i=0;i<96;i++){
   dir.setFromSphericalCoords(1,Math.acos(1-(2*i+1)/96),2.39996*i)
   assert.ok(edge(full)-edge(far)<1/80)
  }
 })

 test(name+' retains both visible eyes and every independent animated arm from base to tip',()=>{
  const mesh=new T.Mesh(low,new T.MeshBasicMaterial({side:T.DoubleSide}))
  function side(x,y,s){
   const ray=new T.Raycaster(new T.Vector3(x,y,s),new T.Vector3(0,0,-s))
   return tissue.getX(ray.intersectObject(mesh,false)[0].face.a)
  }
  for(const s of [-1,1]){
   if(ancient)assert.equal(side(.51,-.165,s),3)
   else{
    assert.equal(side(.534,-.061,s),4)
    for(const x of [.009,.07,.127])for(const y of [.06,.102,.133])assert.equal(side(x,y,s),0)
   }
  }
  const arms=new Map()
  for(const i of used){
   const tag=tissue.getX(i)
   if(tag<6||tag===10)continue
   const seed=tissue.getY(i)
   if(!arms.has(seed))arms.set(seed,new Set())
   arms.get(seed).add(ancient?uv.getY(i):uv.getX(i))
  }
  assert.equal(arms.size,ancient?8:94)
  for(const rows of arms.values())assert.ok(rows.size>=6&&rows.has(0)&&rows.has(1))
  if(!ancient){
   // Coarse head sections can leave an uncovered sliver at a cirrus root.
   const head=Array.from(index).filter(i=>[2,3,5].includes(tissue.getX(i)))
   mesh.geometry=new T.BufferGeometry().setAttribute('position',position).setIndex(head)
   for(const i of used){
    if(tissue.getX(i)<6||uv.getX(i)!==0)continue
    const p=point(i),ray=new T.Raycaster(new T.Vector3(1,p.y,p.z),new T.Vector3(-1,0,0))
    const xs=ray.intersectObject(mesh,false).map(hit=>hit.point.x)
    assert.ok(Math.min(...xs)<p.x&&Math.max(...xs)>p.x)
   }
  }
 })

 test(name+' has no flattened triangles, mixed tissues or broken shell seams',()=>{
  const edges=new Set(),n=position.count
  for(let i=0;i<index.length;i+=3){
   const a=index[i],b=index[i+1],c=index[i+2],p=point(a)
   assert.ok(point(b).sub(p).cross(point(c).sub(p)).lengthSq()>1e-24)
   assert.equal(tissue.getX(a),tissue.getX(b))
   assert.equal(tissue.getX(a),tissue.getX(c))
   edges.add(a*n+b).add(b*n+c).add(c*n+a)
  }
  assert.equal(edges.size,index.length)
  if(ancient){
   for(const key of edges)assert.ok(edges.has(key%n*n+Math.floor(key/n)))
  }else{
   // At the two collapsed poles only one copy of the fan centre is needed.
   const edge=(tag,u)=>[...used].filter(i=>tissue.getX(i)===tag&&uv.getX(i)===u&&
    uv.getY(i)>0&&uv.getY(i)<1).sort((a,b)=>a-b)
   const shell=edge(0,1),lip=edge(1,0)
   assert.ok(shell.length>=12)
   assert.deepEqual(shell.map(point),lip.map(point))
  }
 })
}
