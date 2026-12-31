import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {streamBed} from '../src/stream-bed.js'
import {streamCover} from '../src/stream-cover.js'
import {streamFerns} from '../src/ferns.js'
import {creekSurface} from '../src/stream-water.js'
import {brookShore} from '../src/brook-shore.js'
import {brookClimate} from '../src/brook-climate.js'
import {fishLOD} from '../src/mesh-lod.js'

// Keep an unmodified copy from before each mesh's cropping setup.
const group=new T.Group(),source=new Map(),climate=brookClimate()
function grid(n,m,sample){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...sample(i%(n+1)/n,Math.floor(i/(n+1))/m))
 return g
}
function mesh(g,m){
 const o=new T.Mesh(g,m)
 group.add(o)
 source.set(o,g.index.array.slice())
 return o
}
const material=(_f,_v,options,uniforms={})=>new T.ShaderMaterial({...options,uniforms})
const k=kit({grid,mesh,material},null,14401)
const bank={k,group,climate,material,perchShade:k.V(),motion:[],residents:[]}
const bed=streamBed(bank),cover=streamCover(bank),ferns=streamFerns(bank)
creekSurface(bank)
const water=k.objects.at(-1),next=k.objects.length
brookShore(bank,new Map(),material)
const ledges=k.objects[next]
const surfaces=[bed,cover,ferns,water,ledges]
group.position.set(13.2,-.37,-29)
group.rotation.y=1.67
group.updateMatrixWorld()

function faces(a,count){
 // The three unsigned 16-bit indices including their winding fit in 48 bits.
 const result=new Float64Array(count/3)
 for(let j=0;j<count;j+=3)result[j/3]=(a[j]*65536+a[j+1])*65536+a[j+2]
 return result.sort()
}

test('the stream preserves both original budgets and transparent draw order',()=>{
 for(const low of [false,true,false,true]){
  climate.coverBudget(low)
  for(const o of surfaces){
   const {index,drawRange:{count}}=o.geometry
   assert.ok(index.array instanceof Uint16Array)
   if(o===cover&&low)assert.ok(count<index.count*.75)
   else assert.equal(count,index.count)
   if(o===bed||o===cover)assert.deepEqual(faces(index.array,count),faces(source.get(o),count))
   else assert.deepEqual(index.array,source.get(o))
  }
 }
 climate.coverBudget(false)
})

// Independently bound every omitted triangle in world coordinates, including
// the endpoints of the icicles' thaw and the wind and surface displacement.
function verifyCrop(camera,counts){
 camera.updateMatrixWorld()
 const clip=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
 const f=new T.Frustum().setFromProjectionMatrix(clip.multiply(group.matrixWorld))
 const box=new T.Box3(),p=new T.Vector3(),offset=new T.Vector3()
 let submitted=0
 for(const [j,o] of surfaces.entries()){
  o.onBeforeRender(null,null,camera)
  const {index,drawRange:{start,count},attributes:{position,uv,tint}}=o.geometry
  assert.ok(start%3===0&&count%3===0&&start+count<=counts[j])
  submitted+=count
  const margin=[0,.18,.026,.052,0][j]
  for(let i=0;i<counts[j];i+=3){
   if(i>=start&&i<start+count)continue
   box.makeEmpty()
   for(let k=i;k<i+3;k++){
    const v=index.getX(k)
    box.expandByPoint(p.fromBufferAttribute(position,v))
    if(o===cover&&uv.getX(v)===3)box.expandByPoint(p.sub(offset.fromBufferAttribute(tint,v)))
   }
   assert.ok(!f.intersectsBox(box.expandByScalar(margin)),'cropped a potentially visible triangle')
  }
 }
 return submitted
}

test('a macro lens and its picking crop reduce work without losing visible triangles',()=>{
 const camera=new T.PerspectiveCamera(60,16/9,.035,85)
 const world=(x,y,z)=>new T.Vector3(x,y,z).applyMatrix4(group.matrixWorld)
 camera.position.copy(world(-2.926,1.136,.688))
 camera.lookAt(world(-2.73,.43,-.78))
 camera.zoom=9
 camera.updateProjectionMatrix()
 const top=new T.OrthographicCamera(-9,9,5,-5,.01,50)
 top.position.copy(world(0,10,-4.275))
 top.up.set(0,0,-1).transformDirection(group.matrixWorld)
 top.lookAt(world(0,0,-4.275))
 const full=surfaces.map(o=>o.geometry.index.count)
 for(const low of [false,true,false]){
  climate.coverBudget(low)
  const counts=full.slice()
  counts[1]=cover.geometry.drawRange.count
  const total=counts.reduce((a,b)=>a+b)
  camera.clearViewOffset()
  const lens=verifyCrop(camera,counts)
  assert.ok(lens>0&&lens<total*.35)
  camera.setViewOffset(1280,720,634,357,7,7)
  const pick=verifyCrop(camera,counts)
  assert.ok(pick>0&&pick<=lens)
  assert.equal(verifyCrop(top,counts),total)
 }
})

test('a hidden frog colony reappears intact when a toe or ledge enters the lens',()=>{
 const frogs=bank.residents.filter(f=>f.model==='tree-frog')
 assert.equal(frogs.length,3)
 for(const f of frogs)f.annex=true
 const {batch,length}=frogs[0],shape=batch.geometry,dummy=[new T.BoxGeometry()]
 const update=fishLOD(frogs,{ray:dummy,clown:dummy,marlin:dummy,tuna:dummy,school:[],anemone:dummy})
 const cam=new T.OrthographicCamera(-.011,.011,.011,-.011,.01,30)
 const look=new T.Vector3()
 function crop(x,y,quality,target){
  climate.coverBudget(quality)
  cam.position.set(x,y,.7).applyMatrix4(group.matrixWorld)
  cam.lookAt(look.set(x,y,0).applyMatrix4(group.matrixWorld))
  cam.updateMatrixWorld()
  update(cam,quality?480:1080,target)
  assert.equal(batch.geometry,shape)
 }
 const p=batch.position
 for(const low of [true,false]){
  crop(p.x,.46,low)
  assert.equal(batch.count,0)
  crop(p.x-1.52*length,p.y,low)
  assert.equal(batch.count,1)
  const q=frogs[2].o.position
  crop(q.x,q.y,low)
  assert.equal(batch.count,3)
  crop(p.x,p.y,low,frogs[0])
  assert.equal(batch.count,3)
 }
})
