import test from 'node:test'
import assert from 'node:assert/strict'
import {DoubleSide,Mesh,MeshBasicMaterial,Raycaster,Triangle,Vector3} from 'three'
import {pistolMesh} from '../src/pistol-shrimp.js'

const g=pistolMesh(),indices=g.index.array
const {position:p,normal:n,tint:tag,uv}=g.attributes
const mesh=new Mesh(g,new MeshBasicMaterial({side:DoubleSide}))
const verts=Array.from({length:p.count},(_,i)=>i)
const part=i=>uv.getX(i)
const point=i=>new Vector3().fromBufferAttribute(p,i)
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-6)

test('the macro shrimp fits one draw, with outward normals and watertight appendages',()=>{
 assert.equal(g.groups.length,0)
 assert.ok(indices.length/3<=22000)
 for(const key of ['position','normal','uv','tint'])assert.ok(g.attributes[key].array.every(Number.isFinite))
 const tri=new Triangle(),norm=new Vector3(),v=new Vector3(),edges=new Map()
 for(let i=0;i<indices.length;i+=3){
  tri.setFromAttributeAndIndices(p,indices[i],indices[i+1],indices[i+2])
  assert.ok(tri.getArea()>1e-10)
  tri.getNormal(norm)
  for(let j=0;j<3;j++){
   const a=indices[i+j],b=indices[i+(j+1)%3]
   assert.equal(part(a),part(b))
   assert.ok(norm.dot(v.fromBufferAttribute(n,a))>0)
   const edge=a*p.count+b
   assert.ok(!edges.has(edge))
   edges.set(edge,b*p.count+a)
  }
 }
 for(const reverse of edges.values())assert.ok(edges.has(reverse))
})

test('each limb section begins inside an earlier shell and antennae emerge below the eyes',()=>{
 const ray=new Raycaster(),direction=new Vector3(.23,1,.1023).normalize()
 const roots=verts.filter(i=>uv.getY(i)===0)
 for(const root of roots.slice(1)){
  ray.set(point(root),direction)
  // A ray from the root crosses an enclosing piece an odd number of times.
  const inside=new Set()
  for(const {face} of ray.intersectObject(mesh)){
   if(face.a>=root)continue
   let start=face.a
   while(uv.getY(start)>0)start--
   if(inside.has(start))inside.delete(start)
   else inside.add(start)
  }
  assert.ok(inside.size>0,`unseated root at vertex ${root}`)
  if([10,11].includes(part(root)))assert.deepEqual([...inside].map(part),[3])
 }
 for(const side of [-1,1]){
  const eye=new Vector3(.154,.039,.047*side)
  const sight=new Vector3(.5,.5,side).normalize()
  ray.set(eye.clone().add(sight),sight.clone().negate())
  assert.equal(part(ray.intersectObject(mesh)[0].face.a),2)
 }
})

test('six walking feet stand on sand and unequal claws meet the scoop without penetrating the bed',()=>{
 const feet=verts.filter(i=>part(i)===4&&p.getY(i)<-.13499)
 assert.equal(feet.length,6)
 close(g.boundingBox.min.y,-.135)
 close(g.boundingBox.min.x,-.5)
 for(const side of [-1,1]){
  assert.equal(feet.filter(i=>tag.getZ(i)===side).length,3)
  const arm=verts.filter(i=>part(i)===7&&tag.getZ(i)===side)
  const tip=arm.reduce((a,b)=>p.getX(a)>p.getX(b)?a:b)
  close(p.getX(tip),side>0?.5:.443)
  const heights=arm.map(i=>{
   const s=Math.max(0,Math.min(1,(p.getX(i)-.449)/.045))
   return p.getY(i)-(side>0?.024+.006*s*s*(3-2*s):.029)
  })
  const low=Math.min(...heights)
  assert.ok(low>=-.135&&low<-.13)
  if(side>0){
   const scoop=new Vector3(.585,-.129,.07)
   const contact=point(tip).add(new Vector3(.075,-.03,-.016))
   assert.ok(contact.distanceTo(scoop)<.03)
  }
 }
})

test('the goby feeler has a single pinned tip, with space for the moving target',()=>{
 const tips=verts.filter(i=>part(i)===10&&uv.getY(i)===1)
 assert.equal(tips.length,1)
 assert.ok(point(tips[0]).distanceTo(new Vector3(.55,.35,-.52))<1e-6)
 for(const x of [.2,1.14])for(const y of [.1,.4])for(const z of [-.6,-.31]){
  assert.ok(g.boundingSphere.containsPoint(new Vector3(x,y,z)))
 }
})
