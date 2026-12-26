import test from 'node:test'
import assert from 'node:assert/strict'
import {BoxGeometry,Mesh,Object3D,Vector3} from 'three'
import {bodyFor,smallBody,SwimSpace} from '../src/swim-space.js'

function tunnel(at,columns=[]){
 return new SwimSpace({sand:-4.6,columns,at},50,.96,2.735,8.75,true)
}
function apart(p,q){
 assert.ok(Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z)>=p.r+q.r-.00011)
}

for(const hz of [30,60,120]){
 test('a pair clears the column beside the entrance arch at '+hz+' Hz',()=>{
  // Local tangent of the baked slope at the first column. A descending
  // anthias has the arch on one side and another fish above its tail.
  const post={x:3.6622,z:-5.6419,y:-3,hi:1.898,r:.48,owner:{}}
  const space=tunnel((x,z)=>x-1.633+.147*(z+6.125),[post])
  const a=smallBody(.138),b=smallBody(.12)
  a.school=b.school=true
  a.phase=.2;b.phase=0
  const lead=new Object3D(),fish=new Object3D(),previous=new Vector3()
  for(let frame=0;frame<2.5*hz;frame++){
   const t=frame/hz
   space.begin(t)
   lead.position.set(3.55-.19*t,2.27-.185*t,-6.29+.16*t)
   lead.rotation.set(0,-2.41,-.51,'YZX')
   space.place(a,lead)
   previous.copy(b.position)
   fish.position.set(3.3+.1*t,2.18-.24*t,-6.45+.65*t)
   fish.rotation.set(0,-2.1,0)
   space.place(b,fish)
   if(frame)assert.ok(b.position.distanceTo(previous)*hz<1.6,'forced ejection')
   for(const p of b.balls){
    for(const q of a.balls)apart(p,q)
    assert.ok(Math.hypot(p.x-post.x,p.z-post.z,Math.max(0,p.y-post.hi))>=post.r+p.r-.00011)
    const side=Math.hypot(p.x-50,p.z)-50
    assert.ok(Math.hypot(side,Math.max(0,p.y-1.91))>=2.735+p.r)
    assert.ok(p.y>=space.terrain.at(p.x,p.z)+.21+1.48*p.r-1e-7)
   }
  }
  assert.ok(b.position.z>-5.1,'must clear the far side')
 })

 test('new shoal members leave the ongoing pass undisturbed at '+hz+' Hz',()=>{
  const space=tunnel(()=>-2)
  const existing=smallBody(.34),incoming=smallBody(.36)
  existing.school=incoming.school=true
  const first=new Object3D(),second=new Object3D(),previous=new Vector3()
  for(let frame=-4;frame<2*hz;frame++){
   const t=frame/hz
   space.begin(1+t)
   previous.copy(existing.position)
   if(frame>=0){
    // This animal was outside the distance cutoff until now. Model the
    // render order that would plant its snout within the other's tail.
    second.position.set(-8.29+.76*t,2.995,-.008)
    space.place(incoming,second)
   }
   first.position.set(-8+.76*t,3,0)
   space.place(existing,first)
   if(frame<0)continue
   for(const p of existing.balls)for(const q of incoming.balls)apart(p,q)
   assert.ok(existing.position.distanceTo(previous)*hz<1.5)
  }
 })

 test('the long snout approaches a ridge without snapping upward at '+hz+' Hz',()=>{
  const space=tunnel(x=>1+Math.max(0,1.34-Math.abs(x+13.7)))
  const o=new Mesh(new BoxGeometry(1,.21,.12,12,1,1))
  o.scale.setScalar(2.9)
  o.geometry.computeBoundingBox()
  const b=bodyFor({o,length:2.9},'marlin')
  const v=new Vector3(),previous=new Vector3()
  let crest=0
  for(let frame=0;frame<4*hz;frame++){
   const t=frame/hz
   space.begin(t)
   v.copy(b.position)
   o.position.set(-18+t*1.88,2.42,0)
   o.rotation.set(0,0,0)
   space.place(b,o)
   v.subVectors(b.position,v).multiplyScalar(hz)
   if(frame>1)assert.ok(v.distanceTo(previous)*hz<18,'abrupt acceleration')
   for(const p of b.balls)assert.ok(p.y>=space.terrain.at(p.x,p.z)+.21+1.48*p.r-1e-7)
   crest=Math.max(crest,b.position.y)
   previous.copy(v)
  }
  assert.ok(crest>2.9&&crest<3.3)
  assert.ok(b.position.y<2.55,'should recover the original route')
 })
}

test('turning the camera during a pause cannot push an existing school member',()=>{
 const space=tunnel(()=>-2)
 const a=smallBody(.34),b=smallBody(.36),o=new Object3D()
 a.school=b.school=true
 for(let frame=0;frame<3;frame++){
  space.begin(1)
  if(frame){
   o.position.set(-8.29,2.995,-.008)
   space.place(b,o)
  }
  o.position.set(-8,3,0)
  space.place(a,o)
  assert.equal(a.shift.lengthSq(),0)
  if(frame)for(const p of a.balls)for(const q of b.balls)apart(p,q)
 }
})

test('clearance refers to the accepted detour, even when the last trial was higher',()=>{
 const space=tunnel(x=>x+9)
 const b=smallBody(.18),p=new Vector3(-8,1.18,0)
 b.balls.length=1
 space.begin(0)
 space.start.copy(p)
 const depth=space.separate(b,p,null)
 space.detour(b,p,null,depth)
 assert.ok(p.x<space.start.x)
 assert.equal(space.bottom,space.terrain.at(p.x,p.z)+.21+1.48*b.balls[0].r)
})
