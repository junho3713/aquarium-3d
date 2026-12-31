import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {ayuSchool,ayuPose} from '../src/ayu.js'
const V=(...p)=>new T.Vector3(...p)
function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m)
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++)g.attributes.position.setXYZ(j*(n+1)+i,...point(i/n,j/m))
 g.computeVertexNormals()
 return g
}
const group=new T.Group(),residents=[],motion=[]
const material=(fragmentShader,vertexShader,opts={},uniforms={})=>
 new T.ShaderMaterial({vertexShader,fragmentShader,side:T.DoubleSide,uniforms,...opts})
const mesh=(g,m)=>{const o=new T.Mesh(g,m);group.add(o);return o}
const k=kit({grid,material,mesh},null,32426)
const hero=ayuSchool({k,material,residents,motion})
const all=residents.flatMap(({o,featured,length})=>
 o.material.uniforms.station.value.slice(0,featured?1:5).map((relative,j)=>({
  o,relative,length,gait:o.material.uniforms.current.value[j],transform:new T.Matrix4(),position:V(),forward:V()
 })))
function frame(t){
 for(const update of motion)update(t)
 for(const fish of all){
  fish.transform.multiplyMatrices(fish.o.matrix,fish.relative)
  fish.position.setFromMatrixPosition(fish.transform)
  fish.forward.set(1,0,0).transformDirection(fish.transform)
 }
}

test('a single featured ayu and five pickable groups fit the stream mesh budget',()=>{
 assert.strictEqual(residents.find(info=>info.featured),hero)
 assert.equal(hero.length,.25)
 assert.equal(all.length,26)
 assert.equal(group.children.length,6)
 assert.equal(new Set(residents.map(r=>r.o.geometry)).size,2)
 let tris=0
 for(const {o,model,featured} of residents){
  assert.equal(model,'ayu')
  const {index,attributes}=o.geometry
  tris+=index.count/3
  for(const attr of Object.values(attributes))assert.ok(attr.array.every(Number.isFinite))
  assert.ok(index.array.every(i=>i<attributes.position.count))
  const slots=new Set()
  for(let i=0;i<attributes.position.count;i++){
   slots.add(attributes.uv.getY(i))
   assert.ok(V().fromBufferAttribute(attributes.normal,i).length()>.99)
  }
  assert.deepEqual([...slots],featured?[0]:[0,1,2,3,4])
 }
 assert.ok(tris<50000)
})

test('both eyes are exposed and each fin grows from inside the shell at either resolution',()=>{
 for(const {o} of residents.slice(0,2)){
  const mesh=new T.Mesh(o.geometry,new T.MeshBasicMaterial({side:T.DoubleSide}))
  const {position,uv,tint}=mesh.geometry.attributes
  for(const side of [-1,1]){
   const eye=new T.Raycaster(V(.421,.018,.15*side),V(0,0,-side))
   const [hit]=eye.intersectObject(mesh)
   assert.equal(uv.getX(hit.face.a),1)
   assert.ok(hit.point.z*side>.05)
  }
  const tags=new Set(),ray=new T.Raycaster()
  const direction=V(.094,.061,1).normalize()
  for(let i=0;i<position.count;i++){
   const type=uv.getX(i)
   if(uv.getY(i)!==0||type<3||tint.getY(i)!==0)continue
   tags.add(type)
   ray.set(V().fromBufferAttribute(position,i),direction)
   const hits=ray.intersectObject(mesh).filter(h=>uv.getX(h.face.a)===0&&uv.getY(h.face.a)===0)
   assert.equal(hits.length%2,1,`detached fin ${type} vertex ${i}`)
  }
  assert.deepEqual([...tags].sort(),[3,4,5,6,7,8])
 }
})

test('the ayu study registers the eye and the fork and keeps both free pectoral tips outside the trunk',()=>{
 for(const {o} of residents.slice(0,2)){
  const {uv,tint,position:p}=o.geometry.attributes
  let tip=-Infinity,fork=-Infinity
  const eyes=new Set(),fans=new Set()
  for(let i=0;i<p.count;i++){
   if(uv.getY(i)!==0)continue
   const x=38+2105*(.5-p.getX(i)),y=408-2105*p.getY(i)
   assert.ok(x>=0&&x<2172&&y>=0&&y<724)
   const part=uv.getX(i)
   if(part===1&&Math.hypot(tint.getX(i),tint.getY(i))<.01){
    assert.ok(Math.abs(x-180)<1&&Math.abs(y-388)<1)
    eyes.add(Math.sign(p.getZ(i)))
   }
   if(part===5){
    tip=Math.max(tip,x)
    if(Math.abs(y-404)<26)fork=Math.max(fork,x)
   }
   if(part===6&&tint.getY(i)>.99&&Math.abs(p.getZ(i))>.077)fans.add(Math.sign(p.getZ(i)))
  }
  assert.equal(eyes.size,2)
  assert.equal(fans.size,2)
  assert.ok(tip>2105&&fork>1970&&fork<2040)
 }
})

