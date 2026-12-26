import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,PerspectiveCamera,Scene,Vector3,Vector4} from 'three'
import {filterPlankton} from '../src/filter-plankton.js'
import {FilterLens,feedingPeriod,filterStroke} from '../src/feeding-camera.js'
import {largeRoutes,CoursePose} from '../src/large-swim.js'

const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} versus ${b}`)
function rig(manta){
 const scene=new Scene(),scale={value:1},o=new Object3D()
 const food=filterPlankton(scene,scale),[cloud]=scene.children
 const uniforms=cloud.material.uniforms,feast=new Vector4()
 const route=largeRoutes()[manta?'manta':'whaleshark']
 const course=new CoursePose(10.6,'whaleshark')
 if(!manta)o.userData.course=course
 o.scale.setScalar(manta?1.18:10.6/1.019)
 const pose=t=>{
  o.position.copy(route(t))
  if(manta)o.rotation.set(.18,1.7+t*.12,.09,'YZX')
  else course.update(o,route,t,-.052)
  // Include a displacement and a steering correction after course sampling.
  o.position.x+=.126
  o.rotateY(-.063)
  filterStroke(feast,t,manta)
  food.update({o},t,feast,manta,.4)
 }
 return {scene,cloud,scale,food,o,feast,uniforms,pose}
}

test('one hidden, depth-tested point batch reuses static samples through view switches',()=>{
 const {scene,cloud,scale,food,o,feast,uniforms,pose}=rig(false)
 assert.equal(scene.children.length,1)
 assert.ok(cloud.isPoints&&!cloud.visible&&!cloud.frustumCulled)
 assert.ok(cloud.material.transparent&&cloud.material.depthTest&&!cloud.material.depthWrite)
 assert.equal(uniforms.scale,scale)
 const {position,traits}=cloud.geometry.attributes
 assert.equal(position.count,traits.count)
 assert.ok(position.array.byteLength+traits.array.byteLength<64*1024)
 const repeat=rig(true).cloud.geometry.attributes
 assert.deepEqual(position.array,repeat.position.array)
 assert.deepEqual(traits.array,repeat.traits.array)
 pose(7.125)
 assert.ok(cloud.visible)
 const first=uniforms.feed.value.clone()
 food.hide()
 assert.ok(!cloud.visible)
 food.update({o},7.125+feedingPeriod,feast,false,.4)
 assert.ok(cloud.visible)
 assert.deepEqual(uniforms.feed.value,first)
 o.visible=false
 food.update({o},7.125,feast,false,.4)
 assert.ok(!cloud.visible)
 assert.equal(position.version+traits.version,0)
})

for(const manta of [false,true]){
 const name=manta?'manta':'whale shark'
 test(name+' feeding stream follows the posed lips without shifting the surrounding water',()=>{
  const {pose,cloud,o,feast,uniforms}=rig(manta)
  const width=manta?.538:.154
  const skull=new Vector3(),lip=new Vector3(),world=new Vector3()
  for(let i=0;i<=feedingPeriod*20;i++){
   pose(i/20)
   const gape=feast.x
   skull.set(manta?.832:.4993975,manta?.014:-.0045604,0)
   if(!manta)o.userData.course.deform(skull)
   lip.copy(skull)
   if(!manta)lip.x-=.0065*gape
   lip.y-=(manta?.046:.015)*gape
   o.localToWorld(lip)
   assert.ok(lip.distanceTo(cloud.position)<1e-8)
   assert.ok(cloud.quaternion.equals(o.quaternion))
   close(cloud.scale.x,width*o.scale.x)
   const {feed,vent,rest}=uniforms
   close(feed.value.y,gape)
   close(feed.value.z,feast.y)
   close(feed.value.w,.4)
   world.set(...rest.value,0)
   assert.ok(cloud.localToWorld(world).distanceTo(o.localToWorld(skull))<1e-7)
   // The contracted ellipse stays comfortably inside the head mesh.
   assert.ok(width*vent.value.x<(manta?.019+.065*gape:.008+.025*gape))
   assert.ok(width*vent.value.y<(manta?.17:.065))
   assert.ok(width*vent.value.z<(manta?.062:.041))
  }
 })

 test(name+' inlet fills both feeding views throughout the two open passes',()=>{
  const {pose,cloud,o,uniforms}=rig(manta)
  const lens=new FilterLens(manta,0)
  const {position,traits}=cloud.geometry.attributes
  const v=new Vector3()
  let lanes=0
  for(let i=0;i<position.count;i++){
   assert.ok(position.getX(i)>=0&&position.getX(i)<1)
   assert.ok(Math.hypot(position.getY(i),position.getZ(i))<=1)
   assert.ok(traits.getX(i)>.004&&traits.getX(i)<.025)
   lanes+=traits.getW(i)
  }
  assert.ok(lanes>.1*position.count&&lanes<.33*position.count)
  for(const aspect of [16/9,390/844]){
   const camera=new PerspectiveCamera(60+Math.max(0,1.18-aspect)*24,aspect,.035,85)
   for(const t of [6,8,10,12,20,21,22,24]){
    pose(t)
    lens.update(o,t,camera)
    camera.position.copy(lens.eye)
    camera.lookAt(lens.target)
    camera.zoom=lens.zoom
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    cloud.updateMatrixWorld()
    const {x:height,y:width}=uniforms.vent.value
    // Project every potential feeding lane at its contracted section,
    // just in front of the actual lip, including mobile edge cases.
    for(let i=0;i<position.count;i++)if(traits.getW(i)){
     v.set(.08,position.getY(i)*height,position.getZ(i)*width)
     v.applyMatrix4(cloud.matrixWorld).project(camera)
     assert.ok(Math.abs(v.x)<.98&&Math.abs(v.y)<.98&&Math.abs(v.z)<1)
    }
   }
  }
 })
}
