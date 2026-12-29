import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {gridNormals} from '../src/mesh-build.js'
import {kit,viewScene,stationVisibility,canyonZoom} from '../src/landscapes.js'
import {ravine} from '../src/ravine.js'
import {ravineView} from '../src/ravine-view.js'
import {R,floorY} from '../src/course.js'

function grid(n,m,sample){
 const g=new T.PlaneGeometry(1,1,n,m),index=g.index.array
 for(let y=0,i=0,j=0;y<=m;y++)for(let x=0;x<=n;x++,i++){
  g.attributes.position.setXYZ(i,...sample(x/n,y/m))
  if(x*y){
   index[j++]=i-n-2;index[j++]=i-n-1;index[j++]=i
   index[j++]=i-n-2;index[j++]=i;index[j++]=i-1
  }
 }
 gridNormals(g)
 return g
}

const {station}=viewScene('canyon'),solids=[]
const k=kit({grid,seabed:{add:o=>solids.push(o)},mesh:(g,m)=>new T.Mesh(g,m),
 material:(body,deform,options)=>new T.ShaderMaterial(options)},station,6801)
k.den=()=>{}
ravine(k)
k.flush()
const school=k.glow.parent,origin=school.position,eye=new T.Vector3()
const show=stationVisibility(k.objects,origin,eye)
const initial=k.objects.map(o=>o.geometry.index)
const update=ravineView(k.objects)
const camera=new T.PerspectiveCamera(60,16/9,.032,105),clip=new T.Matrix4(),frustum=new T.Frustum()
function visit(lens){
 lens.updateProjectionMatrix()
 lens.updateMatrixWorld()
 frustum.setFromProjectionMatrix(clip.multiplyMatrices(lens.projectionMatrix,lens.matrixWorldInverse))
 eye.copy(lens.position)
 show()
 update(frustum)
}
function viewer(s,offset=0){
 return new T.Vector3(R-(R-offset)*Math.cos(s/R),floorY(s)+1.58,-(R-offset)*Math.sin(s/R))
}

test('approaching the ravine warms an empty range and the live school keeps its own bounds',()=>{
 eye.copy(origin).addScalar(27)
 show()
 update(frustum)
 const first=k.objects[0]
 assert.ok(first.visible&&!first.frustumCulled)
 assert.equal(first.geometry.drawRange.count,0)
 camera.position.copy(viewer(station))
 camera.lookAt(viewScene('canyon').target)
 visit(camera)
 assert.ok(first.visible&&first.frustumCulled&&first.geometry.drawRange.count>0)
 assert.equal(school.geometry.index,initial[k.objects.indexOf(school)])
 assert.ok(school.visible)
 assert.equal(school.geometry.drawRange.count,Infinity)
 assert.equal(solids.length,4)
})

test('both canyon walls keep every potentially visible face through turns, close-ups and overhead views',()=>{
 const point=new T.Vector3(),box=new T.Box3(),top=new T.OrthographicCamera(-22,22,12,-12,.1,120)
 const walls=solids.map(o=>{
  const src=initial[k.objects.indexOf(o)].array,g=o.geometry,p=g.attributes.position
  const dst=g.index.array
  // Check every original triangle with its winding, including degenerate seams.
  const key=(i,arr)=>arr[i]*2**34+arr[i+1]*2**17+arr[i+2]
  const keys=new Map()
  assert.equal(dst.length,src.length)
  assert.ok(p.count<2**17)
  for(let i=0;i<src.length;i+=3){
   const id=key(i,src)
   keys.set(id,(keys.get(id)||0)+1)
  }
  for(let i=0;i<dst.length;i+=3){
   const id=key(i,dst)
   if(!keys.has(id))assert.fail('lost or reordered triangle')
   if(keys.get(id)===1)keys.delete(id)
   else keys.set(id,keys.get(id)-1)
  }
  assert.equal(keys.size,0)
  const world=p.clone().applyMatrix4(o.matrixWorld)
  return {o,g,dst,world}
 })
 let drawn=0,full=0
 for(let i=0;i<16;i++){
  const lens=i===15?top:camera
  const s=i===15?station:170+i*5
  lens.position.copy(viewer(s))
  lens.rotation.set([-.43,.1,.6,-.16][i%4],-s/R+[0,1.4,-1.57,Math.PI,-.4][i%5],0,'YXZ')
  if(lens===top){
   lens.position.y+=30
   lens.lookAt(viewScene('canyon').target)
  }else{
   lens.aspect=[16/9,.47,1,2.25][i%4]
   lens.zoom=i%4===3?3:1
  }
  visit(lens)
  for(const {o,g,dst,world} of walls){
   assert.equal(g.index.array,dst)
   assert.equal(g.index.version,0)
   const {start,count}=g.drawRange
   if(o.visible)drawn+=count
   full+=dst.length
   for(let j=0;j<dst.length;j+=3){
    if(o.visible&&j>=start&&j<start+count)continue
    box.makeEmpty()
    for(let k=0;k<3;k++)box.expandByPoint(point.fromBufferAttribute(world,dst[j+k]))
    if(frustum.intersectsBox(box))assert.fail('missing face at view '+i+', index '+j)
   }
  }
 }
 assert.ok(drawn<full*.65)
})

