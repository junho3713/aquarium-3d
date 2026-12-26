import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {reefIndices} from '../src/reef-indices.js'

// Reproduce the plate grid between untagged sections of a merged outcrop.
function shelf(){
 const g=new T.PlaneGeometry(1,1,29,10),index=[]
 for(let y=0;y<=10;y++)for(let x=0;x<=29;x++){
  const i=y*30+x,a=x*Math.PI*2/29,b=y*Math.PI/10,r=Math.sin(b)
  const h=.052*Math.cos(b)*(1.18-.54*r)+.19*r*r+.04*r*Math.sin(5*a)
  g.attributes.position.setXYZ(i,.6*r*Math.cos(a),.6*h,.6*r*Math.sin(a))
  g.attributes.uv.setXY(i,3,r)
  if(y*x)index.push(i-31,i-30,i,i-31,i,i-1)
 }
 return g.setIndex(index)
}
const rock=new T.BoxGeometry()
function patch(g,z){
 const batch=new T.Mesh(g)
 batch.position.z=z
 return {batch,bounds:new T.Box3().setFromObject(batch)}
}
function drawn(g){
 const {start,count}=g.drawRange
 return g.index.array.subarray(start,start+count)
}
function faces(array){
 const tris=[]
 for(let i=0;i<array.length;i+=3)tris.push(array[i]+','+array[i+1]+','+array[i+2])
 return tris.sort()
}

test('both resolutions reuse all vertex data, rocks, winding and the entire outer rim',()=>{
 const high=mergeGeometries([rock,shelf(),rock,shelf(),rock])
 const before=drawn(high).slice(),near=patch(high,-4),far=patch(high,-21)
 const deep=high.clone().setIndex(high.index).scale(1,.4,1)
 const lowered=patch(deep,-20),copy=patch(high,-23)
 const update=reefIndices([near,far,lowered,copy])
 update(new T.PerspectiveCamera())
 const low=far.batch.geometry
 assert.equal(near.batch.geometry,high)
 assert.equal(copy.batch.geometry,low)
 assert.deepEqual(faces(drawn(high)),faces(before))
 for(const [name,attr] of Object.entries(high.attributes))assert.equal(low.attributes[name],attr)
 assert.equal(lowered.batch.geometry.attributes.position,deep.attributes.position)
 for(const g of [low,deep,lowered.batch.geometry])assert.equal(g.index,high.index)
 assert.equal(high.index.array.byteLength-before.byteLength,2*696)
 const expected=[],out=drawn(low)
 let k=0
 for(let i=0;i<2;i++){
  for(const v of before.subarray(k,k+rock.index.count))expected.push(v)
  k+=rock.index.count
  for(const v of before.subarray(k+2*174,k+6*174))expected.push(v)
  k+=580*3
 }
 assert.deepEqual(out.slice(0,expected.length+rock.index.count),new Uint16Array([...expected,...before.slice(k)]))
 assert.equal(out.length,before.length-2*232*3)
 for(let i=0;i<out.length;i+=3)for(let j=1;j<3;j++)
  assert.equal(high.attributes.uv.getX(out[i])===3,high.attributes.uv.getX(out[i+j])===3)
})

test('world bounds, 10 m exclusion, hysteresis and zoom apply independently to the court',()=>{
 const g=shelf(),court=new T.Mesh(g)
 g.setIndex(new T.Uint32BufferAttribute(g.index.array,1))
 court.position.z=-40
 const camera=new T.PerspectiveCamera(66,16/9)
 const update=reefIndices([],court)
 const front=new T.Box3().setFromObject(court).max.z
 function draw(d,zoom=1){
  camera.position.z=front+d
  camera.zoom=zoom
  camera.updateProjectionMatrix()
  update(camera,540)
  return court.geometry
 }
 assert.equal(draw(11),g)
 const low=draw(12)
 assert.notEqual(low,g)
 assert.equal(draw(10.5),low)
 assert.equal(draw(10),g)
 assert.equal(draw(13),low)
 assert.equal(draw(13,4),g)
 assert.equal(g.index.array.BYTES_PER_ELEMENT,4)
})

test('leave unrecognized topology and existing draw ranges alone',()=>{
 const broken=shelf(),partial=shelf(),untagged=new T.PlaneGeometry()
 broken.index.array[267]++
 partial.setDrawRange(3,90)
 for(const g of [broken,partial,untagged]){
  const part=patch(g,-30),index=g.index
  reefIndices([part])(new T.PerspectiveCamera())
  assert.equal(part.batch.geometry,g)
  assert.equal(g.index,index)
 }
})

