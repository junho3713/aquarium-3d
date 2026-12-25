import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {section} from '../src/anatomy.js'
import {buildWhaleShark} from '../src/whale-shark.js'
import {sharksucker} from '../src/sharksucker.js'
import {makeHitches,HitchLens,hitchPeriod} from '../src/remora-motion.js'
import {CoursePose,preparePectorals,largeRoutes} from '../src/large-swim.js'
const {min,max,cos,sin,abs}=Math
const V=(...args)=>new T.Vector3(...args)
const material=(body,pose,opts,uniforms)=>new T.ShaderMaterial({uniforms,side:T.DoubleSide,...opts})
const mesh=(...args)=>new T.Mesh(...args)
const host=mesh(...buildWhaleShark({line:section,common:'',lateral:'',material}))
const body=host.geometry
body.computeBoundingBox()
preparePectorals(body,'whaleshark')
host.scale.setScalar(10.6/body.boundingBox.getSize(V()).x)
const route=largeRoutes().whaleshark,course=host.userData.course=new CoursePose(10.6,'whaleshark')
const model=sharksucker({material})
const {riders,clock,update}=makeHitches(host,model,mesh)
const shadows=host.material.uniforms.companions.value
const hero=riders[0].info
function pose(t,age=t,space){
 host.position.copy(route(t))
 course.update(host,route,t,-.052)
 host.updateMatrixWorld()
 clock.offset=age-t
 update(t,space)
 for(const {info:{o}} of riders)o.updateMatrixWorld()
}

const p=model[0].attributes.position,part=model[0].attributes.tint
// Replay the tail stroke for the moving silhouette and dorsal clearance.
function point(q,i,h){
 q.fromBufferAttribute(p,i)
 if(q.x<.12){
  const u=(.12-q.x)/.62,theta=h.x-4.23*u
  const wave=(.03+.055*h.y)*(1-.8*h.w)*u*u*sin(theta)
  const k=part.getX(i)
  if(k===8||k===9)q.z+=.0029*part.getY(i)**2*(.26+.74*h.y)*cos(theta-.9)
  if(k===10)q.z-=.0058*(1-part.getY(i))*(.23+.77*h.y)*cos(theta)
  q.y-=.008*u*u*h.w
  q.z+=wave
  q.x+=1.05*wave*wave
 }
 return q
}
const rim=Array.from({length:p.count},(_,i)=>i).filter(i=>part.getX(i)===2&&p.getY(i)>.0599)
const disc=rim.reduce((a,i)=>a.add(V().fromBufferAttribute(p,i)),V()).divideScalar(rim.length)

// Replay the host vertex shader, then ray-test the deformed triangles.
// Transforming the bind-space disc centre alone would miss a tilted rim.
function belly(base){
 const {position,tint}=body.attributes,ii=body.index.array
 const verts=new Map(),faces=[]
 function vertex(i){
  if(!verts.has(i))verts.set(i,V())
  return verts.get(i)
 }
 for(let j=0;j<ii.length;j+=3){
  const a=ii[j],b=ii[j+1],c=ii[j+2]
  if(tint.getX(a)!==0||position.getY(a)>0||abs(position.getX(a)-base.x)>.085||abs(position.getZ(a)-base.z)>.041)continue
  faces.push(new T.Triangle(vertex(a),vertex(b),vertex(c)))
 }
 const ray=new T.Ray(V(),V(0,1,0)),hit=V(),local=new T.Matrix4()
 return (t,o)=>{
  local.copy(host.matrixWorld).invert().multiply(o.matrixWorld)
  for(const [i,q] of verts){
   q.fromBufferAttribute(position,i)
   const u=max(0,.33-q.x)
   const dz=.151*course.motion.y*u*u*sin(1.42*t-.16*sin(.57*t)+course.motion.x-6*u)
   q.z+=dz
   q.x+=.23*u*dz*dz
   course.deform(q)
  }
  return q=>{
   ray.origin.copy(q).applyMatrix4(local)
   const y=ray.origin.y
   ray.origin.y=-.3
   for(const {a,b,c} of faces){
    if(ray.origin.x<min(a.x,b.x,c.x)||ray.origin.x>max(a.x,b.x,c.x))continue
    if(ray.intersectTriangle(a,b,c,false,hit))return (hit.y-y)*host.scale.y
   }
   return Infinity
  }
 }
}

test('each suction rim follows the animated belly through the full whale shark route',()=>{
 assert.equal(riders.length,3)
 assert.ok(rim.length>=32)
 const q=V(),at=riders.map(({base})=>belly(base))
 const dorsal=Array.from({length:p.count},(_,i)=>i).filter(i=>part.getX(i)===8&&p.getY(i)>.045)
 assert.ok(dorsal.length)
 for(let frame=0;frame<72;frame++){
  const t=1.47*frame
  pose(t,0)
  for(const [i,{info:{o,hitch,length},base}] of riders.entries()){
   const gap=at[i](t,o)
   assert.equal(hitch.w,1)
   assert.ok(abs(gap(disc))<.003)
   for(const j of rim){
    const d=gap(q.fromBufferAttribute(p,j))
    assert.ok(d>-.001&&d<.005,'disc cuts into or floats clear of the host')
   }
   for(const j of dorsal){
    const d=gap(point(q,j,hitch))
    assert.ok(Number.isFinite(d)&&d>0,'dorsal fin penetrates the belly')
   }
   const shadow=shadows[i]
   assert.ok(abs(shadow.z*host.scale.x-length)<1e-6)
   assert.ok(abs(shadow.y-base.z)<.001)
   assert.ok(base.x>shadow.x&&base.x-shadow.x<.4*shadow.z)
   assert.equal(shadow.w,1)
  }
 }
})

