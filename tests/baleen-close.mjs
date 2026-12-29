import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {buildBaleen} from '../src/baleen-detail.js'
import {gridNormals} from '../src/mesh-build.js'
import {shadowLOD} from '../src/mesh-lod.js'
import {preparePectorals,CoursePose,largeRoutes} from '../src/large-swim.js'
import {bodyFor,Seabed,SwimSpace} from '../src/swim-space.js'

const V=(...p)=>new T.Vector3(...p)
const material=(body,pose,opts,uniforms,fragment,vertex)=>new T.ShaderMaterial({
 side:T.DoubleSide,fragmentShader:fragment+body,vertexShader:vertex+pose,uniforms,...opts
})

// Match the renderer's diagonal, including the fans at the end of a loft.
function grid(n,m,fn){
 const geo=new T.BufferGeometry(),vertices=[],index=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const k=j*(n+1)+i
  vertices.push(...fn(i/n,j/m))
  if(i&&j)index.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geo.setIndex(index)
 gridNormals(geo)
 return geo
}

for(const kind of ['whale','blue']){
 const blue=kind==='blue'
 const [g,mat]=buildBaleen({kind,grid,material,map:{}})
 const mesh=new T.Mesh(g,mat),{position,normal,tint,uv}=g.attributes
 const idx=g.index.array,part=i=>tint.getX(i)
 const routes=largeRoutes(),route=blue?routes.blue:routes.whale
 g.computeBoundingBox()
 preparePectorals(g,'cetacean')

 test(kind+' has a shallow closed lip, a clear muzzle tip and low corneas',()=>{
  let end=0
  while(part(idx[end])===0)end+=3
  g.setDrawRange(0,end)
  try{
   const ray=new T.Raycaster(),checked=new Set()
   const stride=109 // consecutive vertices around a transverse section
   let recess=0
   for(let i=0;i<position.count;i++){
    if(part(i)===0){
     const x=uv.getX(i)*2172
     if(x<=10)assert.ok(tint.getY(i)<.14,'crease covers the nose')
     if(x<50||x>400||tint.getY(i)<.75)continue
     const z=position.getZ(i)
     const rim=.5*(position.getZ(i-stride)+position.getZ(i+stride))
     recess=Math.max(recess,Math.abs(rim)-Math.abs(z))
    }else if(part(i)===4&&tint.getY(i)===0){
     const v=V().fromBufferAttribute(position,i),side=Math.sign(v.z)
     if(checked.has(side))continue
     checked.add(side)
     ray.set(v.clone().setZ(side),V(0,0,-side))
     const cheek=ray.intersectObject(mesh,false)[0].point
     const height=side*(v.z-cheek.z)
     assert.ok(height>.001&&height<.0024,'eye must rise slightly above the cheek')
     const target=blue?V(.28085,.0069,.07*side):V(.27407,.02222,.08004*side)
     assert.ok(v.distanceTo(target)<.001,'moving lens no longer follows the eye')
    }
   }
   assert.equal(checked.size,2)
   assert.ok(recess>.00025&&recess<.0014,'closed lip should follow the jaw profile')
  }finally{g.setDrawRange(0,Infinity)}
 })

 test(kind+' has no collapsed tips or reversed shading on oblique views',()=>{
  assert(g.index.array instanceof Uint16Array)
  assert(g.index.count/3<31000)
  assert.equal(g.groups.length,0)
  checkFaces(idx)
 })

 test(kind+' keeps every moving part in a shared, lighter distant and shadow mesh',()=>{
  const low=shadowLOD(g)
  assert.equal(shadowLOD(g),low)
  assert(low.index.array instanceof Uint16Array)
  assert(low.index.count<.4*g.index.count)
  assert.equal(low.boundingSphere,g.boundingSphere)
  assert.equal(low.boundingBox,g.boundingBox)
  assert.equal(low.userData,g.userData)
  assert(g.attributes.pectoral)
  for(const [key,attribute] of Object.entries(g.attributes))assert.equal(low.getAttribute(key),attribute)
  const tags=indices=>new Set(Array.from(indices,part))
  assert.deepEqual(tags(low.index.array),tags(idx))
  checkFaces(low.index.array)
 })

 function checkFaces(idx){
  const tri=new T.Triangle(),face=V(),n=V()
  for(let i=0;i<idx.length;i+=3){
   const a=idx[i],b=idx[i+1],c=idx[i+2]
   assert(part(a)===part(b)&&part(a)===part(c))
   tri.setFromAttributeAndIndices(position,a,b,c)
   assert(tri.getArea()>1e-11,'collapsed surface')
   tri.getNormal(face)
   for(let j=i;j<i+3;j++){
    n.fromBufferAttribute(normal,idx[j])
    assert(n.dot(face)>0,'back-facing vertex normal')
   }
  }
 }

 for(const detail of ['near','distant'])test(kind+' '+detail+' embeds the shoulders, eyelids, blowholes and growths in the skin',()=>{
  const skin=detail==='near'?g:shadowLOD(g)
  const surface=new T.Mesh(skin,mat)
  let until=0
  while(part(skin.index.array[until])===0)until+=3
  skin.setDrawRange(0,until)
  const ray=new T.Raycaster(),v=V(),dir=V(),bumps=new Set(),shells=new Set()
  try{
   for(let i=0;i<position.count;i++){
    const tag=part(i),u=tint.getY(i)
    if(!tag||tag===3)continue
    const root=tag<3?u===0:u===1
    const centre=tag>=4&&u===0
    if(!root&&!centre)continue
    v.fromBufferAttribute(position,i)
    if(tag===1||tag===5)dir.set(0,1,0)
    else if(tag===2||tag===4)dir.set(0,0,Math.sign(v.z))
    else dir.set(0,v.y-.008,v.z).normalize()
    ray.set(v,dir)
    const inside=ray.intersectObject(surface,false).length>0
    assert.equal(inside,root,'exposed rim or buried centre on part '+tag)
    if(centre&&tag===6)bumps.add(v.x)
    if(centre&&tag===7)shells.add(v.x)
   }
   assert.equal(bumps.size,blue?0:40)
   assert.equal(shells.size,blue?0:29)
  }finally{skin.setDrawRange(0,Infinity)}
 })

 if(!blue)test('calf uses the same material and has only two exposed barnacles',()=>{
  assert.match(mat.vertexShader,/length\(modelMatrix\[0\]\.xyz\)/)
  assert.match(mat.fragmentShader,/float calf=whaleAge.x;/)
  const ray=new T.Raycaster(),v=V(),outward=V(),retained=new Set()
  let until=0
  while(part(idx[until])===0)until+=3
  g.setDrawRange(0,until)
  try{
   for(let i=0;i<position.count;i++){
    if(part(i)!==7)continue
    v.fromBufferAttribute(position,i)
    if(uv.getY(i)<.83){
     if(tint.getY(i)===0)retained.add(v.x)
     continue
    }
    const theta=tint.getZ(i)
    outward.set(0,Math.cos(theta),Math.sin(theta))
    ray.set(v.addScaledVector(outward,-.0047),outward)
    assert(ray.intersectObject(mesh,false)[0],'shell protrudes through calf skin')
   }
   assert.equal(retained.size,2)
  }finally{g.setDrawRange(0,Infinity)}
 })

 for(const length of blue?[28.4]:[16.6,6.2]){
  test(kind+' at '+length+' m stays within the moving contact volumes',()=>{
   const space=new SwimSpace(new Seabed(-4.6,50),50,.96,2.735,8.75,true)
   const pose=mesh.userData.course=new CoursePose(length,'cetacean')
   const scale=length/g.boundingBox.getSize(V()).x
   mesh.scale.setScalar(scale)
   const body=bodyFor({o:mesh,length},kind),p=V()
   for(let frame=0;frame<16;frame++){
    const time=2.217*frame
    mesh.position.copy(route(time))
    pose.update(mesh,route,time,-.052)
    space.begin(time)
    space.anchor(body,mesh)
    const phase=time*(blue?.66:.89)*(.92+.12*Math.sin(44*scale))+scale*188+
     .37*Math.sin(time*.99+scale*22)+pose.motion.x
    const amplitude=(blue?.071:.099)*pose.motion.y
    for(let i=0;i<position.count;i++){
     p.fromBufferAttribute(position,i)
     pose.trimFin(p,g.attributes.pectoral.getX(i))
     if(part(i)===7&&length===6.2&&uv.getY(i)>=.83){
      p.y-=.0047*Math.cos(tint.getZ(i))
      p.z-=.0047*Math.sin(tint.getZ(i))
     }
     const u=.5-p.x
     p.y+=amplitude*(Math.max(0,u-.125)**2+.035)*Math.sin(phase-5.5*u)
     pose.deform(p).multiplyScalar(scale).applyQuaternion(mesh.quaternion)
     assert(body.balls.some(b=>p.distanceToSquared(b.offset)<b.r*b.r))
    }
   }
  })
 }
}
