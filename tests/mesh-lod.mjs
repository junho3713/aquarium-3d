import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {galleryFish} from '../src/gallery-fish.js'
import {fishLOD,shadowLOD} from '../src/mesh-lod.js'
import {reefLOD} from '../src/school-mesh.js'
import {residentMesh} from '../src/reef-giants.js'
import {emperorMesh} from '../src/emperor.js'

// Use the renderer's row order and diagonal, including the final seam row.
function grid(n,m,point=(u,v)=>[u,v,0]){
 const g=new T.PlaneGeometry(1,1,n,m),index=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const k=j*(n+1)+i
  g.attributes.position.setXYZ(k,...point(i/n,j/m))
  if(i*j)index.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
 }
 g.setIndex(index)
 g.computeVertexNormals()
 return g
}
const [clown,marlin,tuna]=galleryFish(grid,()=>new T.MeshBasicMaterial())
const trailing=[new T.SphereGeometry(.05,18,12),new T.SphereGeometry(.05,18,12),grid(54,9)]
const ray=[mergeGeometries([grid(196,208),...trailing])]
const school=[[mergeGeometries([grid(33,18),grid(9,8),grid(8,8)])]]
const anemone=[mergeGeometries([grid(72,14),grid(10,17)])]
anemone[0].userData.species='anemone'
const models={ray,clown,marlin,tuna,school,anemone}

test('reef portraits restore every ray and scale while distant swimmers share their surface data',()=>{
 const camera=new T.PerspectiveCamera(60,1,.035,85),root=new T.Group()
 const fish=[emperorMesh(),emperorMesh(true),residentMesh('napoleon'),residentMesh('giant-grouper')].map(high=>{
  const o=new T.Mesh(high)
  o.position.z=-15
  root.add(o)
  const low=reefLOD(high)
  for(const key of Object.keys(high.attributes))assert.equal(low.attributes[key],high.attributes[key])
  assert.equal(low.boundingSphere,high.boundingSphere)
  assert.ok(low.index.count<.36*high.index.count)
  const used=new Set(low.index.array)
  assert.ok(used.size<.38*high.attributes.position.count)
  const {position:p}=high.attributes
  // No missing fins or displaced lip silhouette at the switch distance.
  for(let j=0;j<24;j++){
   const a=j*Math.PI/12,dx=Math.cos(a),dy=Math.sin(a)
   let near=-Infinity,far=-Infinity
   for(let i=0;i<p.count;i++){
    const d=p.getX(i)*dx+p.getY(i)*dy
    near=Math.max(near,d)
    if(used.has(i))far=Math.max(far,d)
   }
   assert.ok(126*(near-far)<1)
  }
  return {o,model:[high],length:1}
 })
 const update=fishLOD(fish,{...models,distant:fish.map(f=>[f.model,126,reefLOD])})
 update(camera,1080)
 for(const f of fish)assert.equal(f.o.geometry,reefLOD(f.model[0]))
 update(camera,1080,fish[1])
 assert.equal(fish[1].o.geometry,fish[1].model[0])
 camera.zoom=3
 camera.updateProjectionMatrix()
 update(camera,1080)
 for(const f of fish)assert.equal(f.o.geometry,f.model[0])
})

test('large animals reuse their shadow silhouette until approached or selected',()=>{
 const g=grid(44,34),model=[g],root=new T.Group()
 const camera=new T.PerspectiveCamera(90,1,.035,85)
 const shadow=shadowLOD(g)
 assert.notEqual(shadow,g)
 assert.equal(shadowLOD(g),shadow)
 assert.equal(shadow.attributes.position,g.attributes.position)
 const used=new Set(shadow.index.array)
 for(let y=0;y<=34;y++)for(let x=0;x<=44;x++)
  if(!x||!y||x===44||y===34)assert.ok(used.has(y*45+x))
 const fish=[-2,-14].map(z=>{
  const o=new T.Mesh(g)
  o.position.z=z
  root.add(o)
  return {o,model,length:1}
 })
 const update=fishLOD(fish,{...models,distant:[[model,200]]})
 const [near,far]=fish.map(it=>it.o)
 update(camera,1000)
 assert.equal(near.geometry,g)
 assert.equal(far.geometry,shadow)
 near.position.z=-2.7
 update(camera,1000)
 assert.equal(near.geometry,g)
 near.position.z=-3
 update(camera,1000)
 assert.equal(near.geometry,shadow)
 update(camera,1000,fish[1])
 assert.equal(near.geometry,g)
 assert.equal(far.geometry,g)
})

