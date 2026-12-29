import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import * as T from 'three'
import {gridNormals} from '../src/mesh-build.js'
import {finishTurtle} from '../src/turtle-detail.js'
import {bodyFor,SwimSpace} from '../src/swim-space.js'
import {fishLOD,shadowLOD} from '../src/mesh-lod.js'

// Use the real shell, face, tucked joins and four claws, without opening
// the aquarium, creating textures or starting a browser render loop.
const source=readFileSync(new URL('../src/ocean.js',import.meta.url),'utf8')
function block(a,b){
 const i=source.indexOf(a),j=source.indexOf(b,i+a.length)
 assert.ok(i>=0&&j>i)
 return source.slice(i,j)
}
const {cos,sin,PI,max,min,sqrt,exp,pow,abs}=Math
const turtle=runInNewContext([
 block('function grid(n,m,fn)','function paint('),
 block('function spline(points)','function ellip('),
 block('function greenTurtle()','const turtle=greenTurtle()'),
 'greenTurtle()'
].join('\n'),{
 T,gridNormals,finishTurtle,Float32Array,Uint16Array,Uint32Array,cos,sin,PI,max,min,sqrt,exp,pow,abs,tau:2*PI,
 v:(...p)=>new T.Vector3(...p),clamp:(a,b,x)=>max(a,min(b,x)),lerp:(a,b,w)=>a+(b-a)*w,
 turtleMap:{},headMap:{},material:()=>new T.MeshBasicMaterial()
})
const [high]=turtle,far=shadowLOD(high)
const root=new T.Group(),camera=new T.PerspectiveCamera(90,1,.035,85)
const actors=[false,false,true].map(annex=>{
 const o=new T.Mesh(...turtle)
 root.add(o)
 return {model:turtle,length:1,o,annex}
})
const other=[new T.PlaneGeometry()]
const update=fishLOD(actors,{ray:other,clown:other,marlin:other,tuna:other,school:[],anemone:other,
 distant:[[turtle,194,undefined,340]]})
function show(pixels,tracked){
 for(const {o} of actors)o.position.z=-500/pixels
 update(camera,1000,tracked)
 return actors[0].o.geometry
}
const middle=show(210)

test('medium turtles share one smaller triangle list and keep the full rig and culling bounds',()=>{
 assert.ok(actors.every(f=>f.o.geometry===middle))
 assert.ok(middle.index.count>far.index.count&&middle.index.count<high.index.count*.31)
 assert.ok(middle.index.array.byteLength<150000)
 assert.equal(middle.boundingBox,high.boundingBox)
 assert.equal(middle.boundingSphere,high.boundingSphere)
 assert.equal(middle.userData,high.userData)
 for(const [key,attr] of Object.entries(high.attributes))assert.equal(middle.attributes[key],attr)
})

test('no new exposed edges or unmatched joins at the shell lip, flipper roots or tucked throat',()=>{
 // Interior edges cancel in pairs with opposite winding. The two
 // meshes must have exactly the same directed patch boundaries.
 function boundary(geometry){
  const edges=new Set(),stride=high.attributes.position.count
  const index=geometry.index.array
  for(let i=0;i<index.length;i+=3){
   for(let j=0;j<3;j++){
    const a=index[i+j],b=index[i+(j+1)%3]
    assert.ok(a<stride&&a!==b)
    if(!edges.delete(b*stride+a)){
     assert.ok(!edges.has(a*stride+b))
     edges.add(a*stride+b)
    }
   }
  }
  return edges
 }
 assert.deepEqual(boundary(middle),boundary(high))
})

test('shell, head, tail and paddles retain their outline to a pixel at the transition',()=>{
 const {position:p,tint}=high.attributes
 const used=new Uint8Array(p.count)
 for(const i of middle.index.array)used[i]=1
 for(let k=0;k<124;k++){
  const y=1-2*(k+.5)/124,r=sqrt(1-y*y),x=r*cos(k*2.399963),z=r*sin(k*2.399963)
  const a=Array(6).fill(-Infinity),b=a.slice()
  for(let i=0;i<p.count;i++){
   const id=tint.getX(i)
   const d=x*p.getX(i)+y*p.getY(i)+z*p.getZ(i)
   a[id]=max(a[id],d)
   if(used[i])b[id]=max(b[id],d)
  }
  for(let j=1;j<=5;j++)assert.ok(340*(a[j]-b[j])<1)
 }
})

test('both size transitions have hysteresis, and observation restores the original turtle',()=>{
 assert.equal(show(150),far)
 assert.equal(show(189),far)
 assert.equal(show(210),middle)
 assert.equal(show(183),middle)
 assert.equal(show(354),high)
 assert.equal(show(300),high)
 assert.equal(show(270),middle)
 assert.equal(show(150,actors[1]),high)
 assert.equal(actors[2].o.geometry,far)
 assert.equal(show(150,actors[2]),high)
 assert.equal(actors[2].o.geometry,high)
})

test('steering changes only the inside blade of the turtle contact envelope',()=>{
 const o=new T.Mesh(...turtle)
 o.geometry.computeBoundingBox()
 o.position.set(8,3,-3)
 o.scale.setScalar(1.43)
 const body=bodyFor({o,length:1.43},'turtle')
 const space=new SwimSpace({columns:[],at:()=>-5},50,.96,2.735,8.75,true)
 const base=body.balls.map(()=>new T.Vector3())
 const peak=[0,0]
 for(let i=0;i<=36;i++){
  space.begin(i/6)
  o.userData.turtleTurn=0
  space.anchor(body,o)
  body.balls.forEach((b,j)=>base[j].copy(b.offset))
  for(const turn of [-.86,.86]){
   o.userData.turtleTurn=turn
   space.anchor(body,o)
   const side=turn>0?1:0
   body.balls.forEach(({local,offset},j)=>{
    const delta=offset.distanceTo(base[j])
    if(local.flipper===null||turn*local.z<=0)assert.equal(delta,0)
    else peak[side]=Math.max(peak[side],delta)
   })
  }
 }
 for(const d of peak)assert.ok(d>.1&&d<.36)
})
