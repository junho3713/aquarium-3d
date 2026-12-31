import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3,Object3D,PerspectiveCamera} from 'three'
import {eastPose,lengths} from '../src/east-tank.js'
import {eastAction,eastStops} from '../src/east-route.js'
import {firstSift,rayForage} from '../src/ray-forage.js'
import {bedHeight} from '../src/east-land.js'
import {ease} from '../src/brook-kit.js'

const size=lengths['lagoon-ray'][0]
test('the ray slows over a fixed patch of sand and returns to its original route',()=>{
 const o=new Object3D(),other=new Object3D(),mouth=new Vector3()
 const hunt=rayForage(eastPose,size,bedHeight)
 const lip=()=>mouth.set(.298,-.045,0).multiplyScalar(size).applyQuaternion(o.quaternion).add(o.position)
 hunt.pose(firstSift,o)
 const patch=hunt.patch.clone(),rest=o.position.clone()
 assert.ok(hunt.sift[0]===1&&hunt.sift[1]>.97)
 assert.ok(lip().distanceTo(patch)<.055)
 assert.equal(patch.y,bedHeight(patch.x,patch.z))
 hunt.pose(firstSift+.926,o)
 assert.ok(hunt.scar.z>.98)
 assert.ok(o.position.distanceTo(rest)<.04)
 assert.deepEqual(hunt.patch,patch)
 for(const t of [firstSift-6,firstSift+7,firstSift+344]){
  hunt.pose(t,o)
  eastPose('lagoon-ray',t,other)
  assert.equal(hunt.scar.z,0)
  assert.ok(o.position.distanceTo(other.position)<1e-8)
  assert.ok(o.quaternion.angleTo(other.quaternion)<1e-6)
 }
 hunt.pose(firstSift,o)
 assert.deepEqual(o.position,rest)
 assert.deepEqual(hunt.patch,patch)
})

test('belly, returning tail and full downstroke stay clear while the disc cups over the sand',()=>{
 const sites=[[-1.221,-.041,.103],[-.966,-.099,.094],[-.7,-.059,.065],[-.54,-.04,.102],
  [-.3,-.042,.112],[0,-.071,0],[.1,-.071,0],[.298,-.045,.019],[.42,-.024,.015],
  [.551,-.01,.03],[.01,-.018,.498],[-.14,-.013,.464],[.18,-.01,.458],[.384,-.011,.322]]
 const hunt=rayForage(eastPose,size,bedHeight),o=new Object3D(),p=new Vector3()
 const previous=p.clone(),velocity=p.clone(),v=p.clone(),other=new Object3D()
 let visits=0
 for(let i=0;i<600*30;i++){
  const t=i/30
  hunt.pose(t,o)
  v.copy(o.position).sub(previous).multiplyScalar(30)
  if(i>1){
   assert.ok(v.length()<2.1)
   assert.ok(velocity.distanceTo(v)*30<2.1)
  }
  velocity.copy(v)
  previous.copy(o.position)
  if(Math.abs(hunt.age)>4)continue
  eastPose('lagoon-ray',t,other,1)
  assert.ok(o.position.distanceTo(other.position)>1.09)
  if(hunt.age>=0&&hunt.age<1/30)visits++
  const [settle,jet,push]=hunt.sift
  for(const [x,y,z] of sites){
   const wave=-.107*(1-settle)-settle*(.014+.012*jet)
   const edge=ease(.145,.525,z)*(wave+.031*settle+.061*push+.073*jet*ease(-.119,.393,x))
   const lift=(.062*settle+.128*push)*ease(.286,.905,-x)+.019*jet*ease(.374,.566,x)
   for(const side of [-1,1]){
    p.set(x,y+edge+lift,z*side).multiplyScalar(size).applyQuaternion(o.quaternion).add(o.position)
    assert.ok(p.y>bedHeight(p.x,p.z)+.005&&p.z<-.3)
   }
  }
 }
 assert.ok(visits>=4)
})

test('the feeding lens holds the eyes and the two fans of sediment on screen',()=>{
 const id=eastAction(14,'lagoon-ray').id
 assert.equal(id,'ray-forage')
 assert.equal(eastAction(14,id).id,'hermit')
 const [,d,,,,lift]=eastStops(0)[id]
 const hunt=rayForage(eastPose,size,bedHeight),o=new Object3D(),p=new Vector3()
 const target=new Vector3(),lens=[3,1,1]
 for(const aspect of [390/844,16/9]){
  const camera=new PerspectiveCamera(60,aspect,.035,85)
  for(let i=-15;i<48;i++){
   const t=firstSift+i/30
   hunt.aim(t,target,lens)
   hunt.pose(t,o)
   camera.position.set(target.x,1.58+lift,54.02-d)
   camera.lookAt(target)
   camera.zoom=2*camera.position.distanceTo(target)*Math.tan(Math.PI/6)*Math.min(1/lens[1],aspect/lens[2])
   camera.updateProjectionMatrix()
   camera.updateMatrixWorld()
   for(const side of [-1,1])for(const [x,y,z] of [[.312,.1,.114],[.43,.077,.48],[.16,.166,.47]]){
    p.set(x,y,z*side).multiplyScalar(size).applyQuaternion(o.quaternion).add(o.position).project(camera)
    assert.ok(Math.abs(p.x)<.91&&Math.abs(p.y)<.91)
   }
  }
 }
})
