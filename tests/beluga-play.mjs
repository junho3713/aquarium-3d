import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3,Object3D,PerspectiveCamera} from 'three'
import {belugaPlay,belugaPoint,firstRing} from '../src/beluga-play.js'
import {eastPose,lengths} from '../src/east-tank.js'
import {eastAction,eastStops} from '../src/east-route.js'

const scale=lengths.beluga[0]

test('a mouth ring leaves the moving lips and replays identically on a paused seek',()=>{
 const play=belugaPlay(eastPose,scale),whale=new Object3D()
 play.sample(firstRing)
 eastPose('beluga',firstRing,whale)
 const lip=belugaPoint(new Vector3(),whale,scale,play.head,.529,-.017)
 assert.ok(play.head[2]>.99&&lip.distanceTo(play.origin)<1e-6)
 assert.ok(play.jet.z>.55)
 const origin=lip.clone(),at=firstRing+1.04
 play.sample(at)
 assert.ok(play.fade===1&&play.head[2]===0)
 assert.ok(play.ring.y>origin.y+.06&&play.ring.distanceTo(origin)>.6)
 assert.ok(play.radius>.18&&play.radius<.23)
 const center=play.ring.clone(),face=play.head.slice()
 play.sample(firstRing+2.61)
 assert.equal(play.fade,0)
 play.sample(2233)
 play.sample(at)
 assert.deepEqual(play.head,face)
 assert.ok(play.ring.distanceTo(center)<1e-9)
 assert.ok(play.origin.distanceTo(origin)<1e-9)
})

test('the Arctic shortcut keeps the snout and rising ring together through breakup and returns smoothly',()=>{
 const id=eastAction(17,'beluga').id
 assert.equal(id,'beluga-ring')
 assert.equal(eastAction(17,id).id,'narwhal')
 const [,d,,,,lift]=eastStops(0)[id]
 const out=new Vector3(),last=out.clone(),p=out.clone(),v=out.clone(),previous=out.clone()
 const whale=new Object3D(),ring=new Object3D(),lens=[3,1,1]
 for(const aspect of [390/844,16/9]){
  const play=belugaPlay(eastPose,scale)
  const camera=new PerspectiveCamera(60,aspect,.035,85)
  let frames=0
  for(let i=0;i<180*30;i++){
   const t=i/30
   play.frame(t,out,lens)
   v.copy(out).sub(last).multiplyScalar(30)
   if(i>1)assert.ok(v.distanceTo(previous)*30<5&&v.length()<1.7)
   previous.copy(v)
   last.copy(out)
   if(play.fade<.03)continue
   frames++
   camera.position.set(out.x,1.58+lift,54.02-d)
   camera.lookAt(out)
   camera.zoom=2*camera.position.distanceTo(out)*Math.tan(Math.PI/6)*Math.min(1/lens[1],aspect/lens[2])
   camera.updateProjectionMatrix()
   camera.updateMatrixWorld()
   eastPose('beluga',t,whale)
   belugaPoint(p,whale,scale,play.head,.52,-.017).project(camera)
   assert.ok(Math.abs(p.x)<.88&&Math.abs(p.y)<.88)
   ring.rotation.set(-.031-.174*play.age,Math.atan2(play.jet.x,play.jet.z),.081*Math.sin(play.age*3.11),'YXZ')
   for(let j=0;j<16;j++){
    const a=Math.PI*j/8
    p.set(Math.cos(a),Math.sin(a),0).multiplyScalar(play.radius).applyQuaternion(ring.quaternion).add(play.ring)
    assert.ok(p.z<-.18&&p.y<2.622)
    p.project(camera)
    assert.ok(Math.abs(p.x)<.92&&Math.abs(p.y)<.92)
   }
  }
  assert.ok(frames>400)
 }
})
