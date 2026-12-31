import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {buildAnnex} from '../src/annex.js'
import {macroPoint,caseX,caseY,caseD} from '../src/macro-reef.js'
import {extension,stops,walkways,heading} from '../src/annex-route.js'
import {Overlook,tankAt} from '../src/overlook.js'
import {bloom,bloomAnimals} from '../src/bloom-route.js'
import {spiral,spiralAnimals} from '../src/spiral-route.js'
import {divePeriod,splashAt} from '../src/penguins.js'
import {diveCue,diveAt} from '../src/penguin-path.js'
import {breathPeriod} from '../src/seal-time.js'
import {gulpAt,riverCenter,riverPass,riverPeriod,riverBreaths,silverAge,silverLip} from '../src/pirarucu.js'
import {shoalCenter,discusCenter} from '../src/river-shoal.js'
import {brookViews,stream} from '../src/meadow-route.js'
import {fishLOD} from '../src/mesh-lod.js'
import {birdPose} from '../src/brook-birds.js'
import {shower,strikes} from '../src/brook-weather.js'
import {east} from '../src/east-route.js'
import {eastPose,feeding,tide,lengths} from '../src/east-tank.js'
import {mealPeriod} from '../src/pond-motion.js'
import {mudflat,sandbar} from '../src/intertidal.js'
import {gardenBed} from '../src/pond-garden.js'
import {bedHeight} from '../src/east-land.js'

// Build the real walls, glazing, habitats and birds. Only placard printing,
// GPU materials and the existing open-ocean animal models need stand-ins.
function galleries(){
 const grid=(n,m,fn)=>{
  const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
  for(let i=0;i<p.count;i++)p.setXYZ(i,...fn(i%(n+1)/n,Math.floor(i/(n+1))/m))
  return g
 }
 const material=(body,deform,opts,uniforms={},decl='',vertexDecl='')=>new T.ShaderMaterial({
  side:T.DoubleSide,...opts,uniforms,fragmentShader:decl+body,vertexShader:vertexDecl+deform
 })
 const model=()=>[new T.BoxGeometry(1,.25,.25),material()]
 const original=globalThis.document
 globalThis.document={createElement:()=>({getContext:()=>({fillText(){},fillRect(){}})})}
 try{
  return buildAnnex({grid,material,school:Array.from({length:6},model),
   clown:model(),anemone:model(),ray:model(),blacktip:model(),mosa:model(),turtle:model()})
 }finally{
  if(original===undefined)delete globalThis.document
  else globalThis.document=original
 }
}

const {root,prepare,residents,targets,diveClock,decks,riverLife,pondLife}=galleries()

test('upper lens selects the same habitat from each gallery and close-up',()=>{
 assert.deepEqual([...decks.keys()].sort((a,b)=>a-b),[2,3,4,5,7,8,9,10,11,12,13,14,16,17,19])
 const all=[...decks.values()].flat()
 assert.equal(all.length,26)
 for(const [id,key] of Object.entries({
  gallery:'gallery',kelp:'kelp','crab-feed':'trench','seal-close':'5',amazon:'7',penguins:'4',
  'eagle-ray':'lagoon-hall','moon-jelly':'jelly-hall','reef-hall':'reef-hall',seahorses:'seahorse',
  'sponge-reef':'nudibranch','eel-garden':'garden-eel',cuttlefish:'cuttlefish',
  'seahorse-strike':'seahorse','cuttle-strike':'cuttlefish',
  'spotted-jelly':'spotted-pool','flower-hat':'flower-pool','comb-jelly':'comb-pool',
  nautilus:'nautilus-pool',ammonite:'ammonite-pool',kingfisher:'12',dugong:'11',otters:'8',
  mangrove:'13',islet:'14',cretaceous:'16',aurora:'17','koi-pond':'19'
 })){
  const [x,d,a]=stops[id]
  const [room,selected]=tankAt({x,d,view:id},heading+a)
  assert.equal(selected||String(room),key,id)
  assert.ok(decks.get(room).some(o=>o.key===key),id)
 }
})
test('overhead camera stays inside translated and rotated tanks and restores the frame',()=>{
 const lens=new Overlook()
 for(const tanks of decks.values()){
  lens.select(tanks)
  for(const tank of tanks){
   assert.equal(lens.deck,tank)
   for(const aspect of [.46,1,1.78,2.39]){
    lens.reset()
    const cam=lens.frame(aspect)
    const center=tank.group.worldToLocal(cam.position.clone())
    assert.ok(center.distanceTo(new T.Vector3(tank.x,tank.top,tank.z))<1e-6)
    assert.ok(cam.getWorldDirection(new T.Vector3()).y<-.99999)
    lens.magnify(4)
    lens.pan(23,-13)
    lens.frame(aspect)
    for(const a of [-1,1])for(const b of [-1,1]){
     const p=tank.group.worldToLocal(new T.Vector3(a,b,0).unproject(cam))
     assert.ok(Math.abs(p.x-tank.x)<=tank.width*.5+.00001)
     assert.ok(Math.abs(p.z-tank.z)<=tank.depth*.5+.00001)
    }
    const state=lens.snapshot(),p=cam.position.clone()
    lens.reset()
    lens.restore(state)
    assert.ok(lens.frame(aspect).position.distanceTo(p)<1e-6)
   }
   lens.next()
  }
  assert.equal(lens.deck,tanks[0])
 }
})
test('the overhead window stays on the sand at the edges of every east exhibit',()=>{
 const lens=new Overlook()
 for(const area of east){
  lens.select(decks.get(area.room))
  const {group}=lens.deck
  for(const aspect of [.46,1,1.78,2.49]){
   lens.reset()
   for(const sign of [0,-1,1]){
    lens.pan(sign*42,sign*42)
    const cam=lens.frame(aspect)
    for(const x of [-1,1])for(const y of [-1,1]){
     const p=group.worldToLocal(new T.Vector3(x,y,0).unproject(cam))
     assert.ok(Math.abs(p.x)<area.span/2-.22&&p.z<0&&p.z> -area.depth+.14)
    }
   }
  }
 }
})
test('tilted cameras clip the same lid even in a seven pixel pick and restore the saved angle',()=>{
 const lens=new Overlook()
 for(const tanks of decks.values())for(const tank of tanks){
  lens.select(tanks,tank.key)
  for(const aspect of [.46,1.78])for(const pitch of [10,20,30,45,75,89,90]){
   lens.tilt=pitch
   const cam=lens.frame(aspect)
   assert.ok(Math.abs(cam.getWorldDirection(new T.Vector3()).y+Math.sin(pitch*Math.PI/180))<1e-6)
   const midpoint=new T.Vector3(tank.x,(tank.bottom+tank.top-cam.near)/2,tank.z)
   const centre=tank.group.localToWorld(midpoint).project(cam)
   assert.ok(Math.hypot(centre.x,centre.y)<1e-6,tank.key+' at '+pitch)
   const pick=cam.clone()
   pick.setViewOffset(1200,720,393,649,7,7)
   lens.clipLid(pick)
   for(const a of [-1,1])for(const b of [-1,1]){
    const p=new T.Vector3(tank.x+a*tank.width*.4,tank.top,tank.z+b*tank.depth*.4)
    tank.group.localToWorld(p)
    assert.ok(p.clone().project(cam).z<-1)
    p.y-=cam.near+.05
    const depth=p.clone().project(cam).z
    assert.ok(depth>-1&&depth<1)
    assert.ok(Math.abs(p.clone().project(pick).z-depth)<1e-6)
    assert.ok(p.clone().project(cam).unproject(cam).distanceTo(p)<1e-6)
   }
   lens.magnify(2)
   lens.pan(.2,-.12)
   const eye=lens.frame(aspect).position.clone(),state=lens.snapshot()
   lens.reset()
   lens.tilt=null
   lens.restore(state)
   assert.equal(lens.tilt,pitch)
   assert.ok(lens.frame(aspect).position.distanceTo(eye)<1e-6)
   delete state.elevation
   lens.restore(state)
   assert.equal(lens.elevation,90)
   assert.equal(lens.tilt,null)
   lens.reset()
  }
 }
 lens.sky?.removeFromParent()
})
test('moving to the ceiling preserves the same screen-right direction and leaves the slider active',()=>{
 const lens=new Overlook()
 for(const tanks of decks.values())for(const tank of tanks){
  lens.select(tanks,tank.key)
  lens.tilt=30
  const right=new T.Vector3().setFromMatrixColumn(lens.frame(.46).matrixWorld,0)
  for(const angle of [10,20,45,89,90,89,30,10]){
   lens.tilt=angle
   const cam=lens.frame(.46)
   assert.ok(new T.Vector3().setFromMatrixColumn(cam.matrixWorld,0).distanceTo(right)<1e-6)
   assert.equal(lens.snapshot().elevation,angle)
  }
 }
 lens.sky?.removeFromParent()
})
test('shallow tunnel angles keep the camera close enough for local shoals to remain visible',()=>{
 const lens=new Overlook()
 lens.select([{room:1,key:'ring',group:new T.Group(),x:0,z:0,top:8.84,width:38,depth:35}])
 for(const tilt of [30,20,10]){
  lens.tilt=tilt
  const cam=lens.frame(16/9)
  assert.ok(cam.position.length()<14)
  const centre=new T.Vector3(0,4.25,0).project(cam)
  assert.ok(Math.abs(centre.y)<1e-6)
 }
})
test('silver schools share one finite, articulated background mesh',()=>{
 const school=decks.get(16)[0].group.getObjectByName('Cretaceous silver shoals')
 assert.equal(school.count,48)
 assert.ok(school.isInstancedMesh)
 const g=school.geometry
 for(const name of ['position','normal','uv','tint'])assert.ok(g.attributes[name].array.every(Number.isFinite),name)
 assert.ok(g.index.count/3<1500)
})
const point=(x,y,d)=>root.localToWorld(new T.Vector3(x,y,-d))
const eye={position:point(stops.kelp[0],1.58,stops.kelp[1])}
const frame=(t,visible=true)=>prepare(eye,{intersectsBox:()=>visible},t)
frame(0)
root.updateMatrixWorld()
// Amazon residents share an instanced mesh, with one pose per fish.
const animals=new Set(residents.map(r=>r.batch??r.o))
const structure=[]
root.traverse(o=>{
 if(!o.isMesh||animals.has(o))return
 o.geometry.computeBoundingBox()
 structure.push(o)
})
function cast(x,y,d,axis,far){
 const dir=new T.Vector3(...axis).transformDirection(root.matrixWorld)
 return new T.Raycaster(point(x,y,d),dir,0,far).intersectObjects(structure,false)[0]
}

