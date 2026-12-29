import test from 'node:test'
import assert from 'node:assert/strict'
import {Box3,DoubleSide,Mesh,MeshBasicMaterial,Object3D,Raycaster,Vector3} from 'three'
import {stockShelves,stockSardines,schoolOrbit,schoolCentre} from '../src/tunnel-schools.js'
import {anthiasBody} from '../src/anthias.js'
import {bannerBody,catfishBody} from '../src/reef-schools.js'
import {sardineBody} from '../src/sardines.js'
import {residentMesh,reefResident} from '../src/reef-giants.js'
import {advancePilot} from '../src/reef-behavior.js'
import {CoursePose,sharkRoute} from '../src/large-swim.js'
import {R,expansion,floorY,insideGate,zoneIndex} from '../src/course.js'

test('the portrait adds corneal domes, lips and gill margins on both cheeks',()=>{
 const g=anthiasBody(true)
 const m=new Mesh(g,new MeshBasicMaterial({side:DoubleSide}))
 const uv=g.attributes.uv
 for(const s of [-1,1]){
  const front=new Raycaster(new Vector3(1,.016,s*.0005),new Vector3(-1,0,0))
  const lip=front.intersectObject(m,false)[0]
  assert.equal(Math.floor(uv.getX(lip.face.a)),8)
  for(const [x,y,part] of [[.385,.043,7],[.477,.005,8],[.295,0,0]]){
   const ray=new Raycaster(new Vector3(x,y,s),new Vector3(0,0,-s))
   const hits=ray.intersectObject(m,false)
   assert.equal(Math.floor(uv.getX(hits[0].face.a)),part)
   assert.ok(hits.length>=4)
   assert.ok(Math.abs(hits[0].point.z)>Math.abs(hits[1].point.z))
  }
 }
})

test('the three shoal portraits have two raised eyes and a curved mouth',()=>{
 for(const [build,x,y,lip] of [[bannerBody,.305,.028,-.076],[catfishBody,.405,.028,-.011],[sardineBody,.414,.009,.002]]){
  const mesh=new Mesh(build(true),new MeshBasicMaterial({side:DoubleSide}))
  const id=hit=>Math.floor(mesh.geometry.attributes.uv.getX(hit.face.a))
  for(const z of [-1,1]){
   const eye=new Raycaster(new Vector3(x,y,z),new Vector3(0,0,-z)).intersectObject(mesh,false)
   assert.equal(id(eye[0]),7)
   assert.ok(Math.abs(eye[0].point.z)>Math.abs(eye.find(hit=>id(hit)===0).point.z))
   const mouth=new Raycaster(new Vector3(1,lip,z*.001),new Vector3(-1,0,0)).intersectObject(mesh,false)
   assert.equal(id(mouth[0]),8)
  }
 }
})

test('portrait meshes stay behind the close lens and schools have a bounded cost',()=>{
 for(const build of [anthiasBody,bannerBody,catfishBody,sardineBody]){
  const small=build(),large=build(true)
  assert.ok(small.index.count<=400*3)
  assert.ok(large.index.count>small.index.count*5&&large.index.count<9000*3)
  for(const g of [small,large]){
   const b=new Box3().setFromBufferAttribute(g.attributes.position)
   assert.ok(b.max.x-b.min.x>=1&&b.max.x-b.min.x<1.2)
   for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
  }
 }
})

test('sardines turn in sequence and the observation lens stays with the school',()=>{
 const groups=[]
 stockSardines((n,s0,x0,y0,speed,len,span,depth,height)=>{
  const g={s0,x0,y0,speed,span,phase:2.3,members:Array.from({length:n},(_,i)=>{
   const u=(2*i+1)/n-1,angle=2.399963*i,r=Math.sqrt(1-u*u)
   return {u:u*span,x:depth*r*Math.cos(angle),y:height*r*Math.sin(angle),len,beat:7,phase:i*.33}
  })}
  groups.push(g)
  return g
 })
 assert.equal(groups.reduce((n,g)=>n+g.members.length,0),280)
 assert.equal(groups.filter(g=>g.showcase==='sardine').length,1)
 const p=new Vector3(),q=new Vector3(),centre=new Vector3(),mean=new Vector3()
 for(const g of groups){
  let spread=0
  const head=g.members[1],tail=g.members.at(-1)
  for(let i=0;i<500;i++){
   const t=i*.18
   advancePilot(g.pilot,t)
   mean.set(0,0,0)
   for(const f of g.members){
    schoolOrbit(g,f,t,p)
    assert.ok(Math.abs(R-Math.hypot(p.x-R,p.z))>3.15)
    mean.add(p)
   }
   mean.multiplyScalar(1/g.members.length)
   schoolCentre(g,t,centre,p)
   assert.ok(centre.distanceTo(mean)<.19)
   const direction=f=>schoolOrbit(g,f,t+.1,p).sub(schoolOrbit(g,f,t,q)).normalize().clone()
   spread=Math.max(spread,direction(head).angleTo(direction(tail)))
  }
  assert.ok(spread>.8)
 }
})

