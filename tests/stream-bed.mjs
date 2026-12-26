import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {basking,streamBed} from '../src/stream-bed.js'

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
 for(const [cx,y,d,r,end] of [[-4.35,3.12,6.43,.281,5.13],[3.36,2.83,6.31,.187,5]]){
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
