import test from 'node:test'
import assert from 'node:assert/strict'
import {Box3,Mesh,Object3D,PlaneGeometry,Vector3} from 'three'
import {gridNormals} from '../src/mesh-build.js'
import {kit} from '../src/landscapes.js'
import {sculpt} from '../src/brook-kit.js'
import {crustacean} from '../src/east-benthos.js'
import {eastPose,lengths} from '../src/east-tank.js'
import {bedHeight} from '../src/east-land.js'
import {mudflat} from '../src/intertidal.js'

function grid(n,m,fn){
 const g=new PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...fn(i%(n+1)/n,Math.floor(i/(n+1))/m))
 gridNormals(g)
 return g
}
function model(fiddler){
 const k=kit({grid,mesh:g=>new Mesh(g)},null,1)
 crustacean(fiddler).shape(sculpt(k))
 const geometry=k.flush(null,false,{}).geometry
 const {position,uv,tint}=geometry.attributes
 const points=Array.from({length:position.count},(_,i)=>({
  p:new Vector3().fromBufferAttribute(position,i),
  color:new Vector3().fromBufferAttribute(tint,i),
  part:uv.getX(i),bone:uv.getY(i)
 }))
 const select=(tag,axis)=>points.filter(({part,bone})=>part===tag&&(axis==null||bone===axis))
 const bounds=(tag,axis)=>new Box3().setFromPoints(select(tag,axis).map(v=>v.p))
 return {geometry,select,bounds}
}
const fiddler=model(true),hermit=model(false)

test('the two intertidal batches stay within their original vertex and triangle counts',()=>{
 for(const [{geometry},vertices,triangles] of [[fiddler,7366,10960],[hermit,12289,21772]]){
  const {position,normal,uv}=geometry.attributes,v=new Vector3()
  assert.ok(position.count<=vertices&&geometry.index.count<=triangles*3)
  for(let i=0;i<position.count;i++){
   assert.ok(v.fromBufferAttribute(position,i).length()<.86)
   assert.ok(Math.abs(v.fromBufferAttribute(normal,i).length()-1)<1e-5)
  }
  const idx=geometry.index.array
  for(let i=0;i<idx.length;i+=3){
   assert.equal(uv.getX(idx[i]),uv.getX(idx[i+1]))
   assert.equal(uv.getX(idx[i]),uv.getX(idx[i+2]))
  }
 }
})

test('four walking pairs stand on the mud and two exposed pairs reach the sand',()=>{
 for(const [crab,n,floor] of [[fiddler,4,-.063],[hermit,2,-.049]]){
  for(let j=0;j<n;j++)for(const side of [-1,1]){
   const toes=crab.select(j+3,1).filter(v=>side*v.p.z>.33)
   const seated=Math.min(...toes.map(v=>v.p.y))
   assert.ok(seated<floor&&seated>floor-.023)
   assert.ok(crab.select(j+3,.5).some(v=>side*v.p.z>.28))
   if(crab===hermit)assert.ok(toes.some(({color})=>color.z>.64&&color.x<.2))
  }
  assert.equal(crab.select(n+3).length,0)
  assert.ok(crab.bounds(12).max.y>crab.bounds(0).max.y-.012)
 }
})

test('resting toes and the rear whorl reach the curved substrate on every moving resident',()=>{
 const animal=new Object3D(),point=new Vector3()
 for(const [id,mesh,n,tip] of [['hermit',hermit,2,-.068],['fiddler',fiddler,4,-.082]]){
  const ground=(x,z)=>id==='hermit'?bedHeight(x,z):x<0?mudflat(x+3.4,z+2.89):mudflat(x-2.86,z+2.36)
  const probes=[]
  for(let j=0;j<n;j++)for(const side of [-1,1]){
   probes.push(mesh.select(j+3,1).filter(({p})=>p.y<tip&&p.z*side>0))
  }
  if(id==='hermit')probes.push(mesh.select(9).filter(({p})=>p.y<-.039&&p.x<0))
  for(const [i,size] of lengths[id].entries())for(let t=0;t<64;t+=.37){
   eastPose(id,t,animal,i)
   for(const limb of probes){
    let gap=Infinity
    for(const {p} of limb){
     const {x,y,z}=point.copy(p).multiplyScalar(size).applyQuaternion(animal.quaternion).add(animal.position)
     gap=Math.min(gap,y-ground(x,z))
    }
    assert.ok(gap<.00025&&gap>-.0085,id+' #'+i+' gap '+gap)
   }
  }
 }
})

