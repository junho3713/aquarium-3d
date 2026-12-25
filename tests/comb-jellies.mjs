import test from 'node:test'
import assert from 'node:assert/strict'
import {BufferGeometry,Float32BufferAttribute,Group,Mesh,ShaderMaterial,DoubleSide,Vector3} from 'three'
import {kit} from '../src/landscapes.js'
import {buildCombJellies,combFocus} from '../src/comb-jellies.js'
const group=new Group(),residents=[],motion=[]
function grid(n,m,fn){
 const index=[],points=[]
 for(let y=0;y<=m;y++)for(let x=0;x<=n;x++){
  const i=points.length/3
  points.push(...fn(x/n,y/m))
  if(x&&y)index.push(i-n-2,i-n-1,i,i-n-2,i,i-1)
 }
 const g=new BufferGeometry().setIndex(index).setAttribute('position',new Float32BufferAttribute(points,3))
 g.computeVertexNormals()
 return g
}
const material=(fragmentShader,vertexShader,opts)=>new ShaderMaterial({fragmentShader,vertexShader,side:DoubleSide,...opts})
const k=kit({grid,material,mesh(g,m){const o=new Mesh(g,m);group.add(o);return o}},null,906)
buildCombJellies({k,group,material,residents,motion})

test('sortable comb jellies share two meshes and one translucent material',()=>{
 assert.equal(group.children.length,residents.length)
 assert.ok(residents.length>=20&&residents.length<=32)
 assert.equal(residents.filter(f=>f.featuredBloom).length,1)
 assert.ok(residents[0].featuredBloom)
 const skins=new Set(),meshes=new Set()
 let triangles=0
 for(const {o,length,model} of residents){
  assert.equal(model,'comb-jelly')
  assert.equal(o.parent,group)
  assert.equal(o.scale.x,length)
  assert.ok(length>=.1&&length<=.17)
  assert.equal(o.renderOrder,2)
  assert.ok(o.material.transparent&&!o.material.depthWrite&&o.material.forceSinglePass)
  skins.add(o.material);meshes.add(o.geometry)
  triangles+=o.geometry.index.count/3
 }
 assert.equal(skins.size,1)
 assert.equal(meshes.size,2)
 assert.ok(triangles<80000)
})

test('eight attached comb rows, four reaching the longer oral lobes, at both levels of detail',()=>{
 for(const {o} of residents.slice(0,2)){
  const {position,normal,tint,uv}=o.geometry.attributes
  const rows=Array.from({length:8},()=>[]),tissue=[]
  let top=-1,bottom=1
  for(let i=0;i<position.count;i++){
   const p=new Vector3().fromBufferAttribute(position,i)
   assert.ok(p.length()<.535)
   assert.ok(Math.abs(new Vector3().fromBufferAttribute(normal,i).length()-1)<.001)
   top=Math.max(p.y,top)
   bottom=Math.min(p.y,bottom)
   if(uv.getX(i)===8){
    if(tint.getX(i)===.5)rows[tint.getZ(i)].push({p,v:tint.getY(i),plates:uv.getY(i)})
   }else tissue.push(p)
  }
  assert.ok(Math.abs(top-.5)<.001&&Math.abs(bottom+.5)<.001)
  let long=0
  for(const row of rows){
   assert.ok(row.length>=12)
   assert.equal(row[0].v,0)
   assert.equal(row.at(-1).v,1)
   const extension=row.at(-1).p.y<-.31
   if(extension)long++
   let path=0
   for(let i=0;i<row.length;i++){
    const {p,v,plates}=row[i]
    assert.ok(plates>=(extension?69:47)&&plates<=(extension?80:56))
    assert.ok(tissue.some(q=>p.distanceToSquared(q)<.0053**2))
    if(i){
     assert.ok(v>row[i-1].v)
     path+=p.distanceTo(row[i-1].p)
    }
   }
   assert.ok(Math.abs(path/row[0].plates-.0138)<.00016)
  }
  assert.equal(long,4)
 }
})

function frame(t){
 for(const move of motion)move(t)
}
test('swimmers keep clear of the pane, tank, neighbours and the featured sightline',()=>{
 const eye=new Vector3(0,1.58,.68),axis=new Vector3(),q=new Vector3(),focus=new Vector3()
 const previous=residents.map(()=>new Vector3())
 for(let time=0;time<=1350;time+=.25){
  frame(time)
  combFocus(time,focus)
  assert.ok(residents[0].o.position.equals(focus))
  axis.subVectors(focus,eye).normalize()
  for(let i=0;i<residents.length;i++){
   const {o,length}=residents[i],p=o.position
   const r=o.geometry.boundingSphere.radius*length
   assert.ok(Math.min(2.6-Math.abs(p.x),p.y-.57,3.32-p.y,-p.z,p.z+1.88)>r+.04)
   if(time)assert.ok(p.distanceTo(previous[i])<.25*(i===0?.043:.08))
   previous[i].copy(p)
   for(let j=0;j<i;j++){
    const f=residents[j]
    const gap=r+f.o.geometry.boundingSphere.radius*f.length+.02
    assert.ok(p.distanceToSquared(f.o.position)>gap*gap)
   }
   if(i){
    const depth=q.subVectors(p,eye).dot(axis)
    assert.ok(q.addScaledVector(axis,-depth).length()>r+.099*depth/focus.distanceTo(eye))
   }
  }
 }
 const states=residents.map(({o})=>[o.position.clone(),o.quaternion.clone()])
 frame(1.14);frame(1350)
 residents.forEach(({o},i)=>{
  assert.ok(o.position.equals(states[i][0]))
  assert.ok(o.quaternion.equals(states[i][1]))
 })
})
