import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {galleries} from '../src/galleries.js'
import {riverHall} from '../src/river-gallery.js'
import {microGlass} from '../src/micro-display.js'

// Include the existing batten walls, returns, lamps and suspended signs.
// Build only the gallery shell so the future residents are not obstructions.
const scene=new T.Scene()
const mesh=(g,m)=>{const o=new T.Mesh(g,m);scene.add(o);return o}
const solid=new T.MeshBasicMaterial({side:T.DoubleSide})
const clear=new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true})
const k=kit({mesh},null,53)
const ink=[.059,.087,.116],metal=[.213,.294,.351],light=[.469,.901,1]
const panel=(x,y,d,w,h,l,c=ink,id=2)=>k.box(x,y,-d,w,h,l,c,id)
function sign(_,x,y,d,w,h,title,english,accent,angle=0){
 const o=mesh(new T.PlaneGeometry(w,h).rotateY(angle).translate(x,y,-d),solid)
 o.userData={title,english}
}
for(const build of [galleries,riverHall])build({k,panel,scene,sign,ink,metal,light})
const walls=k.flush(null,false,solid)
microGlass(k)
const glass=k.flush(null,false,clear)
scene.updateMatrixWorld()
const P=(x,y,d)=>new T.Vector3(x,y,-d)
function cast(a,b){
 return new T.Raycaster(a,b.clone().sub(a).normalize(),0,b.distanceTo(a)).intersectObjects(scene.children,false)
}

test('both full apertures are glazed with one batch and visible from either approach',()=>{
 assert.equal(glass.geometry.index.count,12)
 for(const side of [-1,1]){
  const x=side*9.68
  for(const dx of [-1.24,-.65,0,.84,1.24])for(const y of [.94,1.63,2.12]){
   const [hit]=cast(P(x+dx,y,18.55),P(x+dx,y,21.45))
   assert.equal(hit.object,glass)
   assert.ok(Math.abs(hit.point.z+20.38)<1e-5)
  }
  for(const pos of [7.26,9.68,12.18]){
   const [hit]=cast(P(side*pos,1.58,18.95),P(x,1.53,20.55))
   assert.equal(hit.object,glass)
  }
  const label=cast(P(x,1.58,18.55),P(x,2.445,20.3051))[0].object.userData
  assert.equal(label.title,side>0?'해마의 숲':'갯민숭달팽이')
  assert.equal(label.english.replaceAll(' ',''),side>0?'SEAHORSES':'NUDIBRANCHS')
 }
})

test('no remnants of walls or lighting interrupt the water or either walking lane',()=>{
 const regions=[]
 for(const side of [-1,1]){
  const x=side*9.68
  regions.push(new T.Box3(P(x-1.249,.931,21.45),P(x+1.249,2.129,20.381)))
  regions.push(new T.Box3(P(x-2.06,.03,20.285),P(x+2.06,2.53,17.64)))
  for(const [dx,y] of [[0,.884],[0,2.183],[1.309,1.5],[-1.309,1.5]]){
   const hit=cast(P(x+dx,y,19.95),P(x+dx,y,20.43))[0]
   assert.equal(hit.object,walls)
   assert.ok(-hit.point.z<20.38)
  }
 }
 const tri=new T.Triangle(),bounds=new T.Box3()
 for(const o of scene.children){
  const {attributes:{position},index}=o.geometry
  for(let i=0;i<index.count;i+=3){
   tri.setFromAttributeAndIndices(position,index.getX(i),index.getX(i+1),index.getX(i+2))
   bounds.setFromPoints([tri.a,tri.b,tri.c])
   for(const box of regions)if(box.intersectsBox(bounds))assert.ok(!box.intersectsTriangle(tri))
  }
 }
})
