import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {tropicalCorals} from '../src/tropical-corals.js'
import {centre as island,extension,tankRadius} from '../src/annex-route.js'

const centre=island-extension
const material=()=>new T.MeshBasicMaterial({side:T.DoubleSide})
const k=kit({mesh:(g,m)=>new T.Mesh(g,m),material},null,8859)
const reef=tropicalCorals({k,material,centre})
const {index,attributes}=reef.geometry
const {position:p,uv,normal}=attributes

test('both tropical gardens fit in one indexed draw and leave the lagoon stream intact',()=>{
 assert.deepEqual(k.objects,[reef])
 assert.ok(index.count/3<135000)
 assert.ok(index.array.every(i=>i<p.count))
 for(const attr of Object.values(attributes)){
  assert.equal(attr.count,p.count)
  assert.ok(attr.array.every(Number.isFinite))
 }
 const n=new T.Vector3()
 for(let i=0;i<normal.count;i++){
  assert.ok(n.fromBufferAttribute(normal,i).length()>.99)
 }
 // First value after the previous two gardens, starting with seed 8859.
 assert.equal(k.rnd(),.7289861168246716)
})

test('the outer school lanes, all four walls, and the island glazing remain clear',()=>{
 let sideTop=0,islandTop=0
 const side=new Set(),middle=new Set()
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),tag=uv.getX(i)
  // Include the greatest possible horizontal shader deflection of the
  // gorgonians and open zoanthids in the rest-pose measurements.
  const sway=tag===3?.031:tag===7?.011:0
  if(x<4){
   middle.add(tag)
   islandTop=Math.max(islandTop,y)
   const radius=Math.hypot(x,z+centre)+sway
   assert.ok(radius<tankRadius&&y<3.49)
   // The nearest and next-nearest circles have radii 1.869 and 2.119.
   // Keep more than half a full fish length around each track.
   if(y>1.46)assert.ok(radius<1.6)
   if(y>1.067)assert.ok(radius<1.78)
  }else{
   side.add(tag)
   sideTop=Math.max(sideTop,y)
   assert.ok(x-sway>7.86&&x+sway<11&&y<3.76)
   assert.ok(-z-sway>5.97&&-z+sway<17.18)
   // Fish centres reach x=9.129 and dip as low as y=.872. Their
   // maximum length is .555, and their body depth is under .38.
   if(y>.677)assert.ok(x-sway>9.45)
  }
 }
 assert.ok(sideTop>2.8&&islandTop>2.34)
 assert.equal(side.size,8)
 assert.equal(middle.size,8)
})

test('rock supports meet all three pedal discs without covering the tentacles',()=>{
 for(let j=0;j<3;j++){
  const angle=j*2*Math.PI/3+.32
  const x=1.48*Math.cos(angle),z=-centre-1.48*Math.sin(angle)
  const down=new T.Raycaster(new T.Vector3(x,1.65,z),new T.Vector3(0,-1,0))
  const [hit]=down.intersectObject(reef,false)
  assert.equal(uv.getX(hit.face.a),0)
  assert.ok(hit.point.y>1.105-.041*1.57&&hit.point.y<1.105)
  for(let i=0;i<p.count;i++){
   const y=p.getY(i)
   if(y<1.081||y>1.604)continue
   assert.ok(Math.hypot(x-p.getX(i),z-p.getZ(i))>.586)
  }
 }
})
