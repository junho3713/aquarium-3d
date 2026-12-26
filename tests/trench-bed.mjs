import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {buildTrench} from '../src/spider-crabs.js'
import {bed,foragePeriod} from '../src/crab-rig.js'

const group=new T.Group(),residents=[],motion=[]
const V=(...args)=>new T.Vector3(...args)
function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...point((i%(n+1))/n,Math.floor(i/(n+1))/m))
 return g
}
function mesh(g,m){
 const o=new T.Mesh(g,m)
 group.add(o)
 return o
}
const material=(_f,_v,opts={},uniforms={})=>new T.ShaderMaterial({side:T.DoubleSide,...opts,uniforms})
const k=kit({grid,mesh,material},null,8261)
const school=Array.from({length:3},()=>[new T.BoxGeometry(),material()])
buildTrench({k,group,material,residents,motion,animal:([g,m])=>mesh(g,m),school})
const ground=group.children.find(o=>o.material.uniforms.bedContact)

test('trench relief, gravel and shell valves share one bounded opaque batch',()=>{
 const {attributes,index}=ground.geometry
 const {position:p,normal,uv}=attributes
 assert.equal(ground.material.transparent,false)
 assert.ok(index.array instanceof Uint16Array&&index.count/3<68000)
 for(const a of Object.values(attributes))assert.ok(a.array.every(Number.isFinite))
 const shells=[],v=V()
 for(let i=0;i<p.count;i++){
  assert.ok(v.fromBufferAttribute(normal,i).lengthSq()>.9)
  const {x,y,z}=v.fromBufferAttribute(p,i)
  assert.ok(x>11.75&&x<20.69&&y>=0&&y<4.57&&z> -13.32&&z< -6.54)
  if(uv.getX(i)!==5)continue
  if(uv.getX(i-1)!==5||uv.getY(i-1)>uv.getY(i))shells.push(new T.Box3())
  shells.at(-1).expandByPoint(v)
 }
 assert.ok(shells.length>0&&shells.every(b=>b.min.y<bed&&b.max.y>bed))
 const {data}=ground.material.uniforms.bedContact.value.image
 assert.ok(data.length<=1024*1024&&data.includes(255)&&data.some(x=>x<128))
})

test('the swept footprints of all moving legs and feeding claws stay on open sand',()=>{
 const crabs=residents.filter(r=>r.model==='spider-crab').map(r=>r.o)
 assert.equal(crabs.length,3)
 const {position:p,uv}=crabs[0].geometry.attributes
 const toes=Array.from({length:8},()=>V(0,Infinity,0)),tips=[V(),V()]
 for(let i=0;i<p.count;i++){
  const id=uv.getX(i)
  if(id>=3&&id<=6){
   const toe=toes[id-3+(p.getX(i)>0?4:0)]
   if(p.getY(i)<toe.y)toe.fromBufferAttribute(p,i)
  }else if(id===13||id===17){
   const tip=tips[(id-13)/4]
   if(p.getY(i)>tip.y)tip.fromBufferAttribute(p,i)
  }
 }
 const tracks=crabs.map(()=>Array.from({length:10},()=>new T.Box3()))
 for(let t=0;t<2*foragePeriod;t+=.097){
  motion.forEach(f=>f(t))
  crabs.forEach((o,i)=>{
   o.updateMatrix()
   const {feet,chelae}=o.material.uniforms
   toes.forEach((toe,j)=>{
    const {x,y}=feet.value[j]
    tracks[i][j].expandByPoint(V(x,y,0).add(toe).applyMatrix4(o.matrix))
   })
   tips.forEach((tip,j)=>{
    const v=tip.clone().applyMatrix4(chelae.value[2+4*j])
    if(v.y<.143)tracks[i][8+j].expandByPoint(v.applyMatrix4(o.matrix))
   })
  })
 }
 const ray=new T.Raycaster(V(),V(0,-1,0))
 for(const b of tracks.flat()){
  assert.ok(!b.isEmpty())
  for(const [u,v] of [[0,0],[0,1],[1,0],[1,1],[.5,.5]]){
   ray.ray.origin.set(b.min.x+(b.max.x-b.min.x)*u,3.9,b.min.z+(b.max.z-b.min.z)*v)
   const hit=ray.intersectObject(ground,false)[0]
   assert.ok(hit&&Math.abs(hit.point.y-bed)<1e-5)
  }
 }
})
