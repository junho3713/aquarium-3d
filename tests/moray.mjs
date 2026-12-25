import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {buildMoray} from '../src/moray.js'

function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...point(i%(n+1)/n,Math.floor(i/(n+1))/m))
 g.computeVertexNormals()
 return g
}
function paint(g,c){
 const values=new Float32Array(g.attributes.position.count*3)
 for(let i=0;i<values.length;i+=3)values.set(c,i)
 return g.setAttribute('tint',new T.BufferAttribute(values,3))
}
const material=()=>new T.MeshBasicMaterial({side:T.DoubleSide})
const mesh=new T.Mesh(...buildMoray({grid,paint,material}))
const g=mesh.geometry,{position,normal,tint}=g.attributes
const V=(...xyz)=>new T.Vector3(...xyz)
const cast=(origin,dir)=>new T.Raycaster(origin,dir).intersectObject(mesh,false)
const part=hit=>tint.getX(hit.face.a)

test('the den and cleaner share one indexed metre-long moray',()=>{
 g.computeBoundingBox()
 assert.equal(g.userData.species,'moray')
 assert.equal(g.boundingBox.min.x,-.5)
 assert.equal(g.boundingBox.max.x,.5)
 assert.ok(g.index.count/3<=28432)
 assert.equal(g.groups.length,0)
 for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
 const n=V()
 for(let i=0;i<normal.count;i++)assert.ok(n.fromBufferAttribute(normal,i).length()>.99)
})

test('both eyes, branchial openings and hollow nostril rims are exposed',()=>{
 for(const s of [-1,1]){
  for(const [x,y,id] of [[.418,.021,3],[.256,.003,5],[.486,.032,6]]){
   const hits=cast(V(x,y,s),V(0,0,-s))
   assert.equal(part(hits[0]),id)
  }
  const axis=V(.61,1,.25*s).normalize()
  const outside=V(.4857,.0332,.019*s).addScaledVector(axis,.16)
  const [bore]=cast(outside,axis.negate())
  assert.equal(part(bore),6)
  assert.ok(bore.distance>.164,'the bore returns inside the tube')
 }
})

test('upper and lower teeth seat in the gums and hook back towards the throat',()=>{
 for(const tag of [12,15]){
  const teeth=[]
  for(let i=0;i<tint.count;i++){
   if(tint.getX(i)!==tag||tint.getZ(i)!==0)continue
   if(tint.getY(i)===0)teeth.push(V().fromBufferAttribute(position,i))
   if(tint.getY(i)===1)assert.ok(position.getX(i)<teeth.at(-1).x)
  }
  assert.ok(teeth.length>=20)
  for(const root of teeth){
   const direction=V(0,tag===12?1:-1,0)
   const gum=cast(root.clone().addScaledVector(direction,-.03),direction).find(hit=>part(hit)===tag-1)
   assert.ok(gum&&gum.point.distanceTo(root)<.005,'floating tooth at '+root.toArray())
  }
 }
})