test('a single rider releases and returns smoothly, with a fading contact shadow',()=>{
 const prev=riders.map(()=>({p:V(),q:new T.Quaternion(),phase:V()}))
 const dt=1/60
 let free=0,attached=0,lastShade=1
 for(let j=0;j<=2*hitchPeriod/dt;j++){
  pose(j*dt)
  for(const [i,{info:{o,hitch,length}}] of riders.entries()){
   const last=prev[i],stroke=V(cos(hitch.x),sin(hitch.x),hitch.y)
   assert.equal(hitch.z,i)
   assert.ok(hitch.w>=0&&hitch.w<=1)
   if(i)assert.equal(hitch.w,1)
   if(j){
    assert.ok(last.p.distanceTo(o.position)<2*dt)
    assert.ok(last.q.angleTo(o.quaternion)<1.1*dt)
    assert.ok(last.phase.distanceTo(stroke)<8*dt)
   }
   last.p.copy(o.position);last.q.copy(o.quaternion);last.phase.copy(stroke)
   for(let n=0;n<i;n++){
    const other=riders[n].info
    assert.ok(o.position.distanceTo(other.o.position)>.55*(length+other.length))
   }
  }
  const shade=shadows[0].w
  assert.ok(shade>=0&&shade<=1&&abs(shade-lastShade)<.06)
  if(hero.hitch.w===0){
   free++
   assert.ok(shade<.02)
   const released=disc.clone().applyMatrix4(hero.o.matrixWorld)
   pose(j*dt,0)
   assert.ok(released.distanceTo(disc.clone().applyMatrix4(hero.o.matrixWorld))>.42)
   pose(j*dt)
  }
  if(hero.hitch.w===1){attached++;assert.ok(shade>.99)}
  lastShade=shade
 }
 assert.ok(free*dt>4&&attached*dt>8)
})

test('a hidden or re-entering host never leaves reserved bodies or stale poses',()=>{
 const visible=[]
 const space={anchor:(contact,o)=>visible.push(o)}
 try{
  host.visible=false
  pose(39,7.125,space)
  assert.equal(visible.length,0)
  assert.ok(riders.every(({info})=>!info.o.visible))
 }finally{host.visible=true}
 pose(39,7.125,space)
 assert.deepEqual(visible,riders.map(({info})=>info.o))
 assert.ok(riders.every(({info})=>info.o.visible))
 const snapshot=()=>riders.map(({info:{o,hitch}},i)=>[o.matrixWorld.toArray(),hitch.toArray(),shadows[i].toArray()])
 const expected=snapshot()
 pose(171,1)
 pose(39,7.125-hitchPeriod)
 assert.deepEqual(snapshot(),expected)
})

// Select support points on the real fish, including the fork tips. A
// bounding sphere hides the difference between side-on and foreshortened
// poses, particularly in a narrow portrait frame.
function silhouette(){
 const ids=new Set(),q=V()
 for(let lon=0;lon<24;lon++)for(let lat=0;lat<=12;lat++){
  const dir=V().setFromSphericalCoords(1,Math.PI*lat/12,Math.PI*lon/12)
  let best=-Infinity,at=0
  for(let j=0;j<p.count;j++){
   const d=q.fromBufferAttribute(p,j).dot(dir)
   if(d>best){best=d;at=j}
  }
  ids.add(at)
 }
 return ids
}

test('moving and fixed lenses keep the rider in frame on phones, tablets and wide screens',()=>{
 const ids=silhouette(),q=V(),m=new T.Matrix4(),box=new T.Box3()
 const cameras=[]
 for(const aspect of [390/844,9/16,1,4/3,16/9,21/9])for(const fixed of [false,true]){
  const fov=60+max(0,1.18-aspect)*24
  const cam=new T.PerspectiveCamera(fov,aspect,.035,85)
  cameras.push({cam,lens:new HitchLens(fixed)})
 }
 for(let j=0;j<370;j++){
  // A saved shot can start the excursion at any point on the host route.
  const t=j*.371,age=j%17===0?7.1:(j*1.487)%hitchPeriod
  pose(t,age)
  for(const setup of cameras){
   const {cam,lens}=setup
   lens.update(host,hero,cam)
   cam.position.copy(lens.eye)
   cam.lookAt(lens.target)
   cam.zoom=lens.zoom
   cam.updateProjectionMatrix();cam.updateMatrixWorld()
   if(lens.fixed){
    const local=host.worldToLocal(lens.target.clone())
    const eye=host.worldToLocal(lens.eye.clone())
    setup.start??={target:local,eye,zoom:cam.zoom}
    assert.ok(abs(cam.zoom-setup.start.zoom)<1e-9)
    assert.ok(local.distanceTo(setup.start.target)<1e-9)
    assert.ok(eye.distanceTo(setup.start.eye)<1e-9)
   }
   m.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).multiply(hero.o.matrixWorld)
   box.makeEmpty()
   for(const i of ids)box.expandByPoint(point(q,i,hero.hitch).applyMatrix4(m))
   for(const axis of ['x','y','z'])
    assert.ok(box.min[axis]>-1&&box.max[axis]<1,`cropped ${axis} at aspect ${cam.aspect}, age ${age}`)
   assert.ok(box.max.x-box.min.x>.32,'rider shrank out of the close-up')
   if(age===7.1){
    const normal=q.set(0,1,0).applyQuaternion(hero.o.quaternion)
    const toward=lens.eye.clone().sub(disc.clone().applyMatrix4(hero.o.matrixWorld)).normalize()
    assert.ok(normal.dot(toward)>.13,'camera misses exposed suction disc')
   }
  }
 }
})