test('the school faces upstream and stays separated during darts and slow corrections',()=>{
 const out=V(),previous=V(),velocity=V(),last=all.map(()=>V())
 let speed=0
 const nearest=all.map(()=>-Infinity),deepest=all.map(()=>Infinity)
 // Validate all 26 rendered poses, including the members transformed by
 // each draw's station palette, across twelve complete movement cycles.
 for(let tick=0;tick<=24*16*12;tick++){
  const t=tick/24
  frame(t)
  assert.strictEqual(ayuPose(t,out),out)
  assert.ok(out.distanceTo(hero.o.position)<1e-9)
  assert.ok(out.x>.4&&out.x<1.65&&out.z< -.97&&out.z> -2.94)
  if(tick)speed=Math.max(speed,previous.distanceTo(out)*24)
  previous.copy(out)
  for(let i=0;i<all.length;i++){
   const {position:p,forward,length,o,relative}=all[i]
   nearest[i]=Math.max(nearest[i],p.z)
   deepest[i]=Math.min(deepest[i],p.z)
   assert.ok(p.x> -6.83&&p.x<6.83&&p.y>.93&&p.y<1.353&&p.z> -4.16&&p.z< -.78)
   assert.ok(forward.x<-.76)
   if(tick){
    velocity.subVectors(p,last[i]).multiplyScalar(24)
    velocity.x-=.493
    assert.ok(velocity.angleTo(forward)<.075)
   }
   last[i].copy(p)
   assert.ok(V().setFromMatrixPosition(relative).length()+.56<o.geometry.boundingSphere.radius)
   for(let j=0;j<i;j++){
    const other=all[j]
    assert.ok(p.distanceTo(other.position)>.56*(length+other.length))
   }
  }
 }
 assert.ok(speed>.55&&speed<.78)
 for(const [i,z] of nearest.entries()){
  assert.ok(z> -2&&z-deepest[i]>1.2,`ayu ${i} only reached ${z}`)
 }
})

test('dart timing changes tail frequency without a teleport or an instantaneous reversal',()=>{
 const tail=t=>{
  frame(t)
  const {x:phase,y:effort,z:bend}=hero.o.material.uniforms.current.value[0]
  return (.073+.084*effort)*.816**2*Math.sin(phase-7.48*.5)+bend*.816**2
 }
 for(const t of [0,3.11,4.12,8.91,10.51,11.47,15.81,16,32]){
  assert.ok(Math.abs(tail(t-1e-5)-tail(t+1e-5))<.0001)
 }
 const frequency=t=>{
  const {current}=hero.o.material.uniforms
  frame(t-.02)
  const before=current.value[0].x
  frame(t+.02)
  return (current.value[0].x-before)/.04
 }
 assert.ok(frequency(3.62)>2*frequency(2.2))
})

test('the close lens accelerates smoothly at both ends of each dart and coast',()=>{
 // A speed cap alone misses a step in acceleration. Sample the change
 // in acceleration too, including the handover to each new surge.
 const hz=120,p=V(),last=V(),v=V(),lastV=V(),a=V(),lastA=V()
 let peak=0,jerk=0
 for(let tick=-3;tick<=192*hz;tick++){
  ayuPose(tick/hz,p)
  v.subVectors(p,last).multiplyScalar(hz)
  a.subVectors(v,lastV).multiplyScalar(hz)
  if(tick>=0){
   peak=Math.max(peak,a.length())
   jerk=Math.max(jerk,a.distanceTo(lastA)*hz)
  }
  last.copy(p)
  lastV.copy(v)
  lastA.copy(a)
 }
 assert.ok(peak<2,'maximum acceleration '+peak)
 assert.ok(jerk<20,'maximum jerk '+jerk)
})

test('each fish responds at different times on successive surges without reversing its stroke',()=>{
 const beats=all.map(({gait})=>({gait,first:Infinity,last:0}))
 const hz=60
 frame(0)
 for(const b of beats)b.prev=b.gait.x
 for(let lap=0;lap<12;lap++){
  for(const b of beats)b.peak=0
  for(let tick=1;tick<=16*hz;tick++){
   const s=tick/hz
   frame(16*lap+s)
   for(const b of beats){
    const delta=b.gait.x-b.prev
    const hzTail=Math.atan2(Math.sin(delta),Math.cos(delta))*hz/(2*Math.PI)
    assert.ok(hzTail>.55&&hzTail<5.5)
    if(s<7&&hzTail>b.peak){b.peak=hzTail;b.at=s}
    b.prev=b.gait.x
   }
  }
  for(const b of beats){
   b.first=Math.min(b.first,b.at)
   b.last=Math.max(b.last,b.at)
  }
 }
 for(const b of beats)assert.ok(b.last-b.first>.55,'repeated power stroke at '+b.first)
})

test('seeking a surge restores all poses and headings stay relative to the current',()=>{
 function sample(t){
  frame(t)
  return all.flatMap(({transform,gait})=>[...transform.elements,...gait])
 }
 const current=V(.493,0,0)
 for(const t of [-3.55,0,3.02,3.64,9.44,10.81,16,117.98,906.9,1319.65]){
  const expected=sample(t)
  sample(t+129)
  assert.deepEqual(sample(t),expected)
  const velocity=ayuPose(t+.001).sub(ayuPose(t-.001)).multiplyScalar(500)
  assert.ok(velocity.sub(current).angleTo(all[0].forward)<.05)
 }
})
