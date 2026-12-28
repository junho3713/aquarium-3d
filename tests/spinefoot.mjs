import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {spinefoot} from '../src/spinefoot.js'
import {kit} from '../src/landscapes.js'
const group=new T.Group(),motion=[],residents=[]
function mesh(g,m){
 const o=new T.Mesh(g,m)
 group.add(o)
 return o
}
function material(fragmentShader,swim,opts,uniforms,decl,vertex){
 return new T.ShaderMaterial({fragmentShader:decl+fragmentShader,vertexShader:vertex+swim,uniforms,side:T.DoubleSide,...opts})
}
const k=kit({mesh,material},null,60)
const hero=spinefoot({k,material,motion,residents})

const V=()=>new T.Vector3()
const radius=info=>info.length*info.o.geometry.boundingSphere.radius

test('one selectable rabbitfish per mesh, shared companion anatomy and independent strokes',()=>{
 assert.ok(residents.length>=9&&residents.length<=14)
 assert.equal(group.children.length,residents.length)
 assert.equal(motion.length,residents.length)
 assert.equal(hero.info,residents[0])
 assert.equal(hero.pose,motion[0])
 assert.equal(hero.info.length,.23)
 const strokes=new Set()
 let total=0
 for(const [i,{o,model,length,featured}] of residents.entries()){
  assert.equal(model,'rabbitfish')
  assert.equal(featured,i===0)
  assert.equal(o.parent,group)
  assert.ok(o.position.y>.68)
  assert.ok(length>=.14&&length<=.23)
  assert.deepEqual(o.scale.toArray(),[length,length,length])
  assert.equal(o.material.transparent,false)
  if(i>1)assert.equal(o.geometry,residents[1].o.geometry)
  strokes.add(o.material.uniforms.shoal.value)
  total+=o.geometry.index.count/3
 }
 assert.equal(strokes.size,residents.length)
 assert.ok(total<=65000)
})

test('closed torso seam, intact fins and a culling sphere enclosing the full stroke',()=>{
 for(const {o} of residents.slice(0,2)){
  const g=o.geometry,{position:p,normal,uv}=g.attributes
  for(const a of Object.values(g.attributes))assert.ok(a.count===p.count&&a.array.every(Number.isFinite))
  const a=V(),b=V(),c=V(),edges=new Map()
  for(let j=0;j<g.index.count;j+=3){
   const ids=[0,1,2].map(i=>g.index.getX(j+i))
   for(const [i,v] of [a,b,c].entries())v.fromBufferAttribute(p,ids[i])
   assert.ok(a.sub(c).cross(b.sub(c)).lengthSq()>1e-19)
   if(uv.getX(ids[0])!==0)continue
   for(let i=0;i<3;i++){
    const m=ids[i],n=ids[(i+1)%3],key=Math.min(m,n)*p.count+Math.max(m,n)
    edges.set(key,1+(edges.get(key)||0))
   }
  }
  assert.ok(edges.size>1500)
  for(const n of edges.values())assert.equal(n,2)
  for(let i=0;i<p.count;i++){
   assert.ok(Math.abs(a.fromBufferAttribute(normal,i).length()-1)<1e-5)
   // Conservative component displacements for jaw, gill and fin motion.
   // Squaring the arc transform adds at most curvature * x² * |z|
   // plus the Taylor remainder for angles under 0.55 radians.
   const type=uv.getX(i),fin=type===6?.032:type===7?.009:0
   const x=Math.abs(p.getX(i))+.62*fin
   const y=Math.abs(p.getY(i))+.29*fin+(p.getX(i)>.43?.0052:0)
   const tail=.177*Math.max(0,.248-p.getX(i))**2
   const z=1.064*Math.abs(p.getZ(i))+tail+fin+(type===3||type===4?.009:0)
   assert.ok(x*x+y*y+z*z+1.09*x*x*z+.0001<g.boundingSphere.radius**2)
  }
 }
})

test('the whole school turns smoothly, clear of the glass, meadow and close-up subject',()=>{
 const dt=.08,prev=residents.map(()=>V()),heading=residents.map(()=>new T.Quaternion())
 const cam=V(),sight=V(),other=V(),heroPos=hero.info.o.position
 const extreme=new T.Box3()
 for(let tick=0;tick<4200;tick++){
  for(const pose of motion)pose(tick*dt)
  extreme.expandByPoint(heroPos)
  cam.set(0,1.58,.685)
  sight.subVectors(heroPos,cam).normalize()
  for(const [i,info] of residents.entries()){
   const {o}=info,p=o.position,r=radius(info)
   assert.ok(Math.abs(p.x)+r<=(i===0?.90:3.54))
   assert.ok(p.y-r>=.68&&p.y+r<=1.55&&p.z-r>=-1.075&&p.z+r<=-.355)
   assert.ok(o.material.uniforms.shoal.value.toArray().every(Number.isFinite))
   if(tick){
    const speed=p.distanceTo(prev[i])/dt
    assert.ok(speed>.04&&speed<.33)
    assert.ok(o.quaternion.angleTo(heading[i])<1.8*dt)
   }
   prev[i].copy(p)
   heading[i].copy(o.quaternion)
   for(let j=0;j<i;j++)
    assert.ok(p.distanceTo(residents[j].o.position)>r+radius(residents[j])+.024)
   if(i){
    other.subVectors(p,cam)
    const depth=other.dot(sight)/cam.distanceTo(heroPos)
    assert.ok(other.cross(sight).length()>r+depth*radius(hero.info))
   }
  }
 }
 assert.ok(extreme.min.x<-.65&&extreme.max.x>.65)
 assert.ok(extreme.min.z<-.84&&extreme.max.z>-.61)
})

test('rabbitfish alternate arcs around the grass with crossings through the middle',()=>{
 const p=hero.info.o.position,passes=[]
 let left=false
 for(let t=0;t<310;t+=.05){
  hero.pose(t)
  if(p.x<-.2)left=true
  if(left&&p.x>=0){
   passes.push(p.z)
   left=false
  }
 }
 assert.ok(passes.length>10)
 assert.ok(passes.some(z=>z>-.61)&&passes.some(z=>z<-.84))
 assert.ok(passes.some(z=>Math.abs(z+.73)<.073))
})