function group(types){
 const root=new T.Group(),camera=new T.PerspectiveCamera(90,1,.035,85)
 const fish=types.map(model=>{
  const o=new T.Mesh(...model)
  o.position.z=-22
  root.add(o)
  return {model,o,length:1}
 })
 const update=fishLOD([null,...fish],models)
 return {fish,camera,root,update}
}

test('photographs resolve the frozen pose at export size then restore the exact preview',()=>{
 const code=readFileSync(new URL('../src/ocean.js',import.meta.url),'utf8')
 const source=code.slice(code.indexOf('function captureFrame('),code.indexOf('function revisit('))
 const camera=new T.PerspectiveCamera(90,1,.035,85),root=new T.Group(),o=new T.Mesh(...clown)
 o.position.z=-1.77 // 169 px at preview size, inside the 183 px hysteresis band.
 const batch=new T.InstancedMesh(grid(38,24),new T.MeshBasicMaterial(),1)
 batch.position.z=10
 root.add(o,batch)
 const target={o:batch,batch,length:1,annex:true}
 const individuals=[null,{o,model:clown,length:1},target]
 const fishDetail=fishLOD(individuals,models)
 fishDetail(camera,600)
 const low=o.geometry,culled=batch.geometry,canvas={height:600},bubbleScale={value:.7}
 assert.ok(low!==clown[0]&&batch.count===0)
 const ctx={camera,individuals,fishDetail,canvas,bubbleScale,watch:{specimen:target},upper:{},dive:false,
  min:Math.min,clamp:(lo,hi,x)=>T.MathUtils.clamp(x,lo,hi),devicePixelRatio:2,innerWidth:800,innerHeight:600,
  renderer:{getPixelRatio:()=>1,setDrawingBufferSize(w,h,r){canvas.height=h*r}},
  jellyDetail(lens,height,focus){assert.equal(lens,camera);assert.equal(height,1200);assert.equal(focus,target)},
  exposeScene(photo){assert.ok(o.geometry===(photo?clown[0]:low))},
  photograph(){
   assert.equal(canvas.height,1200)
   assert.equal(bubbleScale.value,1200/900)
   assert.equal(batch.count,1)
   return Promise.resolve()
  },
  warmup:0,hints(){}}
 const capture=runInNewContext(source+'\ncaptureFrame',ctx)
 function restored(){
  assert.ok(o.geometry===low&&batch.geometry===culled&&batch.count===0)
  assert.equal(canvas.height,600)
  assert.equal(bubbleScale.value,.7)
 }
 capture({})
 restored()
 const wing=new T.Group()
 wing.add(root);wing.visible=false
 ctx.upper={deck:{room:19,group:root},camera:new T.OrthographicCamera(-2,2,2,-2,.01,100)}
 ctx.photograph=()=>{throw Error('copy failed')}
 assert.throws(()=>capture({}),/copy failed/)
 restored()
 ctx.fishDetail=ctx.jellyDetail=()=>assert.fail('unnecessary detail pass')
 ctx.photograph=ctx.exposeScene=()=>{}
 ctx.upper.deck.room=6
 capture({})
 restored()
 ctx.upper.deck=null
 ctx.devicePixelRatio=1
 capture({})
 restored()
})

test('distant models share all vertex buffers, motion metadata and culling bounds',()=>{
 const types=[ray,clown,marlin,tuna,...school,anemone,clown]
 const {fish,root}=group(types)
 assert.equal(root.children.length,types.length)
 for(const {o,model:[high]} of fish){
  const low=o.geometry
  assert.ok(low.index.count<high.index.count*.5||high===anemone[0])
  for(const [key,attr] of Object.entries(high.attributes))assert.equal(low.attributes[key],attr)
  assert.equal(low.userData,high.userData)
  assert.equal(low.boundingSphere,high.boundingSphere)
  assert.ok(low.index.array.every(i=>i<high.attributes.position.count))
 }
 assert.equal(fish[1].o.geometry,fish.at(-1).o.geometry)
 const count=trailing.reduce((n,g)=>n+g.index.count,0)
 assert.deepEqual(fish[0].o.geometry.index.array.slice(-count),ray[0].index.array.slice(-count))
 const disc=72*14*6
 assert.deepEqual(fish[5].o.geometry.index.array.slice(0,disc),anemone[0].index.array.slice(0,disc))
})