test('coastal scenery fits the terrain batches with intact material tags and no exposed tips through the roof',()=>{
 for(const [room,name,limit,types] of [[13,'Mangrove creek',97000,[3,9]],
  [14,'Coral island shore',88000,[2,9,10]],[16,'Chalk canyon',97000,[8,11,12]],
  [17,'Arctic fjord',42000,[6,13,14]]]){
  const land=decks.get(room)[0].group.getObjectByName(name)
  const g=land.geometry,{position:p,uv}=g.attributes
  const maxHeight=east.find(a=>a.room===room).height
  const tags=new Set()
  assert.ok(g.index.count/3<limit,name+' has '+g.index.count/3+' triangles')
  for(let i=0;i<p.count;i++){
   const tag=Math.floor(uv.getX(i)+.1)
   tags.add(tag)
   assert.ok(p.getY(i)<maxHeight,name+' roof: '+p.getY(i))
   if(tag===14)assert.ok(Math.abs(p.getX(i))>4.26||p.getZ(i)< -5.39,'drift envelope outside the turn')
  }
  for(const tag of types)assert.ok(tags.has(tag))
  const type=i=>uv.getX(g.index.getX(i))
  for(let i=0;i<g.index.count;i+=3){
   assert.ok(type(i)===type(i+1)&&type(i+1)===type(i+2))
  }
 }
})

test('low tide exposes the feeding platforms and the new beach leaves both crab and turtle circuits open',()=>{
 assert.ok(sandbar(.38,-8.26,.253)<1)
 for(const x of [-5,5])assert.ok(sandbar(x,-7.43,.253)>2.3)
 const o=new T.Object3D()
 for(const id of ['fiddler','mudskipper','rockskipper','hermit','island-turtle','lagoon-ray','reef-pup']){
  for(let j=0;j<lengths[id].length;j++)for(let frame=0;frame<480;frame++){
   eastPose(id,frame/10,o,j)
   const {x,y,z}=o.position
   if(['fiddler','mudskipper','rockskipper'].includes(id)){
    const ground=x>0?mudflat(x-2.86,z+2.36):mudflat(x+3.4,z+2.89)
    assert.ok(Math.abs(ground-1.782)<.008,id+' leaves mudflat at '+x+','+z)
    assert.ok(ground>tide(0)&&ground<tide(32))
   }else{
    const floor=bedHeight(x,z)
    assert.equal(sandbar(x,z,floor),floor)
    assert.ok(floor<y)
   }
  }
 }
})

test('the chalk arch has an open span behind the large swimmers and below the silver shoals',()=>{
 const land=decks.get(16)[0].group.getObjectByName('Chalk canyon')
 const {position:p,uv}=land.geometry.attributes
 let crown=0
 for(let i=0;i<p.count;i++){
  if(p.getZ(i)< -12.35&&Math.abs(p.getX(i))<10.15)assert.ok(p.getY(i)<3.91)
  if(uv.getX(i)!==8||Math.abs(p.getX(i)+5.28)>.76||p.getZ(i)> -12.59)continue
  assert.ok(p.getY(i)>1.62&&p.getY(i)<3.91)
  crown=Math.max(crown,p.getY(i))
 }
 assert.ok(crown>3.2)
})

test('the pond garden shares one terrain draw, with clear water under the footbridge',()=>{
 const garden=decks.get(19)[0].group.getObjectByName('Golden pond garden')
 const g=garden.geometry
 assert.ok(g.index.count/3<84000)
 const {position,uv,normal,tint}=g.attributes
 const tags=new Set()
 let low=Infinity,high=-Infinity
 for(let i=0;i<position.count;i++){
  const type=uv.getX(i)
  tags.add(type)
  const h=position.getY(i)
  if(type===16){low=Math.min(low,h);high=Math.max(high,h)}
  assert.ok(Number.isFinite(h+position.getX(i)+position.getZ(i)+normal.getX(i)+tint.getY(i)))
  if(type===12)assert.ok(h<5.43,'cherry blossom clips the roof')
 }
 for(const tag of [7,9,10,12,13,14,15,16])assert.ok(tags.has(tag))
 assert.ok(low<1.821&&high>2.74,'cascade should reach the water')
 const at=(x,z)=>gardenBed(x,z,bedHeight(x,z))
 for(const x of [-3.13,3.13])assert.ok(Math.abs(at(x,-6.52)-2.04)<.06)
 for(let z=-7.1;z<=-4.6;z+=.1)assert.ok(at(0,z)<1.7)
})

test('the banks leave room for the full koi and goldfish circuits and the turtle tracks',()=>{
 const o=new T.Object3D()
 for(const id of ['koi','goldfish','softshell']){
  for(let j=0;j<(id==='softshell'?2:10);j++)for(let frame=0;frame<3*mealPeriod*10;frame++){
   eastPose(id,frame/10,o,j)
   const {x,y,z}=o.position
   const bed=bedHeight(x,z)
   if(id==='softshell')assert.equal(gardenBed(x,z,bed),bed)
   else assert.ok(gardenBed(x,z,bed)<y-.19)
  }
 }
})

test('pond fish keep an exact pigment selector across every triangle',()=>{
 for(const id of ['koi','goldfish']){
  const {batch}=targets.get(id).info
  assert.equal(batch.count,10)
  assert.match(batch.material.vertexShader,/individual\s*=\s*float\(gl_InstanceID\)/)
  for(const shader of [batch.material.vertexShader,batch.material.fragmentShader])
   assert.match(shader,/\bflat\s+varying\s+float\s+individual\s*;/)
 }
})

test('the two island rays ease their own wing stroke and steer their tails independently',()=>{
 const {finDrive,rayBend}=targets.get('lagoon-ray').info.batch.material.uniforms
 const initial=eye.position.clone(),[x,d]=stops.islet
 try{
  eye.position.copy(point(x,1.58,d))
  const range=lengths['lagoon-ray'].map(()=>({min:1,max:0,turn:0}))
  let separated=false
  for(let n=0;n<360;n++){
   frame(n/15)
   for(const [i,r] of range.entries()){
    const drive=finDrive.value[i],bend=rayBend.value[i]
    assert.ok(drive>=.119&&drive<=1&&Math.abs(bend)<=1)
    r.min=Math.min(r.min,drive)
    r.max=Math.max(r.max,drive)
    r.turn=Math.max(r.turn,Math.abs(bend))
   }
   if(Math.abs(rayBend.value[0]-rayBend.value[1])>.46)separated=true
  }
  assert.ok(range.every(r=>r.min<.38&&r.max>.94&&r.turn>.56))
  assert.ok(separated)
 }finally{eye.position.copy(initial);frame(0)}
})

test('pelagic exhibits use the east exhibit clock and independent selection',()=>{
 const {info:turtle}=targets.get('island-turtle')
 for(const id of ['island-turtle','mosa-pass','reef-pup']){
  const {info:{batch}}=targets.get(id)
  const {defines,uniforms}=batch.material
  assert.equal(defines.EXHIBIT_SCHOOL,1)
  assert.equal(uniforms.exhibitTime,uniforms.brookTime)
  if(id!=='island-turtle')assert.notEqual(uniforms.pickKey,turtle.batch.material.uniforms.pickKey)
 }
})

