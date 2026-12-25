import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {lagoon} from '../src/lagoon.js'

function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 // Use the same cell diagonal as ocean.js for narrow, twisted branches.
 const index=[]
 for(let i=0;i<p.count;i++){
  const col=i%(n+1),row=Math.floor(i/(n+1))
  p.setXYZ(i,...point(col/n,row/m))
  if(col&&row)index.push(i-n-2,i-n-1,i,i-n-2,i,i-1)
 }
 g.setIndex(index)
 g.computeVertexNormals()
 return g
}

// Look at the pieces before the static batch merges them. A common
// bounding box can hide a detached tip. Test actual triangle crossings.
function patch(g,kind){
 const index=g.index.array,p=g.attributes.position
 const vertex=i=>new T.Vector3().fromBufferAttribute(p,index[i])
 const faces=[]
 for(let j=0;j<index.length;j+=3){
  const a=vertex(j),b=vertex(j+1),c=vertex(j+2)
  faces.push({a,b,c,box:new T.Box3().setFromPoints([a,b,c])})
 }
 g.computeBoundingBox()
 return {faces,box:g.boundingBox,kind}
}

const ray=new T.Ray(),hit=new T.Vector3()
function edge(a,b,face){
 ray.origin.copy(a)
 ray.direction.subVectors(b,a).normalize()
 return ray.intersectTriangle(face.a,face.b,face.c,false,hit)&&hit.distanceTo(a)<a.distanceTo(b)+1e-6
}
function crosses({a,b,c},face){
 return edge(a,b,face)||edge(b,c,face)||edge(c,a,face)
}
function touches(a,b){
 if(!a.box.intersectsBox(b.box))return false
 for(const u of a.faces){
  if(!u.box.intersectsBox(b.box))continue
  for(const v of b.faces)if(u.box.intersectsBox(v.box)&&(crosses(u,v)||crosses(v,u)))return true
 }
 return false
}

test('every fringe, finger and colony is physically attached to the bed, directly or through its host',()=>{
 const k=kit({grid,mesh:g=>new T.Mesh(g)},null,8859)
 const {add}=k,loose=new Set(),attached=[]
 k.add=(g,c,kind,...rest)=>{
  const part=patch(g,kind)
  if(kind===1)attached.push(part)
  else if(kind!==2)loose.add(part)
  return add(g,c,kind,...rest)
 }
 lagoon({k,material:()=>null,animal:()=>new T.Object3D(),school:[],motion:[],discs:[]})
 assert.ok(attached.length&&loose.size)
 for(const support of attached){
  for(const part of loose)if(touches(support,part)){
   attached.push(part)
   loose.delete(part)
  }
 }
 assert.deepEqual([...loose].map(({kind,box})=>[kind,...box.getCenter(new T.Vector3())]),[])
})
