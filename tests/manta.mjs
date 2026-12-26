import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {reefManta} from '../src/manta.js'
import {shadowLOD} from '../src/mesh-lod.js'
import {bodyFor,Seabed,SwimSpace} from '../src/swim-space.js'
import {gridNormals} from '../src/mesh-build.js'

const V=(...a)=>new T.Vector3(...a)
// Match ocean.grid’s vertex order and winding. The distant mesh recognises this topology.
function grid(n,m,f){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position,uv=g.attributes.uv,ii=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const k=j*(n+1)+i
  p.setXYZ(k,...f(i/n,j/m));uv.setXY(k,i/n,j/m)
  if(i*j)ii.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
 }
 g.setIndex(ii);gridNormals(g);return g
}
function paint(g,col){
 const p=g.attributes.position,a=new Float32Array(3*p.count)
 for(let i=0;i<p.count;i++)a.set(col(p.getX(i),p.getY(i),p.getZ(i),i),i*3)
 return g.setAttribute('tint',new T.BufferAttribute(a,3))
}
function material(body,swim,opts,uniforms,decl,vDecl){
 return new T.ShaderMaterial({uniforms,fragmentShader:decl+body,vertexShader:vDecl+swim,side:T.DoubleSide,...opts})
}
const [g,m]=reefManta({T,grid,paint,material}),o=new T.Mesh(g,m)
const {position,normal,tint,feedingDelta,feedingNormal,uv}=g.attributes
const {abs,min,max,sin}=Math
const read=(a,i)=>V().fromBufferAttribute(a,i)
const kind=i=>tint.getX(i)
const base=(i,f)=>read(position,i).addScaledVector(read(feedingDelta,i),.5*f-.25)
// Reproduce the vertex deformation at the snout for a straight course.
function pose(i,gape,deployed,t){
 const q=base(i,kind(i)===2?deployed:gape)
 if(kind(i)===2){
  const tip=tint.getY(i)**2*deployed
  q.y+=.011*tip*sin(2.53*t-4.7*tint.getY(i)+Math.sign(q.z)*.44)
  q.z-=Math.sign(q.z)*tip*(.021*gape+.009*sin(2.32*t-5.1*tint.getY(i)))
 }
 if(kind(i)===0&&tint.getY(i)<0&&q.x>-.04&&q.x<.58&&abs(q.z)<.38){
  const pulse=.66+.34*sin(3.1*t+5*q.x)
  q.y-=gape*pulse*.016*sin(5.23*(q.x+.04))*(1-T.MathUtils.smoothstep(abs(q.z),.02,.38))
 }
 const span=abs(q.z)/1.79
 q.y+=.758*span*span*sin(1.19*t-2.7*span+q.x*.72)
 return q
}
const ids=Array.from({length:position.count},(_,i)=>i)
const sel=k=>ids.filter(i=>kind(i)===k)
const lobes=sel(2),jaws=sel(1)
const rim=side=>jaws.filter(i=>uv.getY(i)===0&&tint.getZ(i)===side)
const upper=rim(1),lower=rim(-1),low=shadowLOD(g)
const poses=[[0,0],[0,.33],[.3,.5],[.5,.86],[1,1]]

test('manta feeding is opt-in and both index levels share the packed poses',()=>{
 assert.deepEqual(m.uniforms.feast.value.toArray(),[0,0,0,0])
 assert.equal(m.defines.OPEN_SEA,1)
 assert.ok(g.index.count<90000*3&&low.index.count<18000*3)
 for(const [key,attr] of Object.entries(g.attributes)){
  assert.equal(attr.count,position.count)
  assert.equal(low.attributes[key],attr)
  assert.ok(attr.array.every(Number.isFinite))
 }
 for(const i of ids)if(kind(i)<=2){
  const n=read(feedingNormal,i)
  assert.ok(n.length()>.98&&read(normal,i).lerp(n,.5).length()>.1)
 }
})