test('the Cretaceous and Arctic closeups keep their anatomy in six indexed batches',()=>{
 const models=new Set()
 for(const {room,animals} of east.filter(a=>a.room===16||a.room===17)){
  for(const {id} of animals){
   const {info:{batch}}=targets.get(id)
   const {geometry}=batch
   const {position,uv}=geometry.attributes
   models.add(geometry)
   assert.ok(geometry.index&&position.count<65536,id)
   assert.equal(batch.count,id==='beluga'?2:1)
   const parts=new Map()
   for(let i=0;i<position.count;i++){
    const part=uv.getX(i)
    if(!parts.has(part))parts.set(part,new T.Box3())
    parts.get(part).expandByPoint(new T.Vector3().fromBufferAttribute(position,i))
   }
   const eyes=parts.get(21)
   assert.ok(eyes.min.z<0&&eyes.max.z>0,id)
   if(id==='mosa-pass'){
    assert.equal(geometry.userData.species,'cretaceous-mosasaur')
    assert.ok(parts.get(4).max.x>parts.get(5).max.x)
    assert.ok(parts.get(10).min.y<parts.get(11).max.y)
    assert.ok(parts.get(0).min.y<-.12)
    // The lining must reach the forward crowns on both sides of the
    // gape so the aquarium cannot show through the back of the mouth.
    const lining=parts.get(13)
    assert.ok(lining.max.x>.49&&lining.min.z<-.04&&lining.max.z>.04)
    assert.ok(parts.get(4).max.y>.068&&parts.get(1).min.x<.036)
   }
   if(id==='elasmo')assert.ok(eyes.min.x>.58&&parts.get(1).max.z>.36)
   if(id==='archelon')assert.ok(parts.get(5).min.y<-.02&&parts.get(3).max.y>.14)
   if(id==='narwhal')assert.ok(parts.get(5).max.z<0)
   if(id==='beluga')assert.ok(parts.get(2).max.z>.16&&parts.get(2).min.x<-.5)
   if(id==='walrus')assert.ok(parts.get(4).min.y<-.135&&parts.get(3).max.z>.13)
   assert.equal(targets.get(id).info.room,room)
  }
 }
 assert.equal(models.size,6)
})

test('close views keep anatomical features in the same instanced geometry',()=>{
 function extent(id,tag){
  const {geometry}=targets.get(id).info.batch
  const {position,uv}=geometry.attributes
  const bounds=new T.Box3(),p=new T.Vector3()
  for(let j=0;j<position.count;j++){
   if(uv.getX(j)===tag)bounds.expandByPoint(p.fromBufferAttribute(position,j))
  }
  assert.ok(!bounds.isEmpty(),id+' missing part '+tag)
  return bounds
 }
 // The tusk projects beyond the snout, and flukes span the caudal joint.
 assert.ok(extent('narwhal',5).max.x>.89)
 assert.ok(extent('beluga',2).min.z<-.15)
 assert.ok(extent('walrus',2).min.y<0)
 assert.ok(extent('walrus',3).max.x>.52)
 assert.ok(extent('elasmo',1).min.x>extent('elasmo',2).max.x)
 assert.ok(extent('archelon',1).max.z>.7)
 assert.ok(extent('softshell',1).min.y<-.1)
 assert.ok(extent('lagoon-ray',0).min.y<-.034)
 assert.ok(extent('hermit',9).max.y>.42)
 assert.ok(extent('goldfish',2).max.z>extent('koi',2).max.z+.1)
})

test('the five east tanks share one batch per species and keep hidden clocks still',()=>{
 const initial=eye.position.clone()
 try{
  for(const area of east){
   const [x,d]=stops[area.id]
   eye.position.copy(point(x,1.58,d))
   frame(15.2)
   const inhabitants=residents.filter(r=>r.room===area.room)
   assert.equal(new Set(inhabitants.map(r=>r.batch)).size,area.animals.length)
   for(const {id} of area.animals){
    const {info,aim}=targets.get(id)
    const group=inhabitants.filter(i=>i.model===id)
    assert.equal(info,group[0])
    assert.equal(info.batch.count,group.length)
    assert.ok(group.every(r=>r.batch===info.batch))
    assert.equal(info.batch.material.uniforms.brookTime.value,15.2)
    const focus=aim(15.2,new T.Vector3())
    assert.ok(Math.abs(focus.x-x)<area.span/2-.3&&focus.y>=.18&&focus.y<area.height-.23&&focus.z< -54)
    const changes=info.batch.instanceMatrix.version
    frame(15.3,false)
    assert.equal(info.batch.instanceMatrix.version,changes)
    frame(15.2)
   }
  }
 }finally{eye.position.copy(initial);frame(0)}
})

test('the archer surfaces with the moving tide and carp approach food without colliding',()=>{
 const fish=new T.Object3D(),carp=residents.filter(i=>i.model==='koi').map(()=>new T.Object3D())
 assert.equal(carp.length,10)
 for(let i=0;i<4;i++){
  const t=i*16+3.87
  eastPose('archer',t,fish)
  const mouth=new T.Vector3(.49,.042,0).multiplyScalar(.491).applyQuaternion(fish.quaternion).add(fish.position)
  assert.ok(Math.abs(mouth.y-tide(t))<.025)
 }
 for(let frame=0;frame<mealPeriod*60*3;frame++){
  const t=frame/60
  carp.forEach((o,j)=>{
   eastPose('koi',t,o,j)
   if(feeding(t)===1){
    assert.ok(o.position.y>1.55)
    assert.ok(Math.hypot(o.position.x,o.position.z+2.604)<1.85)
   }
   for(let i=0;i<j;i++)assert.ok(o.position.distanceTo(carp[i].position)>.468)
  })
 }
})

test('both doorways have continuous floor and roof, with no wall or glass across the path',()=>{
 const [start,mid]=stops['kelp-entry']
 for(const d of [walkways.near,mid,walkways.far]){
  for(const h of [.36,1.58,2.1]){
   const end=cast(start,h,d,[1,0,0],35)
   assert.ok(end?.object.material.transparent,'first obstruction should be the penguin glass')
   assert.ok(start+end.distance>walkways.glass&&start+end.distance<walkways.glass+1)
  }
 }
 for(let x=start;x<walkways.glass;x+=.45){
  const floor=cast(x,1.58,mid,[0,-1,0],1.62)
  assert.ok(Math.abs(floor?.distance-1.58)<.002,'floor at x='+x)
  const roof=cast(x,1.58,mid,[0,1,0],6)
  assert.ok(roof?.distance>.6,'roof at x='+x)
 }
 const pane=cast(stops.kelp[0],1.58,walkways.back,[0,0,-1],1)
 assert.ok(pane?.object.material.transparent,'the forest ends at a real pane')
})

test('the Japanese spider crab tank faces the kelp forest across uninterrupted glazing',()=>{
 const d=extension+17.35
 for(const x of [walkways.kelp,16.22,walkways.kelpEnd]){
  for(const y of [.29,1.58,4.31]){
   const pane=cast(x,y,d,[0,0,1],5)
   assert.ok(pane?.object.material.transparent)
   assert.ok(Math.abs(pane.distance-4)<.001)
  }
 }
 const outer=cast(16.22,1.58,extension+4,[0,0,-1],3)
 assert.ok(outer&&!outer.object.material.transparent&&outer.distance<2.4)
})

test('the panoramic polar room remains enclosed and glazed to both ends',()=>{
 for(const d of [walkways.polarFront,walkways.polarBack]){
  for(const x of [walkways.penguins,26.5,walkways.glass]){
   const roof=cast(x,1.58,d,[0,1,0],6),floor=cast(x,1.58,d,[0,-1,0],1.62)
   assert.ok(roof?.distance>5.3)
   assert.ok(Math.abs(floor?.distance-1.58)<.002)
   for(const y of [.36,1.58,6.39]){
    const pane=cast(x,y,d,[1,0,0],7)
    assert.ok(pane?.object.material.transparent)
    assert.ok(Math.abs(x+pane.distance-30.25)<.001)
   }
  }
 }
})

test('habitat animals move continuously inside their tanks and recover after culling',()=>{
 const kelp=new T.Box3(new T.Vector3(11.75,0,-31.6),new T.Vector3(20.7,5.86,-24.45))
 const trench=new T.Box3(new T.Vector3(11.76,0,-13.31),new T.Vector3(20.68,4.57,-6.55))
 const polar=new T.Box3(new T.Vector3(30.25,0,-28.95),new T.Vector3(41.25,7.15,-8.95))
 const live=residents.filter(r=>r.room===3||r.room===4)
 // Both cases in the east wall use their own local coordinates.
 const cases=['cuttlefish','garden-eel'].map(()=>new T.Box3(new T.Vector3(-1.25,0,-1.07),new T.Vector3(1.25,1.2,0)))
 const tanks=live.map(({o,room,model})=>model==='cuttlefish'?cases[0]:model==='garden-eel'?cases[1]:
  room===4?polar:o.position.z< -18?kelp:trench)
 assert.equal(new Set(tanks).size,5)
 assert.equal(live.filter(r=>r.model==='garden-eel').length,16)
 assert.equal(live.filter(r=>r.model==='cuttlefish').length,1)
 assert.ok(live.some((r,i)=>r.model==='spider-crab'&&tanks[i]===trench))
 assert.ok(live.some(r=>r.model==='penguin'))
 frame(0,false)
 for(const {o} of live)assert.equal(o.parent.visible,false)
 frame(0)
 const last=live.map(({o})=>o.position.clone()),facing=live.map(({o})=>o.quaternion.clone())
 const animated=new Set()
 for(let tick=1;tick<=divePeriod*30+1;tick++){
  frame(tick/30)
  live.forEach(({o,room,model},i)=>{
   assert.ok(o.parent.visible&&tanks[i].containsPoint(o.position))
   assert.ok(Math.abs(o.quaternion.length()-1)<1e-6)
   if(room===4){
    const {birdPose,bodyPose}=o.material.uniforms
    assert.ok(Number.isFinite(birdPose.value.lengthSq()+bodyPose.value.lengthSq()))
    assert.equal(bodyPose.value.x,o.position.y)
   }
   const step=last[i].distanceTo(o.position)
   assert.ok(step<.2,'jump in room '+room+' at frame '+tick)
   // Birds resting on the rocks turn in place.
   if(step>.0001||o.quaternion.angleTo(facing[i])>.01)animated.add(o)
   last[i].copy(o.position)
  })
 }
 assert.equal(animated.size,live.length)
})