test('the display claw spans the front shield with a mobile upper finger and a separate small claw',()=>{
 const shield=fiddler.bounds(0),palm=fiddler.bounds(2,.5),jaw=fiddler.bounds(2,1)
 assert.ok(palm.max.z-palm.min.z>shield.max.z-shield.min.z)
 assert.ok(jaw.min.z<-.18&&palm.min.z<-.18)
 assert.ok(jaw.max.y>palm.min.y+.19)
 assert.ok(fiddler.bounds(8).max.z<0&&fiddler.bounds(2,0).min.z>0)
 assert.ok(fiddler.bounds(12).min.y>fiddler.bounds(0).max.y+.066)
})

test('foraging hermits walk forward between rests without crossing another shell or feelers',()=>{
 const family=lengths.hermit.map(()=>new Object3D())
 const forward=new Vector3(),velocity=new Vector3(),next=new Object3D()
 const rest=new Set(),walk=new Set()
 for(let t=0;t<130;t+=.13){
  family.forEach((o,i)=>{
   eastPose('hermit',t,o,i)
   for(let j=0;j<i;j++){
    assert.ok(o.position.distanceTo(family[j].position)>.86*(lengths.hermit[i]+lengths.hermit[j]))
   }
   eastPose('hermit',t+.01,next,i)
   velocity.subVectors(next.position,o.position).multiplyScalar(100)
   if(o.userData.drive<.05){
    rest.add(i)
    assert.ok(velocity.length()<.005)
   }else if(o.userData.drive>.9){
    walk.add(i)
    assert.ok(velocity.length()>.012)
    assert.ok(forward.set(1,0,0).applyQuaternion(o.quaternion).dot(velocity.normalize())>.98)
   }
  })
 }
 assert.equal(rest.size,family.length)
 assert.equal(walk.size,family.length)
})

function hinge(p,axes,a,b,angle){
 const [i,j]=axes,x=p[i]-a,y=p[j]-b,c=Math.cos(angle),s=Math.sin(angle)
 p[i]=a+c*x-s*y
 p[j]=b+s*x+c*y
}

test('the feeding grip takes its grain from the mud to the folded mouthparts at full flexion',()=>{
 const grain=fiddler.bounds(8,.375).getCenter(new Vector3())
 assert.ok(Math.abs(grain.y+.063)<.004)
 const sizes=[]
 for(let i=0;i<=50;i++){
  const p=grain.clone(),u=i/50
  hinge(p,'xz',.211,-.24,.62*u)
  hinge(p,'yz',.057,-.24,-.71*u)
  hinge(p,'xy',.117,.093,.16*u)
  assert.ok(p.y>-.064&&p.x>.2)
  sizes.push(p)
 }
 assert.ok(fiddler.select(1,1).some(v=>v.p.distanceTo(sizes.at(-1))<.009))
})

test('the shell aperture joins the spiral lip and recedes inside the shoulder',()=>{
 const shell=hermit.bounds(9),outer=hermit.select(9,1),inner=hermit.select(10,0)
 assert.ok(shell.max.y>.5&&shell.min.y>-.059&&shell.min.y<-.049)
 assert.equal(outer.length,inner.length)
 assert.ok(outer.length>=25)
 for(let i=0;i<outer.length;i++)assert.ok(outer[i].p.equals(inner[i].p))
 assert.ok(hermit.bounds(10,1).max.x<-.09)
})

test('red antennae and forked antennules extend beyond both compound eyes',()=>{
 for(const side of [-1,1]){
  const long=hermit.select(11,.5).filter(({p})=>p.z*side>.27)
  const fork=hermit.select(11,1).filter(({p})=>p.z*side>0&&p.x>.379)
  assert.ok(long.some(({p})=>p.x>.62))
  assert.ok(long.every(({color})=>color.x>color.y*2&&color.z<.16))
  assert.ok(fork.length>=8)
  const tips=new Box3().setFromPoints(fork.map(v=>v.p))
  assert.ok(tips.max.y-tips.min.y>.025&&tips.min.x>hermit.bounds(12).max.x+.12)
 }
})