test('upper and lower lining join the disc and each other even when the mouth opens fully',()=>{
 const corners=jaws.filter(i=>tint.getZ(i)<0&&(uv.getY(i)===1||uv.getX(i)===0||uv.getX(i)===1))
 const border=sel(0).filter(i=>uv.getY(i)===1||uv.getY(i)===0)
 for(const f of [0,.25,.5,.75,1]){
  for(const i of corners)assert.ok(base(i,f).distanceTo(base(i+jaws.length/2,f))<1e-6)
  for(const i of [...upper,...lower]){
   const p=base(i,f)
   assert.ok(border.some(j=>base(j,f).distanceToSquared(p)<1e-12))
  }
  const mid=(upper.length-1)/2
  const a=base(upper[mid],f),b=base(lower[mid],f)
  assert.ok(abs(a.y-b.y-(.06657+.26324*f))<.00002)
  assert.ok(abs(base(upper[0],f).z+.269)<.00002)
  assert.ok(a.lerp(b,.5).distanceTo(V(.832,.014-.046*f,0))<.00002)
 }
})

// Start just ahead of the lips, behind the guiding tips. Rays at all
// stations must reach oral tissue before the orbit, disc, or fin root.
function checkLining(mesh,points,direction){
 const faces=[],idx=mesh.index.array
 for(let j=0;j<idx.length;j+=3){
  const a=points[idx[j]],b=points[idx[j+1]],c=points[idx[j+2]]
  if(max(a.x,b.x,c.x)<.35||min(abs(a.z),abs(b.z),abs(c.z))>.34)continue
  faces.push({a,b,c,id:kind(idx[j]),lo:min(a.z,b.z,c.z),hi:max(a.z,b.z,c.z)})
 }
 const ray=new T.Ray(V(),direction.normalize()),hit=V()
 const reach=.54*abs(direction.z/direction.x)
 for(let i=1;i<upper.length-1;i++){
  const start=points[upper[i]],end=points[lower[i]]
  const row=faces.filter(f=>start.z>=f.lo-reach&&start.z<=f.hi+reach)
  for(let j=1;j<9;j++){
   ray.origin.copy(start).lerp(end,j/9).addScaledVector(direction,-.006)
   let best=-Infinity,id=-1
   for(const {a,b,c,id:part} of row){
    if(ray.intersectTriangle(a,b,c,false,hit)&&hit.x>best){
     best=hit.x
     id=part
    }
   }
   assert.equal(id,1,`throat at station ${i}, height ${j}/9, x=${best}`)
  }
 }
}
test('no daylight, eyeballs or fin roots in the mouth during the approach and scoop',()=>{
 for(const [f,s] of poses)for(const [t,dir] of [[3.26,V(-1,0,0)],[.8,V(-1,-.23,.035)]]){
  const points=ids.map(i=>pose(i,f,s,t))
  for(const mesh of [g,low])checkLining(mesh,points,dir)
 }
})

test('both horns open into broad inward-curved paddles within the swimming contact rig',()=>{
 for(const side of [-1,1]){
  const lobe=lobes.filter(i=>position.getZ(i)*side>0)
  const edge=y=>lobe.find(i=>uv.getX(i)===.5&&uv.getY(i)===y)
  const a=edge(0),b=edge(.5)
  assert.ok(base(a,1).distanceTo(base(b,1))>3*base(a,0).distanceTo(base(b,0)))
  const tip=lobe.find(i=>uv.getX(i)===1)
  const p=pose(tip,1,1,1)
  assert.ok(p.x>1.19&&p.y<-.08&&side*p.z>.05&&side*p.z<.16)
 }
 o.userData.spine=new T.Vector4()
 o.scale.setScalar(1.18)
 const space=new SwimSpace(new Seabed(-4.6,50),50,.96,2.735,8.75,true)
 const body=bodyFor({o,length:1.18*3.58},'ray')
 const head=ids.filter(i=>position.getX(i)>.45&&i%5===0)
 for(let t=0;t<6;t+=.51){
  space.begin(t)
  space.anchor(body,o)
  for(const [f,s] of poses)for(const i of head){
   const q=pose(i,f,s,t).multiplyScalar(o.scale.x)
   assert.ok(body.balls.some(b=>q.distanceToSquared(b.offset)<=b.r*b.r))
  }
 }
})