test('the two reef residents have exposed eyes, unbroken lips and a rest phase',()=>{
 for(const [id,x,y,mouth] of [['napoleon',.334,.042,-.092],['giant-grouper',.373,.034,-.041]]){
  const g=residentMesh(id),o=new Mesh(g,new MeshBasicMaterial({side:DoubleSide}))
  const part=ray=>Math.floor(g.attributes.uv.getX(ray.intersectObject(o,false)[0].face.a))
  assert.ok(g.index.count/3<21000)
  for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
  for(const sign of [-1,1]){
   assert.equal(part(new Raycaster(new Vector3(x,y,sign),new Vector3(0,0,-sign))),7)
   assert.equal(part(new Raycaster(new Vector3(1,mouth,.002*sign),new Vector3(-1,0,0))),8)
  }
  const {route,station,pilot}=reefResident(id)
  assert.ok(!insideGate(station,1.9))
  let low=1,high=0
  for(let i=0;i<1200;i++){
   const t=i*.1
   advancePilot(pilot,t)
   const p=route(t),speed=p.distanceTo(route(t+.02))/.02
   low=Math.min(low,speed)
   high=Math.max(high,speed)
   assert.ok(Math.abs(R-Math.hypot(p.x-R,p.z))>4)
  }
  assert.ok(low>0&&low<.02&&high>.3&&high<.85)
 }
})

test('the wrasse has a sloping bridge above a projecting upper lip and supported chin',()=>{
 const fish=new Mesh(residentMesh('napoleon'),new MeshBasicMaterial({side:DoubleSide}))
 const height=x=>new Raycaster(new Vector3(x,1,0),new Vector3(0,-1,0)).intersectObject(fish)[0].point.y
 const crest=height(.33)
 assert.ok(crest>height(.237)+.012&&crest>height(.382)+.015,'a rounded hump rises above the eye')
 // Sample the visible outline independently of the loft's ring count.
 for(const z of [-.03,0,.03]){
  const front=y=>{
   const [hit]=new Raycaster(new Vector3(1,y,z),new Vector3(-1,0,0)).intersectObject(fish)
   assert.ok(hit)
   return hit.point.x
  }
  const bridge=[.045,.025,.005,-.015,-.035,-.055].map(front)
  if(z===0)assert.ok(front(.141)>front(.084)+.004,'the forehead projects above the nasal bridge')
  for(let i=1;i<bridge.length;i++){
   const run=bridge[i]-bridge[i-1]
   assert.ok(run>.008&&run<.026,'the nose should not form a vertical wall or a shelf')
  }
  const upper=front(-.078),seam=front(-.092),lower=front(-.108),chin=front(-.137)
  assert.ok(upper>bridge.at(-1)+.016&&upper>lower)
  assert.ok(lower>seam&&lower-chin<.052)
 }
})

test('banks occupy both sides of all five zones and stay clear of the expanded glass',()=>{
 const shelves=[],seen=new Map()
 stockShelves((count,s0,x0,y0,speed,len,span,depth,height)=>{
  const g={s0,x0,y0,speed,span,phase:1.23,members:Array.from({length:count},(_,i)=>({
   u:span*(2*i/count-1),x:depth*Math.sin(i),y:height*Math.cos(7*i),len,beat:7,phase:i*2.4
  }))}
  shelves.push(g)
  return g
 })
 const p=new Vector3(),q=new Vector3()
 for(const g of shelves){
  assert.ok(!insideGate(g.s0,2))
  const z=zoneIndex(g.s0)
  seen.set(z,(seen.get(z)??0)|(g.x0<0?1:2))
  for(let i=0;i<170;i++){
   const t=i*.32
   advancePilot(g.pilot,t)
   for(const f of g.members){
    schoolOrbit(g,f,t,p)
    schoolOrbit(g,f,t+.016,q)
    const s=R*Math.atan2(-p.z,R-p.x)
    assert.ok(Math.abs(R-Math.hypot(p.z,R-p.x))>3+expansion(s))
    assert.ok(p.y>floorY(s)&&p.y<floorY(s)+2.5)
    assert.ok(p.distanceTo(q)<.015)
   }
  }
 }
 assert.equal(seen.size,5)
 assert.ok([...seen.values()].every(sides=>sides===3))
 assert.equal(shelves.reduce((n,g)=>n+g.members.length,0),524)
})

test('the entrance white shark keeps moving while the bend travels down its spine',()=>{
 for(let k=0;k<9;k++){
  const route=sharkRoute(-3.75,4.64,1,-.202,0,k*.74,true)
  const pose=new CoursePose(4.64,'white'),o=new Object3D()
  const tail=[]
  for(let i=0;i<120;i++){
   const t=i/10
   pose.update(o,route,t,0)
   assert.ok(route(t).distanceTo(route(t+.1))>.046)
   assert.ok(pose.axes[0].equals(pose.axes[6]))
   tail.push(pose.points.at(-1).z)
  }
  assert.ok(Math.max(...tail)-Math.min(...tail)>.09)
 }
})
