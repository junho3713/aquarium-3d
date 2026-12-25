import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit,viewScene} from '../src/landscapes.js'
import {floorY,R} from '../src/course.js'
import {galleon} from '../src/galleon.js'
import {wreckLife,portraitZoom} from '../src/wreck-life.js'
import {lionfish} from '../src/lionfish.js'
import {section} from '../src/anatomy.js'
import {angler} from '../src/angler.js'
import {isopod,medusa} from '../src/deep-fauna.js'
import {crab,lobster} from '../src/crustaceans.js'
import {deepSea} from '../src/deep-sea.js'

// Exercise the indexed surface builders without a WebGL context.
function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m)
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  g.attributes.position.setXYZ(j*(n+1)+i,...point(i/n,j/m))
 }
 g.computeVertexNormals()
 return g
}

test('profile interpolation rejects unnormalised station numbers',()=>{
 const rows=[[1,3],[4,5],[7,6]]
 assert.deepEqual(section(rows,0),rows[0])
 assert.deepEqual(section(rows,.5),rows[1])
 assert.deepEqual(section(rows,1),rows[2])
 assert.throws(()=>section(rows,2),RangeError)
})

// Bad profile extrapolation can make one piece of shell block another
// exhibit. Check full bounds, including all appendages in the rest pose.
for(const [build,span,budget,feet] of [
 [crab,[.39,.16,.59],20000,4],
 [lobster,[1.11,.26,.73],25000,4],
 [lionfish,[.65,.53,.71],25000,0],
 [angler,[1.46,1.1,.78],32000,0],
 [isopod,[.89,.23,.53],23000,7],
 [medusa,[.81,1.08,.82],12500,0]
]){
 test(build.name+' fits its viewing area in a single indexed mesh',()=>{
  const k=kit({grid,mesh:g=>new T.Mesh(g)},null,123)
  build(k)
  const g=k.flush(null,false).geometry
  assert.equal(k.objects.length,1)
  const {position,uv}=g.attributes
  for(const attr of Object.values(g.attributes)){
   assert.equal(attr.count,position.count)
   assert.ok(attr.array.every(Number.isFinite))
  }
  assert.ok(g.index.array.every(i=>i<position.count))
  assert.ok(g.index.count/3<=budget)
  g.computeBoundingBox()
  const size=g.boundingBox.getSize(new T.Vector3()).toArray()
  size.forEach((x,i)=>assert.ok(x<=span[i]&&x>span[i]*.85,String(size)))
  if(!feet)return
  assert.ok(g.boundingBox.min.y>=0)
  const contacts=new Set()
  for(let i=0;i<position.count;i++){
   if(position.getY(i)<.002)contacts.add(uv.getX(i)*Math.sign(position.getZ(i)))
  }
  assert.equal(contacts.size,feet*2)
 })
}

test('wreck portraits keep the moving animals large and inside the frame',()=>{
 const {station:s}=viewScene('wreck',1.7),residents=new Map(),anim=[],mat=new T.MeshBasicMaterial()
 const k=kit({mesh:g=>new T.Mesh(g,mat),seabed:{add(){}},material:()=>mat,grid},s,19441)
 k.den=()=>{}
 galleon(k);k.flush();wreckLife(k,anim,residents)
 const camera=new T.PerspectiveCamera(60,1,.035,85)
 camera.position.set(R-(R+1.69)*Math.cos(s/R),floorY(s)+1.58,-(R+1.69)*Math.sin(s/R))
 const point=new T.Vector3(),mvp=new T.Matrix4()
 for(const aspect of [16/9,390/844]){
  camera.aspect=aspect
  camera.fov=60+Math.max(0,1.18-aspect)*24
  for(const {model,o,world,portrait} of residents.values()){
   const {position:pos,uv}=o.geometry.attributes
   camera.zoom=Math.min(36,portraitZoom(portrait,camera.position.distanceTo(world),aspect,camera.fov))
   camera.updateProjectionMatrix()
   let extent=0,fill=1
   for(let i=0;i<48;i++){
    const time=i*.51
    for(const update of anim)update(time)
    o.updateMatrixWorld()
    camera.lookAt(portrait.centre.clone().applyMatrix4(o.matrixWorld))
    camera.updateMatrixWorld()
    mvp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(o.matrixWorld)
    let min=1,max=-1
    for(let j=0;j<pos.count;j++){
     point.fromBufferAttribute(pos,j)
     // Include the independent sweep of the feelers in shellMotion.
     if(model==='lobster'&&uv.getX(j)===11){
      const {x,z}=point,a=1.91*time+3.8*x+1.24*Math.sign(z)
      const tip=T.MathUtils.smoothstep(x,.177,.684)
      point.z+=tip*(.063*Math.sin(a)+.035*Math.sin(.71*time+4*z))
      point.y+=tip*(.045*Math.cos(.77*a)+.036*Math.sin(.92*time))
     }
     point.applyMatrix4(mvp)
     extent=Math.max(extent,Math.abs(point.x),Math.abs(point.y))
     min=Math.min(min,point.x);max=Math.max(max,point.x)
    }
    fill=Math.min(fill,(max-min)/2)
   }
   assert.ok(extent<.95,model+' crosses the frame edge at '+aspect+' ('+extent+')')
   assert.ok(fill>(model==='lionfish'?.42:.65),model+' too small at '+aspect+' ('+fill+')')
  }
 }
})

test('the colony shares two levels of detail and reuses both buffers during motion',()=>{
 const squid=[new T.BufferGeometry()]
 const material=()=>new T.MeshBasicMaterial()
 const {animate,residents}=deepSea({grid,material,squid,t:{value:0},scale:{value:1}})
 const jellies=residents.filter(i=>i.model==='medusa')
 const forms=new Set(jellies.map(({o})=>o.geometry))
 assert.equal(forms.size,2)
 const counts=[...forms].map(g=>g.index.count)
 assert.ok(Math.min(...counts)<Math.max(...counts)*.5)
 assert.equal(new Set(jellies.map(i=>i.o.material)).size,1)
 for(let i=0;i<60;i++){
  animate(i*.73)
  for(const {o} of jellies){
   assert.ok(forms.has(o.geometry))
   assert.ok(o.position.toArray().every(Number.isFinite))
  }
 }
})
