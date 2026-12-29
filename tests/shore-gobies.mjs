import test from 'node:test'
import assert from 'node:assert/strict'
import {DoubleSide,Mesh,Object3D,PlaneGeometry,Raycaster,Vector3} from 'three'
import {kit} from '../src/landscapes.js'
import {sculpt} from '../src/brook-kit.js'
import {gridNormals} from '../src/mesh-build.js'
import {fish} from '../src/east-fish.js'
import {eastPose,lengths} from '../src/east-tank.js'
import {mudflat} from '../src/intertidal.js'

function grid(n,m,point){
 const g=new PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...point(i%(n+1)/n,Math.floor(i/(n+1))/m))
 gridNormals(g)
 return g
}

for(const id of ['mudskipper','rockskipper']){
 const k=kit({grid,mesh:g=>new Mesh(g)},null,1)
 fish(id).shape(sculpt(k))
 const mesh=k.flush(null,false,{}),{attributes,index}=mesh.geometry
 const {normal,position,uv}=attributes
 mesh.material.side=DoubleSide
 const point=i=>new Vector3().fromBufferAttribute(position,i)
 const ids=Array.from({length:position.count},(_,i)=>i)
 const tag=i=>uv.getX(i)

 test(id+' keeps its original material regions, normal lengths and triangle budget',()=>{
  assert.equal(k.objects.length,1)
  assert.ok(index.count/3<12640)
  assert.deepEqual(new Set(ids.map(tag)),new Set([0,1,2,3,4,5,7,21]))
  for(let i=0;i<index.count;i+=3){
   assert.equal(tag(index.getX(i)),tag(index.getX(i+1)))
   assert.equal(tag(index.getX(i)),tag(index.getX(i+2)))
  }
  const v=new Vector3()
  for(const i of ids){
   assert.ok(Math.abs(v.fromBufferAttribute(normal,i).length()-1)<.0001)
   assert.ok(point(i).length()<.53)
  }
  const sail=ids.filter(i=>tag(i)===3)
  assert.equal(Math.max(...sail.map(i=>uv.getY(i))),id==='mudskipper'?5:10)
 })

 test(id+' has a visible pupil, a buried eyelid edge and enough cheek to conceal a blink',()=>{
  const ray=new Raycaster(),sides=new Set()
  for(const i of ids){
   if(tag(i)!==21)continue
   const rim=uv.getY(i)>1.68
   if(!rim&&uv.getY(i)>.005)continue
   const {x,y,z}=point(i),s=Math.sign(z)
   sides.add(s)
   ray.set(new Vector3(x,y,s),new Vector3(0,0,-s))
   const ridge=ray.intersectObject(mesh,false).find(hit=>[0,5].includes(tag(hit.face.a)))
   assert.ok(ridge)
   if(rim)assert.ok(Math.abs(z)<Math.abs(ridge.point.z))
   else{
    assert.ok(Math.abs(z)>Math.abs(ridge.point.z))
    ray.ray.origin.y-=.049
    const cheek=ray.intersectObject(mesh,false).find(hit=>tag(hit.face.a)===0)
    assert.ok(cheek&&Math.abs(z)*.629<Math.abs(cheek.point.z))
   }
  }
  assert.equal(sides.size,2)
 })

 test(id+' leads with its nose on both outbound and return hops',()=>{
  const o=new Object3D(),direction=new Vector3()
  for(let j=0;j<lengths[id].length;j++){
   let forward=0,back=0
   for(let frame=0;frame<1200;frame++){
    const last=o.position.x
    eastPose(id,frame/48,o,j)
    const dx=o.position.x-last
    if(!frame||Math.abs(dx)<.001)continue
    const heading=direction.set(1,0,0).applyQuaternion(o.quaternion)
    assert.ok(heading.x*Math.sign(dx)>.92)
    dx>0?forward++:back++
   }
   assert.ok(forward>12&&back>12)
  }
 })

 test(id+' braces both pectoral fans on the mud at each end of every hop',()=>{
  const fins=[-1,1].map(s=>{
   const arm=ids.filter(i=>tag(i)===4&&position.getZ(i)*s>0&&uv.getY(i)<0).map(point)
   const fan=ids.filter(i=>tag(i)===4&&position.getZ(i)*s>0&&uv.getY(i)>=0).map(point)
   assert.ok(arm.some(p=>p.x>.22&&p.y>0))
   assert.ok(arm.some(p=>p.x<.14&&p.y<-.04))
   assert.ok(arm.some(p=>p.x>.17&&p.y<-.075))
   assert.ok(fan.some(q=>arm.some(p=>p.distanceTo(q)<.004)))
   return fan.filter(p=>p.y<-.095)
  })
  const o=new Object3D(),tip=new Vector3()
  for(const [j,length] of lengths[id].entries()){
   let planted=0,jumps=0
   o.scale.setScalar(length)
   for(let frame=0;frame<300;frame++){
    eastPose(id,frame/10,o,j)
    const height=o.position.y-1.782-.101*length
    if(height>.14)jumps++
    if(height>.00001)continue
    planted++
    o.updateMatrix()
    for(const fan of fins){
     let gap=Infinity
     for(const p of fan){
      const {x,y,z}=tip.copy(p).applyMatrix4(o.matrix)
      const bed=x>0?mudflat(x-2.86,z+2.36):mudflat(x+3.4,z+2.89)
      gap=Math.min(gap,y-bed)
     }
     assert.ok(gap>=-.008&&gap<=.0002,'fan clearance '+gap)
    }
   }
   assert.ok(planted>200&&jumps>4)
  }
 })
}