test('a single penguin crosses the pool surface on cue and returns to its ledge',()=>{
 const birds=residents.filter(r=>r.model==='penguin').map(r=>r.o)
 const water=cast(32.2,4,extension+18.95,[0,-1,0],4)
 assert.ok(water?.object.material.transparent)
 const level=4-water.distance
 frame(0)
 const ledge=birds.filter(o=>o.position.y>level)
 assert.ok(ledge.length&&ledge.length<birds.length)
 frame(splashAt)
 const diving=ledge.filter(o=>Math.abs(o.position.y-level)<.03)
 assert.equal(diving.length,1)
 const [diver]=diving
 frame(splashAt+.8)
 assert.ok(diver.position.y<level-.5)
 frame(divePeriod)
 assert.ok(diver.position.y>level+.3)
})

test('the gentoo looks toward the pool and braces before folding both wings for entry',()=>{
 const {birdPose,bodyPose,birdCycle}=residents.find(r=>r.featuredDiver).o.material.uniforms
 for(const off of [0,16,112]){
  frame(off+2.2)
  assert.ok(birdPose.value.z>.37)
  frame(off+3.62)
  assert.ok(Math.abs(birdPose.value.z)<.07&&bodyPose.value.z<-.13)
  frame(off+3.95)
  assert.ok(birdPose.value.y>.26)
  frame(off+4.5)
  assert.ok(birdPose.value.y<-.19)
  assert.equal(birdCycle.value.y,0)
 }
 frame(0)
})

test('diving camera cues just the diver, surface rings and spray without advancing the colony',()=>{
 const featured=residents.find(r=>r.featuredDiver).o
 const others=residents.filter(r=>r.room===4&&r.o!==featured)
 const water=cast(32.2,4,extension+18.95,[0,-1,0],4).object
 const spray=structure.find(o=>o.material.uniforms?.wakeTime&&o!==water)
 assert.equal(spray.material.uniforms.wakeTime,water.material.uniforms.wakeTime)
 const now=156.2
 try{
  frame(now)
  const base=others.map(({o})=>o.position.clone())
  const start=diveCue(now,true,false)
  assert.equal(start,2)
  diveClock.offset=start-now
  frame(now)
  assert.ok(!spray.visible)
  assert.ok(others.every(({o},i)=>base[i].equals(o.position)))
  for(const age of [splashAt+.03,4.97,8,12.49,14.5]){
   frame(now+age-start)
   const p=diveAt(age)
   assert.ok(Math.abs(featured.material.uniforms.birdCycle.value.x-age-.851*113)<1e-8)
   assert.ok(featured.position.distanceTo(new T.Vector3(p.x,p.y,p.z))<1e-8)
   assert.ok(Math.abs(water.material.uniforms.wakeTime.value-age)<1e-8)
   assert.equal(spray.visible,age<14)
  }
  for(const at of [2,3.97,4.63,5.6])assert.ok(Math.abs(diveCue(at+48,true,false)-at)<1e-8)
  const freeze=diveAt(diveCue(11,false,true))
  assert.ok(freeze.y>2.5&&freeze.swim>.6)
 }finally{diveClock.offset=0;frame(0)}
})

test('penguin gallery opens onto an unobstructed lower passage and a full-width seal tank',()=>{
 for(const x of [25.93,26.825,27.72]){
  for(const y of [.34,1.58,2.45]){
   const pane=cast(x,y,extension+27.6,[0,0,-1],10)
   assert.ok(pane?.object.material.transparent)
   assert.ok(Math.abs(pane.distance-9.65)<.001)
  }
  for(let d=27.7;d<36.65;d+=.23){
   const floor=cast(x,1.58,extension+d,[0,-1,0],1.66)
   assert.ok(Math.abs(floor?.distance-1.58)<.001,'break in Arctic floor at '+d)
   assert.ok(cast(x,1.58,extension+d,[0,1,0],7)?.distance>1.01)
  }
 }
 for(const x of [22.35,28.76,35.12]){
  const pane=cast(x,1.58,extension+36.6,[0,0,-1],1)
  assert.ok(Math.abs(pane?.distance-.65)<.001)
 }
})
test('three ringed seals share a mesh, turn smoothly, surface and dive clear of the pane',()=>{
 const seals=residents.filter(r=>r.room===5)
 assert.equal(seals.length,3)
 assert.equal(new Set(seals.map(r=>r.o.geometry)).size,1)
 assert.equal(new Set(seals.map(r=>r.o.material.uniforms.sealPose)).size,3)
 const previous=eye.position
 eye.position=point(28,1.58,extension+34)
 frame(0)
 const last=seals.map(({o})=>o.position.clone()),facing=seals.map(({o})=>o.quaternion.clone())
 let breathing=0
 for(let i=1;i<=breathPeriod*90;i++){
  frame(i/30)
  seals.forEach(({o,length},j)=>{
   assert.ok(o.parent.visible)
   assert.ok(o.position.distanceTo(last[j])<.064)
   assert.ok(o.quaternion.angleTo(facing[j])<.108)
   last[j].copy(o.position);facing[j].copy(o.quaternion)
   const nose=new T.Vector3(.5*length,0,0).applyQuaternion(o.quaternion).add(o.position)
   const tail=new T.Vector3(-.5*length,0,0).applyQuaternion(o.quaternion).add(o.position)
   for(const p of [nose,tail])assert.ok(p.z< -37.31&&p.z> -43.13&&p.x>22.45&&p.x<35.07&&p.y>.24)
   if(nose.y>2.42){assert.equal(j,0);breathing++}
   for(let k=0;k<j;k++)assert.ok(o.position.distanceTo(seals[k].o.position)>1.08)
  })
 }
 assert.ok(breathing>120&&breathing<324)
 eye.position=previous
})
test('west aisle runs from the tropical lagoon to the full-width Amazon pane',()=>{
 for(const d of [walkways.near,stops.amazon[1],walkways.far]){
  for(const y of [.35,1.58,2.25]){
   const hit=cast(-4.55,y,d,[-1,0,0],15)
   assert.ok(hit?.object.material.transparent)
   assert.ok(Math.abs(hit.distance-13.25)<.002)
  }
  for(let x=-4.55;x>=walkways.riverGlass;x-=.42){
   const floor=cast(x,1.58,d,[0,-1,0],1.62)
   assert.ok(floor&&floor.distance<=1.581)
  }
 }
 for(const d of [walkways.riverFront,walkways.riverBack]){
  const hit=cast(-15.34,1.58,d,[-1,0,0],3)
  assert.ok(hit?.object.material.transparent&&Math.abs(hit.distance-2.46)<.002)
 }
 const jellies=residents.filter(r=>r.model==='moon-jelly')
 assert.equal(jellies.length,21)
 for(let i=0;i<600;i++){
  frame(i/8)
  for(const {o} of jellies)assert.ok(-o.position.z+.415*o.scale.x<17.17)
 }
})

test('changing to the overhead lens preserves a live silver arowana strike and ripple',()=>{
 // Seeking forwards and backwards must not advance the shared autonomous
 // residents used by the other motion tests.
 const {root,prepare,residents,decks,riverLife,riverClock}=galleries()
 const eye={position:root.localToWorld(new T.Vector3(stops.arowana[0],1.8,-stops.arowana[1]))}
 const frame=t=>prepare(eye,{intersectsBox:()=>true},t)
 const deck=decks.get(7)[0]
 const fish=residents.find(r=>r.model==='arowana'&&r.riverSlot===4).o
 const insect=deck.group.children.find(m=>m.material?.uniforms.stroke)
 const water=deck.group.children.find(m=>m.material?.uniforms.insectRing)
 const at=16.5-silverAge(16.5,4)
 riverClock.offset=at-63
 frame(60)
 insect.onAfterRender()
 frame(63)
 const position=fish.position.clone()
 const contact=silverLip(new T.Vector3(),at,4,riverLife)
 const ring=water.material.uniforms.insectRing.value
 assert.ok(insect.visible&&insect.position.distanceTo(contact)<1e-7)
 assert.ok(Math.abs(contact.y-2.48)<.004)
 assert.equal(insect.material.uniforms.stroke.value.z,0)
 const {riverPose,riverSpine,riverAxis}=fish.material.uniforms
 const axis=riverAxis.value[0].y
 const crown=position.y+riverPose.value.w*(riverSpine.value[0].y-.071*axis+.041*Math.sqrt(1-axis*axis)+.0178)
 assert.ok(crown<2.48&&riverPose.value.y>.89)
 deck.advance(63)
 assert.ok(insect.visible&&insect.position.distanceTo(contact)<1e-7)
 assert.ok(position.distanceTo(fish.position)<1e-7)
 assert.ok(Math.hypot(contact.x-ring.x,contact.z-ring.y,ring.z)<1e-7)
 deck.advance(63.23)
 assert.ok(!insect.visible&&ring.w===1)
 frame(63)
 assert.ok(insect.visible&&insect.position.distanceTo(contact)<1e-7)
})

