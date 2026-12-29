import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {buildAnnex} from '../src/annex.js'
import {centre,extension,stops} from '../src/annex-route.js'
import {rayPath} from '../src/ray-camera.js'

// Use the real shared reef, aquarium transforms and residents. The
// tunnel models and placard canvas are all the test has to substitute.
function building(){
 const grid=(n,m,sample)=>{
  const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
  for(let i=0;i<p.count;i++)p.setXYZ(i,...sample(i%(n+1)/n,Math.floor(i/(n+1))/m))
  return g
 }
 const material=(_,__,options,uniforms={})=>new T.ShaderMaterial({...options,uniforms})
 const model=()=>[new T.BoxGeometry(1,.21,.23),material()]
 const original=globalThis.document
 globalThis.document={createElement:()=>({getContext:()=>({fillText(){},fillRect(){}})})}
 try{
  return buildAnnex({grid,material,school:Array.from({length:6},model),
   turtle:model(),anemone:model(),ray:model(),clown:model(),blacktip:model(),mosa:model()})
 }finally{
  if(original===undefined)delete globalThis.document
  else globalThis.document=original
 }
}

const annex=building(),{root,residents}=annex
const tanks=annex.decks.get(2),floor=tanks[0].group
const all=residents.filter(r=>r.o.parent===floor)
const scenery=floor.children.filter(o=>!all.some(r=>r.o===o))
const bed=scenery.find(o=>o.material.uniforms.discs)
const coral=scenery.find(o=>o!==bed)
const reef=coral.geometry
const camera=new T.PerspectiveCamera(60,1,.035,90),frustum=new T.Frustum()
const point=(x,d,y=1.58)=>new T.Vector3(x,y,-d).applyMatrix4(root.matrixWorld)
function draw(t,eye,target,aspect=16/9,edge=0){
 camera.position.copy(eye)
 camera.lookAt(target)
 camera.aspect=aspect
 camera.fov=aspect<1?78:60
 camera.updateProjectionMatrix()
 camera.rotateY(Math.atan(edge*aspect*Math.tan(camera.fov*Math.PI/360)))
 camera.updateMatrixWorld()
 frustum.setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 assert.ok(frustum.containsPoint(target))
 annex.prepare(camera,frustum,t)
 assert.ok(floor.visible&&annex.visibleRooms&(1<<2))
}
function balcony(t,id='lagoon-hall',aspect){
 const [x,d,,,,lift]=stops[id]
 draw(t,point(x,d,1.58+(lift||0)),point(0,extension+25,1.65),aspect)
}
const deck=key=>tanks.find(tank=>tank.key===key)
const visible=()=>all.filter(r=>r.o.visible)
const pose=fish=>fish.map(({o})=>[...o.position,...o.quaternion,o.userData.drive])

test('a first look into the lagoon has current rays and shadows without drawing the island',()=>{
 for(const id of ['lagoon-hall','eagle-ray'])for(const aspect of [.44,16/9,3.72]){
  const t=47.15+aspect
  balcony(t,id,aspect)
  assert.ok(bed.visible&&!coral.visible)
  assert.equal(reef.drawRange.count,0)
  assert.equal(visible().length,11)
  for(const {o,lagoonIndex:i} of all.filter(r=>r.lagoonIndex!=null)){
   const p=new T.Vector3(),yaw=rayPath(t,i,p)
   assert.ok(o.visible&&o.position.equals(p))
   const disc=bed.material.uniforms.discs.value[i]
   assert.deepEqual([disc.x,disc.y,disc.z],[p.x,p.z,yaw])
  }
 }
})

test('the two side views and central aisle select the correct ranges in the same reef mesh',()=>{
 const eye=point(...stops.gallery.slice(0,2))
 draw(3,eye,point(0,centre),.44)
 assert.ok(coral.visible&&bed.visible)
 const prefix=reef.drawRange.count
 assert.ok(prefix>0&&prefix<reef.index.count)
 assert.equal(reef.drawRange.start,0)
 draw(4,point(4.37,extension+12.9),point(9,extension+12.9))
 assert.ok(coral.visible&&!bed.visible)
 assert.deepEqual(reef.drawRange,{start:prefix,count:Infinity})
 assert.ok(visible().length===21&&visible().every(r=>r.o.position.x>7.55))
 draw(5,point(-4.48,extension+11.88),point(-9,extension+11.88))
 assert.ok(!coral.visible&&!bed.visible)
 assert.ok(visible().length===21&&visible().every(r=>r.model==='moon-jelly'))
 draw(6,eye,point(0,centre),3.72)
 assert.ok(coral.visible&&bed.visible)
 assert.deepEqual(reef.drawRange,{start:0,count:Infinity})
 assert.equal(visible().length,all.length)
})

test('a grazing view retains both near and far edges of each pane on phones and wide screens',()=>{
 for(const aspect of [.44,16/9,3.72])for(const edge of [-.99,.99])for(const s of [-1,1]){
  const from=point(s*3.62,extension+18.26)
  draw(7,from,point(2.59*s,centre),aspect,edge)
  assert.ok(coral.visible&&reef.drawRange.start===0)
  draw(8,from,point(-7.77*s,extension+20.94),aspect,edge)
  assert.ok(bed.visible&&all.filter(r=>r.lagoonIndex!=null).every(r=>r.o.visible))
 }
})

test('hidden residents do no pose work, then return at the same time on a pause or backwards seek',()=>{
 const t=2.27
 draw(t,point(0,stops.gallery[1]),point(0,centre),3.72)
 const original=pose(all)
 const rays=all.filter(r=>r.lagoonIndex!=null)
 const start=pose(rays)
 const ids=all.map(r=>r.o.id)
 deck('gallery').advance(36)
 const island=visible()
 assert.equal(island.length,19)
 const after=pose(island)
 const fixed=pose(rays)
 assert.deepEqual(fixed,start)
 balcony(69)
 assert.deepEqual(pose(island),after)
 assert.notDeepEqual(pose(rays),fixed)
 const lagoon=visible(),moving=pose(lagoon)
 deck('jelly-hall').advance(109)
 assert.deepEqual(pose(island),after)
 assert.deepEqual(pose(lagoon),moving)
 for(let i=0;i<2;i++){
  draw(t,point(0,stops.gallery[1]),point(0,centre),3.72)
  assert.deepEqual(visible().map(r=>r.o.id),ids)
  assert.deepEqual(pose(all),original)
 }
})
