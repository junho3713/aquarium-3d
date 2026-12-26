import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {streamFerns} from '../src/ferns.js'
import {streamBed} from '../src/stream-bed.js'

const V=(...a)=>new T.Vector3(...a)
function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m)
 for(let i=0;i<=n;i++)for(let j=0;j<=m;j++)
  g.attributes.position.setXYZ(i+j*(n+1),...point(i/n,j/m))
 return g
}
const mesh=(g,m)=>new T.Mesh(g,m)
const material=(body,pose,options,uniforms)=>new T.ShaderMaterial({
 side:T.DoubleSide,vertexShader:pose,fragmentShader:body,uniforms,...options
})
const api={mesh,material,grid},k=kit(api,null,515)
let submissions=0
const plant=streamFerns({k:{...k,add(...args){submissions++;return k.add(...args)}},material})
const g=plant.geometry,{position,normal,uv,tint}=g.attributes
const p=i=>V().fromBufferAttribute(position,i)
const index=g.index.array

test('all nine fern colonies share an opaque draw and well-oriented indexed faces',()=>{
 assert.equal(k.objects.length,1)
 assert.equal(submissions,1)
 assert.equal(g.groups.length,0)
 assert.equal(plant.material.transparent,false)
 assert.ok(index instanceof Uint16Array&&index.length/3<42000)
 for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
 const triangle=new T.Triangle(),n=V()
 for(let i=0;i<index.length;i+=3){
  const a=index[i],b=index[i+1],c=index[i+2]
  assert.equal(uv.getX(a),uv.getX(b));assert.equal(uv.getX(b),uv.getX(c))
  triangle.set(p(a),p(b),p(c))
  assert.ok(triangle.getArea()>1e-10)
  triangle.getNormal(n)
  for(const j of [a,b,c])assert.ok(V().fromBufferAttribute(normal,j).dot(n)>0)
 }
})

test('the actual bank rocks contain each mature stipe and emerging fiddlehead',()=>{
 const anchors=[[-7.26,-7.58],[-5.46,-7.34],[-3.32,-7.18],[-.92,-7.63],[1.65,-7.28],
  [4.41,-7.07],[6.65,-7.46],[-6.21,-5.698],[2.53,-6.065]]
 const clumps=anchors.map(()=>({mature:0,young:0}))
 const terrain=streamBed({k:kit(api,null,417),material})
 for(let i=0;i<position.count;i++){
  const id=uv.getX(i)
  if(id===2||uv.getY(i)!==0||tint.getY(i)!==1)continue
  const at=p(i)
  const plantIndex=anchors.findIndex(([x,z])=>Math.hypot(x-at.x,z-at.z)<.082)
  assert.ok(plantIndex>=0)
  clumps[plantIndex][id===1?'mature':'young']++
  const cast=new T.Raycaster(at.clone().add(V(0,.5,0)),V(0,-1,0))
  const surface=cast.intersectObject(terrain,false)[0]
  assert.ok(surface&&surface.point.y-at.y>.025&&surface.point.y-at.y<.18)
 }
 for(const clump of clumps){
  assert.ok(clump.mature>=9)
  assert.ok(clump.young>=1)
 }
})

test('no pinna projects across either waterfall even at maximum sway',()=>{
 for(let i=0;i<position.count;i++){
  const {x,y,z}=p(i),flex=uv.getY(i)**2
  assert.ok(y+.005*flex<5.28&&y-.005*flex>1.68)
  assert.ok(z-.011*flex> -8.55&&z+.011*flex<0)
  assert.ok(Math.abs(x)+.021*flex<8.24)
  for(const cx of [-4.35,3.36])assert.ok(Math.abs(x-cx)-.021*flex>.408)
 }
})
