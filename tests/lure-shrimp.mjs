import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {lureShrimp} from '../src/lure-shrimp.js'

function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m)
 const attr=g.attributes.position
 for(let i=0;i<attr.count;i++)attr.setXYZ(i,...point(i%(n+1)/n,Math.floor(i/(n+1))/m))
 g.computeVertexNormals()
 return g
}

const material=new T.MeshBasicMaterial({side:T.DoubleSide})
const mesh=g=>new T.Mesh(g,material)
const k=kit({grid,mesh},null,7281)
const parts=[],add=k.add
k.add=(g,col,tag)=>{
 parts.push({g,tag,object:mesh(g)})
 return add(g,col,tag)
}
lureShrimp(k)
const shrimp=k.flush(null,false)
const grouped=tag=>parts.filter(p=>p.tag===tag)

test('a single light shrimp mesh with a 21 cm body and paired long flagella',()=>{
 assert.equal(k.objects.length,1)
 const g=shrimp.geometry
 assert.ok(g.index.count/3<9000)
 for(const attr of Object.values(g.attributes))assert.ok(attr.array.every(Number.isFinite))
 const {position,normal,uv}=g.attributes,p=new T.Vector3(),extent=new T.Box3()
 for(let i=0;i<position.count;i++){
  assert.ok(Math.abs(p.fromBufferAttribute(normal,i).length()-1)<1e-5)
  if(uv.getX(i)!==3)extent.expandByPoint(p.fromBufferAttribute(position,i))
 }
 assert.ok(Math.abs(extent.min.x+.119)<.001&&Math.abs(extent.max.x-.091)<.001)
 const antennae=grouped(3)
 assert.equal(antennae.length,6)
 const tips=antennae.map(({g})=>new T.Box3().setFromBufferAttribute(g.attributes.position))
 const pair=tips.filter(b=>b.max.x>.2)
 assert.equal(pair.length,2)
 assert.ok(pair.every(b=>b.max.x<.215))
 assert.ok(pair.some(b=>b.max.z>.08)&&pair.some(b=>b.min.z<-.08))
 assert.equal(grouped(5).length,20)
 assert.equal(grouped(6).length,5)
})

test('appendages start inside the shell, their branch or a matching socket',()=>{
 // Average each first ring without weighting its duplicate seam. The
 // eye stalks are checked separately against the eye surfaces.
 const ray=new T.Raycaster(),direction=new T.Vector3(.2,.73,.31).normalize()
 for(const part of parts){
  const {g,tag}=part
  if(tag===0||tag===2)continue
  const {position,tint}=g.attributes
  const root=new T.Vector3(),point=new T.Vector3()
  let count=0
  for(let i=0;i<position.count-1;i++){
   if(tint.getX(i)!==0)continue
   root.add(point.fromBufferAttribute(position,i))
   count++
  }
  // One final ring point closes the circumference.
  root.sub(point).divideScalar(count-1)
  ray.set(root,direction)
  assert.ok(parts.some(other=>other!==part&&ray.intersectObject(other.object,false).length%2===1),
   `detached part ${tag} at ${root.toArray()}`)
 }
})

test('both compound eyes sit on the stalks and retain clear outward sight lines',()=>{
 const eyes=grouped(2)
 assert.equal(eyes.length,2)
 const ray=new T.Raycaster()
 for(const eye of eyes){
  const centre=new T.Box3().setFromBufferAttribute(eye.g.attributes.position).getCenter(new T.Vector3())
  const side=Math.sign(centre.z)
  ray.set(centre,new T.Vector3(-.41,-.39,-.82*side).normalize())
  const stalk=grouped(1).some(part=>ray.intersectObject(part.object,false)[0]?.distance<.005)
  assert.ok(stalk)
  const view=new T.Vector3(.47,.17,side).normalize()
  ray.set(centre.addScaledVector(view,.23),view.negate())
  const hit=ray.intersectObject(shrimp,false)[0]
  assert.equal(shrimp.geometry.attributes.uv.getX(hit.face.a),2)
 }
})
