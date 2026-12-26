import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {mergeGeometries} from '../src/batch.js'
import {reefCulling} from '../src/reef-culling.js'
import {antler,rockBuilder} from '../src/reef-colonies.js'

const V=(...v)=>new T.Vector3(...v)
const eye=V(),unit=new T.Frustum().setFromProjectionMatrix(new T.Matrix4())
function patch(geometry,yaw=0,x=0,y=0,z=0){
 const batch=new T.Mesh(geometry)
 batch.position.set(x,y,z)
 batch.rotation.y=yaw
 batch.updateMatrix()
 geometry.computeBoundingBox()
 const bounds=geometry.boundingBox.clone().applyMatrix4(batch.matrix)
 return {batch,center:bounds.getCenter(V()),bounds}
}
function triangle(points,reach=0){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3))
 g.setAttribute('uv',new T.Float32BufferAttribute([0,1,2].flatMap(()=>[reach?-1:0,reach]),2))
 return g.setIndex([0,1,2])
}

test('a spanning triangle survives even when no corner is in the frustum',()=>{
 const p=patch(triangle([-3,-3,0,3,-3,0,0,3,0]))
 const cull=reefCulling([p])
 cull(eye,unit)
 assert.equal(p.batch.visible,true)
})

test('rotated empty corners disappear, preserving the original bounds and LOD data',()=>{
 const g=triangle([0,0,0,0,1,0,.13,.19,.13])
 const out=patch(g,Math.PI/4,.76,.99,1.05)
 const inside=patch(g,0,.3,.18,.9)
 const f=unit.clone(),b=out.bounds.clone()
 const cull=reefCulling([out,inside])
 const variant=new T.BufferGeometry().setIndex(g.index)
 variant.setAttribute('position',g.attributes.position)
 inside.batch.geometry=variant
 cull(eye,f)
 assert.ok(unit.intersectsBox(b))
 assert.equal(out.batch.visible,false)
 assert.equal(inside.batch.visible,true)
 assert.equal(inside.batch.geometry,variant)
 assert.ok(b.equals(out.bounds))
 assert.ok(f.planes.every((p,i)=>p.equals(unit.planes[i])))
})

test('fans reach into the frame at maximum surge while adjacent rigid stone stays outside',()=>{
 const shape=[0,0,0,0,.1,0,0,0,.07],height=1.21
 const x=1+.046*height**2
 const fan=patch(triangle(shape,height),0,x)
 const rock=patch(triangle(shape),0,x)
 assert.ok(!unit.intersectsBox(fan.bounds))
 reefCulling([fan,rock])(eye,unit)
 assert.equal(fan.batch.visible,true)
 assert.equal(rock.batch.visible,false)
})

test('station range and offshore distance remain independent, including later-added ledges',()=>{
 const g=triangle([0,0,0,.1,.1,0,0,.1,.1])
 const main=patch(g),windows=[main],cull=reefCulling(windows)
 windows.push(patch(g))
 for(const p of windows)p.center.x=28
 cull(eye,unit)
 assert.ok(windows.every(p=>!p.batch.visible))
 cull(eye,unit,true)
 assert.ok(windows.every(p=>p.batch.visible))
 cull(V(0,0,-25.21),unit,true)
 assert.ok(windows.every(p=>!p.batch.visible))
 for(const p of windows)p.center.x=27.99
 cull(eye,unit)
 assert.ok(windows.every(p=>p.batch.visible))
})

function fixtures(){
 const rock=rockBuilder(),color=[.276,.226,.184]
 let seed=341
 const roll=(a,b)=>a+(b-a)*((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const parts=[rock(V(-42,-1,-2),1.8,1.41,1.48,color,5,2.3,.24)]
 for(let i=0;i<6;i++){
  const p=V(-42+roll(-.87,.89),roll(-.25,.86),-2+roll(-.79,.71))
  parts.push(rock(p,.71,.64,.61,color,3,1.39*i,.14))
  if(i<2)parts.push(antler(p,1.23,color,true,roll))
 }
 const high=mergeGeometries(parts),low=high.clone().scale(1,.4,1).translate(0,-1.78,0)
 return [high,low]
}

// Independent oracle. Bound every possible displaced vertex in world
// space without relying on the local cells, the grid or the frame time.
function canReject(batch,f){
 const {position,uv}=batch.geometry.attributes
 const q=V()
 return f.planes.some(plane=>{
  const amount=.047*Math.abs(plane.normal.x)+.036*Math.abs(plane.normal.z)
  for(let i=0;i<position.count;i++){
   q.fromBufferAttribute(position,i).applyMatrix4(batch.matrix)
   const sway=uv.getX(i)<-.5?amount*uv.getY(i)**2:0
   if(plane.distanceToPoint(q)+sway>=0)return false
  }
  return true
 })
}
function views(count){
 const camera=new T.PerspectiveCamera(),frames=[]
 for(let j=0;j<count;j++){
  const a=2*Math.PI*j/count
  camera.position.set(50-50*Math.cos(a),1.7+Math.cos(2*a),-50*Math.sin(a))
  camera.rotation.set(-.22+.73*Math.sin(4*a),-a-1.48+.95*Math.cos(11*a),0,'YXZ')
  camera.aspect=j%3===0?.49:1.84
  camera.zoom=1+j%4*.62
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld()
  const f=new T.Frustum().setFromProjectionMatrix(camera.projectionMatrix.clone().multiply(camera.matrixWorldInverse))
  frames.push([camera.position.clone(),f])
 }
 return frames
}
test('rotated high and low groups never reject a possible vertex or edge at any sway phase',()=>{
 const models=fixtures(),windows=Array.from({length:50},(_,i)=>patch(models[i%2],-Math.PI*i/25,50))
 const cull=reefCulling(windows)
 let saved=0
 for(const [eye,f] of views(90)){
  cull(eye,f)
  for(const p of windows){
   if(p.batch.visible||p.center.distanceToSquared(eye)>=28*28)continue
   if(!f.intersectsBox(p.bounds.clone().expandByScalar(.2)))continue
   assert.ok(canReject(p.batch,f))
   if(f.intersectsBox(p.bounds))saved++
  }
 }
 assert.ok(saved>0)
})

if(process.env.REEF_BENCH)test('compare both visibility loops with matching distance tests',()=>{
 const models=fixtures()
 const windows=Array.from({length:546},(_,i)=>patch(models[i%2],-2*Math.PI*i/546,50))
 const frames=views(240),cull=reefCulling(windows)
 function old(eye,f){
  for(const {batch,center,bounds} of windows)batch.visible=center.distanceToSquared(eye)<28*28&&f.intersectsBox(bounds)
 }
 function measure(fn){
  const start=performance.now()
  for(let j=0;j<20;j++)for(const [eye,f] of frames)fn(eye,f)
  return (performance.now()-start)/(20*frames.length)
 }
 measure(old);measure(cull)
 console.log('Visibility milliseconds per frame', {old:measure(old),current:measure(cull)})
})
