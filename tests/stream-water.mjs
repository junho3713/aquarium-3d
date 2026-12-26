import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {streamBed} from '../src/stream-bed.js'
import {stream} from '../src/meadow-route.js'
import {falls,cascade,creekSurface} from '../src/stream-water.js'
import {leapContacts,leapPeriod} from '../src/ayu-leap.js'
import {surfaceHits} from '../src/ayu-splash.js'

function grid(n,m,point){
 const g=new T.BufferGeometry(),xyz=[],indices=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const id=xyz.length/3
  xyz.push(...point(i/n,j/m))
  if(i&&j)indices.push(id-n-2,id-n-1,id,id-n-2,id,id-1)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setIndex(indices)
 g.computeVertexNormals()
 return g
}
const mesh=(g,m)=>new T.Mesh(g,m)
const material=(body,pose,options,uniforms)=>new T.ShaderMaterial({
 side:T.DoubleSide,vertexShader:pose,fragmentShader:body,uniforms,...options
})
const api={grid,mesh,material},k=kit(api,null,4317)
creekSurface({k,material})
const motion=[]
cascade({k,material},motion)
const [pool,veil]=k.objects
const {position,uv,tint,normal}=veil.geometry.attributes
const V=(...a)=>new T.Vector3(...a)
const point=i=>V().fromBufferAttribute(position,i)
const rows=(x,v)=>Array.from({length:position.count},(_,i)=>i).filter(i=>
 uv.getX(i)===1&&Math.abs(position.getX(i)-x)<.5&&Math.abs(tint.getY(i)-v)<.0001)

test('both drops and their spray share one transparent draw after the pool',()=>{
 assert.equal(k.objects.length,2)
 assert.deepEqual([pool.renderOrder,veil.renderOrder],[2,3])
 for(const o of [pool,veil]){
  assert.ok(o.material.transparent&&o.material.forceSinglePass)
  assert.equal(o.material.depthWrite,false)
  for(const a of Object.values(o.geometry.attributes))assert.ok(a.array.every(Number.isFinite))
 }
 assert.ok(veil.geometry.index.array instanceof Uint16Array)
 assert.ok(veil.geometry.index.count/3<5600)
 for(let i=0;i<position.count;i++)assert.ok(V().fromBufferAttribute(normal,i).length()>.99)
 // Preserve the position of every firefly and its reflection.
 const old=kit(api,null,4317)
 for(let i=0;i<falls.length*(5*3+104*5);i++)old.rnd()
 assert.equal(k.rnd(),old.rnd())
})

test('each unbroken sheet begins in the actual rock, clears the lip and stops at the pool',()=>{
 const bed=streamBed({k:kit(api,null,4317),material})
 const gap=q=>{
  const ray=new T.Raycaster(V(q.x,5.37,q.z),V(0,-1,0))
  return q.y-ray.intersectObject(bed,false)[0].point.y
 }
 for(const [x,y,start,end,width] of falls){
  const crest=rows(x,0)
  assert.ok(crest.length>=18)
  assert.ok(Math.abs(point(crest.at(-1)).x-point(crest[0]).x-width)<1e-5)
  for(const v of [-.2,0,.5,1]){
   const row=rows(x,v)
   assert.equal(row.length,crest.length)
   for(let j=0;j<row.length;j++){
    const i=row[j],p=point(i)
    if(j)assert.ok(p.x>point(row[j-1]).x&&p.x-point(row[j-1]).x<.05)
    if(v===0)assert.ok(Math.abs(p.z+start)<1e-5)
    if(v===1)assert.ok(Math.abs(p.z+end)<.069&&Math.abs(p.y-stream.water)<.014)
    if(v>=0)assert.ok(Math.abs(p.y-(y-4.905*(v*tint.getZ(i))**2))<.014)
    if(j%5===0){
     const clearance=gap(p)
     if(v<0)assert.ok(clearance<0)
     else if(v===0)assert.ok(clearance>0&&clearance<.021)
     else assert.ok(clearance>.2)
    }
   }
  }
 }
})

test('side flows peel off independently and share the main drop’s flight time',()=>{
 for(const [x,y,start,end,width] of falls){
  let first=0,last=0,fore=0,aft=0
  for(let i=0;i<uv.count;i++){
   if(uv.getX(i)!==8)continue
   const v=point(i),age=tint.getY(i)
   if(Math.abs(v.x-x)>1)continue
   assert.ok(Math.abs(v.y-(y-4.905*(age*tint.getZ(i))**2))<.014)
   if(age===0){
    first++
    assert.ok(Math.abs(v.z+start)<.001&&Math.abs(v.x-x)<width*.54)
   }
   if(age===1){
    last++
    if(v.z> -end+.03)fore++
    if(v.z< -end-.1)aft++
   }
  }
  assert.ok(first>0&&first===last&&fore>0&&aft>0)
 }
})

test('the narrowest curtain cannot double back and stack bright overlapping strips',()=>{
 // For an arbitrary phase, two adjacent lateral displacements differ
 // by at most 2A |sin(delta/2)| per harmonic.
 for(const [x] of falls){
  for(let j=0;j<=30;j++){
   const row=rows(x,j/30)
   let previous
   for(const i of row){
    const u=tint.getX(i),fold=7*u+.35*Math.sin(12*u)
    if(previous){
     const delta=fold-previous.fold
     const bound=.018*Math.abs(Math.sin(delta/2))+.006*Math.abs(Math.sin(delta))
     assert.ok(position.getX(i)-previous.x>bound)
    }
    previous={fold,x:position.getX(i)}
   }
  }
 }
})

test('aerated plumes, foam, submerged bubbles and airborne spray meet at the water line',()=>{
 for(const [x,,,end] of falls){
  const parts=Array.from({length:5},()=>new T.Box3())
  for(let i=0;i<position.count;i++){
   const p=point(i)
   if(Math.abs(p.x-x)>.8)continue
   if(uv.getX(i)<parts.length)parts[uv.getX(i)].expandByPoint(p)
  }
  const [cloud,,foam,bubbles,spray]=parts
  assert.ok(cloud.min.y<stream.water-.33&&cloud.min.y>stream.water-.52)
  assert.ok(cloud.max.y<stream.water+.006&&cloud.intersectsBox(foam))
  for(const p of [bubbles,spray]){
   assert.ok(p.min.y<stream.water&&p.max.y>stream.water)
   assert.ok(foam.intersectsBox(p))
  }
  assert.ok(foam.containsPoint(V(x,stream.water,-end)))
 }
})

test('shared wakes follow both fish across pause, seek and loop boundaries',()=>{
 assert.equal(motion.length,1)
 const wake=veil.material.uniforms.leapWake.value
 const count=type=>Array.from({length:uv.count},(_,i)=>uv.getX(i)).filter(x=>x===type).length
 assert.equal(count(5),4*19*2)
 assert.equal(count(6),2*30*4)
 assert.equal(count(7),22*4)
 for(const turns of [0,7,-2,110]){
  for(const c of leapContacts){
   const time=c.time+turns*leapPeriod
   motion[0](time)
   const data=wake[Number(c.entry)]
   assert.ok(Math.abs(data.z-.033)<1e-8)
   assert.equal(data.x,c.x)
   assert.equal(data.y,c.z)
   const original=data.clone()
   assert.equal(surfaceHits(time,wake),wake)
   assert.ok(original.equals(data))
  }
  motion[0](turns*leapPeriod+10)
  assert.ok(wake.every(v=>v.z>=.92))
 }
})
