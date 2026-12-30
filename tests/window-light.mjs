import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {windowLight,waterMesh,waterQuality} from '../src/window-light.js'
import {shadowLOD} from '../src/mesh-lod.js'
import {kit} from '../src/landscapes.js'
import {coralGarden} from '../src/coral-garden.js'
import {floorY,R,first,step} from '../src/course.js'
import {Overlook,PassageFocus} from '../src/overlook.js'
import {largeRoutes} from '../src/large-swim.js'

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
 assert.deepEqual(created,[[2,2,75,75]])
 const low=grids.low
 assert.deepEqual(created,[[2,2,75,75],[2,2,38,38]])
 const medium=grids.medium
 for(const [level,g,n] of [[.82,medium,216],[1,grids.full,300],[.6,low,152],[.73,medium,216]]){
  assert.equal(grids[waterQuality(level)],g)
  const tiles=Math.sqrt(g.instanceCount)
  assert.ok(g.isInstancedBufferGeometry)
  assert.equal(g.index.count*g.instanceCount,6*n*n)
  assert.ok(g.index.array instanceof Uint16Array)
  assert.equal(g.attributes.position.count,(n/tiles+1)**2)
  const bytes=g.index.array.byteLength+Object.values(g.attributes).reduce((s,a)=>s+a.array.byteLength,0)
  assert.ok(bytes<185000)
  // Reconstruct every sample from the tile offset used by the shader.
  const points=new Set(),uv=g.attributes.uv
  for(let i=0;i<g.instanceCount;i++)for(let j=0;j<uv.count;j++){
   const x=(uv.getX(j)+i%tiles)*n/tiles,y=(uv.getY(j)+Math.floor(i/tiles))*n/tiles
   assert.ok(Math.abs(x-Math.round(x))<1e-5&&Math.abs(y-Math.round(y))<1e-5)
   points.add(Math.round(y)*(n+1)+Math.round(x))
  }
  assert.equal(points.size,(n+1)**2)
  g.computeBoundingBox()
  assert.deepEqual(g.boundingBox.min.toArray(),[-1,-1,0])
  assert.deepEqual(g.boundingBox.max.toArray(),[1,1,0])
 }
 assert.deepEqual(created,[[2,2,75,75],[2,2,38,38],[2,2,54,54]])
})

test('preparing the light mask compiles even hidden casters and restores the display immediately',async()=>{
 const light=windowLight(),original=new T.ShaderMaterial()
 const a=new T.Mesh(new T.BoxGeometry(),original)
 const b=a.clone()
 b.position.x=100
 light.add(a);light.add(b)
 const display={},programs=new Map()
 let current=display,compile=0,reflect=0,release
 const renderer={
  getRenderTarget:()=>current,setRenderTarget:t=>{current=t},
  compileAsync(scene,camera){
   compile++
   assert.ok(camera instanceof T.Camera)
   assert.equal(current.texture,light.uniforms.silhouettes.value)
   assert.equal(current.width,768)
   assert.equal(scene.children.length,2)
   assert.equal(scene.children[1].visible,false)
   for(const proxy of scene.children){
    assert.notEqual(proxy.material,original)
    programs.set(proxy.material,{currentProgram:{getUniforms(){reflect++}}})
   }
   return new Promise(resolve=>{release=resolve})
  },
  render(){},properties:programs
 }
 await light.prepare(renderer,0)
 assert.equal(compile,0)
 light.render(renderer,new T.Vector3(),new T.Vector2())
 const pending=light.prepare(renderer,768)
 assert.equal(compile,1)
 assert.equal(current,display)
 assert.equal(reflect,0)
 release()
 await pending
 assert.equal(reflect,1)
 assert.equal(current,display)
 renderer.compileAsync=()=>{throw Error('driver rejected program')}
 await assert.rejects(light.prepare(renderer,512),/rejected/)
 assert.equal(current,display)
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

test('tilted passage views keep the shadow mask on the swimmer without moving the sun',()=>{
 const light=windowLight(),lens=new Overlook(),routes=largeRoutes()
 const {lightPatch:{value:patch},sun:{value:sun}}=light.uniforms
 const source=new T.Mesh(new T.BoxGeometry(),new T.ShaderMaterial())
 light.add(source)
 let draws=0
 const renderer={getRenderTarget(){},setRenderTarget(){},render(){draws++}}
 for(const [id,length,t] of [['blue',28.4,94],['mega',16,2],['mosa',14.2,152]]){
  const route=routes[id],follow=new PassageFocus({route,basePath:route,length})
  follow.sample(t)
  source.position.copy(follow.center)
  source.scale.setScalar(length)
  lens.select([{key:'ring',room:1,group:new T.Group(),top:8.84,depth:35,width:38,follow}])
  for(const tilt of [10,30,90])for(const mood of [new T.Vector2(),new T.Vector2(1,0)]){
   lens.tilt=tilt
   const eye=lens.frame(16/9).position
   light.aim(eye,mood)
   const direction=sun.clone(),before=draws
   light.render(renderer,eye,mood,512,follow.center)
   assert.ok(sun.equals(direction))
   assert.equal(draws,before+1)
   assert.equal(patch.z,1)
   const p=source.position,halfStep=30*4/512
   assert.ok(Math.abs(p.x-p.y*sun.x/sun.y-patch.x)<=halfStep)
   assert.ok(Math.abs(p.z-p.y*sun.z/sun.y-patch.y)<=halfStep)
  }
 }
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
