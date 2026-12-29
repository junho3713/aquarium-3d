import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {buildAnnex} from '../src/annex.js'
import {circuit,entrance,extension,fromRing,stops,walkways} from '../src/annex-route.js'
import {bloom,bloomAnimals,bloomSite} from '../src/bloom-route.js'
import {spiral,spiralAnimals} from '../src/spiral-route.js'
import {eastAt,east as eastAreas} from '../src/east-route.js'
import {bay as meadow,inBay,stream,reflect} from '../src/meadow-route.js'
import {caseX,caseY,caseD,closeCases,macroPoint} from '../src/macro-reef.js'

// Use the real building, habitat transforms and camera. Only placard
// printing, GPU programs and animals borrowed from the main tank are stubs.
const grid=(n,m,fn)=>{
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...fn(i%(n+1)/n,Math.floor(i/(n+1))/m))
 return g
}
const material=(_,__,opts,uniforms={})=>new T.ShaderMaterial({side:T.DoubleSide,...opts,uniforms})
const model=()=>[new T.BoxGeometry(1,.25,.25),material()]
const turtle=model()
function building(){
 const old=globalThis.document
 globalThis.document={createElement:()=>({getContext:()=>({fillText(){},fillRect(){}})})}
 try{
  return buildAnnex({grid,material,school:Array.from({length:6},model),
   clown:model(),anemone:model(),ray:model(),blacktip:model(),mosa:model(),turtle})
 }finally{
  if(old===undefined)delete globalThis.document
  else globalThis.document=old
 }
}

const annex=building(),{root,prepare,residents}=annex
const room=id=>residents.find(r=>r.model===id).o.parent
const river=room('pirarucu'),tropical=room('moon-jelly'),kelp=room(turtle),otters=room('sea-otter')
const trench=room('spider-crab'),polar=room('penguin'),seals=room('ringed-seal')
const bays=bloomAnimals.map(room)
const spirals=spiralAnimals.map((id,i)=>[room(id),spiral.windows[i],extension+spiral.back])
const tanks=[[bays[0],bloom.left,extension+bloom.back],[bays[1],bloom.x,extension+bloom.d],
 [bays[2],bloom.right,extension+bloom.back]]
const cases=[['seahorse',1,room('seahorse')],['nudibranch',-1,room('nudibranch')]]
const pane=extension+caseD
const structures=root.children.flatMap(g=>g.children.filter(o=>o.isMesh))
const camera=new T.PerspectiveCamera(60,1,.035,85),frustum=new T.Frustum()
const point=(x,y,d)=>new T.Vector3(x,y,-d).applyMatrix4(root.matrixWorld)
const axis=extension+18.95
const formats=[[16/9,60],[.43,79],[3.76,69]]
let tick=0

// The target should survive even at the left or right edge of the screen.
// Ray tests against the actual structure are independent of the visibility
// code and exclude inhabitants behind the glazing.
function view(x,y,d,tx,td,format=0,edge=0,checkGlass=false,{ty=y,zoom=1}={}){
 const [aspect,fov]=formats[format],target=point(tx,ty,td)
 camera.aspect=aspect;camera.fov=fov;camera.zoom=zoom;camera.updateProjectionMatrix()
 camera.position.copy(point(x,y,d))
 camera.lookAt(target)
 camera.rotateY(Math.atan(edge*aspect*Math.tan(fov*Math.PI/360)/zoom))
 camera.updateMatrixWorld()
 frustum.setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 assert.ok(frustum.containsPoint(target))
 if(checkGlass){
  const ray=new T.Raycaster(camera.position,target.clone().sub(camera.position).normalize(),0,camera.position.distanceTo(target)+.15)
  const hit=ray.intersectObjects(structures,false)[0]
  assert.ok(hit?.object.material.transparent,`blocked aperture at (${x},${y},${d}) toward (${tx},${td})`)
 }
 const before=frustum.clone()
 const main=prepare(camera,frustum,tick++/60)
 let expected=0
 for(const [room,group] of annex.exhibits)if(group.visible&&group.parent.visible)expected|=1<<room
 assert.equal(annex.visibleRooms,expected)
 for(const [index,group] of [[4,polar],[5,seals],[7,river],[8,otters]]){
  assert.equal(!!(annex.visibleRooms&(1<<index)),group.visible&&group.parent.visible,'visible room '+index)
 }
 assert.deepEqual(frustum.planes,before.planes)
 return main
}

