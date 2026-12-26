import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {buildRingedSeal,sealCatch} from '../src/ringed-seal.js'
import {breathPeriod,frontSeal} from '../src/seal-time.js'

function scene(){
 const grid=(n,m,fn)=>{
  const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
  for(let i=0;i<p.count;i++)p.setXYZ(i,...fn(i%(n+1)/n,Math.floor(i/(n+1))/m))
  g.computeVertexNormals()
  return g
 }
 const group=new T.Group(),residents=[]
 const material=(_,__,opts,uniforms)=>new T.ShaderMaterial({uniforms})
 const k=kit({grid,mesh:(g,m)=>new T.Mesh(g,m),material},group,1972)
 const spawn=buildRingedSeal({k,group,residents,material})
 const {o,pose}=spawn(1.32,.093),other=spawn(1.417,.547)
 const sample=new Float64Array(11)
 function at(t){
  const p=frontSeal(t,sample)
  o.position.set(p[1],p[2],-p[3])
  o.rotation.set(p[6],p[4],p[5],'YZX')
  pose(t,p[8],p[7],p[9],p[10])
  other.pose(t)
  return o.material.uniforms.sealBite.value
 }
 return {o,other:other.o,at,prey:group.children.find(mesh=>mesh.isInstancedMesh)}
}

test('only the front swimmer opens its jaws, takes a fish and swallows',()=>{
 const {o,at,other,prey}=scene()
 assert.equal(o.geometry,other.geometry)
 const m=new T.Matrix4(),p=new T.Vector3()
 for(const n of [1,0,3]){
  const t=sealCatch+n*breathPeriod
  assert.equal(at(t-.72).x,0)
  assert.equal(at(t-.25).x,1)
  assert.equal(at(t).x,1)
  assert.equal(other.material.uniforms.sealBite.value.x,0)
  const count=prey.count
  prey.getMatrixAt(count-1,m)
  p.setFromMatrixPosition(m)
  assert.ok(p.y<2.25&&p.y>.5&&p.z< -37.31)
  o.worldToLocal(p)
  assert.ok(p.distanceTo(new T.Vector3(.477,.008,0))<.041)
  assert.equal(at(t+.07).x,1)
  const first=at(t+.31).clone(),last=at(t+.61).clone()
  assert.equal(first.x,0)
  assert.ok(first.y>.9&&first.z>last.z+.06)
  assert.equal(prey.count,count-1)
  assert.equal(at(t+1).y,0)
 }
})

test('the mouth opens into a recessed lining with no hole through the skull',()=>{
 const {o,at}=scene()
 const g=o.geometry.clone(),{position:p,tint,uv}=g.attributes
 const surface=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide}))
 const ray=new T.Raycaster(new T.Vector3(.6,.015,0),new T.Vector3(-1,0,0))
 const closed=ray.intersectObject(surface)[0].point.x
 const gape=at(sealCatch).x
 for(let i=0;i<p.count;i++)if(uv.getX(i)===1){
  const x=p.getX(i),y=p.getY(i)
  const a=-.738*gape*tint.getZ(i)*T.MathUtils.smoothstep(x,.418,.45)
  p.setXY(i,.418+(x-.418)*Math.cos(a)-(y-.031)*Math.sin(a),
   .031+(x-.418)*Math.sin(a)+(y-.031)*Math.cos(a))
 }
 for(const z of [-.012,0,.012]){
  ray.ray.origin.z=z
  const hit=ray.intersectObject(surface)[0]
  assert.ok(hit.point.x>.415&&hit.point.x<closed-.012)
 }
})
