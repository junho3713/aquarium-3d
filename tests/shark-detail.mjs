import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {gridNormals} from '../src/mesh-build.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {livingSharks} from '../src/shark-detail.js'
import {preparePectorals} from '../src/large-swim.js'
import {shadowLOD} from '../src/mesh-lod.js'

// The existing bite rig lives in the browser entry module. Load its pure
// geometry functions only, without creating a renderer, DOM or textures.
const source=readFileSync(new URL('../src/ocean.js',import.meta.url),'utf8')
function block(start,end){
 const a=source.indexOf(start),b=source.indexOf(end,a+start.length)
 assert.ok(a>=0&&b>a,start)
 return source.slice(a,b)
}
const v=(...p)=>new T.Vector3(...p)
const clamp=(a,b,x)=>Math.min(b,Math.max(a,x))
const lerp=(a,b,x)=>a+(b-a)*x
const smooth=(a,b,x)=>{const u=clamp(0,1,(x-a)/(b-a));return u*u*(3-2*u)}
const {PI,min,max,abs,pow,exp,cos,sin,sqrt}=Math
const rig=runInNewContext([
 block('function grid(n,m,fn)','function paint('),
 block('function sharkBody(','const textures='),
 '({grid,sharkBody,moveJaw,rigShark,jawMotion,jawUniforms,palateShade})'
].join('\n'),{T,v,gridNormals,mergeGeometries,PI,min,max,abs,pow,exp,cos,sin,sqrt,tau:2*PI,clamp,lerp,eased:smooth})

