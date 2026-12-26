import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {riverShell,riverHall,riverGlass} from '../src/river-gallery.js'
import {otterShell,otterHall,otterGlass,otterDoor} from '../src/otter-gallery.js'
import {walkways as w,advance,tour,nextStop,section,areaName,circuit,stops,extension} from '../src/annex-route.js'

const close=(a,b,tol=1e-7)=>assert.ok(Math.abs(a-b)<tol,`${a} vs ${b}`)
const move=(p,d=0,x=0)=>assert.equal(advance(p,0,d,x),false)

test('the only approach to the cove follows the passage at the end of the river window',()=>{
 const [x,d]=stops['river-entry'],p={x,d}
 move(p,0,otterDoor-x)
 assert.equal(section(p),7)
 move(p,9)
 assert.equal(section(p),8)
 assert.equal(areaName(p),'해안 통로')
 move(p,20)
 close(p.d,w.otterBack)
 assert.equal(areaName(p),'해달 수조')
 for(const [direction,edge] of [[-1,w.otterLeft],[1,w.otterRight]]){
  move(p,0,32*direction);close(p.x,edge)
  move(p,-40);close(p.d,w.otterFront)
  move(p,14);close(p.d,w.otterBack)
 }
 move(p,0,otterDoor-p.x)
 move(p,d-p.d)
 close(p.d,d)
 assert.equal(section(p),7)
 move(p,0,x-p.x)
 close(p.x,x)
 assert.equal(section(p),2)
 for(const name of ['otters','otter-close']){
  const [x,d]=stops[name]
  assert.equal(section({x,d}),8)
  assert.equal(areaName({x,d}),'해달 수조')
 }
})

test('the corridor cannot be entered through the side walls or around either doorpost',()=>{
 for(const [dir,jamb] of [[-1,w.coastLeft],[1,w.coastRight]]){
  const p={x:jamb+.02*dir,d:stops.amazon[1]}
  move(p,19)
  close(p.d,w.riverBack)
  move(p,0,-.03*dir)
  move(p,2)
  move(p,0,30*dir)
  close(p.x,jamb)
  move(p,19)
  close(p.d,w.otterBack)
  move(p,0,dir*.04)
  move(p,-30)
  close(p.d,w.otterFront)
 }
 const side={x:-w.hall,d:w.far+.02}
 move(side,35,-37)
 close(side.x,-w.hall)
 assert.ok(side.d<w.riverBack)
})

test('walking tours rejoin from both thresholds and either end of the otter window',()=>{
 for(const [x0,x1,d0,d1] of [[w.riverGlass,w.river,w.riverBack-.5,w.riverBack],
  [w.coastLeft,w.coastRight,w.riverBack+.01,w.otterFront-.01],
  [w.otterLeft,w.otterRight,w.otterFront,w.otterBack]]){
  for(const x of [x0,(x0+x1)/2,x1])for(const d of [d0,(d0+d1)/2,d1]){
   const p={x,d,next:nextStop({x,d})},visited=new Set()
   for(let i=0;i<16500&&visited.size<circuit.length;i++){
    const oldX=p.x,oldD=p.d,dt=i%2?.046:1/60
    assert.ok(Number.isFinite(tour(p,dt)))
    close(Math.hypot(p.x-oldX,p.d-oldD),1.22*dt)
    visited.add(p.next)
   }
   assert.equal(visited.size,circuit.length,`incomplete lap from ${x}, ${d}`)
  }
 }
})

// Batch the two actual rooms without their inhabitants. Include opaque
// exterior walls and hanging placards in each line-of-sight check.
function build(){
 const scene=new T.Scene(),mesh=(g,m)=>{const o=new T.Mesh(g,m);scene.add(o);return o}
 const k=kit({mesh},null,37)
 const ink=[.059,.087,.116],metal=[.213,.294,.351],light=[.469,.901,1]
 const panel=(x,y,d,w,h,l,c=ink,id=2)=>k.box(x,y,-d,w,h,l,c,id)
 const solid=new T.MeshBasicMaterial({side:T.DoubleSide})
 const clear=new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true})
 const outer=(x,y,d,w,h,l,c)=>panel(x,y,d,w,h,l,c,10)
 function sign(_,x,y,d,w,h,title,en,tint,angle=0){
  const g=new T.PlaneGeometry(w,h).rotateY(angle).translate(x,y,-d)
  mesh(g,solid)
 }
 riverShell(outer,metal)
 otterShell(outer,metal)
 k.flush(null,false,solid)
 for(const hall of [riverHall,otterHall])hall({k,panel,scene,sign,ink,metal,light})
 k.flush(null,false,solid)
 riverGlass(k)
 otterGlass(k)
 const panes=k.flush(null,false,clear)
 scene.updateMatrixWorld(true)
 const ray=new T.Raycaster()
 function cast(x,y,d,dx,dy,dz){
  ray.set(k.V(x,y,-d),k.V(dx,dy,dz))
  return ray.intersectObjects(scene.children,false)[0]
 }
 return {cast,panes}
}

test('the floor, roof and 12 m pane form a continuous room behind the cut in the Amazon wall',()=>{
 const {cast,panes}=build()
 for(const x of [w.coastLeft,otterDoor,w.coastRight]){
  for(const y of [.28,1.273,1.58,2.50]){
   const h=cast(x,y,25.71,0,0,-1)
   assert.ok(h?.object===panes)
   close(h.distance+25.71,36.5,1e-5)
  }
  for(let d=26.09;d<35.98;d+=.287){
   close(cast(x,1.58,d,0,-1,0)?.distance,1.58,.004)
   const roof=cast(x,1.58,d,0,1,0)
   assert.ok(roof&&roof.distance>1.05&&roof.distance<4.6)
  }
 }
 for(const x of [w.otterLeft,-18.4,w.otterRight]){
  for(const y of [.22,1.273,2.69,4.21]){
   const h=cast(x,y,32.5,0,0,-1)
   assert.ok(h?.object===panes)
   close(h.distance,4,1e-5)
  }
  // The full water column remains inside a solid external hull.
  for(const y of [.35,1.273,5.61]){
   const end=cast(x,y,39,0,0,-1)
   assert.ok(end&&end.object!==panes)
   close(end.distance,6,.06)
  }
 }
})
