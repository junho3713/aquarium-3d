import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,Object3D,Vector3} from 'three'
import {PondView} from '../src/pond-view.js'
import {Overlook,tankAt} from '../src/overlook.js'
import {eastStops} from '../src/east-route.js'
import {extension} from '../src/annex-route.js'
import {koiPose} from '../src/pond-motion.js'
import {lengths} from '../src/east-tank.js'

function pond(){
 const group=new Group()
 group.position.set(110,0,-54.02)
 group.rotation.y=.71
 const fish=lengths.koi.map(length=>({length,o:new Object3D()}))
 const lens=new Overlook()
 lens.select([{room:19,key:'19',group,x:0,z:-4.26,width:14.6,depth:8.58,top:5.43}])
 lens.pond=new PondView(fish)
 lens.reset()
 return {lens,fish,project(aspect){
  const camera=lens.frame(aspect)
  return new Vector3().copy(lens.pond.subject.o.position).applyMatrix4(group.matrixWorld).project(camera)
 }}
}

test('pattern shortcut opens the pond and follows all ten moving carp at the feeding patch and out on their rounds',()=>{
 const [x,d]=eastStops(extension)['koi-pattern']
 assert.equal(tankAt({x,d},0)[0],19)
 const {lens,fish,project}=pond()
 const seen=new Set()
 for(let i=0;i<fish.length;i++){
  const focus=lens.pond
  seen.add(focus.subject)
  for(let t=0;t<84;t+=.27){
   koiPose(t,focus.subject.o,i)
   focus.sample(t)
   for(const aspect of [390/844,16/9]){
    lens.tilt=null
    const point=project(aspect)
    assert.ok(Math.abs(point.x)<.64&&Math.abs(point.y)<.64&&Math.abs(point.z)<1,point.toArray())
    lens.tilt=30
    const tilt=project(aspect)
    assert.ok(Math.abs(tilt.x)<.64&&Math.abs(tilt.y)<.64&&Math.abs(tilt.z)<1,tilt.toArray())
   }
  }
  focus.next(0,true)
 }
 assert.equal(seen.size,10)
 assert.equal(lens.pond.subject,fish[0])
})

test('switching fish, even halfway through a crossing, keeps framing continuous and does not rotate with the tail',()=>{
 const {lens,fish,project}=pond()
 fish.forEach(({o},i)=>koiPose(24,o,i))
 const focus=lens.pond
 focus.sample(24)
 for(const t of [24,24.16,24.6]){
  focus.sample(t)
  project(1.6)
  const start=lens.camera.matrixWorld.clone(),width=lens.camera.right
  focus.next(t,false)
  project(1.6)
  assert.ok(start.equals(lens.camera.matrixWorld))
  assert.equal(lens.camera.right,width)
 }
 focus.sample(27)
 assert.ok(focus.center.equals(fish[3].o.position))
 assert.ok(project(1.6).length()<1)
})

test('photo offsets follow the same carp after a tilt, zoom and pan and do not leak to other tanks',()=>{
 const {lens,fish,project}=pond()
 lens.pond.next(1,true)
 fish[1].o.position.set(.5,1.4,-3.6)
 lens.pond.sample(1)
 lens.tilt=37
 lens.turn=-17
 lens.magnify(1.4)
 const centered=project(1.6)
 assert.ok(Math.hypot(centered.x,centered.y)<1e-6)
 lens.pan(.09,.07)
 const framed=project(1.6)
 const state=JSON.parse(JSON.stringify(lens.snapshot()))
 lens.reset()
 assert.equal(lens.zoom,3)
 lens.pond=new PondView(fish,state.koiIndex)
 lens.restore(state)
 assert.equal(lens.pond.subject,fish[1])
 assert.ok(project(1.6).distanceTo(framed)<1e-6)
 lens.select([{room:13,key:'13',group:new Group()}])
 assert.equal(lens.pond,null)
 assert.equal(lens.zoom,1)
 assert.equal('koiIndex' in lens.snapshot(),false)
})
