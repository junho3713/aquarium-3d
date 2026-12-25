import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {treeWorms,wormAlarm,wormCycle} from '../src/tree-worms.js'
import {kit} from '../src/landscapes.js'

const group=new T.Group()
function mesh(g,m){
 const o=new T.Mesh(g,m)
 group.add(o)
 return o
}
function material(fragmentShader,swim,opts,uniforms,decl,vertex){
 return new T.ShaderMaterial({fragmentShader,vertexShader:vertex+swim,uniforms,side:T.DoubleSide,...opts})
}
const k=kit({material,mesh},null,18)
const o=treeWorms({k,material}),g=o.geometry,far=o.userData.farCount
const {position,normal,uv,foot,growth,closed}=g.attributes
const read=(a,i)=>new T.Vector3().fromBufferAttribute(a,i)
const point=i=>read(position,i)
const sites=new Map()
for(let i=0;i<position.count;i++)if(uv.getX(i)>0){
 const x=foot.getX(i)
 if(!sites.has(x))sites.set(x,[])
 sites.get(x).push(i)
}

test('one indexed draw with shared, independently drawable near and far ranges',()=>{
 assert.deepEqual(group.children,[o])
 assert.equal(o.material.transparent,false)
 assert.deepEqual(g.drawRange,{start:far,count:Infinity})
 assert.ok(far%3===0&&far/3<2500&&g.index.count/3<65000)
 assert.equal(g.index.array.BYTES_PER_ELEMENT,2)
 for(const a of Object.values(g.attributes)){
  assert.equal(a.count,position.count)
  assert.ok(a.array.every(Number.isFinite))
 }
 for(let i=0;i<normal.count;i++)assert.ok(Math.abs(read(normal,i).lengthSq()-1)<1e-5)
 const index=g.index.array
 for(let i=0;i<index.length;i+=3){
  const a=index[i],b=index[i+1],c=index[i+2],p=point(a)
  assert.equal(uv.getX(a),uv.getX(b))
  assert.equal(uv.getX(a),uv.getX(c))
  assert.ok(point(b).sub(p).cross(point(c).sub(p)).lengthSq()>1e-30)
 }
 const {min,max}=g.boundingBox
 assert.ok(min.x>=-.195&&max.x<=.195&&min.z>=-.147&&max.z<=.147)
 assert.ok(min.y<-.07&&max.y>.11&&max.y<.14)
})

test('all five mouths are embedded, each with two rising fans and a lid over the opening',()=>{
 assert.equal(sites.size,5)
 const core=Array.from(g.index.array.slice(far)).filter(i=>uv.getX(i)===0)
 const host=new T.Mesh(new T.BufferGeometry().setAttribute('position',position).setIndex(core),o.material)
 for(const ids of sites.values()){
  const base=read(foot,ids[0]),axis=read(growth,ids[0])
  const ray=new T.Raycaster(base.clone().addScaledVector(axis,.08),axis.clone().negate())
  const grade=.08-ray.intersectObject(host,false)[0].distance
  assert.ok(Math.abs(grade)<.001)
  const tips=ids.filter(i=>uv.getX(i)===4&&uv.getY(i)===1)
  const side=new T.Vector3(1,0,0).projectOnPlane(axis).normalize()
  for(const sign of [-1,1]){
   const crown=tips.map(i=>point(i).sub(base)).filter(p=>p.dot(side)*sign>.003)
   assert.ok(crown.length>30)
   const heights=crown.map(p=>p.dot(axis))
   assert.ok(Math.min(...heights)>.004&&Math.max(...heights)>.018)
  }
  const cap=ids.filter(i=>uv.getX(i)===2)
  assert.ok(cap.length>80)
  for(const i of cap){
   const p=read(closed,i).sub(base)
   assert.ok(p.clone().projectOnPlane(axis).length()<.0032)
  }
  assert.ok(cap.some(i=>read(closed,i).sub(base).dot(axis)>grade+.001))
  for(const i of tips){
   const scale=closed.getX(i),delta=point(i).sub(base)
   assert.ok(.134*delta.dot(axis)-.0092*scale<grade-.002)
   assert.ok(delta.cross(axis).length()*closed.getY(i)<.0018*scale)
  }
 }
})

test('the largest pair stays visible above the Porites from the tunnel at both resolutions',()=>{
 const aim=new T.Vector3(0,.101,.062)
 const eye=aim.clone().addScaledVector(new T.Vector3(0,Math.sin(.32),Math.cos(.32)),.55)
 try{
  for(const [start,count] of [[0,far],[far,Infinity]]){
   g.setDrawRange(start,count)
   for(const sign of [-1,1]){
    const hits=[]
    for(const h of [-.005,0,.005])for(const x of [.006,.009,.012,.015]){
     const dir=aim.clone().add(new T.Vector3(x*sign,h,0)).sub(eye).normalize()
     const hit=new T.Raycaster(eye,dir).intersectObject(o,false)[0]
     if(hit&&uv.getX(hit.face.a)>=3&&foot.getX(hit.face.a)===0)hits.push(hit)
    }
    // A bare helical stalk can be seen from here but leaves large gaps
    // between the whorls. Sample coverage across each fan separately.
    assert.ok(hits.length>=10)
   }
  }
 }finally{g.setDrawRange(far,Infinity)}
})

test('the alarm and the individual retreats follow a passing fish from left to right',()=>{
 let prev=-1
 const wakeTimes=new Set()
 for(const x of [...sites.keys()].sort((a,b)=>a-b)){
  const i=sites.get(x)[0],start=foot.getW(i),wake=growth.getW(i)
  assert.ok(start>prev&&wormAlarm(start)>.9)
  assert.ok(wake-start>2&&wake+4.1<wormCycle&&wormAlarm(wake)===0)
  prev=start;wakeTimes.add(wake)
 }
 assert.equal(wakeTimes.size,5)
 assert.equal(wormAlarm(0),0)
 for(let j=-600;j<600;j++){
  const t=j/20,a=wormAlarm(t)
  assert.ok(a>=0&&a<=1&&Math.abs(a-wormAlarm(t+wormCycle))<1e-8)
 }
})