test('river closeups and rings match real poses through the breath and the return turn',()=>{
 const river=residents.filter(r=>r.room===7)
 const giants=river.filter(r=>r.model==='pirarucu')
 const hero=giants[0].o
 const small=river.filter(r=>r.model==='piranha')
 const silver=river.filter(r=>r.model==='arowana')
 const discs=river.filter(r=>r.model==='discus')
 assert.equal(small.length,36)
 assert.equal(discs.length,20)
 assert.equal(silver.length,4)
 assert.equal(giants.length,2)
 assert.equal(river.length,62)
 for(const group of [silver,giants])assert.equal(new Set(group.map(r=>r.o.geometry)).size,1)
 const large=river.filter(r=>!r.batch)
 assert.equal(new Set(large.map(r=>r.o.material.uniforms.riverSpine.value)).size,6)
 const shadows=hero.parent.children.find(o=>o.material?.uniforms.swimShadow).material.uniforms.swimShadow.value
 assert.equal(shadows.length,large.length*3)
 const shoals=[...small,...discs]
 const batches=new Set(shoals.map(r=>r.batch))
 assert.equal(batches.size,5)
 for(const species of [small,discs])assert.equal(new Set(species.map(r=>r.batch.geometry)).size,1)
 assert.ok([...batches].reduce((n,b)=>n+b.count*b.geometry.index.count/3,0)<120000)
 const relative=new T.Matrix4(),actual=new T.Matrix4()
 const previous=eye.position
 eye.position=point(stops.amazon[0],1.58,stops.amazon[1])
 const water=hero.parent.children.find(o=>o.material?.uniforms.disturbance)
 assert.ok(water)
 const surface=[0,0]
 for(let i=0;i<riverPeriod*24;i++){
  const time=i/24
  frame(time)
  const lips=riverBreaths.map(({slot})=>riverPass(time,slot))
  const splash=water.material.uniforms.disturbance.value
  assert.equal(splash.z,Math.max(lips[0][3],lips[1][3]))
  for(const [j,lip] of lips.entries()){
   assert.equal(giants[j].o.material.uniforms.riverPose.value.y,lip[3])
   if(lip[1]>2.48){
    surface[j]++
    const dt=time-(gulpAt+riverPeriod-riverBreaths[j].advance)%riverPeriod
    assert.ok(Math.abs(dt)<.61)
    assert.ok(lip[3]>.5)
    assert.ok(Math.abs(splash.w-dt-.114)<1e-6)
    if(dt<.09)assert.ok(Math.hypot(splash.x-lip[0],splash.y-lip[2])<1e-7)
   }
  }
  for(const [slot,{o,length}] of large.entries()){
   const joints=o.material.uniforms.riverSpine.value
   for(let j=0;j<3;j++){
    const p=joints[3+j*8].clone().multiplyScalar(length).add(o.position)
    assert.ok(p.distanceTo(shadows[slot*3+j])<1e-7)
   }
  }
  assert.ok(hero.position.distanceTo(new T.Vector3(...riverCenter(time,0,riverLife)))<1e-7)
  assert.ok(silver[0].o.position.distanceTo(new T.Vector3(...riverCenter(time,1,riverLife)))<1e-7)
  assert.ok(small[7].o.position.distanceTo(new T.Vector3(...shoalCenter(time,[],riverLife)))<1e-7)
  assert.ok(discs[0].o.position.distanceTo(new T.Vector3(...discusCenter(time,[],riverLife)))<1e-7)
  for(const {o} of small)assert.ok(o.position.z< -.84&&o.position.z> -5.21&&o.position.y>.49&&o.position.y<1.2)
  if(i%6===0)for(const batch of batches){
   const first=river.findIndex(r=>r.o===batch)
   // GPU IDs count from the first fish. Every transformed instance
   // must agree with its own selectable resident, even during a turn.
   for(let j=0;j<batch.count;j++){
    const r=river[first+j]
    assert.equal(r.batch,batch)
    batch.getMatrixAt(j,relative)
    actual.multiplyMatrices(batch.matrix,relative)
    assert.ok(actual.elements.every((v,k)=>Math.abs(v-r.o.matrix.elements[k])<1e-6))
    assert.ok(batch.position.distanceTo(r.o.position)+.55*r.length<batch.boundingSphere.radius*batch.scale.x)
   }
  }
 }
 for(const frames of surface)assert.ok(frames>2&&frames<24)
 frame(0,false)
 assert.equal(hero.parent.visible,false)
 frame(gulpAt)
 assert.ok(hero.parent.visible&&water.material.uniforms.disturbance.value.z>.99)
 eye.position=previous
})

test('the six large river fish keep a continuous spine through early turns and long glides',()=>{
 const previous=eye.position
 eye.position=point(stops.amazon[0],1.58,stops.amazon[1])
 const fish=residents.filter(r=>r.room===7&&!r.batch).map(({o})=>({
  spine:o.material.uniforms.riverSpine.value,
  axes:o.material.uniforms.riverAxis.value,
  last:Array.from({length:25},()=>new T.Vector3())
 }))
 const segment=new T.Vector3(),prev=new T.Vector3()
 try{
  for(let tick=0;tick<60*96;tick++){
   frame(tick/60)
   for(const {spine,axes,last} of fish)for(let i=0;i<spine.length;i++){
    if(tick)assert.ok(axes[i].dot(last[i])>.99,'joint flipped between frames')
    last[i].copy(axes[i])
    if(!i)continue
    segment.subVectors(spine[i],spine[i-1])
    assert.ok(Math.abs(segment.length()*24-1)<1e-6)
    if(i>=2)assert.ok(prev.dot(segment)*24*24>.93,'two bones folded together')
    prev.copy(segment)
   }
  }
 }finally{eye.position=previous}
})

test('both arapaima and four arowanas clear the banks and each other on different excursions',()=>{
 const previous=eye.position
 eye.position=point(stops.amazon[0],1.58,stops.amazon[1])
 const fish=residents.filter(r=>r.room===7&&!r.batch).map(({o,length})=>({
  o,length,spine:o.material.uniforms.riverSpine.value,
  joints:Array.from({length:25},()=>new T.Vector3())
 }))
 // Sample over ten minutes, including lateral fin and tail motion.
 for(let tick=0;tick<612*4;tick++){
  frame(tick/4)
  for(const [i,a] of fish.entries()){
   const radius=.157*a.length
   for(let j=0;j<a.joints.length;j++){
    const p=a.joints[j].copy(a.spine[j]).multiplyScalar(a.length).add(a.o.position)
    assert.ok(Math.abs(p.x)+radius<6.92&&p.z+radius<0&&p.z-radius> -5.44&&p.y-radius>.39)
   }
   for(let k=0;k<i;k++){
    const b=fish[k],gap=.157*(a.length+b.length)
    if(a.o.position.distanceToSquared(b.o.position)>(.5*(a.length+b.length)+gap)**2)continue
    for(const p of a.joints)for(const q of b.joints){
     if(p.distanceToSquared(q)<gap*gap)assert.fail('lanes '+i+'/'+k+' at '+tick/4+' s')
    }
   }
  }
 }
 eye.position=previous
})

test('Amazon schools separate at the bends and clear the front glass, roots and larger fish',()=>{
 const previous=eye.position
 eye.position=point(stops.amazon[0],1.58,stops.amazon[1])
 const small=residents.filter(r=>r.room===7&&r.batch)
 const large=residents.filter(r=>r.room===7&&!r.batch)
 const separation=new T.Vector3(),dir=new T.Vector3(),inverse=new T.Quaternion()
 // Overlapping bounding spheres are common in the taller silver shoals.
 // Project the actual outline plus the full tail beat onto the separating axis.
 function extent(r,sign){
  if(r.model==='discus')return .53*r.length
  dir.copy(separation).multiplyScalar(sign).applyQuaternion(inverse.copy(r.o.quaternion).invert())
  const p=r.batch.geometry.attributes.position
  let edge=0
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),tail=.102*T.MathUtils.smoothstep(-x,-.28,.49)**2
   edge=Math.max(edge,x*dir.x+p.getY(i)*dir.y+p.getZ(i)*dir.z+tail*Math.abs(dir.z))
  }
  return edge*r.length
 }
 const offset=new T.Vector3(),side=new T.Vector3()
 for(let tick=0;tick<1800;tick++){
  frame(tick*.137)
  for(let i=0;i<small.length;i++){
   const a=small[i],p=a.o.position,radius=.53*a.length
   assert.ok(Math.abs(p.x)+radius<6.92&&p.z+radius<0&&p.z-radius> -5.44)
   separation.set(0,1,0)
   assert.ok((p.y-radius>.39||p.y-extent(a,-1)>.39)&&p.y+radius<2.48)
   for(let j=0;j<i;j++){
    const b=small[j],d=p.distanceTo(b.o.position)
    if(d>.55*(a.length+b.length))continue
    separation.subVectors(p,b.o.position).normalize()
    assert.ok(d>extent(a,-1)+extent(b,1)+.002,`fish ${i}/${j} at tick ${tick}`)
   }
   for(const host of large){
    const {o,length}=host
    if(o.position.distanceTo(p)>length*.65+.4)continue
    const {riverSpine,riverAxis}=o.material.uniforms
    for(let j=0;j<riverSpine.value.length;j++){
     offset.copy(riverSpine.value[j]).multiplyScalar(length).add(o.position).sub(p)
     if(offset.lengthSq()>(.17*length+radius)**2)continue
     // A long vertical tail is narrower than the pectoral stroke.
     const axis=riverAxis.value[j]
     side.set(-axis.z,0,axis.x).normalize()
     const width=j<9?.157:j<20?.094:.033
     assert.ok(Math.abs(side.dot(offset))>width*length+radius||
      Math.abs(axis.dot(offset))>.043*length+radius||
      Math.abs(side.cross(axis).dot(offset))>.141*length+radius)
    }
   }
  }
 }
 eye.position=previous
})