test('the forward tropical view no longer runs the main simulation or the rooms behind the side walls',()=>{
 for(const [x,d] of [stops.gallery,stops['reef-hall'],stops['jelly-hall']]){
  for(let i=0;i<formats.length;i++){
   const tx=x===0?0:Math.sign(x)*7.86
   assert.equal(view(x,1.58,d,tx,x===0?extension+10.78:d,i,0,true),false)
   assert.equal(tropical.visible,true)
   for(const g of [river,kelp,trench,polar,seals])assert.equal(g.visible,false)
  }
 }
})

test('each small display and its macro closeup retain just the intended case',()=>{
 const check=expected=>{
  for(const [id,,g] of cases)assert.equal(g.visible&&g.parent.visible,g===expected,id)
 }
 for(const [id,side,habitat] of cases)for(let i=0;i<formats.length;i++){
  const [x,d,,tilt]=stops[closeCases[id]]
  const ty=1.58+(pane-d)*Math.tan(.17+tilt)
  const portrait=formats[i][0]<1
  assert.equal(view(x,1.58,d,x,pane,i,0,true,{ty,zoom:portrait?1:1.17}),false)
  check(habitat)
  assert.equal(otters.visible,false)

  // A narrow lens aimed at a moving subject can exclude both doorways.
  const [cx,cd]=stops[id],zoom=id==='seahorse'?2.6:portrait?3.6:8
  for(const t of [0,40,120]){
   const [dx,dy,dz]=macroPoint(id,t)
   assert.equal(view(cx,1.58,cd,side*caseX+dx,pane-dz,i,0,true,{ty:caseY+dy,zoom}),false)
   check(habitat)
   for(const g of [river,tropical,kelp,trench,polar,seals,otters])assert.equal(g.visible,false)
  }
 }
})

test('a side window is visible through either end of its passage even with the far doorway offscreen',()=>{
 for(const [id,side,habitat] of cases){
  for(const x of [side*walkways.hall,side>0?walkways.kelp:walkways.river]){
   const tx=side*(caseX+(Math.abs(x)<caseX?-.88:.88))
   for(const d of [walkways.near,axis,walkways.far])for(let i=0;i<formats.length;i++){
    const y=[1.03,1.58,2.03][i]
    for(const edge of [-.95,0,.95]){
     view(x,y,d,tx,pane,i,edge,edge===0)
     assert.ok(habitat.visible&&habitat.parent.visible,`lost ${id} at ${x}, ${d}, format ${i}, edge ${edge}`)
    }
   }
  }
 }
})

test('enclosed galleries and outward-facing stops skip both small displays',()=>{
 for(const id of ['amazon','otters','kelp','trench','penguins','seals']){
  const [x,d,yaw]=stops[id]
  for(let i=0;i<formats.length;i++){
   view(x,1.58,d,x-Math.sin(yaw),d+Math.cos(yaw),i)
   for(const [name,,habitat] of cases)assert.equal(habitat.visible,false,`${name} rendered from ${id}`)
  }
 }
 // Keep a case inside the frustum to exercise the wall test independently
 // of the usual field-of-view rejection.
 const {kelp,back,river,riverBack}=walkways
 for(const [x,d] of [stops.otters,stops.seals,[kelp,back],[river,riverBack]]){
  for(const [name,side,habitat] of cases){
   view(x,1.58,d,side*caseX,pane)
   assert.equal(habitat.visible,false,`${name} rendered behind the wall at ${x}, ${d}`)
  }
 }
})

test('the distant ring only sees the exterior while both approaches keep the view through the side glass',()=>{
 const far=fromRing(0,0)
 for(const i of [0,1,2]){
  // Look straight at the entrance, even though the opening is well within
  // the underwater fog. The solid building must still hide the seabed.
  assert.equal(view(far.x,1.58,far.d,0,extension+4.3,i),true)
  assert.equal(tropical.parent.visible,false)
  assert.ok(structures.some(o=>o.parent!==tropical.parent&&o.parent.visible))
  for(const delta of [-21,-11,-3,0,3,11,21]){
   const near=fromRing(entrance+delta,-1.3)
   assert.equal(view(near.x,1.58,near.d,0,extension+5,i,.82),true)
   assert.ok(tropical.visible&&tropical.parent.visible)
  }
 }
})

