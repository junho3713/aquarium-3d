import assert from 'node:assert/strict'
import test from 'node:test'
import {PlaneGeometry,Mesh,DoubleSide,MeshBasicMaterial,Raycaster,Vector3,Box3} from 'three'
import {kit} from '../src/landscapes.js'
import {sculpt} from '../src/brook-kit.js'
import {whale} from '../src/east-arctic.js'

function grid(n,m,point){
 const g=new PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...point(i%(n+1)/n,Math.floor(i/(n+1))/m))
 g.computeVertexNormals()
 return g
}
function model(tusk){
 const k=kit({grid,mesh:g=>new Mesh(g,new MeshBasicMaterial({side:DoubleSide}))},null,0)
 whale(tusk).shape(sculpt(k))
 return k.flush(null,false)
}
const beluga=model(false),narwhal=model(true)

// The span parameter is also the shoulder deformation weight. A root
// outside the torso would be visible even at the neutral stroke.
function ring(mesh,part,span,side=1){
 const {position:p,uv}=mesh.geometry.attributes,points=[]
 for(let i=0;i<p.count;i++){
  if(uv.getX(i)!==part||uv.getY(i)!==span||side*p.getZ(i)<0)continue
  points.push(new Vector3().fromBufferAttribute(p,i))
 }
 assert.ok(points.length)
 return points
}

test('both flipper roots are buried inside the sculpted shoulders',()=>{
 for(const m of [beluga,narwhal])for(const s of [-1,1]){
  const ray=new Raycaster()
  for(const p of ring(m,1,0,s)){
   ray.set(new Vector3(p.x,p.y,s),new Vector3(0,0,-s))
   const skin=ray.intersectObject(m,false).find(hit=>m.geometry.attributes.uv.getX(hit.face.a)===0)
   assert.ok(skin&&s*(skin.point.z-p.z)>.001)
  }
 }
})

test('rounded paddles and distinct fluke profiles fit the original triangle budgets',()=>{
 const cross=(mesh,part,u)=>new Box3().setFromPoints(ring(mesh,part,u))
 for(const m of [beluga,narwhal]){
  assert.ok(m.geometry.index.count/3<=(m===beluga?29324:31260))
  const paddle=cross(m,1,.75)
  assert.ok(paddle.max.x-paddle.min.x>.05)
  const tip=cross(m,2,1)
  assert.ok(tip.min.y>cross(m,2,.5).max.y+.011)
 }
 assert.ok(cross(narwhal,1,1).max.z<cross(beluga,1,1).max.z-.012)
 const middle=cross(narwhal,2,.5)
 assert.ok(middle.min.x<cross(narwhal,2,0).min.x-.035)
 assert.ok(middle.min.x<cross(narwhal,2,1).min.x-.012)
 assert.ok(cross(beluga,2,.5).min.x>cross(beluga,2,1).min.x+.02)
})