function material(fragmentShader,vertexShader,opts,uniforms){
 return new T.ShaderMaterial({fragmentShader,vertexShader,uniforms,side:T.DoubleSide,...opts})
}
const tip={w:2172,h:724,tex:new T.Texture()},twins={w:1774,h:887,tex:new T.Texture()}
const models=livingSharks({...rig,material,tip,twins})
const limits=[
 ['whiteShark',1730,67384,[633/1730,-59/1730,.65,.045,743/1730,-66/1730,.031,0],245,[424,454,478,495,508]],
 ['blacktip',2150,67384,[797/2150,-95/2150,.59,.032,950/2150,-74/2150,.021,0],423,[425,457,488,517,537]],
 ['hammer',1745,77432,[658/1745,-39/1745,.58,.03,750/1745,-36/1745,.014,0],735,[317,339,359,380,400]]
]
for(const [name,length,limit,reference,axis,gills] of limits){
 const [g,m]=models[name],model=new T.Mesh(g,m)
 const {position:p,tint:b,jawTravel,jawArc,uv}=g.attributes
 const rest=p.clone(),jaw=g.userData.jaw
 const skin=name==='blacktip'?tip:twins
 const point=i=>v().fromBufferAttribute(p,i)
 const eyes=[]
 for(let i=0;i<p.count;i++){
  if(b.getX(i)===3&&Math.hypot(b.getY(i),b.getZ(i))<1e-5)eyes.push(i)
 }
 function pose(k){
  for(let j=0;j<p.array.length;j++){
   p.array[j]=rest.array[j]+k*(jawTravel.array[j]+(1-k)*jawArc.array[j])
  }
  g.computeBoundingBox()
  g.computeBoundingSphere()
 }
 test(name+' retains the full plate and stays in the original geometry budget',()=>{
  preparePectorals(g,'shark')
  pose(0)
  const {min,max}=g.boundingBox
  assert.equal(g.groups.length,0)
  assert.ok(g.index.count/3<=limit)
  assert.equal(m.uniforms.pattern.value,skin.tex)
  assert.ok(m.uniforms.attack.value.isVector3)
  assert.ok(g.index.array.every(i=>i<p.count))
  for(const a of Object.values(g.attributes)){
   assert.equal(a.count,p.count)
   assert.ok(a.array.every(Number.isFinite))
  }
  assert.ok(uv.array.every(x=>x>=0&&x<=1))
  assert.ok(min.x>-.501&&min.x<-.49&&max.x<.501&&max.x>.497)
  assert.ok(max.z<=.273&&max.z>=.217&&Math.abs(max.z+min.z)<1e-5)
  assert.ok(max.y<.181&&min.y>-.148)
  const shadow=shadowLOD(g)
  assert.ok(shadow.index.count<g.index.count*.30)
  assert.equal(shadow.attributes.pectoral,g.attributes.pectoral)
  assert.equal(shadow.attributes.jawTravel,jawTravel)
  const motion=g.attributes.pectoral
  const folds=[new Set(),new Set()]
  let anchors=0,tips=0
  for(let i=0;i<p.count;i++){
   if(b.getX(i)===2&&p.getX(i)>0){
    const radius=Math.abs(b.getY(i))
    if(radius===0){assert.equal(motion.getX(i),0);anchors++}
    if(radius===1){assert.ok(motion.getX(i)>.99);tips++}
   }else assert.equal(motion.getX(i),0)
   if(b.getX(i)===0&&b.getY(i)<-.66&&Math.abs(uv.getY(i)*skin.h-axis)<6){
    const x=uv.getX(i)*skin.w
    const cover=gills.find(u=>Math.abs(u-x)<5)
    if(cover!==undefined)folds[Number(p.getZ(i)>0)].add(cover)
   }
  }
  assert.ok(anchors>34&&tips>34)
  for(const set of folds)assert.equal(set.size,5)
 })
 test(name+' keeps both halves sealed behind the mouth throughout a strike',()=>{
  assert.deepEqual([...jaw],reference)
  const stride=253,lowerStride=stride-32,base=37*stride
  const [, , , ,tipX,lipY]=jaw
  for(const k of [0,.05,.23,.46,.75,1]){
   pose(k)
   for(const side of [0,1]){
    for(let i=80;i<stride;i++){
     const a=i+side*36*stride
     const c=base+i-32+(1-side)*36*lowerStride
     assert.ok(point(a).distanceTo(point(c))<2e-7)
    }
    const offset=rig.moveJaw(jaw,tipX,lipY,0,side,k)
    const contact=v(tipX,lipY,0).add(v(...offset))
    assert.ok(point(side?base:32).distanceTo(contact)<.0003)
   }
  }
 })
 test(name+' has exposed pupils and embedded lid skirts on both sides',()=>{
  assert.equal(eyes.length,2)
  const cheek=name==='hammer'?4:0
  for(const open of [0,.46,1]){
   pose(open)
   for(const i of eyes){
    const side=Math.sign(p.getZ(i))
    if(name==='hammer')assert.ok(Math.abs(p.getZ(i))*length>242)
    for(const delta of [0,4,-4,4*29,-4*29]){
     const q=point(i+delta)
     const hits=new T.Raycaster(v(q.x,q.y,side),v(0,0,-side)).intersectObject(model,false)
     assert.equal(b.getX(hits[0].face.a),3)
     const face=hits.find(h=>b.getX(h.face.a)===cheek)
     assert.ok(face&&face.distance>1-side*q.z+.001)
    }
    for(const delta of [14,-14,14*29,-14*29]){
     const q=point(i+delta)
     const hits=new T.Raycaster(v(q.x,q.y,side),v(0,0,-side)).intersectObject(model,false)
     const face=hits.find(h=>b.getX(h.face.a)===cheek)
     assert.ok(face&&face.distance<1-side*q.z-.0005)
    }
   }
  }
 })
 if(name==='whiteShark')test('offset tooth rows keep clear of one another during normal swimming',()=>{
  const teeth=[]
  for(let i=0;i<p.count;i++)if(b.getX(i)===6&&(i===0||b.getX(i-1)!==6)){
   // Each crown is an indexed 10 by 10 grid. Inspect each tip once.
   for(;i<p.count&&b.getX(i)===6;i+=121)teeth.push(i+10)
  }
  assert.equal(teeth.length,46)
  for(const k of [.33,.358,.386]){
   pose(k)
   const rows=[[],[]]
   for(const i of teeth)rows[Number(point(i).y>point(i-10).y)].push(point(i))
   assert.deepEqual(rows.map(row=>row.length),[23,23])
   for(const a of rows[0])for(const b of rows[1])assert.ok(a.distanceTo(b)*length>2.7)
  }
 })
 if(name!=='hammer')test(name+' corneas sit low in the orbit at both detail levels',()=>{
  const distant=new T.Mesh(shadowLOD(g),m)
  for(const open of [0,.48,1]){
   pose(open)
   for(const i of eyes)for(const mesh of [model,distant]){
    const q=point(i),side=Math.sign(q.z)
    // Test a small neighbourhood rather than a ray through a shared
    // vertex. The reduced mesh need not keep every iris station.
    for(const [x,y] of [[.21,-.13],[-4,0],[4,0],[0,-3.5],[0,3.5]]){
     const ray=new T.Raycaster(v(q.x+x/length,q.y+y/length,side),v(0,0,-side))
     const hits=ray.intersectObject(mesh,false)
     assert.equal(b.getX(hits[0].face.a),3)
     const cheek=hits.find(h=>b.getX(h.face.a)===0)
     const depth=cheek.distance-hits[0].distance
     if(name==='blacktip')assert.ok(depth>.0025&&depth<.0056)
     else assert.ok(depth>.0012&&depth<.0032)
    }
   }
  }
 })
}