// Mirror silverPosition for a sweep of the actual GPU seeds and the
// angular limits at each screen size, without advancing the renderer.
const {sin,cos}=Math
const track=k.glow.geometry.attributes,vec=()=>new T.Vector3()
const fish=Array.from({length:77},(_,i)=>{
 const j=13*i
 return {u:track.position.getX(j),r:track.lane.getX(j),y:track.lane.getY(j),size:track.lane.getZ(j),p:vec(),f:vec(),i}
})
function pose(h,t){
 const {u,r,y,p,f}=h
 const phase=.56*t+u*3.1,a=.412*t+2.85*(u-.5)+.154*sin(phase)
 const speed=.412+.08624*cos(phase),wave=2*a+.33*t,lift=.71*t+u*813
 const x=1.34+r,z=2.55+r
 const dh=-.732*sin(a)*speed+.36*cos(wave)*(2*speed+.33)+.02272*cos(lift)
 f.set(x*cos(a)*speed,dh,-z*sin(a)*speed).normalize()
 p.set(x*sin(a)-.18,-2.98+.732*cos(a)+.36*sin(wave)+y+.032*sin(lift),-10.31+z*cos(a))
}

test('the single silverside batch and its nocturnal wakes share all 77 lanes and scales',()=>{
 const {tint,uv}=school.geometry.attributes
 assert.ok(school.geometry.index.count<=77*200*3)
 assert.equal(track.lane.count,77*13)
 const perFish=tint.count/77
 for(const h of fish){
  for(let j=h.i*perFish;j<(h.i+1)*perFish;j++){
   assert.equal(tint.getX(j),h.r)
   assert.equal(tint.getY(j),h.y)
   assert.equal(uv.getX(j),h.u)
   assert.equal(uv.getY(j),h.size)
  }
  for(let j=h.i*13;j<(h.i+1)*13;j++){
   assert.equal(track.position.getX(j),h.u)
   assert.equal(track.lane.getX(j),h.r)
   assert.equal(track.lane.getY(j),h.y)
   assert.equal(track.lane.getZ(j),h.size)
  }
 }
})

test('the school stays separated and in the observation window on mobile and desktop',()=>{
 const {station,side,target}=viewScene('canyon-shoal')
 school.updateWorldMatrix(true,false)
 const cameras=[.46,1,16/9,2.45].map(aspect=>{
  const fov=60+Math.max(0,1.18-aspect)*24
  const lens=new T.PerspectiveCamera(fov,aspect,.032,100)
  lens.position.copy(viewer(station,side))
  lens.lookAt(target)
  lens.zoom=canyonZoom(aspect,fov)
  lens.updateProjectionMatrix();lens.updateMatrixWorld()
  return lens
 })
 let edge=0,gap=Infinity
 const ndc=vec(),at=vec(),nearest=vec(),body=new T.Line3()
 for(let n=0;n<480;n++)for(const h of fish){
  pose(h,n*.127)
  body.start.copy(h.p).addScaledVector(h.f,-.54*h.size)
  body.end.copy(h.p).addScaledVector(h.f,.46*h.size)
  for(const lens of cameras)for(const p of [body.start,body.end]){
   ndc.copy(p).applyMatrix4(school.matrixWorld).project(lens)
   edge=Math.max(edge,Math.abs(ndc.x),Math.abs(ndc.y))
  }
  for(const m of fish){
   if(m===h)break
   if(h.p.distanceToSquared(m.p)>.49**2)continue
   for(let j=-2;j<=2;j++){
    at.copy(m.p).addScaledVector(m.f,(j*.2-.04)*m.size)
    const d=body.closestPointToPoint(at,true,nearest).distanceTo(at)
    gap=Math.min(gap,d-.13*(h.size+m.size))
   }
  }
 }
 assert.ok(edge<.99,'frame edge '+edge)
 assert.ok(gap>0,'clearance '+gap)
})