test('the arch masks inland signs and both central tanks until a ray can reach them',()=>{
 const signs=tropical.parent.children.filter(o=>o.material?.map?.isCanvasTexture)
 const arrows=signs.filter(o=>o.position.y===3.045&&Math.abs(o.position.x)<2)
 const bed=tropical.children.find(o=>o.material.uniforms?.discs)
 const reef=tropical.children.find(o=>o!==bed&&!residents.some(r=>r.o===o))
 assert.equal(arrows.length,2)
 assert.ok(signs.length>30&&bed&&reef)
 for(const side of [-1,1])for(let i=0;i<formats.length;i++){
  // Both central windows overlap the broad frustum here, but a ray
  // towards either of them hits the solid return behind the jamb.
  const far=fromRing(entrance+side*27,-1.3)
  view(far.x,1.58,far.d,0,extension+5,i)
  assert.ok(tropical.parent.visible)
  assert.ok(arrows.every(o=>!o.visible))
  assert.ok(!bed.visible&&(!reef.visible||reef.geometry.drawRange.start>0))
  assert.ok(signs.filter(o=>o.visible).length<signs.length/2)
  // Retain the panels even if only their inner bottom corners are
  // visible. The lining is partly obscured by the curved ceiling.
  view(0,1.58,-1.3,side*.13,extension+9.714,i,.94*side,false,{ty:2.79})
  assert.ok(arrows.every(o=>o.visible))
  view(0,1.58,-1.3,0,extension+13.4,i)
  assert.ok(bed.visible&&reef.visible&&reef.geometry.drawRange.start===0)
  view(3.7,1.58,extension+12,side*1.286,extension+9.714,i)
  assert.ok(arrows.every(o=>!o.visible))
 }
})

test('the tunnel remains visible looking back through the entrance, also from oblique views',()=>{
 for(const x of [-1.34,0,1.34])for(const y of [.34,1.58,2.17])for(const edge of [-.94,0,.94]){
  assert.equal(view(x,y,extension+6.1,.7*x,extension+2.3,2,edge),true)
  assert.equal(view(x,y,extension+3.96,.7*x,extension+10.78,1,edge),true)
  assert.ok(tropical.visible&&tropical.parent.visible)
 }
})

test('the tunnel jambs reveal the island first, then each real side window on an oblique approach',()=>{
 const ring=fromRing(entrance,-1.3)
 view(0,1.58,stops.gallery[1],0,extension+13.4,2)
 const school=tropical.children.filter(o=>o.position.x>8)
 const bells=residents.filter(r=>r.model==='moon-jelly').map(r=>r.o)
 assert.ok(school.length&&bells.length)
 const reef=tropical.children.find(o=>{
  o.geometry.computeBoundingBox()
  const {min,max}=o.geometry.boundingBox
  return min.x< -1&&max.x>8
 }).geometry
 const sample=[...school,...bells]
 const poses=sample.map(o=>o.position.clone())
 const faceGate=()=>view(ring.x,1.58,ring.d,0,extension+5)
 faceGate()
 assert.ok(sample.every((o,i)=>!o.visible&&o.position.equals(poses[i])))
 const count=reef.drawRange.count
 assert.ok(count>0&&count<reef.index.count)
 for(let i=0;i<reef.index.count;i++){
  const x=reef.attributes.position.getX(reef.index.getX(i))
  assert.ok(i<count?Math.abs(x)<3:x>7.55)
 }
 for(const side of [-1,1])for(const delta of [9,13])for(let i=0;i<3;i++){
  const p=fromRing(entrance-side*delta,-1.3)
  view(p.x,1.58,p.d,side*7.86,extension+16.38,i,[.94,0,-.94][i],true)
  assert.ok((side>0?school:bells).every(o=>o.visible))
  if(side>0)assert.ok(reef.drawRange.count>=reef.index.count)
 }
 assert.ok(sample.every((o,i)=>!o.position.equals(poses[i])))
 faceGate()
 assert.ok(sample.every(o=>!o.visible))
})

