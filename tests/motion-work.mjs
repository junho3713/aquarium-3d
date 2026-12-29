import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {BoxGeometry,Group,Matrix4,Object3D,ShaderMaterial,Vector3} from 'three'
import {CoursePose,largeRoutes,sharkRoute} from '../src/large-swim.js'
import {instanceColony} from '../src/brook-kit.js'
import {memberReach} from '../src/mesh-lod.js'

test('hidden galleries retire a pursuit without scheduling a burst on return',()=>{
 const source=readFileSync(new URL('../src/ocean.js',import.meta.url),'utf8')
 const calls=[],old={fish:{},prey:{},hit:0,tempo:1,caught:2}
 old.group={members:[old.prey]}
 old.fish.hunt=old.prey.chase=old
 const context={
  wing:{},scene:{visible:false},watch:null,upper:{deck:null},reefWorld:{},
  offset:0,s:0,floorY:()=>0,eye:1.58,pilots:[],
  liveHunts:[old],nextHunt:9,huntIndex:0,whiteShark:1,hammer:2,blacktip:3,mega:4,
  sin:Math.sin,beginHunt:(model,t)=>calls.push([model,t])
 }
 const tick=runInNewContext(source.slice(source.indexOf('function retireHunts('),
  source.indexOf('function clearHunts('))+'\nadvanceReef',context)
 tick(19)
 assert.equal(old.fish.hunt,null)
 assert.equal(old.prey.chase,null)
 assert.equal(old.prey.eaten,true)
 assert.equal(old.group.hasCatch,true)
 context.restoreSchool(old.group)
 assert.equal(old.prey.eaten,false)
 assert.equal(old.group.hasCatch,false)
 // Unaffected schools should not even need a walk over their members.
 context.restoreSchool({hasCatch:false,get members(){throw Error('unnecessary scan')}})
 assert.ok(context.nextHunt>=34&&context.nextHunt<=39)
 context.scene.visible=true
 tick(19.1)
 assert.equal(calls.length,0)
 tick(40)
 assert.deepEqual(calls,[[1,40]])
 context.scene.visible=false
 context.wing=null
 tick(62)
 assert.deepEqual(calls,[[1,40],[1,62]])
})

test('the rigid head and flexible spine retain their poses with four fewer route calls',()=>{
 const routes=largeRoutes()
 for(const [kind,length,route] of [
  ['cetacean',28.4,routes.blue],['mega',16,routes.mega],
  ['white',4.64,sharkRoute(-4.63,4.64,1,-.202,0,.9,true)]
 ]){
  const short=new CoursePose(length,kind),full=new CoursePose(length,kind)
  // Restore the old stencil for a direct comparison, including a strike
  // with an accelerated clock and a seek backwards through the turn.
  full.samples=Array.from({length:9},()=>new Vector3())
  const a=new Object3D(),b=new Object3D()
  let calls=0
  const sample=t=>{calls++;return route(t)}
  for(const t of [0,4.713,18.27,96.49,4.713]){
   const args=[t,.03,t+1.94,.74,2.26]
   calls=0
   short.update(a,sample,...args)
   assert.equal(calls,16)
   calls=0
   full.update(b,sample,...args)
   assert.equal(calls,20)
   assert.deepEqual(a.quaternion.toArray(),b.quaternion.toArray())
   assert.deepEqual(short.motion,full.motion)
   assert.deepEqual(short.axes,full.axes)
   assert.deepEqual(short.points,full.points)
   const lip=new Vector3(.49,-.031,.02)
   assert.deepEqual(short.deform(lip.clone()),full.deform(lip))
  }
 }
})

function move(t,o,i){
 o.position.set(t+i,1.7+.41*Math.sin(t+i),-2.4+Math.cos(t-i))
 o.rotation.set(.13*i,t+i,.35*Math.sin(t),'YZX')
}

for(const lengths of [[1.949],[2.526,1.653,.837]]){
 test(lengths.length+' animal batch keeps world poses and updates only follower matrices',()=>{
  const context={group:new Group(),residents:[],motion:[]}
  const geometry=new BoxGeometry(),reach=memberReach(geometry)
  const finDrive={value:new Float32Array(lengths.length)}
  const material=new ShaderMaterial({uniforms:{finDrive}})
  const seconds={value:0},height={value:0},clock={offset:.76}
  const {batch}=instanceColony(context,'test',lengths,geometry,material,move,seconds,height,clock)
  const ref=new Object3D(),local=new Matrix4(),identity=new Matrix4()
  const writes=[],write=batch.setMatrixAt.bind(batch)
  batch.setMatrixAt=(i,m)=>{writes.push(i);write(i,m)}
  for(const t of [0,.03,.03,19.75,.28]){
   const version=batch.instanceMatrix.version
   writes.length=0
   context.motion[0](t)
   assert.deepEqual(writes,lengths.slice(1).map((_,i)=>i+1))
   assert.equal(batch.instanceMatrix.version-version,lengths.length>1?1:0)
   assert.equal(seconds.value,t+clock.offset)
   assert.equal(height.value,batch.position.y)
   let radius=0
   for(const [i,length] of lengths.entries()){
    move(t+clock.offset,ref,i)
    ref.scale.setScalar(length)
    ref.updateMatrix()
    batch.getMatrixAt(i,local)
    if(!i)assert.deepEqual(local,identity)
    const world=local.premultiply(batch.matrix)
    assert.ok(world.elements.every((x,j)=>Math.abs(x-ref.matrix.elements[j])<1e-6))
    radius=Math.max(radius,batch.position.distanceTo(ref.position)+reach*length)
    assert.equal(context.residents[i].o.userData.tailTime,t+clock.offset)
    assert.ok(finDrive.value[i]>0)
   }
   assert.equal(batch.boundingSphere.radius,radius/lengths[0])
  }
 })
}