test('coarse triangles stay on their own anatomical patch and preserve the silhouette',()=>{
 const {fish}=group([clown,marlin,tuna])
 for(const {o,model:[high]} of fish){
  const low=o.geometry,index=low.index.array,{position,tint}=high.attributes
  for(let i=0;i<index.length;i+=3){
   for(const k of [1,2])assert.equal(tint.getX(index[i]),tint.getX(index[i+k]))
   // The first edge follows the original increasing grid coordinate.
   assert.ok(tint.getY(index[i+1])>=tint.getY(index[i]))
  }
  const used=new Set(index)
  for(let i=0;i<60;i++){
   const a=2.39996*i,y=(i+.5)/30-1,h=Math.sqrt(1-y*y)
   const dot=j=>position.getX(j)*h*Math.cos(a)+position.getY(j)*y+position.getZ(j)*h*Math.sin(a)
   let near=-Infinity,far=-Infinity
   for(let j=0;j<position.count;j++)near=Math.max(near,dot(j))
   for(const j of used)far=Math.max(far,dot(j))
   assert.ok((near-far)*183<1,'outline moves more than a pixel at the switch')
  }
 }
})

test('oblique tank views use the zoom and can draw an isolated room in a hidden wing',()=>{
 const {fish,root,update}=group([clown,clown])
 const wing=new T.Group()
 wing.visible=false
 wing.add(root)
 const camera=new T.OrthographicCamera(-6,6,6,-6,.01,100)
 const low=fish[0].o.geometry
 fish[0].o.position.z=-.3
 update(camera,1000,null,root)
 assert.equal(fish[0].o.geometry,low)
 camera.zoom=4
 camera.updateProjectionMatrix()
 update(camera,1000,null,root)
 for(const f of fish)assert.equal(f.o.geometry,clown[0])
})

test('a close colony member promotes the whole batch and tracking overrides the distance',()=>{
 const camera=new T.PerspectiveCamera(90,1,.035,85)
 const high=grid(38,24),root=new T.Group()
 const batch=new T.InstancedMesh(high,new T.MeshBasicMaterial(),2)
 const members=[batch,new T.Object3D()].map(o=>{
  root.add(o)
  o.position.z=-12
  return {batch,o,length:1,annex:true}
 })
 const update=fishLOD(members,models)
 update(camera,1000)
 assert.notEqual(batch.geometry,high)
 members[1].o.position.z=-1
 update(camera,1000)
 assert.equal(batch.geometry,high)
 members[1].o.position.z=-13
 update(camera,1000)
 assert.notEqual(batch.geometry,high)
 update(camera,1000,members[1])
 assert.equal(batch.geometry,high)
})

test('zoom, tracking and transformed rooms select the full model with hysteresis',()=>{
 const {camera,root,fish,update}=group([clown,clown,ray])
 const [a,b,c]=fish.map(f=>f.o),low=a.geometry
 a.position.z=-2.4
 update(camera,1000)
 assert.equal(a.geometry,clown[0])
 assert.equal(b.geometry,low)
 a.position.z=-2.97
 update(camera,1000)
 assert.equal(a.geometry,clown[0])
 a.position.z=-3.5
 update(camera,1000)
 assert.equal(a.geometry,low)
 a.position.z=-2.97
 update(camera,1000)
 assert.equal(a.geometry,low)
 camera.zoom=2
 camera.updateProjectionMatrix()
 update(camera,1000)
 assert.equal(a.geometry,clown[0])
 update(camera,1000,fish[0])
 assert.equal(b.geometry,clown[0])
 assert.notEqual(c.geometry,ray[0])
 root.rotation.y=Math.PI
 root.position.z=-23
 root.updateMatrixWorld()
 update(camera,1000)
 assert.equal(a.geometry,low)
 assert.equal(b.geometry,clown[0])
 assert.equal(c.geometry,ray[0])
})

