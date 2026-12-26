import assert from 'node:assert/strict'
import test from 'node:test'
import {shadowLOD} from '../src/mesh-lod.js'
import * as T from 'three'
import {buildSunfish,poseSunfish} from '../src/sunfish.js'
const v=(...a)=>new T.Vector3(...a)
function grid(n,m,fn){
 const count=(n+1)*(m+1),geo=new T.BufferGeometry()
 const xyz=new Float32Array(3*count),uv=new Float32Array(2*count)
 const ii=count>65535?new Uint32Array(6*n*m):new Uint16Array(6*n*m)
 let i=0,j=0
 for(let y=0;y<=m;y++)for(let x=0;x<=n;x++,i++){
  const p=fn(x/n,y/m)
  if(p.isVector3)p.toArray(xyz,i*3)
  else xyz.set(p,i*3)
  uv[i*2]=x/n;uv[i*2+1]=y/m
  if(x*y){
   ii[j++]=i-n-2;ii[j++]=i-n-1;ii[j++]=i
   ii[j++]=i-n-2;ii[j++]=i;ii[j++]=i-1
  }
 }
 geo.setAttribute('position',new T.BufferAttribute(xyz,3))
 geo.setAttribute('uv',new T.BufferAttribute(uv,2))
 geo.setIndex(new T.BufferAttribute(ii,1))
 geo.computeVertexNormals()
 return geo
}

const material=(fragmentShader,vertexShader,opts,uniforms)=>new T.ShaderMaterial({fragmentShader,vertexShader,uniforms,side:T.DoubleSide,...opts})
const [g,m]=buildSunfish({grid,material,map:{w:1536,h:1024,tex:new T.Texture()}}),model=new T.Mesh(g,m)
g.computeBoundingBox()
const {position:p,tint:b,normal:n,uv}=g.attributes

const point=i=>v().fromBufferAttribute(p,i)
const active=(tag,condition)=>Array.from({length:p.count},(_,i)=>i)
 .filter(i=>b.getX(i)===tag&&condition(i))
const fromSide=(x,y,side)=>new T.Raycaster(v(x,y,side),v(0,0,-side)).intersectObject(model,false)
const sideHits=(x,y,side)=>fromSide((381-x)/711,(511-y)/711,side)
const {min,max}=Math

test('a single indexed model uses the left tile only and a compact shadow mesh',()=>{
 assert.equal(g.groups.length,0)
 assert.equal(g.userData.species,'mola')
 assert.ok(g.index.count/3<27000)
 assert.ok(g.index.array.every(i=>i<p.count))
 assert.ok(uv.array.every(f=>f>=0&&f<=1))
 for(const a of Object.values(g.attributes)){
  assert.equal(a.count,p.count)
  assert.ok(a.array.every(Number.isFinite))
 }
 for(let i=0;i<p.count;i++){
  assert.ok(uv.getX(i)<.491)
  assert.ok(Math.abs(v().fromBufferAttribute(n,i).length()-1)<1e-6)
 }
 const size=g.boundingBox.getSize(v())
 assert.ok(size.x>1&&size.x<1.02&&size.y>1.37&&size.y<1.40&&size.z<.50)
 const shadow=shadowLOD(g)
 assert.equal(shadow.attributes.position,p)
 assert.equal(shadow.attributes.tint,b)
 assert.ok(shadow.index.count<.24*g.index.count)
})

test('unobstructed eyes, inset gill flaps and a rolled beak with an actual recess',()=>{
 for(const side of [-1,1]){
  for(const [x,y,id] of [[133,461,4],[120,458,4],[148,465,4],[247,491,5],[252,500,5],[261,500,5]]){
   const hits=sideHits(x,y,side)
   assert.equal(b.getX(hits[0].face.a),id)
   const skin=hits.find(h=>b.getX(h.face.a)===0)
   assert.ok(skin.distance>hits[0].distance+.001)
  }
 }
 const mouth=new T.Raycaster(v(1,(511-500)/711,.002),v(-1,0,0)).intersectObject(model,false)[0]
 const lip=new T.Raycaster(v(1,(511-517)/711,.002),v(-1,0,0)).intersectObject(model,false)[0]
 assert.ok(mouth.distance>lip.distance+.035)
 assert.ok(b.getY(mouth.face.a)<-.55)
})

test('both gill flaps stay shallow and their edges buried even at peak breath',()=>{
 for(const side of [-1,1]){
  let skirt=0,peak=0
  for(const i of active(5,i=>Math.sign(p.getZ(i))===side)){
   const q=point(i),a=b.getY(i),h=b.getZ(i)
   const edge=Math.abs(a)===1||Math.abs(h)===1
   if(!edge&&h!==0)continue
   const flap=Math.exp(-17*(a-.225+1.03*h*h-.074*h)**2-6.7*h*h)
   const skin=fromSide(q.x+.00114*flap,q.y,side).find(hit=>b.getX(hit.face.a)===0)
   assert.ok(skin)
   const height=Math.abs(q.z)+.0038*flap-(1-skin.distance)
   if(edge){
    skirt++
    assert.ok(height<0,'exposed flap boundary')
   }
   peak=max(peak,height)
  }
  assert.ok(skirt>=80)
  assert.ok(peak>.005&&peak<.013)
 }
})

test('no open seam at the scalloped posterior or gap around the thick fin roots',()=>{
 const edge=active(0,i=>b.getY(i)===1)
 assert.equal(edge.length,85)
 for(let i=0;i<edge.length;i++)assert.ok(point(edge[i]).equals(point(edge.at(-1-i))))
 for(const tag of [1,2,6]){
  const root=active(tag,i=>b.getY(i)===0)
  assert.ok(root.length>=24)
  for(const i of root){
   const q=point(i),side=Math.sign(q.z)||1
   const surface=fromSide(q.x,q.y,side).find(h=>b.getX(h.face.a)===0)
   assert.ok(surface&&surface.distance<1-Math.abs(q.z)-.008)
  }
 }
})

for(const scale of [1.32,1.65])test('coordinated rowing, smooth body roll and bounded fin motion at '+scale+' m',()=>{
 const points=[1,2,0].map(id=>{
  const rim=active(id,i=>b.getY(i)===1)
  return point(rim[Math.floor(rim.length/2)])
 })
 let previous,velocity
 let low=Infinity,high=-Infinity,steer=0,dot=0,dorsal=0,anal=0
 const dt=.025
 for(let i=0;i<=1200;i++){
  const [above,below,tail]=points.map(q=>poseSunfish(q.clone(),scale,i*dt))
  const center=poseSunfish(v(),scale,i*dt)
  assert.ok(center.length()<1e-8)
  assert.ok(above.y>.611&&below.y<-.611)
  for(const point of [above,below,tail])assert.ok(Math.abs(point.z)<.213)
  low=min(low,above.z)
  high=max(high,above.z)
  steer=max(steer,Math.abs(tail.z))
  dot+=above.z*below.z
  dorsal+=above.z**2
  anal+=below.z**2
  if(previous){
   const speed=above.clone().sub(previous).multiplyScalar(1/dt)
   assert.ok(speed.length()<.37)
   if(velocity)assert.ok(speed.distanceTo(velocity)/dt<.78)
   velocity=speed
  }
  previous=above
 }
 assert.ok(low<-.15&&high>.15)
 assert.ok(steer>.016&&steer<.065)
 assert.ok(dot/Math.sqrt(anal*dorsal)>.69)
})