test('freshwater residents respond to visitors, keep their own goals and freeze on pause',()=>{
 const before=eye.position
 try{
  for(const [view,life,model] of [['goldfish',pondLife,'goldfish'],['discus',riverLife,'discus']]){
   const [x,d]=stops[view]
   const fish=life.byModel[model],seen=new Set(),start=new T.Vector3()
   const eyeAt=offset=>point(x+(model==='goldfish'?offset:0),1.58,d+(model==='discus'?offset:0))
   eye.position=eyeAt(0)
   frame(27)
   const old=fish.map(a=>a.pos.clone())
   for(let i=1;i<=900;i++){
    eye.position=eyeAt(1.82*Math.sin(i*.022))
    frame(27+i/30)
    for(const [j,a] of fish.entries()){
     seen.add(a.action)
     assert.ok(a.pos.distanceTo(old[j])<.023,'position must be continuous at a goal change')
     old[j].copy(a.pos)
     assert.ok(a.pos.z<-.23&&a.pos.y>.5)
    }
   }
   assert.ok(seen.has('hover')&&seen.has('explore')&&seen.has('inspect'))
   assert.ok(new Set(fish.map(a=>a.action)).size>1)
   const a=fish[0]
   start.copy(a.pos)
   eye.position=eyeAt(2)
   frame(57)
   assert.ok(a.pos.equals(start))
   const time=a.due
   frame(240,false)
   assert.equal(a.due,time,'invisible tank must not keep thinking')
   frame(241)
   assert.ok(a.due>241&&a.due<249,'no backlog when the visitor returns')
  }
 }finally{eye.position=before;frame(0)}
})

test('AI carp rejoin the feeding patches and retain clearance after changing banks',()=>{
 const previous=eye.position
 const [x,d]=stops.koi
 const fish=pondLife.byModel.koi,plans=new Set()
 try{
  for(let i=0;i<mealPeriod*4*12;i++){
   eye.position=point(x+1.8*Math.sin(i*.013),1.58,d)
   const t=i/12
   frame(t)
   for(const [j,a] of fish.entries()){
    const p=a.pos
    if(feeding(t)===1)assert.ok(p.y>1.55&&Math.hypot(p.x,p.z+2.604)<1.85)
    plans.add(a.plan)
    for(let k=0;k<j;k++)assert.ok(p.distanceTo(fish[k].pos)>.468)
   }
  }
  assert.ok(plans.size>=4)
 }finally{eye.position=previous;frame(0)}
})

test('piranhas interrupt return runs and approach the glass from different sides',()=>{
 const previous=eye.position
 eye.position=point(stops.amazon[0],1.58,stops.amazon[1])
 const schools=residents.filter(r=>r.model==='piranha')
 const records=schools.map(()=>({away:[],front:[],pose:new T.Quaternion()}))
 try{
  for(let tick=0;tick<3600;tick++){
   frame(tick/10)
   for(const [i,{o}] of schools.entries()){
    const p=o.position,r=records[i]
    if(tick)assert.ok(r.pose.angleTo(o.quaternion)<.2)
    if(tick>1){
     if(r.z>r.last&&p.z<=r.z&&r.z> -2.1)r.front.push(r.x)
     if(r.z<r.last&&p.z>=r.z&&r.z< -3)r.away.push(r.z)
    }
    r.pose.copy(o.quaternion)
    r.last=r.z
    r.z=p.z
    r.x=p.x
   }
  }
  for(const {away,front} of records){
   assert.ok(Math.max(...front)-Math.min(...front)>.38)
   assert.ok(Math.max(...away)-Math.min(...away)>.42)
  }
 }finally{eye.position=previous}
})

test('both river shoals, otters, jellies and shells spend time near their own viewing panes',()=>{
 const previous=eye.position
 try{
  for(const [model,view,limit] of [
   ['piranha','amazon',2],['sea-otter','otters',1.4],
   ...bloomAnimals.map(id=>[id,id,.86]),...spiralAnimals.map(id=>[id,id,.95])
  ]){
   const [x,d]=stops[view]
   eye.position=point(x,1.58,d)
   const group=residents.filter(r=>r.model===model)
   assert.ok(group.length,model)
   const near=group.map(()=>0),far=group.map(()=>0)
   for(let tick=0;tick<600;tick++){
    frame(tick*.25)
    for(const [i,{o}] of group.entries()){
     const p=o.position
     const depth=model==='flower-hat'?bloom.r-Math.hypot(p.x,p.z):-p.z
     if(depth<limit)near[i]++
     if(depth>3.6)far[i]++
    }
   }
   near.forEach((count,i)=>assert.ok(count>=12,model+' '+i+' stays behind the display'))
   if(model==='piranha')far.forEach(count=>assert.ok(count>40,'return to roots'))
  }
 }finally{eye.position=previous}
})

test('otters and ripples share position, direction and individual meal timing',()=>{
 const previous=eye.position
 eye.position=point(stops.otters[0],1.58,stops.otters[1])
 const pair=residents.filter(r=>r.room===8)
 assert.equal(pair.length,2)
 const [lead,mate]=pair.map(r=>r.o)
 const water=lead.parent.children.find(o=>o.material.transparent&&o.material.uniforms.adult)
 assert.equal(lead.geometry,mate.geometry)
 assert.notEqual(lead.material.uniforms.otterPhase,mate.material.uniforms.otterPhase)
 assert.notEqual(lead.material.uniforms.otterPose.value,mate.material.uniforms.otterPose.value)
 assert.notEqual(lead.material.uniforms.otterPelt.value,mate.material.uniforms.otterPelt.value)
 const paddle=water.material.uniforms.paddle.value
 for(let i=0;i<2400;i++){
  frame(i/12)
  const a=lead.material.uniforms.otterPose.value[3],b=mate.material.uniforms.otterPose.value[3]
  assert.equal(paddle.x,a.y)
  assert.equal(paddle.y,a.z)
  assert.equal(paddle.z,b.y)
  assert.equal(paddle.w,b.z)
  for(const [o,channel] of [[lead,'adult'],[mate,'companion']]){
   const v=water.material.uniforms[channel].value
   assert.equal(v.x,o.position.x)
   assert.equal(v.y,o.position.z)
   assert.equal(v.z,Math.cos(o.rotation.y))
   assert.equal(v.w,-Math.sin(o.rotation.y))
   assert.ok(Math.abs(1.273-o.position.y)<.014)
   assert.ok(o.position.z<-.78&&o.position.z> -4)
  }
  assert.ok(lead.position.distanceTo(mate.position)>1.68)
 }
 assert.equal(mate.material.uniforms.otterPhase.value-lead.material.uniforms.otterPhase.value,10.91)
 frame(0,false)
 assert.equal(lead.parent.visible,false)
 eye.position=previous
})

test('the north walk crosses both real doorways from the cove to the fjord with solid walls beside them',()=>{
 const {otterLeft:west,arcticRight:east}=walkways,d=extension+bloom.axis
 for(const offset of [-.716,0,.716])for(const h of [.34,1.58,2.46]){
  assert.equal(cast(west,h,d+offset,[1,0,0],east-west),undefined,`blocked at ${d+offset}, height ${h}`)
 }
 for(const [x,dir,door] of [[west,1,bloom.doorWest],[east,-1,bloom.doorEast]]){
  for(const side of [-1,1]){
   const hit=cast(x,1.58,d+side*(bloom.half+.19),[dir,0,0],Math.abs(door-x)+.5)
   assert.ok(hit&&!hit.object.material.transparent)
   assert.ok(Math.abs(x+dir*hit.distance-door)<.45)
  }
 }
 const seams=[bloom.doorWest,bloom.west,bloom.east,bloom.doorEast]
 const samples=seams.flatMap(x=>[x-.03,x,x+.03])
 for(let x=west;x<=east;x+=.72)samples.push(x)
 for(const x of samples){
  const floor=cast(x,1.58,d,[0,-1,0],1.62)
  assert.ok(Math.abs(floor?.distance-1.58)<.004,'missing deck at '+x)
  assert.ok(cast(x,1.58,d,[0,1,0],6)?.distance>1.05,'missing roof at '+x)
 }
})

