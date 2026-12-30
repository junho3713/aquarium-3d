import test from 'node:test'
import assert from 'node:assert/strict'
import {Box3,Group,Object3D,Vector3} from 'three'
import {Overlook,PassageFocus} from '../src/overlook.js'
import {largeRoutes,CoursePose,sharkRoute} from '../src/large-swim.js'
import {podStation,period} from '../src/pod-hunt.js'
import {R} from '../src/course.js'

const routes=largeRoutes()
routes.white=sharkRoute(-3.75,4.64,1,-.202,0,1.6,true)
routes.hammer=sharkRoute(57,4.14,.094,2.42,4.2,1.6)
const sizes={blue:[28.4,.055],whale:[16.6,-.098],calf:[6.2,-.036],mega:[16,-.032],
 white:[4.64,-.025],hammer:[4.14,.04],
 liv:[20,-.049],mosa:[14.2,-.041],whaleshark:[10.6,-.052],manta:[4.2244,.02]}
function swimmer(id){
 const [length,tilt]=sizes[id],route=routes[id],o=new Object3D()
 const disc=id==='manta',kind=['whaleshark','mega','mosa','white','hammer'].includes(id)?id:'cetacean'
 const pose=disc?null:new CoursePose(length,kind)
 o.scale.setScalar(disc?1.18:length)
 // The ray uses a separate rig. Use the same local nose, whip and
 // wing limits as the tunnel's PassCamera and orient along its route.
 const points=disc?[[0,0],[1.06,0],[-2.36,0],[-.44,1.78],[-.44,-1.78]]:[[0,0],[.5,0],[-.5,0]]
 return {length,route,basePath:route,points:points.map(()=>new Vector3()),update(t){
  o.position.copy(route(t))
  if(pose)pose.update(o,route,t,tilt)
  else{
   const d=route(t+.35).sub(route(t-.35)).normalize()
   o.rotation.set(tilt,Math.atan2(-d.z,d.x),Math.asin(d.y),'YZX')
  }
  for(const [i,[x,z]] of points.entries()){
   const p=this.points[i].set(x,0,z)
   if(pose)pose.deform(p)
   p.multiply(o.scale).applyQuaternion(o.quaternion).add(o.position)
  }
 }}
}

function rig(id,family=false){
 const animal=swimmer(id),calf=family?swimmer('calf'):null
 const follow=new PassageFocus(animal,calf,id==='manta')
 const deck={room:1,key:'ring',group:new Group(),x:-1,z:-15,top:8.84,width:38,depth:35,follow}
 const lens=new Overlook()
 lens.select([deck])
 return {animal,calf,follow,lens}
}

for(const id of ['blue','whale','mega','liv','mosa','whaleshark','white','hammer','manta','family']){
 test(id+' stays visible through full turns on the upper and inclined cameras',()=>{
  const family=id==='family'
  const {animal,calf,follow,lens}=rig(family?'whale':id,family)
  const points=calf?[...animal.points,...calf.points]:animal.points
  const p=new Vector3()
  let bearing=0
  for(let t=0;t<=160;t+=.5){
   animal.update(t)
   calf?.update(t)
   follow.sample(t)
   // Crossing +/-PI must not flip the horizontal axis.
   if(t)assert(Math.cos(follow.bearing-bearing)>Math.cos(.15),'abrupt camera turn at '+t)
   bearing=follow.bearing
   for(const aspect of [16/9,390/844])for(const tilt of [null,10,30,90]){
    lens.tilt=tilt
    for(const turn of tilt==null?[0]:[-22,0,22]){
     lens.swivel(turn)
     lens.advance(1,true)
     const camera=lens.frame(aspect)
     let left=1,right=-1,top=-1,bottom=1
     for(const point of points){
      p.copy(point).project(camera)
      if(!(Math.abs(p.x)<.94&&Math.abs(p.y)<.94&&Math.abs(p.z)<1))
       assert.fail(`lost ${id} at ${t}s, aspect ${aspect}, tilt ${tilt}, swivel ${turn}: ${p.toArray()}`)
      left=Math.min(left,p.x)
      right=Math.max(right,p.x)
      top=Math.max(top,p.y)
      bottom=Math.min(bottom,p.y)
     }
     assert(Math.max(right-left,top-bottom)>.5,'subject fills less than a quarter of the view')
    }
   }
  }
 })
}

