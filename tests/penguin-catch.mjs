import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {buildPenguins,penguinCatchAt,divePeriod} from '../src/penguins.js'
import {polarFrame} from '../src/penguin-window.js'

const V=(...args)=>new T.Vector3(...args)
const group=new T.Group(),motion=[],residents=[]
function grid(n,m,fn){
 const g=new T.PlaneGeometry(1,1,n,m)
 for(let y=0;y<=m;y++)for(let x=0;x<=n;x++){
  g.attributes.position.setXYZ(y*(n+1)+x,...fn(x/n,y/m))
 }
 g.computeVertexNormals()
 return g
}
const material=(body,pose,opts,uniforms={},decl='',vertex='')=>new T.ShaderMaterial({
 vertexShader:vertex+pose,fragmentShader:decl+body,uniforms,side:T.DoubleSide,...opts
})
const mesh=(geo,mat)=>{const o=new T.Mesh(geo,mat);group.add(o);return o}
const k=kit({mesh,material,grid},null,3691)
const diveClock={offset:0}
buildPenguins({k,material,group,motion,residents,diveClock})
const update=t=>motion.forEach(f=>f(t))

test('a single shoal stays in the pool and disperses as the diver passes',()=>{
 const shoal=group.getObjectByName('polar-prey')
 const matrix=new T.Matrix4(),p=V(),depths=[]
 assert.ok(shoal.isInstancedMesh&&shoal.geometry.index.count/3<300)
 for(let step=0;step<=480;step++){
  const age=step/30-8
  update(penguinCatchAt+age)
  assert.ok(shoal.count===12||shoal.count===13)
  let spread=0
  for(let j=0;j<shoal.count;j++){
   shoal.getMatrixAt(j,matrix)
   p.setFromMatrixPosition(matrix)
   assert.ok(shoal.boundingSphere.containsPoint(p))
   assert.ok(p.x>30.39&&p.x<33.22&&p.z> -28.81&&p.z< -9.12)
   assert.ok(p.y>.25&&p.y<1.76)
   if(j<12)spread+=Math.abs(p.y-1.026)
  }
  if(age===-2||age===0)depths.push(spread)
 }
 assert.ok(depths[1]>depths[0]+1)
})

const {o,bill}=residents.find(r=>r.featuredDiver)
const {birdMeal,bodyPose}=o.material.uniforms
const {position,uv,tint}=o.geometry.attributes
const tips=[V(),V()],count=[0,0]
for(let i=0;i<position.count;i++){
 if(uv.getX(i)!==2||tint.getX(i)<.999||Math.abs(tint.getZ(i))<1.5)continue
 const jaw=tint.getZ(i)>0?0:1
 tips[jaw].add(V().fromBufferAttribute(position,i))
 count[jaw]++
}
tips.forEach((v,i)=>v.divideScalar(count[i]))

// Independently transform the actual inner edge on each jaw. The diver
// has level gaze and a straightened spine during the underwater pass.
function jaws(){
 const axis=V(0,0,1),joint=V(.15,.885,0),pivot=V(.064,.889,0)
 return tips.map((p,i)=>p.clone()
  .sub(joint).applyAxisAngle(axis,(i?-.34:.18)*birdMeal.value.x).add(joint)
  .sub(pivot).applyAxisAngle(axis,bodyPose.value.z+1.572)
  .add(V(0,.451,0)).multiplyScalar(o.scale.x).applyQuaternion(o.quaternion).add(o.position))
}

test('the two lined bills open on distinct hinges and the catch stays in the projected window',()=>{
 assert.deepEqual(count,[2,2])
 assert.ok(tips[0].distanceTo(tips[1])<1e-7)
 assert.ok(o.geometry.index.count/3<8150)
 const {index}=o.geometry
 for(let i=0;i<index.count;i+=3){
  const a=index.getX(i)
  if(uv.getX(a)!==2)continue
  for(let j=1;j<3;j++)assert.ok(tint.getZ(a)*tint.getZ(index.getX(i+j))>0,'skin stretched across the gap')
 }
 for(const aspect of [390/844,16/9]){
  const fov=60+24*Math.max(0,1.18-aspect)
  const camera=new T.PerspectiveCamera(fov,aspect,.035,85)
  for(let tick=-72;tick<=96;tick++){
   const age=tick/120,t=penguinCatchAt+age
   update(t)
   const [upper,lower]=jaws(),gap=upper.distanceTo(lower)
   const mid=upper.clone().lerp(lower,.5)
   assert.ok(mid.distanceTo(bill.mouth)<1e-6,'muzzle target drift')
   assert.ok(Math.abs(bill.forward.length()-1)<1e-8)
   if(age>=-.25&&age<=.07)assert.ok(gap>.065&&gap<.073)
   if(age<-.46||age>.185)assert.ok(gap<1e-7)
   const b=polarFrame(t,false,aspect,fov)
   camera.position.set(b.x,b.y,b.z)
   camera.rotation.set(b.pitch+.17,b.heading,0,'YXZ')
   camera.zoom=b.zoom
   camera.updateProjectionMatrix()
   camera.updateMatrixWorld()
   for(const point of [upper,lower]){
    point.project(camera)
    assert.ok(Math.max(Math.abs(point.x),Math.abs(point.y))<.85&&Math.abs(point.z)<1)
   }
  }
 }
})

test('the fish and both jaws use the same local clock across repeated dives and seeks',()=>{
 const school=group.getObjectByName('polar-prey')
 const matrix=new T.Matrix4()
 for(const cycle of [-1,0,1,10]){
  const t=penguinCatchAt+cycle*divePeriod
  diveClock.offset=t-3
  update(3)
  assert.ok(birdMeal.value.x>.999)
  const saved=bill.mouth.clone()
  school.getMatrixAt(school.count-1,matrix)
  assert.ok(V().setFromMatrixPosition(matrix).distanceTo(saved)<.035)
  assert.ok(V(1,0,0).transformDirection(matrix).dot(bill.forward)>.95)
  update(3.32)
  assert.equal(birdMeal.value.x,0)
  assert.ok(birdMeal.value.y>.1&&birdMeal.value.y<.91)
  update(3+divePeriod*.5)
  assert.equal(birdMeal.value.x,0)
  update(3)
  assert.ok(saved.distanceTo(bill.mouth)<1e-9)
  for(const r of residents)if(r.o!==o&&r.o.material.uniforms.birdMeal){
   assert.equal(r.o.material.uniforms.birdMeal.value.lengthSq(),0)
  }
 }
 diveClock.offset=0
})