test('each jelly window has real glazing, with a walkable aisle all around the cylinder',()=>{
 for(const centre of [bloom.left,bloom.right])for(const offset of [-2.45,0,2.45]){
  for(const y of [.72,1.58,3.14]){
   const pane=cast(centre+offset,y,extension+bloom.back-2,[0,0,-1],2.1)
   assert.ok(pane?.object.material.transparent&&Math.abs(pane.distance-2)<.001)
  }
 }
 const r=bloom.r+.59
 for(let i=0;i<16;i++){
  const a=2*Math.PI*(i+.17)/16,c=Math.cos(a),s=Math.sin(a)
  const x=bloom.x+r*c,d=extension+bloom.d+r*s
  for(const y of [.34,.71,1.58,3.71,4.23]){
   const hit=cast(x,y,d,[-c,0,s],1)
   const glass=y>.55&&y<3.79
   assert.equal(hit?.object.material.transparent,glass)
   if(glass)assert.ok(Math.abs(hit.distance-.59)<.001)
  }
  assert.ok(Math.abs(cast(x,1.58,d,[0,-1,0],1.62)?.distance-1.58)<.002)
  assert.ok(cast(x,1.58,d,[0,1,0],5)?.distance>1)
 }
})

test('the spiral room has two glazed panels, two continuous passages and a solid rear wall',()=>{
 for(const x of spiral.doors){
  const start=extension+bloom.back-1,end=extension+spiral.front+1
  for(const offset of [-.63,0,.63])for(const h of [.07,1.58,2.72]){
   assert.equal(cast(x+offset,h,start,[0,0,-1],end-start),undefined)
  }
  for(const dir of [-1,1]){
   // Between an opening and the outer jelly tank is the intact jamb.
   const wall=cast(x+dir*1.384,1.58,start,[0,0,-1],1.23)
   assert.ok(wall&&!wall.object.material.transparent)
  }
  for(let d=start;d<end;d+=.15){
   const floor=cast(x,1.58,d,[0,-1,0],1.62)
   assert.ok(Math.abs(floor?.distance-1.58)<.003)
   assert.ok(cast(x,1.58,d,[0,1,0],4)?.distance>1.38)
  }
 }
 for(const x of spiral.windows)for(const side of [-2.12,0,2.12]){
  for(const y of [.723,1.58,3.033]){
   const pane=cast(x+side,y,extension+spiral.back-1,[0,0,-1],1.14)
   assert.ok(pane?.object.material.transparent&&Math.abs(pane.distance-1)<.001)
   assert.ok(cast(x+side,y,extension+spiral.back+.01,[0,0,-1],2.44))
  }
 }
})

test('shells, mantles and moving arms clear the bottom, water surface, panes and neighbours',()=>{
 const pos=new T.Vector3(),aim=new T.Vector3(),previous=eye.position
 for(const [bay,id] of spiralAnimals.entries()){
  const family=residents.filter(info=>info.room===10&&info.model===id)
  assert.equal(family.length,bay?4:8)
  const target=targets.get(id),[x,d]=stops[id]
  assert.equal(target.info,family[0])
  eye.position=point(x,1.58,d)
  frame(0,false)
  assert.equal(family[0].o.parent.visible,false)
  const bodies=family.map(()=>[new T.Sphere(),new T.Sphere(),new T.Sphere()])
  let smallest=Infinity
  for(let step=0;step<3300;step++){
   const t=step*.12
   target.aim(t,aim,false)
   if(!step){
    frame(t)
    assert.equal(family[0].o.parent.visible,true)
   }
   for(const [j,{o,length}] of family.entries()){
    o.updateMatrix()
    const parts=bodies[j]
    parts[0].center.copy(o.position)
    parts[0].radius=length*.509
    parts[1].center.set(.493,-.137,0).applyMatrix4(o.matrix)
    parts[1].radius=length*(bay?.205:.314)
    parts[2].center.set(.822,-.174,0).applyMatrix4(o.matrix)
    parts[2].radius=length*(bay?.381:.523)
    for(const {center:c,radius:r} of parts){
     assert.ok(Math.abs(c.x)+r<2.21&&c.y+r<3.16&&c.z+r<0&&c.z-r> -2.12,id+' enclosure')
     const floor=c.z-r< -1.68?2.12:Math.abs(c.x)+r>1.58?1.72:.92
     assert.ok(c.y-r>floor,id+' floor '+j+' at '+t)
     for(let n=0;n<j;n++)for(const p of bodies[n]){
      const gap=pos.subVectors(c,p.center).length()-r-p.radius
      smallest=Math.min(smallest,gap)
     }
    }
   }
   assert.ok(aim.distanceTo(pos.copy(family[0].o.position).add(family[0].o.parent.position))<family[0].length*.36)
  }
  assert.ok(smallest>.001,id+' separation '+smallest)
 }
 eye.position=previous
})

test('jelly closeups find one moving subject per tank even after culling',()=>{
 const previous=eye.position
 const group=residents.filter(r=>r.room===9)
 assert.deepEqual(new Set(group.map(r=>r.model)),new Set(bloomAnimals))
 for(const id of bloomAnimals){
  const [x,d]=stops[id]
  eye.position=point(x,1.58,d)
  const {info,aim}=targets.get(id),{o}=info
  const featured=group.filter(r=>r.featuredBloom&&r.model===id)
  assert.ok(featured.length===1&&featured[0]===info)
  frame(0,false)
  assert.equal(o.parent.visible,false)
  const p=aim(37,new T.Vector3(),false)
  const center=()=>o.position.clone().add(o.parent.position)
  assert.ok(center().distanceTo(p)<info.length*.5)
  const pose=center()
  frame(37)
  assert.ok(o.parent.visible&&pose.distanceTo(center())<1e-7)
  frame(45)
  assert.ok(pose.distanceTo(center())>.01)
  assert.ok(Math.abs(center().x-x)<.2&&-center().z+extension>d)
 }
 eye.position=previous
})

test('the side windows use distinct bounds, keep the tail grips fixed, and follow a complete grazing cycle',()=>{
 const horses=residents.filter(r=>r.model==='seahorse'),slugs=residents.filter(r=>r.model==='nudibranch')
 assert.equal(horses.length,6)
 assert.equal(slugs.length,3)
 const anchors=horses.map(r=>r.o.position.clone())
 const previous=eye.position
 for(const [live,id,side] of [[horses,'seahorse',1],[slugs,'nudibranch',-1]]){
  const [x,d]=stops[id]
  eye.position=point(x,1.58,d)
  const featured=live.find(r=>r.featured).o
  const parent=featured.parent
  assert.ok(parent.position.distanceTo(new T.Vector3(side*caseX,caseY,-caseD))<1e-6)
  assert.equal(new Set(live.map(r=>r.o.geometry)).size,1)
  frame(0,false)
  assert.ok(!parent.visible)
  let last
  for(let j=0;j<=720;j++){
   const time=j*.25
   frame(time)
   assert.ok(parent.visible)
   const focus=new T.Vector3(...macroPoint(id,time))
   if(side===1){
    horses.forEach(({o},i)=>assert.deepEqual(o.position,anchors[i]))
    assert.ok(Math.abs(focus.y-featured.position.y-.104)<.001)
   }else{
    assert.ok(Math.abs(focus.y-featured.position.y-.01221)<1e-6)
    assert.ok(Math.abs(focus.x-featured.position.x)+Math.abs(focus.z-featured.position.z)<1e-8)
    if(last)assert.ok(focus.distanceTo(last)<.001)
    last=focus
   }
   for(const {o} of live){
    if(!o.geometry.boundingBox)o.geometry.computeBoundingBox()
    const b=o.geometry.boundingBox.clone()
    o.updateMatrix();b.applyMatrix4(o.matrix)
    assert.ok(b.max.z<0&&b.min.z> -1.07&&b.min.y>0&&b.max.y<1.2&&b.min.x> -1.25&&b.max.x<1.25)
   }
  }
 }
 eye.position=previous
})

test('the new bird and amphibian surfaces stay attached and use their own material tags',()=>{
 for(const [id,parts] of [
  ['kingfisher',[0,2,4,5,6,7,8,9,21]],['dipper',[0,2,4,5,6,7,8,9,21]],
  ['tree-frog',[0,2,3,4,5,6,7]],['dragonfly',[0,1,2,3,4,5]]
 ]){
  const g=targets.get(id).info.o.geometry
  const {position,normal,tint,uv}=g.attributes
  const sides=new Map()
  for(let i=0;i<position.count;i++){
   const part=uv.getX(i)
   sides.set(part,(sides.get(part)||0)|(position.getZ(i)>0?1:2))
   if(part===0||part===8){
    assert.ok(Number.isFinite(normal.getX(i)+normal.getY(i)+normal.getZ(i)))
    assert.ok(tint.getX(i)>=0&&tint.getX(i)<=1)
   }
  }
  for(const part of parts)assert.equal(sides.get(part),3,id+' missing bilateral geometry for part '+part)
  // Triangles must not interpolate across shader or joint boundaries.
  for(let j=0;j<g.index.count;j+=3){
   const a=g.index.getX(j),b=g.index.getX(j+1),c=g.index.getX(j+2)
   assert.ok(Math.max(a,b,c)<position.count)
   assert.ok(uv.getX(a)===uv.getX(b)&&uv.getX(a)===uv.getX(c))
  }
 }
})

test('airborne brook frogs return to their perches facing the jump',()=>{
 const before=eye.position
 const [x,d]=stops['tree-frog']
 const frog=targets.get('tree-frog').info.o
 const direction=new T.Vector3()
 try{
  eye.position=point(x,1.58,d)
  for(const t of [3.1,10.28]){
   frame(t)
   const a=frog.position.clone()
   frame(t+.24)
   const peak=frog.position.y
   direction.set(1,0,0).applyQuaternion(frog.quaternion)
   frame(t+.48)
   const path=frog.position.clone().sub(a)
   assert.ok(peak>frog.position.y+.12)
   assert.ok(Math.abs(path.y)<.002)
   assert.ok(direction.dot(path.normalize())>.99)
  }
 }finally{eye.position=before;frame(0)}
})

