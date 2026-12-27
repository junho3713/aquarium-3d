import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {windowLight,waterMesh,waterQuality} from '../src/window-light.js'
import {shadowLOD} from '../src/mesh-lod.js'
import {kit} from '../src/landscapes.js'
import {coralGarden} from '../src/coral-garden.js'
import {floorY,R,first,step} from '../src/course.js'

test('caustic detail steps down only below each resolution threshold',()=>{
 for(const [level,key] of [[1,'full'],[.96,'full'],[.959,'medium'],[.73,'medium'],[.729,'low'],[.55,'low']])
  assert.equal(waterQuality(level),key)
})

test('water grids cover the same square and allocate each fallback only when requested',()=>{
 const created=[]
 class PlaneGeometry extends T.PlaneGeometry {
  constructor(...args){super(...args);created.push(args)}
 }
 assert.equal(waterQuality(1,396),'low')
 assert.equal(waterQuality(1,800),'medium')
 assert.equal(waterQuality(1,1080),'full')
 assert.equal(waterQuality(.67,1080),'low')
 const grids=waterMesh({PlaneGeometry})
 assert.deepEqual(created,[[2,2,300,300]])
 const low=grids.low
 assert.deepEqual(created,[[2,2,300,300],[2,2,152,152]])
 const medium=grids.medium
 for(const [level,g,n] of [[.82,medium,216],[1,grids.full,300],[.6,low,152],[.73,medium,216]]){
  assert.equal(grids[waterQuality(level)],g)
  assert.equal(g.index.count,6*n*n)
  assert.equal(g.attributes.position.count,(n+1)**2)
  g.computeBoundingBox()
  assert.deepEqual(g.boundingBox.min.toArray(),[-1,-1,0])
  assert.deepEqual(g.boundingBox.max.toArray(),[1,1,0])
 }
 assert.deepEqual(created,[[2,2,300,300],[2,2,152,152],[2,2,216,216]])
})

test('direct annex visits still have a finite caustic projection and no stale shadow',()=>{
 const light=windowLight(),sun=light.uniforms.sun.value,patch=light.uniforms.lightPatch.value
 assert.ok(sun.y>0)
 const before=sun.clone()
 for(const eye of [new T.Vector3(0,1,0),new T.Vector3(100,1,0)]){
  for(const setting of [[0,0],[1,0],[0,1]]){
   patch.z=1
   light.aim(eye,new T.Vector2(...setting))
   assert.ok(Math.abs(sun.length()-1)<1e-7&&sun.y>.32)
   assert.equal(patch.z,0)
  }
 }
 assert.ok(sun.distanceTo(before)>.5)
})

test('both giant clams share one outcrop with a seabed foot and clearance for the glass',()=>{
 const grid=(n,m,f)=>{
  const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
  for(let i=0;i<p.count;i++)p.setXYZ(i,...f((i%(n+1))/n,Math.floor(i/(n+1))/m))
  return g
 }
 const material=()=>new T.MeshBasicMaterial({side:T.DoubleSide})
 const k=kit({grid,material,mesh:(g,m)=>new T.Mesh(g,m)},null,4288)
 const s=first+step/2,theta=s/R
 const center=new T.Vector3(R-(R-3.32)*Math.cos(theta),floorY(s)+1.403,-(R-3.32)*Math.sin(theta))
 const o=coralGarden({k,material,center,side:1})
 assert.equal(k.objects.length,1)
 const {position:p,uv}=o.geometry.attributes
 let y=Infinity
 const keys=new Set()
 for(let i=0;i<p.count;i++){
  const r=R-Math.hypot(R-p.getX(i),p.getZ(i))
  assert.ok(r>3.09&&r<4.6)
  y=Math.min(y,p.getY(i))
  if(uv.getX(i)===3)keys.add(uv.getY(i)>.5?'teal':'blue')
 }
 assert.deepEqual([...keys].sort(),['blue','teal'])
 assert.ok(y< -4.6)
})

function panel(n,m){
 const index=[]
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){
  const a=j*(n+1)+i,b=a+n+1
  index.push(a,a+1,b+1,a,b+1,b)
 }
 return new T.PlaneGeometry(1,1,n,m).setIndex(index)
}

test('shadow simplification preserves every boundary edge of the split jaws and irregular caps',()=>{
 const patches=[panel(366,64),panel(334,64),panel(9,18)]
 const cap=new T.BoxGeometry()
 const g=mergeGeometries([...patches,cap])
 const reduced=shadowLOD(g),idx=reduced.index.array
 assert.ok(idx.length<g.index.count*.25)
 assert.deepEqual(idx.slice(-cap.index.count),g.index.array.slice(-cap.index.count))
 // All internal edges must have two incident faces, and the remaining
 // edges must be exactly the original perimeter, with no T junctions.
 let start=0,k=0
 for(const patch of patches){
  const {widthSegments:n,heightSegments:m}=patch.parameters
  const end=start+patch.attributes.position.count,edges=new Map()
  const edge=(a,b)=>Math.min(a,b)*end+Math.max(a,b)
  while(idx[k]<end){
   const ids=[idx[k++],idx[k++],idx[k++]].map(i=>i-start)
   assert.ok(ids.every(i=>i>=0&&i<end-start))
   for(let i=0;i<3;i++){
    const key=edge(ids[i],ids[(i+1)%3])
    edges.set(key,(edges.get(key)||0)+1)
   }
  }
  function boundary(a,b){
   const key=edge(a,b)
   assert.equal(edges.get(key),1)
   edges.delete(key)
  }
  for(const y of [0,m])for(let i=0;i<n;i++)boundary(y*(n+1)+i,y*(n+1)+i+1)
  for(const x of [0,n])for(let j=0;j<m;j++)boundary(j*(n+1)+x,(j+1)*(n+1)+x)
  for(const count of edges.values())assert.equal(count,2)
  start=end
 }
 const cut=panel(48,12)
 cut.index.array[222]++
 assert.equal(shadowLOD(cut),cut)
})

test('shared pose uniforms and unique pod shapes survive shadow reduction without changing the display',()=>{
 const light=windowLight(),high=panel(168,60),other=high.clone()
 other.setIndex(high.index)
 const mat=new T.ShaderMaterial({uniforms:{pose:{value:0}}})
 const sources=[high,high,other,high].map(g=>new T.Mesh(g,mat))
 for(const [i,source] of sources.entries()){
  source.position.x=i
  source.onBeforeRender=()=>{mat.uniforms.pose.value=i}
  light.add(source,i!==3)
 }
 const renderer={getRenderTarget(){},setRenderTarget(){},render(scene){
  const [one,two,three,full]=scene.children
  assert.equal(one.geometry,two.geometry)
  assert.equal(full.geometry,high)
  assert.equal(sources[0].geometry,high)
  assert.ok(one.geometry.index.count<high.index.count*.3)
  assert.equal(one.geometry.attributes.position,high.attributes.position)
  assert.equal(three.geometry.attributes.position,other.attributes.position)
  three.onBeforeRender()
  assert.equal(three.material.uniforms.pose.value,2)
  assert.ok(three.matrix.equals(sources[2].matrix))
 }}
 light.render(renderer,new T.Vector3(),new T.Vector2())
})