test('off-camera members neither promote the colony nor renumber a visible neighbour',()=>{
 const group=new T.Group(),high=grid(38,24)
 const camera=new T.PerspectiveCamera(70,1,.1,100)
 const batch=new T.InstancedMesh(high,new T.MeshBasicMaterial(),4)
 const members=[batch,new T.Object3D(),new T.Object3D(),new T.Object3D()].map((o,i)=>{
  group.add(o)
  o.position.set(i===3?9:0,0,i===0?5:i===3?-1:-15)
  o.userData.pickId=21+i
  return {batch,o,length:1,annex:true}
 })
 const update=fishLOD(members,models),low=batch.geometry
 assert.notEqual(low,high)
 update(camera,1080)
 assert.equal(batch.count,3)
 assert.equal(batch.geometry,low)
 assert.equal(members[2].o.userData.pickId,23)
 // A close fin entering at the right edge must promote the whole draw.
 members[3].o.position.set(2.32,0,-2)
 update(camera,1080)
 assert.equal(batch.count,4)
 assert.equal(batch.geometry,high)
 members[3].o.position.x=9
 camera.rotation.y=Math.PI
 camera.updateMatrixWorld()
 update(camera,1080)
 assert.equal(batch.count,1)
 group.position.z=-30
 group.updateMatrixWorld()
 update(camera,1080)
 assert.equal(batch.count,0)
 // A target and an abrupt, paused camera reversal both restore all slots.
 update(camera,1080,members[3])
 assert.equal(batch.count,4)
 assert.equal(batch.geometry,high)
 camera.rotation.y=0
 camera.updateMatrixWorld()
 update(camera,1080)
 assert.equal(batch.count,4)
 assert.equal(batch.geometry,low)
})

test('an oblique deck ignores hidden siblings but includes long tails at the crop edge',()=>{
 const high=grid(32,32,(u,v)=>[2.6*u-2.4,v-.5,0])
 const root=new T.Group(),wing=new T.Group()
 wing.add(root);wing.visible=false
 const batch=new T.InstancedMesh(high,new T.MeshBasicMaterial(),2)
 const members=[batch,new T.Object3D()].map(o=>{
  root.add(o)
  o.position.set(6.09,0,-8)
  return {batch,o,length:1,annex:true}
 })
 const update=fishLOD(members,models)
 const lens=new T.OrthographicCamera(-4,4,4,-4,.01,50)
 update(lens,720,null,root)
 assert.equal(batch.count,2)
 lens.zoom=2
 lens.updateProjectionMatrix()
 update(lens,720,null,root)
 assert.equal(batch.count,0)
 root.position.x=-6
 wing.updateMatrixWorld()
 update(lens,720,null,root)
 assert.equal(batch.count,2)
 assert.equal(batch.geometry,high)
})

test('distant window templates retain full silhouettes for the selected animal or a zoomed lens',()=>{
 const camera=new T.PerspectiveCamera(90,1,.1,80)
 for(const model of ['seahorse','adelie','king-penguin','penguin','king-chick','ringed-seal','arowana']){
  const high=grid(38,24),root=new T.Group()
  const pair=[0,1].map(i=>{
   const o=new T.Mesh(high)
   o.position.set(i,0,-8)
   root.add(o)
   return {o,model,length:1,annex:true}
  })
  camera.zoom=1
  camera.updateProjectionMatrix()
  const update=fishLOD(pair,models)
  update(camera,1080)
  const low=pair[0].o.geometry
  assert.notEqual(low,high,model)
  assert.equal(low,pair[1].o.geometry)
  assert.equal(low.attributes.position,high.attributes.position)
  update(camera,1080,pair[1])
  assert.equal(pair[0].o.geometry,low)
  assert.equal(pair[1].o.geometry,high)
  camera.zoom=3
  camera.updateProjectionMatrix()
  update(camera,1080)
  assert.equal(pair[0].o.geometry,high)
 }
})