test('the jelly windows cannot see through a solid wall into the neighbouring bays',()=>{
 for(const west of [true,false]){
  const [x,d]=stops[west?'spotted-pool':'comb-pool']
  for(let i=0;i<3;i++){
   view(x,1.58,d,x,extension+bloom.back,i)
   assert.equal(room('andrias').visible,false)
   assert.equal(room('dugong').visible,false)
   assert.equal(spirals[west?0:1][0].visible,false)
   assert.equal(bays[west?0:2].visible,true)
  }
 }
})

test('the rear links hide the tanks behind their jambs but retain the far glass at grazing angles',()=>{
 for(const west of [true,false]){
  const mirror=x=>west?reflect(x):x
  const habitat=room(west?'andrias':'dugong')
  const [x,d]=stops[west?'stream-entry':'meadow-entry']
  for(let i=0;i<3;i++){
   view(x,1.58,d,mirror(meadow.x),d,i)
   for(const o of [habitat,otters,seals,...bays])assert.equal(o.visible,false)
   const edge=[-.93,0,.93][i]
   // Across the link, just inside the rear jamb.
   view(mirror(11.13),1.58,extension+47.76,mirror(31.45),extension+meadow.glass,i,edge,true)
   assert.ok(habitat.visible)
   // Through both ends of a spiral doorway to the curved acrylic.
   view(mirror(-2),1.58,extension+45.95,mirror(3.2),extension+37.1,i,edge,true)
   assert.ok(bays[1].visible)
  }
 }
})

test('the entire cross-hall sightline survives both approaches to every jamb',()=>{
 const {riverGlass,glass,near,far}=walkways
 for(let j=0;j<=320;j++){
  const x=riverGlass+(glass-riverGlass)*j/320
  for(const d of [near,axis,far])for(const target of [-17.8,30.25]){
   const y=[.36,1.58,2.39][j%3],edge=[-.95,0,.95][Math.floor(j/3)%3]
   view(x,y,d,target,d,j%3,edge,j%80===0)
   assert.ok((target<0?river:polar).visible,`lost pane at ${x}, ${d} looking towards ${target}`)
  }
 }
})

test('the north hall retains all three displays through the doors and across a full lap of the cylinder',()=>{
 const d=extension+bloom.axis
 const glimpses=[
  [-14.87,...tanks[1]],[26.825,...tanks[1]],
  [-11.23,...tanks[0]],[20.66,...tanks[2]],
  [bloom.west+.6,otters,-18.4,extension+36.5],[bloom.east-.66,seals,28.76,extension+37.25]
 ]
 for(const [x,habitat,tx,td] of glimpses)for(let i=0;i<formats.length;i++)for(const edge of [-.96,0,.96]){
  assert.equal(view(x,1.58,d,tx,td,i,edge,edge===0),false)
  assert.ok(habitat.visible&&habitat.parent.visible,`lost view through door from ${x} toward ${tx}`)
 }
 const [flowers,tx,td]=tanks[1],r=bloom.r+.59
 for(let i=0;i<36;i++){
  const a=i*Math.PI/18
  assert.equal(view(tx+r*Math.cos(a),1.58,td+r*Math.sin(a),tx,td,i%3,i%2?.96:-.96,true),false)
  assert.ok(flowers.visible&&flowers.parent.visible)
 }
})

test('the solid walls between the jelly gallery and the original exhibits block animation even with the target in frame',()=>{
 const [flowers,tx,td]=tanks[1]
 for(const id of ['amazon','penguins','kelp','moon-jelly']){
  const [x,d]=stops[id]
  for(let i=0;i<formats.length;i++){
   view(x,1.58,d,tx,td,i)
   for(const g of bays)assert.equal(g.visible,false,`jellies behind walls at ${id}`)
  }
 }
 const [x,d]=stops['flower-pool']
 for(const [g,gx,gd] of [[tropical,0,20.81],[polar,30.25,18.95],[river,-17.8,18.95],[kelp,16.22,24.45]]){
  assert.equal(view(x,1.58,d,gx,extension+gd),false)
  assert.equal(g.visible,false)
 }
 view(x,1.58,d,tx,td,1,0,true)
 assert.ok(flowers.visible)
 assert.ok(!bays[0].visible&&!bays[2].visible)
})

