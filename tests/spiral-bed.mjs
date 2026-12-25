import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {spiralBed} from '../src/spiral-bed.js'
function grid(n,m,sample){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position,indices=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const s=j*(n+1)+i
  p.setXYZ(s,...sample(i/n,j/m))
  if(i*j)indices.push(s-n-2,s-n-1,s,s-n-2,s,s-1)
 }
 g.setIndex(indices)
 g.computeVertexNormals()
 return g
}
function build(ancient){
 const group=new T.Group()
 const material=(body,pose,opts,uniforms,frag,vert)=>new T.ShaderMaterial({fragmentShader:frag+body,vertexShader:vert+pose,uniforms,side:T.DoubleSide,...opts})
 const mesh=(g,m)=>new T.Mesh(g,m)
 const k=kit({mesh,grid,material},null,1526)
 const obj=spiralBed({k,group,material},ancient)
 return {g:obj.geometry,obj,k,group}
}

for(const ancient of [true,false]){
 const {g,obj,k,group}=build(ancient),{position:p,normal,uv}=g.attributes
 const point=i=>new T.Vector3().fromBufferAttribute(p,i)
 const kind=i=>uv.getX(i)
 const label=ancient?'Mesozoic':'modern'
 test(label+' scenery fits one opaque draw with a local sand contact map',()=>{
  assert.deepEqual(group.children,[obj])
  assert.equal(k.objects.length,1)
  assert.equal(g.groups.length,0)
  assert.ok(g.index.count/3<40000)
  assert.ok(g.index.array.every(i=>i<p.count))
  for(const a of Object.values(g.attributes)){
   assert.equal(a.count,p.count)
   assert.ok(a.array.every(Number.isFinite))
  }
  const n=new T.Vector3(),tags=new Set()
  for(let i=0;i<p.count;i++){
   assert.ok(Math.abs(n.fromBufferAttribute(normal,i).length()-1)<1e-5)
   tags.add(kind(i))
  }
  assert.deepEqual(tags,new Set([1,2,3,4,5,6,7]))
  const {bedContact,bedWarmth}=obj.material.uniforms
  assert.equal(bedWarmth.value,Number(ancient))
  const {data}=bedContact.value.image
  assert.ok(data.some(q=>q>150)&&data.some(q=>q===0))
  assert.equal(obj.material.transparent,false)
 })

 test(label+' reef clears the swim lane, including every edge at maximum current',()=>{
  const index=g.index.array
  for(let i=0;i<index.length;i+=3){
   let x0=Infinity,x1=-Infinity,d0=Infinity,d1=-Infinity,h0=Infinity,h1=-Infinity
   for(let j=i;j<i+3;j++){
    const a=index[j],tag=kind(a)
    const w=tag>=4&&tag<=6?uv.getY(a)**2:0
    x0=Math.min(x0,p.getX(a)-.027*w);x1=Math.max(x1,p.getX(a)+.027*w)
    h0=Math.min(h0,p.getY(a)-.004*w);h1=Math.max(h1,p.getY(a)+.004*w)
    d0=Math.min(d0,-p.getZ(a)-.011*w);d1=Math.max(d1,-p.getZ(a)+.011*w)
   }
   assert.ok(x0>=-2.21&&x1<=2.21&&d0>0&&d1<=2.12)
   assert.ok(h0>=.61&&h1<2.12)
   if(d0<1.68){
    assert.ok(h1<=1.72)
    if(x0<1.58&&x1> -1.58)assert.ok(h1<=.92)
   }
  }
 })

 test(label+' sand is continuous and all sea lilies and sponges are seated on stone',()=>{
  const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0)
  const ground=(x,z,tag)=>{
   ray.set(new T.Vector3(x,3,z),down)
   return ray.intersectObject(obj,false).find(h=>kind(h.face.a)===tag)?.point.y
  }
  for(const x of [-2.18,-1.54,-.51,.035,1.51,2.18]){
   for(const z of [-.013,-.853,-1.65,-2.103]){
    const floor=ground(x,z,1)
    assert.ok(floor>.61&&floor<.76)
   }
  }
  let stems=0,arms=0,sponges=0
  for(let i=1;i<p.count;i++){
   if(kind(i)===5&&kind(i-1)!==5)arms++
   const stalk=kind(i)===4&&kind(i-1)!==4
   const sponge=kind(i)===7&&Math.abs(uv.getY(i)-.33)<1e-4&&uv.getY(i)!==uv.getY(i-1)
   if(!stalk&&!sponge)continue
   if(stalk)stems++
   else sponges++
   const root=point(i).lerp(point(i+(stalk?3:4)),.5)
   const stone=ground(root.x,root.z,2)
   assert.ok(stone>root.y+.009&&stone<root.y+.071)
  }
  assert.equal(stems,ancient?7:4)
  assert.equal(arms,10*stems)
  assert.ok(sponges>=8)
 })
}
