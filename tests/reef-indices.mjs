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
