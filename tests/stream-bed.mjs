import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {basking,streamBed} from '../src/stream-bed.js'
import {brookBed} from '../src/brook-bed.js'
import {brookLife} from '../src/brook-life.js'
import {seatOnRocks} from '../src/brook-kit.js'

const V=(...p)=>new T.Vector3(...p)
function grid(n,m,point){
 const g=new T.BufferGeometry(),xyz=[],indices=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const id=xyz.length/3
  xyz.push(...point(i/n,j/m))
  if(i&&j)indices.push(id-n-2,id-n-1,id,id-n-2,id,id-1)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setIndex(indices)
 g.computeVertexNormals()
 return g
}
const mesh=(g,m)=>new T.Mesh(g,m)
const material=(_f,_v,opts,uniforms)=>new T.ShaderMaterial({side:T.DoubleSide,...opts,uniforms})
const k=kit({grid,mesh,material},null,3287)
const bed=streamBed({k,material})
const {index,attributes}=bed.geometry
function top(x,d){
 const ray=new T.Raycaster(V(x,5.38,-d),V(0,-1,0))
 const hit=ray.intersectObject(bed,false)[0]
 assert.ok(hit,'open hole in the river bed')
 return hit.point.y
}

test('stream terrain fits the tank in one opaque draw and preserves its fish seed',()=>{
 assert.equal(k.objects.length,1)
 assert.equal(k.rnd(),kit({grid,mesh,material},null,3287).rnd())
 assert.equal(bed.material.transparent,false)
 assert.ok(index.array instanceof Uint16Array&&index.count/3<58000)
 for(const a of Object.values(attributes))assert.ok(a.array.every(Number.isFinite))
 const v=V()
 for(let i=0;i<attributes.position.count;i++){
  assert.ok(v.fromBufferAttribute(attributes.normal,i).lengthSq()>.97)
  const {x,y,z}=v.fromBufferAttribute(attributes.position,i)
  assert.ok(Math.abs(x)<=8.25&&y>=0&&y<=5.38&&z>=-8.55001&&z<=0)
 }
})

test('tileable shingle has raised crowns, fine sediment and shade on the right flank',()=>{
 const map=bed.material.uniforms.shingleMap.value
 const {width,height,data}=map.image
 assert.equal(map.wrapS,T.RepeatWrapping)
 assert.equal(map.wrapT,T.RepeatWrapping)
 assert.ok(map.generateMipmaps)
 const heightAt=(x,y)=>data[4*(y*width+(x+width)%width)+3]
 let low=0,high=0,rising=0,falling=0,left=0,right=0
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const i=4*(y*width+x),h=data[i+3]
  if(h<32)low++
  if(h>144)high++
  if(h<54)continue
  const dx=heightAt(x+1,y)-heightAt(x-1,y)
  if(dx>16){rising++;left+=data[i+1]}
  if(dx< -16){falling++;right+=data[i+1]}
 }
 assert.ok(low>.16*width*height&&high>.065*width*height)
 assert.ok(left/rising>1.14*right/falling)
})

test('both resting zones are flat and all triangles clear the midwater swim path',()=>{
 const tri=new T.Triangle()
 for(const [left,right,near,far,h] of [
  [-3.76,-.84,.34,2.21,.414],[1.05,3.66,.49,2.24,.414],[-8.25,8.25,2.4,4.23,.87]
 ]){
  const volume=new T.Box3(V(left,h,-far),V(right,1.4,-near))
  for(let i=0;i<index.count;i+=3){
   tri.setFromAttributeAndIndices(attributes.position,index.getX(i),index.getX(i+1),index.getX(i+2))
   assert.ok(!volume.intersectsTriangle(tri))
  }
  if(h<.5)for(const x of [left,(left+right)/2,right])for(const d of [near,(near+far)/2,far]){
   assert.ok(Math.abs(top(x,d)-.41)<1e-5)
  }
 }
})

test('both waterfalls have solid crests and open drops into the pool',()=>{
 for(const [cx,y,d,r,end] of [[-4.35,3.96,6.43,.39,5.13],[3.36,2.83,6.31,.187,5]]){
  for(const x of [cx-r,cx,cx+r]){
   const lip=top(x,d+.024)
   assert.ok(lip<=y&&lip>y-.029)
   for(let i=1;i<=8;i++){
    const t=i/8
    assert.ok(top(x,d+(end-d)*t)<y+(1.65-y)*t-.03)
   }
  }
 }
})

test('snail soles stay on their sloping boulders at both ends of a walk',()=>{
 const brook=brookLife(),motion=[],residents=[],targets=new Map()
 brookBed({k:kit({grid,mesh,material},null,3287),material,group:new T.Group(),brook,motion,residents},targets,bed)
 const snails=residents.filter(r=>r.model==='river-snail')
 const walkers=brook.bottom.filter(r=>r.kind==='river-snail')
 assert.equal(snails.length,15)
 const probes=[],heights=[]
 for(const dx of [-.007,0,.007])for(const dz of [-.00182,.00182]){
  for(const a of walkers)a.p.set(a.x+dx,a.y,a.z+dz)
  for(const move of motion)move(1)
  for(const {o} of snails)for(const x of [-.27,0,.27])for(const z of [-.036,.036]){
   const p=V(x,0,z).applyMatrix4(o.matrix)
   probes.push([p.x,.41,p.z])
   heights.push(p.y)
  }
 }
 seatOnRocks(bed,probes)
 for(const [i,p] of probes.entries()){
  const gap=heights[i]-p[1]
  assert.ok(gap<.0003&&gap>-.0008,'foot gap '+gap)
 }
})

test('each basking shadow follows its own turn, scale, pads and tapering tail',()=>{
 const {data,width,height}=bed.material.uniforms.contactMap.value.image
 assert.equal(basking.length,2)
 for(const [x,z,yaw,size] of basking){
  const c=Math.cos(yaw),s=Math.sin(yaw)
  function light(u,v){
   const i=Math.floor((.5+(x+size*(u*c+v*s))/16.5)*width)
   const j=Math.floor(-(z+size*(v*c-u*s))*height/8.55)
   return data[i+j*width]
  }
  assert.ok(light(0,0)<light(.36,0)&&light(.36,0)<light(.63,0))
  assert.ok(light(-.56,0)<light(-.78,-.053)&&light(-.78,-.053)<light(-.78,.11))
  for(const side of [-1,1]){
   assert.ok(light(0,.11*side)<light(-.56,.11*side))
   for(const u of [.212,-.286])assert.ok(light(u,.163*side)<light(u,.242*side))
  }
 }
})
