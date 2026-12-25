import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {gardenEels,eelPoint} from '../src/garden-eels.js'
import {sandHeight} from '../src/sand-garden.js'

function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),{position,uv}=g.attributes
 for(let i=0;i<position.count;i++){
  const u=i%(n+1)/n,v=Math.floor(i/(n+1))/m
  position.setXYZ(i,...point(u,v))
  uv.setXY(i,u,v)
 }
 g.computeVertexNormals()
 return g
}
function material(fragmentShader,vertexShader,opts,uniforms={}){
 return new T.ShaderMaterial({fragmentShader,vertexShader,uniforms,side:T.DoubleSide,...opts})
}
const sand=(x,z)=>.056+.017*Math.sin(7*x-4*z)
function exhibit(level=sand){
 const group=new T.Group(),residents=[],motion=[]
 let proximity=0
 gardenEels({group,k:{grid},material,residents,motion},level,()=>proximity)
 function update(t,near=0){
  proximity=near
  for(const move of motion)move(t)
  group.updateMatrixWorld()
  return residents.filter(({o})=>o.visible).length
 }
 return {group,residents,update}
}
const spine=o=>o.material.uniforms.eelSpine.value

test('the colony sits on the supplied sand and has one combined burrow mesh',()=>{
 const {residents,group,update}=exhibit()
 assert.equal(update(0),16)
 assert.equal(group.children.length,17)
 assert.equal(residents.filter(a=>a.featured).length,1)
 assert.equal(new Set(residents.map(a=>a.o.geometry)).size,2)
 assert.ok(group.children.reduce((n,o)=>n+o.geometry.index.count/3,0)<60000)
 for(const {model,length,o} of residents){
  assert.equal(model,'garden-eel')
  assert.ok(length>=.23&&length<=.37)
  const {x,y,z}=o.position
  assert.equal(y,sand(x,z))
  assert.ok(o.material.forceSinglePass)
  assert.ok(o.geometry.attributes.position.array.every(Number.isFinite))
 }
 const {position}=group.children.at(-1).geometry.attributes
 for(let i=0;i<position.count;i++){
  const h=position.getY(i)-sand(position.getX(i),position.getZ(i))
  assert.ok(h>0&&h<.0032)
 }
})

test('the curved spines keep their length and the macro aim tracks between the eyes',()=>{
 const {residents,update}=exhibit()
 const head=new T.Vector3(),aim=new Float64Array(3)
 for(let k=0;k<180;k++){
  const t=k*.239
  update(t)
  for(const {o,featured} of residents){
   const p=spine(o),n=p.length/3-1
   assert.ok(p[1]<0&&p.at(-2)>.3)
   for(let j=1;j<=n;j++){
    const i=3*j
    const length=Math.hypot(p[i]-p[i-3],p[i+1]-p[i-2])
    assert.ok(Math.abs(n*length-1)<.001)
    if(p[i+1]<0)assert.equal(p[i],0)
    head.set(p[i],p[i+1],0).applyMatrix4(o.matrix)
    assert.ok(Math.abs(head.x)<1.12&&head.z<-.12&&head.z>-.86)
   }
   if(!featured)continue
   const q=.98*n,i=Math.floor(q),a=q-i
   const mix=j=>p[3*i+j]*(1-a)+p[3*i+j+3]*a
   head.set(mix(0)-.0048*Math.cos(mix(2)),mix(1)+.0048*Math.sin(mix(2)),0)
   head.applyMatrix4(o.matrix)
   assert.equal(eelPoint(t,aim),aim)
   assert.ok(head.distanceTo(new T.Vector3(aim[0],aim[1]+o.position.y,aim[2]))<1e-6)
  }
 }
})

test('neighbours withdraw at different times, leave the subject up and return gradually',()=>{
 for(const hz of [30,60,120]){
  const {residents,update}=exhibit()
  const hero=residents.find(a=>a.featured).o
  const times=new Set()
  update(0)
  for(let i=1;i<=2*hz;i++){
   times.add(update(i/hz,1))
   assert.ok(hero.visible)
   const pose=spine(hero).slice()
   update(i/hz,1)
   assert.deepEqual(spine(hero),pose)
  }
  assert.ok(times.size>5)
  assert.equal(update(2,1),1)
  assert.equal(update(2.01),1)
  for(let j=1;j<=4*hz;j++)update(2+j/hz)
  assert.equal(update(6),16)
 }
})

test('eyes and gill fins are exposed on both sides of both meshes',()=>{
 const {residents}=exhibit()
 for(const {o} of residents.slice(0,2)){
  const mesh=new T.Mesh(o.geometry,o.material),{tint}=o.geometry.attributes
  for(const s of [-1,1])for(const [x,y,id] of [[-.0048,.98,1],[.0032,.932,2]]){
   const ray=new T.Raycaster(new T.Vector3(x,y,s),new T.Vector3(0,0,-s))
   const [part,skin]=ray.intersectObject(mesh,false)
   assert.equal(tint.getX(part.face.a),id)
   assert.equal(tint.getX(skin.face.a),0)
   assert.ok(skin.distance-part.distance<.009)
  }
 }
})

test('shadows project onto the sampled sand, follow the spine and disappear on withdrawal',()=>{
 const {group,residents,update}=exhibit(sandHeight)
 const batch=group.children.at(-1),{position,tint}=batch.geometry.attributes
 const points=batch.material.uniforms.eelTrail.value
 const boxes=residents.map(()=>new T.Box3()),v=new T.Vector3()
 for(let i=0;i<position.count;i++){
  const tag=tint.getX(i)
  if(!tag)continue
  v.fromBufferAttribute(position,i)
  const u=(v.x/2.51+.5)*108,w=-v.z/1.074*50
  assert.ok(Math.abs(u-Math.round(u))<1e-5&&Math.abs(w-Math.round(w))<1e-5)
  assert.ok(Math.abs(v.y-sandHeight(v.x,v.z)-.00031)<1e-6)
  boxes[(tag-1)/5].expandByPoint(v)
 }
 let distance=0
 for(let k=0;k<80;k++){
  update(k*.49)
  for(const [i,{o}] of residents.entries()){
   const p=spine(o),start=15*i
   assert.ok(v.fromArray(points,start).distanceTo(o.position)<1e-6)
   assert.ok(v.set(p.at(-3),p.at(-2),0).applyMatrix4(o.matrix)
    .distanceTo(new T.Vector3().fromArray(points,start+12))<1e-6)
   const {min,max}=boxes[i]
   for(let j=0;j<=4;j++){
    v.fromArray(points,start+3*j)
    // Intersect the light ray with the actual height field. Check both
    // sides of the soft margin against the footprint of this overlay.
    let h=v.y-o.position.y
    for(let n=0;n<5;n++)h=v.y-sandHeight(v.x+.235*h,v.z-.425*h)
    const x=v.x+.235*h,z=v.z-.425*h,r=.012+.127*h
    assert.ok(x-r>min.x&&x+r<max.x&&z-r>min.z&&z+r<max.z)
    if(!i&&j===4)distance+=Math.hypot(x,z+.28)
   }
  }
 }
 assert.ok(distance/80>.15&&distance/80<.2)
 const previous=points.slice()
 group.visible=false
 update(40,1)
 assert.deepEqual(points,previous)
 group.visible=true
 for(let j=1;j<=120;j++)update(39+j/60,1)
 for(let i=1;i<residents.length;i++){
  const start=15*i
  assert.equal(points[start+13],points[start+1])
 }
 assert.ok(points[13]>points[1]+.2)
})