test('each new window animates only its own residents on a direct approach',()=>{
 for(const area of eastAreas){
  const [x,d]=stops[area.id]
  view(x,1.58,d,x,extension+meadow.glass,0,0,true)
  for(const a of eastAreas){
   assert.equal(room(a.animals[0].id).visible,a===area,area.name+' to '+a.name)
  }
 }
})

test('real glass stays in view from every tour waypoint, shortcut and far corner',()=>{
 const w=walkways
 const corners=[[w.river,w.riverFront],[w.river,w.riverBack],[w.kelp,w.front],[w.kelpEnd,w.back],
  [w.penguins,w.polarFront],[w.glass,w.polarBack],[w.arcticLeft,w.arcticFront],[w.arcticRight,w.arcticBack]]
 for(const [x,d] of [...circuit,...Object.values(stops),...corners]){
  const bay=bloomSite(x,d-extension)
  // Midway down the narrow passage the grazing window is behind the
  // east jamb. The west jamb still reveals the inner edge of the ammonites.
  const exhibit=eastAt(x,d-extension)
  const [room,tx,td]=exhibit?[residents.find(r=>r.room===exhibit.room).o.parent,exhibit.x,extension+meadow.glass]:
   inBay(reflect(x),d-extension,spiral.right)?
    x<=stream.right+1?[residents.find(r=>r.model==='andrias').o.parent,stream.x,extension+stream.glass]:
     [spirals[0][0],spiral.windows[0]+1.75,extension+spiral.back]:
   inBay(x,d-extension,spiral.right)?
    x>=meadow.left-1?[residents.find(r=>r.model==='dugong').o.parent,meadow.x,extension+meadow.glass]:
     [spirals[1][0],spiral.windows[1]-1.75,extension+spiral.back]:
   bay>=0&&d>extension+bloom.back?spirals[+(x>spiral.centre)]:bay>=0?tanks[bay]:
   x< -12.3&&d>w.riverBack?[otters,x,extension+36.5]:
   x< -7.71?[river,-17.8,d]:
   d>w.polarBack?[seals,x,extension+37.25]:
   x>20.6?[polar,30.25,d]:
   x>11.76?(d<axis?[trench,x,extension+13.35]:[kelp,x,extension+24.45]):
   x>7.71?[polar,30.25,d]:
   d>extension+17?[tropical,x,extension+20.81]:
   Math.abs(x)>2?[tropical,Math.sign(x)*7.86,d]:
   [tropical,0,extension+10.78]
  for(let i=0;i<3;i++){
   view(x,[.71,1.58,2.28][i],d,tx,td,i,[.935,0,-.935][i],i===1)
   assert.ok(room.visible&&room.parent.visible,`lost window at ${x}, ${d}`)
  }
 }
})

test('diagonal lines of sight remain open across multiple passages and the northern turn',()=>{
 const glimpses=[
  [-2.5,16.25,-17.8,20.4,river],
  [2.9,16.99,30.25,21.19,polar],
  [-14,17.42,0,20.81,tropical],
  [27.6,17.71,0,20.81,tropical],
  [24.58,17.14,12.2,24.45,kelp],
  [-15.1,20.287,30.25,17.512,polar],
  [-11.11,17.97,-17.45,36.5,otters],
  // The view back through the timber boardwalk reaches the river
  // before the eye passes out of the jelly gallery's west doorway.
  [-12.1,35.26,-17.8,22,river],
  [-12.39,34.55,-17.8,21,river],
  [25.96,33.1,30.25,22,polar],
  [27.64,27.63,25.03,37.25,seals]
 ]
 for(const [x,d,tx,td,habitat] of glimpses)for(let i=0;i<3;i++){
  view(x,1.35,extension+d,tx,extension+td,i,[.92,0,-.92][i],true)
  assert.ok(habitat.visible)
 }
})
