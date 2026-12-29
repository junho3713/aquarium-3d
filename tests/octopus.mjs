import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {octopusFrame,octopusLOD,pacificOctopus,pillarCurl} from '../src/pacific-octopus.js'
import {R,floorY} from '../src/course.js'

// Match ocean.grid, including the increasing V coordinate used for arm
// motion and the row-major triangle order used by the distant mesh.
function grid(n,m,fn){
 const g=new T.PlaneGeometry(1,1,n,m),index=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const k=j*(n+1)+i
  g.attributes.position.setXYZ(k,...fn(i/n,j/m))
  g.attributes.uv.setXY(k,i/n,j/m)
  if(i*j)index.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
 }
 g.setIndex(index)
 g.computeVertexNormals()
 return g
}
function paint(g,tag){
 const p=g.attributes.position
 const colors=new Float32Array(p.count*3)
 for(let i=0;i<p.count;i++)colors.set(typeof tag==='function'?tag(p.getX(i),p.getY(i),p.getZ(i),i):tag,i*3)
 return g.setAttribute('tint',new T.BufferAttribute(colors,3))
}
const [body,mat]=pacificOctopus({grid,paint,material:()=>new T.MeshBasicMaterial({side:T.DoubleSide}),lighting:''})
const {position,tint}=body.attributes

test('the octopus has eight independently curled arms, each with its own suckers in a single batch',()=>{
 assert.ok(body.index.count/3<78000)
 assert.ok(position.array.every(Number.isFinite))
 const code=tag=>new Set(Array.from({length:tint.count},(_,i)=>i)
   .filter(i=>tint.getX(i)===tag).map(i=>tint.getZ(i)))
 const ids=new Set([0,1,2,3,4,5,6,7])
 assert.deepEqual(code(1),ids)
 assert.deepEqual(code(2),ids)
})
test('both corneas are exposed through the surrounding folds and brow',()=>{
 const model=new T.Mesh(body,mat)
 for(const sign of [-1,1]){
  const eye=new T.Vector3(sign*.232,.329,.175)
  for(const angle of [.68,1.03,1.38]){
   const axis=new T.Vector3(sign*Math.sin(angle),.08,Math.cos(angle)).normalize()
   const hits=new T.Raycaster(eye.clone().addScaledVector(axis,1),axis.negate(),0,1.05).intersectObject(model)
   assert.equal(tint.getX(hits[0].face.a),4)
  }
 }
})

test('the distant octopus shares the moving skin and retains suckers on all eight arms',()=>{
 const low=octopusLOD(body)
 assert.ok(low.index.count<=body.index.count*.52)
 assert.equal(low.index.count%3,0)
 for(const name of ['position','uv','tint'])assert.ok(low.attributes[name]===body.attributes[name],name)
 const arms=new Set(),cupRows=Array.from({length:8},()=>new Map())
 for(const i of low.index.array){
  assert.ok(i>=0&&i<position.count)
  if(tint.getX(i)===1)arms.add(tint.getZ(i))
  if(tint.getX(i)===2){
   const rows=cupRows[tint.getZ(i)],station=tint.getY(i)
   if(!rows.has(station))rows.set(station,new Set())
   rows.get(station).add(i)
  }
 }
 assert.deepEqual(arms,new Set([0,1,2,3,4,5,6,7]))
 for(const rows of cupRows)assert.ok([...rows.values()].some(row=>row.size>=6))
})

test('the curl nearest the pillar clears its fluted shaft for a minute of motion',()=>{
 const {sin,cos}=Math,stations=new Map()
 for(let i=0;i<tint.count;i++){
  const tag=tint.getX(i),u=tint.getY(i)
  if((tag!==1&&tag!==2)||tint.getZ(i)!==1||u<=.42)continue
  // These arm and sucker vertices are below both mantle and lift masks.
  assert.ok(position.getY(i)<0)
  if(!stations.has(u))stations.set(u,[])
  stations.get(u).push(i)
 }
 let nearest=Infinity
 // Mirror the vertex shader once per cross-section, including its cups.
 for(const [u,indices] of stations){
  const reach=T.MathUtils.smoothstep(u,.36,.87)
  const amplitude=pillarCurl*T.MathUtils.smoothstep(u,.38,.92)
  for(let frame=0;frame<=500;frame++){
   const t=frame*.12,travel=t*1.38+2.47-u*5.2
   const dx=.36+reach*.032*cos(travel)
   const dy=.684+reach*(.052*sin(travel)+.044*cos(.61*t+1))
   const dz=reach*.028*sin(travel*.72)
   const curl=amplitude*sin(t*1.17+2.5-u*2),c=cos(curl),s=sin(curl)
   for(const i of indices){
    const x=position.getX(i)+dx,y=position.getY(i)+dy
    if(-.684+s*x+c*y>=-.09)continue
    const px=-.36+c*x-s*y,pz=position.getZ(i)+dz
    nearest=Math.min(nearest,px*px+pz*pz)
   }
  }
 }
 assert.ok(Number.isFinite(nearest)&&nearest>=.398**2,'closest radius '+Math.sqrt(nearest))
})

test('the near eye, mantle opening and funnel face the real tunnel pane',()=>{
 const model=new T.Mesh(body,mat)
 for(const sign of [-1,1]){
  const target=new T.Vector3(.23*sign,.317,-.063)
  const direction=new T.Vector3(-sign,0,0)
  const hits=new T.Raycaster(target.addScaledVector(direction,-1),direction).intersectObject(model)
  assert.equal(tint.getX(hits[0].face.a),6)
 }
 const target=new T.Vector3(-.332,.269,.134)
 const out=new T.Vector3(-.037,.001,.065).normalize()
 const hits=new T.Raycaster(target.addScaledVector(out,1),out.negate()).intersectObject(model)
 assert.equal(tint.getX(hits[0].face.a),5)
 assert.ok(hits[0].uv.y>.7)
})

test('the breathing close-up frames the head on landscape and portrait displays',()=>{
 const transform=new T.Matrix4().makeRotationY(1.96).setPosition(-6.6,2.456,-13.71)
 const {point,station,width,height}=octopusFrame(true)
 point.applyMatrix4(transform)
 const eye=new T.Vector3(R-(R+1.69)*Math.cos(station/R),floorY(station)+1.58,-(R+1.69)*Math.sin(station/R))
 const p=new T.Vector3()
 for(const aspect of [.36,390/844,1,16/9,21/9]){
  const fov=60+Math.max(0,1.18-aspect)*24
  const camera=new T.PerspectiveCamera(fov,aspect,.035,85)
  camera.position.copy(eye)
  camera.lookAt(point)
  camera.zoom=2*point.distanceTo(eye)*Math.tan(fov*Math.PI/360)*Math.min(1/height,aspect/width)
  assert.ok(camera.zoom>1&&camera.zoom<16)
  camera.updateMatrixWorld()
  camera.updateProjectionMatrix()
  for(let i=0;i<tint.count;i++){
   if(tint.getX(i)<3||position.getX(i)>0)continue
   p.fromBufferAttribute(position,i).applyMatrix4(transform).project(camera)
   assert.ok(Math.max(Math.abs(p.x),Math.abs(p.y))<.81)
  }
 }
})
