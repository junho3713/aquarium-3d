import test from 'node:test'
import assert from 'node:assert/strict'
import {DoubleSide,Mesh,MeshBasicMaterial,Raycaster,Triangle,Vector3} from 'three'
import {mandarinMesh} from '../src/mandarin.js'
import {reefLOD} from '../src/school-mesh.js'

const high=mandarinMesh(),low=reefLOD(high)
const material=new MeshBasicMaterial({side:DoubleSide})
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,`${a} is not within tolerance of ${b}`)

test('the dragonet fits one draw and uses a lighter distant index on the same moving skin',()=>{
 assert.notEqual(high,low)
 assert.ok(high.index.count<=18000*3)
 assert.ok(low.index.count<high.index.count*.45)
 close(high.boundingBox.max.x-high.boundingBox.min.x,1)
 const {position,normal,uv}=high.attributes
 for(const key of ['position','normal','uv','tint']){
  assert.equal(high.attributes[key],low.attributes[key])
  assert.ok(high.attributes[key].array.every(Number.isFinite))
 }
 const tri=new Triangle(),n=new Vector3(),v=new Vector3()
 for(const g of [high,low]){
  assert.equal(g.groups.length,0)
  const index=g.index.array,parts=new Set()
  for(let i=0;i<index.length;i+=3){
   const a=index[i],b=index[i+1],c=index[i+2]
   const part=Math.floor(uv.getX(a))
   parts.add(part)
   assert.equal(Math.floor(uv.getX(b)),part)
   assert.equal(Math.floor(uv.getX(c)),part)
   tri.setFromAttributeAndIndices(position,a,b,c)
   assert.ok(tri.getArea()>1e-10)
   assert.ok(tri.getNormal(n).dot(v.fromBufferAttribute(normal,a))>0)
  }
  assert.deepEqual(parts,new Set([0,1,2,3,4,5,6,7,8]))
  const fan=index.findIndex(i=>Math.floor(uv.getX(i))===4)
  assert.ok(index.subarray(fan).every(i=>Math.floor(uv.getX(i))===4))
 }
})

test('the first spine clears the second sail and both pairs of lateral fans reach past the body',()=>{
 for(const g of [high,low]){
  const {position:p,uv}=g.attributes
  let first=0,second=0,pectoral=0,pelvic=0,underside=0,body=0
  const sides=new Set(),eyes=[]
  for(const i of new Set(g.index.array)){
   const part=Math.floor(uv.getX(i)),y=p.getY(i),z=p.getZ(i)
   if(part===0)body=Math.max(body,Math.abs(z))
   if(part===1)first=Math.max(first,y)
   if(part===2)second=Math.max(second,y)
   if(part===4||part===5)sides.add(Math.sign(z)*part)
   if(part===4)pectoral=Math.max(pectoral,Math.abs(z))
   if(part===5){pelvic=Math.max(pelvic,Math.abs(z));underside=Math.min(underside,y)}
   if(part===7&&uv.getY(i)===0)eyes.push(new Vector3().fromBufferAttribute(p,i))
  }
  assert.equal(eyes.length,2)
  assert.ok(eyes[0].z*eyes[1].z<0)
  assert.ok(eyes.every(p=>p.x>.36&&p.y>.05&&p.y<.083))
  assert.ok(first>second+.095&&second>.178)
  assert.deepEqual(sides,new Set([-4,4,-5,5]))
  assert.ok(pectoral>body*2&&pelvic>body*1.68&&underside<-.146)
 }
})

test('fin roots, eye sockets and the return of the lip are buried on both meshes',()=>{
 const ray=new Raycaster(),v=new Vector3()
 for(const g of [high,low]){
  const trunk=g.clone(),mesh=new Mesh(trunk,material)
  const {position:p,uv}=g.attributes
  trunk.setDrawRange(0,g.index.array.findIndex(i=>uv.getX(i)>=1))
  const embedded=new Set()
  for(const i of new Set(g.index.array)){
   const part=Math.floor(uv.getX(i)),span=uv.getY(i)
   const pupil=part===7&&span===0
   if(!part||(!pupil&&span!==(part<7?0:1)))continue
   v.fromBufferAttribute(p,i)
   const side=Math.sign(v.z)||1
   ray.ray.origin.set(v.x,v.y,side)
   ray.ray.direction.set(0,0,-side)
   const hit=ray.intersectObject(mesh,false)[0]
   assert.ok(hit)
   const distance=(v.z-hit.point.z)*side
   if(pupil)assert.ok(distance>.007&&distance<.036)
   else assert.ok(distance<-.002,`part ${part} at ${v.toArray()}`)
   embedded.add(part)
  }
  assert.equal(embedded.size,8)
 }
})

test('the suction cup surrounds the live prey contact point throughout projection',()=>{
 const ray=new Raycaster(),v=new Vector3(),d=new Vector3()
 ray.ray.direction.set(-1,0,0)
 for(const source of [high,low])for(const amount of [0,.25,.5,.75,1]){
  const g=source.clone(),{position:p,tint,uv}=g.attributes
  const mesh=new Mesh(g,material),rim=[]
  for(let i=0;i<p.count;i++){
   if(uv.getX(i)<8)continue
   v.fromBufferAttribute(p,i).addScaledVector(d.fromBufferAttribute(tint,i),amount)
   p.setXYZ(i,v.x,v.y,v.z)
   if(uv.getY(i)===.5&&Math.abs(v.z)<.0001)rim.push(v.clone())
  }
  assert.equal(rim.length,2)
  const lip=rim[0].clone().lerp(rim[1],.5)
  close(lip.x,.499+.036*amount)
  close(lip.y,-.032-.021*amount)
  close(lip.z,0)
  assert.ok(rim[0].distanceTo(rim[1])>.011+.023*amount)
  g.computeBoundingBox()
  g.computeBoundingSphere()
  ray.ray.origin.set(1,lip.y,0)
  const hit=ray.intersectObject(mesh,false)[0]
  assert.equal(Math.floor(hit.uv.x),8)
  assert.ok(hit.uv.y<.34&&lip.x-hit.point.x>.014)
 }
})
