import test from 'node:test'
import assert from 'node:assert/strict'
import {Box3,DoubleSide,PlaneGeometry,Raycaster,ShaderMaterial,Vector3} from 'three'
import {copepod} from '../src/copepod.js'

function grid(n,m,fn){
 const g=new PlaneGeometry(1,1,n,m),{position,uv}=g.attributes
 for(let i=0;i<position.count;i++){
  const u=i%(n+1)/n,v=Math.floor(i/(n+1))/m
  position.setXYZ(i,...fn(u,v))
  uv.setXY(i,u,v)
 }
 g.computeVertexNormals()
 return g
}

function material(fs,vs,opts,uniforms,fragDecl,vertexDecl){
 return new ShaderMaterial({fragmentShader:fragDecl+fs,vertexShader:vertexDecl+vs,uniforms,side:DoubleSide,...opts})
}
const prey=copepod({grid,material}),g=prey.geometry
const {position,normal,tint,uv}=g.attributes
function bounds(id,side=0){
 const box=new Box3()
 for(let i=0;i<tint.count;i++){
  if(tint.getX(i)===id&&(!side||tint.getZ(i)===side))box.expandByPoint(new Vector3().fromBufferAttribute(position,i))
 }
 return box
}

test('calanoid fits one translucent draw, using only its local feeding clock',t=>{
 assert.ok(prey.isMesh&&g.index&&g.groups.length===0)
 assert.ok(g.index.count/3<2000)
 assert.ok(prey.material.transparent&&prey.material.forceSinglePass)
 assert.equal(prey.material.uniforms.copeTime.value,0)
 assert.equal(prey.material.uniforms.copeKick.value,0)
 assert.doesNotMatch(prey.material.vertexShader,/\bt\b/)
 for(const attribute of [position,normal,tint,uv])assert.ok(attribute.array.every(Number.isFinite))
 const v=new Vector3()
 for(let i=0;i<position.count;i++){
  assert.ok(Math.abs(v.fromBufferAttribute(normal,i).length()-1)<1e-5)
  assert.ok(g.boundingSphere.containsPoint(v.fromBufferAttribute(position,i)))
 }
 g.computeBoundingBox()
 t.diagnostic(JSON.stringify({triangles:g.index.count/3,vertices:position.count,box:g.boundingBox}))
})

test('paired antennules and caudal rami flank a tapered, unit-length body',()=>{
 const body=bounds(0),tail=bounds(4)
 assert.ok(body.max.x>.498&&body.max.x<.502)
 assert.ok(tail.min.x<-.61&&tail.min.x>-.68)
 assert.ok(tail.max.x>body.min.x)
 assert.ok(body.max.y>.16&&body.min.y<-.14)
 for(const s of [-1,1]){
  const feel=bounds(1,s)
  assert.ok(feel.max.y>.27&&Math.max(s*feel.min.z,s*feel.max.z)>.67)
  assert.ok(Math.min(s*feel.min.z,s*feel.max.z)>.03)
  const fork=bounds(4,s)
  assert.ok(Math.max(s*fork.min.z,s*fork.max.z)>.12)
 }
 const span=x=>new Raycaster(new Vector3(x,0,1),new Vector3(0,0,-1))
  .intersectObject(prey,false).find(hit=>tint.getX(hit.face.a)===0).point.z
 assert.ok(span(.25)>3*span(-.363))
})

test('four pairs of swimming legs articulate at sockets inside the trunk',()=>{
 for(const side of [-1,1]){
  const legs=new Set()
  for(let i=0;i<tint.count;i++){
   if(tint.getX(i)===3&&tint.getZ(i)===side)legs.add(tint.getY(i))
  }
  assert.deepEqual([...legs],[0,1,2,3])
  for(const j of legs){
   const joint=new Vector3(.151-.082*j,-.105+.01*j,.052*side)
   const ray=new Raycaster(joint,new Vector3(0,0,side))
   assert.ok(ray.intersectObject(prey,false).some(hit=>tint.getX(hit.face.a)===0))
  }
 }
})