function closedShelf(scale,x){
 const g=shelf(),p=g.attributes.position
 // foliose() explicitly collapses the final ring, unlike sin(PI).
 for(let i=300;i<330;i++)p.setXYZ(i,0,p.getY(300),0)
 return g.scale(1,scale,1).translate(x,0,0)
}

test('mixed range lowers small errors first and removes only exact pole duplicates at full resolution',()=>{
 // Original order by error is large, small, medium. All have a common
 // outer radius and a different amount of curvature in the omitted rows.
 const g=mergeGeometries([closedShelf(4,-1),closedShelf(.3,1),closedShelf(2,0)])
 const before=g.index.array,p=g.attributes.position
 const a=patch(g,0),b=patch(g,-25),update=reefIndices([a,b])
 const camera=new T.PerspectiveCamera(60,16/9)
 function draw(distance,zoom=1){
  camera.position.z=a.bounds.max.z+distance
  camera.zoom=zoom
  camera.updateProjectionMatrix()
  update(camera,1080)
  return a.batch.geometry
 }
 function parts(geometry){
  const out=[[],[],[]],src=drawn(geometry)
  for(let i=0;i<src.length;i+=3){
   const part=Math.floor(src[i]/330)
   assert.equal(Math.floor(src[i+1]/330),part)
   assert.equal(Math.floor(src[i+2]/330),part)
   out[part].push(src[i],src[i+1],src[i+2])
  }
  return out.map(faces)
 }
 const kept=[]
 function same(a,b){
  return p.getX(a)===p.getX(b)&&p.getY(a)===p.getY(b)&&p.getZ(a)===p.getZ(b)
 }
 for(let i=0;i<before.length;i+=3){
  const x=before[i],y=before[i+1],z=before[i+2]
  if(!same(x,y)&&!same(y,z)&&!same(x,z))kept.push(x,y,z)
 }
 const full=draw(3),fine=parts(full)
 assert.equal(full,g)
 assert.deepEqual(faces(drawn(full)),faces(kept))
 assert.deepEqual(fine.map(a=>a.length),[522,522,522])
 const far=draw(100),coarse=parts(far)
 assert.deepEqual(coarse.map(a=>a.length),[348,348,348])
 assert.equal(far.index,g.index)
 assert.equal(g.index.array.byteLength-before.byteLength,3*174*2)
 assert.equal(draw(8),g)
 const partial=draw(18)
 assert.deepEqual(parts(partial),[fine[0],coarse[1],fine[2]])
 assert.deepEqual(parts(b.batch.geometry),[fine[0],coarse[1],coarse[2]])
 assert.equal(partial.index,b.batch.geometry.index)
 assert.equal(partial.attributes.position,p)
 assert.notEqual(partial,b.batch.geometry)
 // The middle plate has a projected 1 px limit around 31.6m. Its
 // detail should change neither on tiny steps nor on the return to 34m.
 assert.deepEqual(parts(draw(34)),[fine[0],coarse[1],fine[2]])
 assert.equal(draw(42),partial)
 assert.deepEqual(parts(draw(34)),[fine[0],coarse[1],coarse[2]])
 assert.deepEqual(parts(draw(30)),[fine[0],coarse[1],fine[2]])
 assert.equal(draw(18,6),g)
 assert.deepEqual(faces(drawn(g)),faces(kept))
})

test('lowered copies sharing the index use their own error and preserve any opened poles',()=>{
 const g=mergeGeometries([closedShelf(4,-1),closedShelf(.3,1)])
 const deep=g.clone().setIndex(g.index).scale(1,.2,1)
 const open=g.clone().setIndex(g.index),original=g.index
 open.attributes.position.setY(301,.002)
 const near=patch(g,-25),lowered=patch(deep,-25),other=patch(open,-25)
 const update=reefIndices([near,lowered,other])
 update(new T.PerspectiveCamera(60,16/9))
 assert.equal(near.batch.geometry.drawRange.count/3,522+348)
 assert.equal(lowered.batch.geometry.drawRange.count/3,348*2)
 assert.equal(lowered.batch.geometry.index,g.index)
 assert.equal(other.batch.geometry.index,original)
 assert.equal(other.batch.geometry.drawRange.count,Infinity)
})