test('the calf stays clear of the mother’s centreline at the default diagonal angle',()=>{
 const {animal,calf,follow,lens}=rig('whale',true)
 lens.tilt=30
 for(let t=0;t<160;t+=.25){
  animal.update(t)
  calf.update(t)
  follow.sample(t)
  for(const aspect of [390/844,16/9]){
   const camera=lens.frame(aspect)
   const onScreen=p=>p.clone().applyMatrix4(camera.matrixWorldInverse).setZ(0)
   const nose=onScreen(animal.points[1]),tail=onScreen(animal.points[2])
   const offset=onScreen(calf.points[0]).sub(tail)
   const axis=nose.sub(tail)
   const ratio=Math.max(0,Math.min(1,offset.dot(axis)/axis.lengthSq()))
   assert(offset.addScaledVector(axis,-ratio).length()>1.9,'calf hidden at '+t)
  }
 }
})

test('the orca group keeps a steady view of all three swimmers throughout the hunt',()=>{
 const {lens}=rig('whale')
 const a=podStation/R,r=R-15.72
 const center=new Vector3(R-r*Math.cos(a),3.4,-r*Math.sin(a))
 const follow=PassageFocus.group({route:routes.orcas[0],length:7.6},center,Math.PI/2-a,21)
 lens.deck.follow=follow
 for(const aspect of [16/9,390/844])for(const tilt of [null,10,30,90]){
  lens.tilt=tilt
  const initial=lens.frame(aspect).matrixWorld.clone()
  for(let t=0;t<=period;t+=.25){
   follow.sample(t)
   const camera=lens.frame(aspect)
   assert(camera.matrixWorld.equals(initial))
   for(const route of routes.orcas){
    const p=route(t).project(camera)
    assert(Math.abs(p.x)<.8&&Math.abs(p.y)<.8&&Math.abs(p.z)<1)
   }
  }
 }
})

test('the passage horizon keeps touching scenery and ignores altitude',()=>{
 const {follow}=rig('blue')
 follow.sample(17)
 const {center,range}=follow
 const box=new Box3(new Vector3(range,100,-12),new Vector3(range+4,102,12)).translate(center)
 assert(follow.reaches(box))
 assert(!follow.reaches(box.translate(new Vector3(.2,0,0))))
 assert(!follow.reaches(box.translate(new Vector3(-.2,0,22))))
 assert(follow.reaches(box.translate(new Vector3(-range,0,-22))))
})

test('panning and zoom stay relative to the swimmer and a saved angle restores exactly',()=>{
 const {lens,follow}=rig('blue')
 lens.tilt=30
 lens.swivel(16)
 lens.advance(1,true)
 follow.sample(8)
 const aspect=16/9,width=lens.frame(aspect).right
 lens.magnify(2.2)
 lens.frame(aspect)
 lens.pan(.12,-.18)
 const saved=lens.snapshot()
 const p=new Vector3()
 for(const t of [8,43,109]){
  follow.sample(t)
  const camera=lens.frame(aspect)
  p.copy(follow.center).project(camera)
  assert(Math.abs(p.x-.24)<1e-9&&Math.abs(p.y-.36)<1e-9)
  assert(Math.abs(camera.right-width/2.2)<1e-9)
 }
 const matrix=lens.camera.matrixWorld.clone(),projection=lens.camera.projectionMatrix.clone()
 lens.reset()
 lens.tilt=null
 lens.frame(aspect)
 lens.restore(saved)
 const camera=lens.frame(aspect)
 assert.deepEqual(lens.snapshot(),saved)
 assert(camera.matrixWorld.equals(matrix))
 assert(camera.projectionMatrix.equals(projection))
})

test('moving from a passage to a fixed display leaves its original framing intact',()=>{
 const {lens,follow}=rig('mega')
 follow.sample(24)
 lens.magnify(2)
 lens.tilt=30
 lens.swivel(-21)
 lens.advance(1,true)
 lens.pan(.2,.4)
 lens.frame(1.8)
 const tank={room:4,key:'ice',group:new Group(),x:4,z:-6,top:5,width:20,depth:15}
 tank.group.position.set(7,1,-3)
 tank.group.rotation.y=.72
 const baseline=new Overlook()
 baseline.tilt=30
 baseline.select([tank])
 lens.select([tank])
 const normal=baseline.frame(1.8),restored=lens.frame(1.8)
 assert(normal.matrixWorld.equals(restored.matrixWorld))
 assert(normal.projectionMatrix.equals(restored.projectionMatrix))
})
