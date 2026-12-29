import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {buildRingedSeal,sealCatch} from '../src/ringed-seal.js'
import {breathPeriod,frontSeal,leadSeed,leadSize,sealFrame,sealZoom,sealLift} from '../src/seal-time.js'
import {sealWake,waterAt,headPoint} from '../src/seal-contact.js'

function scene(){
 const grid=(n,m,fn)=>{
  const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
  for(let i=0;i<p.count;i++)p.setXYZ(i,...fn(i%(n+1)/n,Math.floor(i/(n+1))/m))
  g.computeVertexNormals()
  return g
 }
 const group=new T.Group(),residents=[]
 const material=(_,__,opts,uniforms)=>new T.ShaderMaterial({uniforms})
 const k=kit({grid,mesh:(g,m)=>new T.Mesh(g,m),material},group,1972)
 const spawn=buildRingedSeal({k,group,residents,material})
 const wake=sealWake()
 const {o,pose}=spawn(leadSize,leadSeed,wake),other=spawn(1.417,.547)
 const sample=new Float64Array(11)
 function at(t){
  const p=frontSeal(t,sample)
  o.position.set(p[1],p[2],-p[3])
  o.rotation.set(p[6],p[4],p[5],'YZX')
  pose(t,p[8],p[7],p[9],p[10])
  other.pose(t)
  return o.material.uniforms.sealBite.value
 }
 return {o,other:other.o,at,prey:group.children.find(mesh=>mesh.isInstancedMesh),wake:wake.uniforms}
}

test('the moving eyelid meets the cornea around both eyes, including at full closure',()=>{
 const {o}=scene(),{position,uv,tint}=o.geometry.attributes
 const eyes=[],lids=[]
 for(let i=0;i<uv.count;i++){
  if(uv.getX(i)===2&&uv.getY(i)===1)eyes.push(i)
  if(uv.getX(i)===3&&uv.getY(i)===0)lids.push(i)
 }
 assert.equal(eyes.length,lids.length)
 assert.ok(eyes.length>=64)
 for(let j=0;j<eyes.length;j++){
  const a=eyes[j],b=lids[j]
  for(const attr of [position,tint])for(const read of ['getX','getY','getZ']){
   assert.equal(attr[read](a),attr[read](b))
  }
  assert.equal(tint.getZ(a),1)
 }
})

test('each wake starts at the real nose crossing, even after seeking directly to the dive',()=>{
 const {o,other,at,wake}=scene(),nose=new T.Vector3()
 const drive=o.material.uniforms.sealDrive.value
 const up=wake.sealUp.value,down=wake.sealDown.value,collar=wake.sealCollar.value
 for(const lap of [4,0,1,12,3,7,19,0]){
  const start=lap*breathPeriod
  at(start+9.62)
  assert.ok(up.z>5.9&&up.z<6.91&&down.z>9.11&&down.z<9.89)
  for(const ring of [up,down]){
   const t=start+ring.z
   at(t)
   headPoint(.5,.059,drive,nose).multiply(o.scale).applyQuaternion(o.quaternion).add(o.position)
   assert.ok(Math.abs(waterAt(nose.x,nose.z,t)-nose.y)<.001)
   assert.ok(Math.hypot(nose.x-ring.x,nose.z-ring.y)<.001)
   assert.equal(drive.w,0)
  }
  at(start+7.76)
  assert.ok(drive.w>.46&&collar.w>.99)
  assert.equal(other.material.uniforms.sealDrive.value.w,0)
  at(start+13)
  assert.equal(drive.w+collar.w,0)
 }
})

test('the tracking lens keeps the nose and hind flippers visible through the turn, breath and catch',()=>{
 const p=new Float64Array(11),lens={},axis=new T.Euler(),point=new T.Vector3()
 for(const aspect of [390/844,1,16/9]){
  const camera=new T.PerspectiveCamera(60+Math.max(0,1.18-aspect)*24,aspect,.01,30)
  let last=0
  for(let i=0;i<=breathPeriod*60*2;i++){
   const t=i/60
   frontSeal(t,p)
   camera.position.set(28.36,1.58+sealLift(t),-35.72)
   sealFrame(t,p,28.36-p[1],p[3]-35.72,p[2]-camera.position.y,lens)
   camera.rotation.set(lens.pitch,lens.yaw,0,'YXZ')
   camera.zoom=sealZoom(lens,aspect,camera.fov)
   assert.ok(camera.zoom<=5&&(!last||Math.abs(camera.zoom/last-1)<.007))
   last=camera.zoom
   camera.updateProjectionMatrix()
   camera.updateMatrixWorld()
   axis.set(p[6],p[4],p[5],'YZX')
   let nose
   for(const side of [0,1,-1]){
    point.set(side?-.5:.5,side?-.01:.059,side*.111).multiplyScalar(leadSize).applyEuler(axis)
    point.x+=p[1];point.y+=p[2];point.z-=p[3]
    point.project(camera)
    assert.ok(Math.abs(point.x)<.88&&Math.abs(point.y)<.85&&Math.abs(point.z)<1)
    if(!side)nose=point.x
    else if(t===sealCatch)assert.ok(Math.abs(nose-point.x)>1)
   }
  }
 }
})

test('only the front swimmer opens its jaws, takes a fish and swallows',()=>{
 const {o,at,other,prey}=scene()
 assert.equal(o.geometry,other.geometry)
 const m=new T.Matrix4(),p=new T.Vector3()
 for(const n of [1,0,3]){
  const t=sealCatch+n*breathPeriod
  assert.equal(at(t-.72).x,0)
  assert.equal(at(t-.25).x,1)
  assert.equal(at(t).x,1)
  assert.equal(other.material.uniforms.sealBite.value.x,0)
  const count=prey.count
  prey.getMatrixAt(count-1,m)
  p.setFromMatrixPosition(m)
  assert.ok(p.y<2.25&&p.y>.5&&p.z< -37.31)
  o.worldToLocal(p)
  assert.ok(p.distanceTo(new T.Vector3(.477,.008,0))<.041)
  assert.equal(at(t+.07).x,1)
  const first=at(t+.31).clone(),last=at(t+.61).clone()
  assert.equal(first.x,0)
  assert.ok(first.y>.9&&first.z>last.z+.06)
  assert.equal(prey.count,count-1)
  assert.equal(at(t+1).y,0)
 }
})

test('the mouth opens into a recessed lining with no hole through the skull',()=>{
 const {o,at}=scene()
 const g=o.geometry.clone(),{position:p,tint,uv}=g.attributes
 const surface=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide}))
 const ray=new T.Raycaster(new T.Vector3(.6,.015,0),new T.Vector3(-1,0,0))
 const closed=ray.intersectObject(surface)[0].point.x
 const gape=at(sealCatch).x
 for(let i=0;i<p.count;i++)if(uv.getX(i)===1){
  const x=p.getX(i),y=p.getY(i)
  const a=-.738*gape*tint.getZ(i)*T.MathUtils.smoothstep(x,.418,.45)
  p.setXY(i,.418+(x-.418)*Math.cos(a)-(y-.031)*Math.sin(a),
   .031+(x-.418)*Math.sin(a)+(y-.031)*Math.cos(a))
 }
 for(const z of [-.012,0,.012]){
  ray.ray.origin.z=z
  const hit=ray.intersectObject(surface)[0]
  assert.ok(hit.point.x>.415&&hit.point.x<closed-.012)
 }
})