test('brook portraits and instance picks stay together, including after culling',()=>{
 const counts=[7,12,4,5,20,15,1,1,3,4,8,12,3]
 const previous=eye.position
 eye.position=point(stops.stream[0],1.58,stops.stream[1])
 const relative=new T.Matrix4(),position=new T.Vector3()
 const groups=brookViews.map((id,i)=>{
  const members=residents.filter(r=>r.room===12&&r.model===id)
  const {info}=targets.get(id)
  assert.equal(members.length,counts[i],id)
  assert.equal(info,members[0])
  assert.ok(info.o.isInstancedMesh)
  assert.equal(info.o.count,counts[i])
  const first=residents.indexOf(info)
  for(const [j,m] of members.entries()){
   assert.equal(m.batch,info.o)
   assert.equal(m,residents[first+j])
  }
  return members
 })
 const triangles=groups.reduce((n,g)=>n+g.length*g[0].o.geometry.index.count/3,0)
 assert.ok(triangles<200000,triangles+' brook triangles')
 const trial=groups[0][0].o
 frame(0)
 const before=trial.position.clone()
 frame(1.327,false)
 assert.ok(before.equals(trial.position))
 for(const t of [1.327,3.34,4.25,7.5,10.36,28.91,91.36]){
  frame(t)
  assert.ok(!before.equals(trial.position))
  for(const members of groups){
   const {o:batch,model}=members[0]
   const p=targets.get(model).aim(t,new T.Vector3(),false)
   p.sub(batch.parent.position)
   assert.ok(p.distanceTo(batch.position)<.24,model+' portrait')
   for(const [i,{o}] of members.entries()){
    batch.getMatrixAt(i,relative)
    position.setFromMatrixPosition(relative).applyMatrix4(batch.matrix)
    assert.ok(position.distanceTo(o.position)<1e-5,model+' instance')
    assert.ok(Math.abs(position.x)<8&&position.z<0&&position.z> -8.55&&position.y>=.409,model)
   }
  }
 }
 eye.position=previous
})

test('brook closeups swap the surface only and restore the light mesh on exit',()=>{
 const camera=new T.PerspectiveCamera(60,1,.035,85)
 const dummy=[new T.BoxGeometry()]
 const models={ray:dummy,clown:dummy,marlin:dummy,tuna:dummy,anemone:dummy,school:[]}
 for(const id of ['tadpole','diving-beetle','river-shrimp','river-crab','river-snail','amago','chub','sculpin','strider']){
  const {o,closeGeometry:close,length}=targets.get(id).info
  const low=o.geometry
  assert.ok(close.index.count>low.index.count*2)
  assert.ok(close.index.array instanceof Uint16Array)
  const tags=g=>new Set(Array.from({length:g.attributes.uv.count},(_,i)=>g.attributes.uv.getX(i)))
  assert.deepEqual(tags(close),tags(low))
  for(const a of Object.values(close.attributes))assert.ok(a.array.every(Number.isFinite))
  const root=new T.Group(),batch=new T.InstancedMesh(low,o.material,2)
  const members=[batch,new T.Object3D()].map(o=>{
   root.add(o)
   o.position.z=-3
   return {batch,o,length,annex:true}
  })
  members[0].closeGeometry=close
  const update=fishLOD(members,models)
  update(camera,760)
  assert.equal(batch.geometry,low)
  update(camera,760,members[1])
  assert.equal(batch.geometry,close)
  assert.equal(batch.count,2)
  update(camera,760)
  assert.equal(batch.geometry,low)
  camera.zoom=24
  camera.updateProjectionMatrix()
  update(camera,760)
  assert.equal(batch.geometry,close)
  camera.zoom=1
  camera.updateProjectionMatrix()
 }
})

test('stream spray coincides with both crossings per bird and the rain fades in and out',()=>{
 const bird=new T.Object3D(),previous=new T.Vector3()
 for(const [id,time,x,z] of strikes){
  birdPose(time,bird,id===0)
  assert.ok(bird.position.distanceTo(new T.Vector3(x,stream.water,z))<.014)
 }
 for(const id of ['kingfisher','dipper']){
  const {leap,info:{o}}=targets.get(id)
  assert.ok(o.frustumCulled)
  // A wing opens from the stored fan around a joint less than .22
  // body lengths from the origin. Include wrist sweep and camber.
  const {uv,tint}=o.geometry.attributes
  for(let i=0;i<uv.count;i++)if(uv.getX(i)===4){
   const reach=Math.hypot(Math.abs(tint.getY(i))+.089,.186,tint.getZ(i))
   assert.ok(reach+.44<o.boundingSphere.radius)
  }
  let crossings=0
  for(let i=0;i<=leap.period*60;i++){
   const wings=birdPose(i/60,bird,id==='kingfisher')
   assert.ok(wings>=0&&wings<=1)
   if(i){
    assert.ok(previous.distanceTo(bird.position)<.086)
    if((previous.y<stream.water)!==(bird.position.y<stream.water))crossings++
   }
   previous.copy(bird.position)
  }
  assert.equal(crossings,2)
 }
 assert.deepEqual([0,22,24.5,32,39.5,42,86+32].map(shower),[0,0,.5,1,.5,0,1])
})

test('the overhead reef isolates adjacent tanks, then restores them for the visitor',()=>{
 const previous=eye.position
 const rays=residents.filter(r=>r.lagoonIndex!=null)
 const moon=residents.find(r=>r.featuredMoon)
 assert.ok(rays.length&&moon)
 for(const tank of decks.get(2)){
  tank.advance(2)
  assert.equal(moon.o.visible,tank.key==='jelly-hall')
  for(const ray of rays)assert.equal(ray.o.visible,tank.key==='lagoon-hall')
 }
 eye.position=point(stops.gallery[0],1.58,stops.gallery[1])
 frame(3)
 assert.ok(rays.every(r=>r.o.visible))
 eye.position=previous
 frame(4)
})

test('the entire gallery has finite geometry, with separate polar species and life stages',()=>{
 const species=new Set(residents.filter(r=>r.room===4).map(r=>r.model))
 assert.deepEqual(species,new Set(['penguin','adelie','king-chick','king-penguin']))
 for(const geometry of new Set([...animals,...structure].map(o=>o.geometry)))
  for(const attr of Object.values(geometry.attributes))assert.ok(attr.array.every(Number.isFinite))
})

test('autonomous fish turn with forward travel, change depth and use both ends of their water',()=>{
 const previous=eye.position
 try{
  for(const [view,id,end,range] of [
   ['stream','ayu',6.38,.29],['amazon','discus',6.14,.21],['koi','goldfish',5.93,.17]
  ]){
   const [x,d]=stops[view]
   const tracked=residents.filter(r=>r.model===id&&(id!=='ayu'||r.length!==.248))
   const tank=tracked[0].room
   // A single ayu draw includes five distinct swimmers. At a bank the
   // outer follower can be a metre closer to the glass than the leader.
   const matrix=new T.Matrix4(),p=new T.Vector3()
   const school=tracked.flatMap(({o,length,featured})=>{
    const slots=id==='ayu'?o.material.uniforms.station.value.slice(0,featured?1:5):[null]
    return slots.map(slot=>({o,length,slot,box:new T.Box3(),last:new T.Vector3(),dist:0,turn:0}))
   })
   const box=new T.Box3()
   for(let i=0;i<=2400;i++){
    const offset=1.64*Math.sin(i*.012)
    eye.position=point(x+(view==='amazon'?0:offset),1.58,d+(view==='amazon'?offset:0))
    frame(i/20)
    for(const f of school){
     if(f.slot)matrix.multiplyMatrices(f.o.matrix,f.slot)
     else matrix.copy(f.o.matrix)
     const yaw=Math.atan2(-matrix.elements[2],matrix.elements[0])
     p.setFromMatrixPosition(matrix)
     box.expandByPoint(p)
     f.box.expandByPoint(p)
     if(i){
      f.dist+=Math.hypot(p.x-f.last.x,p.z-f.last.z)
      const angle=yaw-f.yaw
      f.turn+=Math.abs(Math.atan2(Math.sin(angle),Math.cos(angle)))
      if(i%10===0){
       assert.ok(f.dist>.2*f.length||f.turn<.61,id+' turned in place')
       f.dist=f.turn=0
      }
     }
     f.last.copy(p)
     f.yaw=yaw
    }
   }
   assert.ok(box.min.x< -end&&box.max.x>end,id+' did not explore both ends')
   for(const f of school)assert.ok(f.box.max.y-f.box.min.y>range,id+' remained in a narrow layer')
   // Re-rendering a paused gallery cannot carry on turning the koi.
   const group=residents.filter(r=>r.room===tank)
   const frozen=group.map(r=>r.o.quaternion.clone())
   frame(120)
   group.forEach((r,i)=>assert.ok(r.o.quaternion.equals(frozen[i]),r.model+' moved while paused'))
  }
 }finally{eye.position=previous;frame(0)}
})
