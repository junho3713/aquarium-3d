import test from 'node:test'
import assert from 'node:assert/strict'
import {DoubleSide,Mesh,MeshBasicMaterial,Raycaster,Triangle,Vector3} from 'three'
import {watchmanMesh,watchmanSkin,watchmanStroke} from '../src/watchman-goby.js'

const g=watchmanMesh(),{position:p,normal,uv}=g.attributes
const part=i=>Math.floor(uv.getX(i)+.001)
const index=g.index.array
const point=i=>new Vector3().fromBufferAttribute(p,i)
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,`${a} does not match ${b}`)
const ray=new Raycaster()
const material=new MeshBasicMaterial({side:DoubleSide})
const fish=new Mesh(g,material),trunk=new Mesh(g.clone(),material)
trunk.geometry.setDrawRange(0,index.findIndex(i=>part(i)!==0))
function cast(o,x,y,s){
 ray.ray.origin.set(x,y,s)
 ray.ray.direction.set(0,0,-s)
 return ray.intersectObject(o,false)[0]
}

test('the watchman fits a single indexed draw with the clear pectorals last',()=>{
 assert.equal(g.groups.length,0)
 assert.ok(index instanceof Uint16Array&&index.length<=22000*3)
 for(const buffer of [p,normal,uv])assert.ok(buffer.array.every(Number.isFinite))
 assert.deepEqual([g.boundingBox.min.x,g.boundingBox.max.x],[-.5,.5])
 const parts=new Set(),tri=new Triangle(),n=new Vector3(),v=new Vector3()
 for(let i=0;i<index.length;i+=3){
  const a=index[i],b=index[i+1],c=index[i+2]
  if(parts.has(6))assert.equal(part(a),6)
  parts.add(part(a))
  tri.setFromAttributeAndIndices(p,a,b,c)
  assert.ok(tri.getArea()>1e-9)
  tri.getNormal(n)
  for(const j of [a,b,c]){
   assert.equal(part(j),part(a))
   assert.ok(n.dot(v.fromBufferAttribute(normal,j))>.09)
  }
 }
 assert.deepEqual(parts,new Set([0,1,2,3,4,5,6,7]))
})

test('the fused pelvic disc and tail touch the sand, with the mouth above both',()=>{
 near(g.boundingBox.min.y,-.117)
 const planted=new Set(),lateral=new Set()
 let mouth=0,central=0
 for(let i=0;i<p.count;i++){
  const y=p.getY(i)
  if(p.getX(i)===.5)mouth=y
  if(y>-.116999)continue
  planted.add(part(i))
  if(part(i)!==5)continue
  if(Math.abs(p.getZ(i))<.003)central++
  if(Math.abs(p.getZ(i))>.043)lateral.add(Math.sign(p.getZ(i)))
 }
 near(mouth,.123)
 assert.deepEqual(planted,new Set([3,5]))
 assert.deepEqual(lateral,new Set([-1,1]))
 assert.ok(central)
})

test('a shrimp antenna can reach either exposed flank just before the moving tail',()=>{
 for(const side of [-1,1]){
  const hit=cast(fish,-.095,0,side)
  assert.equal(part(hit.face.a),0)
  near(hit.point.z,.049*side)
 }
 const shader=watchmanStroke()
 assert.match(shader,/if\(p\.x<-\.095\)/)
 assert.match(shader,/alarm=clamp\(stroke\.z/)
})

test('the two corneas clear the brow and all fin insertions sit beneath skin',()=>{
 const eyes=new Set(),buried=new Set()
 for(let i=0;i<p.count;i++){
  const kind=part(i),v=uv.getY(i)
  if(!kind||(v!==0&&!(kind===7&&v===1)))continue
  const {x,y,z}=point(i),side=Math.sign(z)||1
  const hit=cast(trunk,x,y,side)
  assert.ok(hit)
  const gap=(z-hit.point.z)*side
  if(kind===7&&v===0){
   assert.equal(part(cast(fish,x,y,side).face.a),7)
   assert.ok(gap>.008&&gap<.033&&y>.14)
   eyes.add(side)
  }else{
   assert.ok(gap<-.003,`attachment ${kind} at ${x},${y},${z}`)
   buried.add(kind)
  }
 }
 assert.deepEqual(eyes,new Set([-1,1]))
 assert.deepEqual(buried,new Set([1,2,3,4,5,6,7]))
})

test('two dorsal sails have a clear gap, and the head and pupil respond to breathing and gaze',()=>{
 for(const side of [-1,1]){
  assert.equal(part(cast(fish,.152,.214,side).face.a),1)
  assert.equal(cast(fish,.05,.158,side),undefined)
  assert.equal(part(cast(fish,-.068,.135,side).face.a),2)
 }
 assert.match(watchmanStroke(),/B=vec3\(clock,inhale,release\)/)
 assert.match(watchmanSkin(),/timeEye=.*sign\(L\.z\)/)
})
