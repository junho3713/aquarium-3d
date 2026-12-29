import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {eastTank,eastPose,lengths} from '../src/east-tank.js'
import {byRoom,eastStops} from '../src/east-route.js'
import {tuskLengths} from '../src/walrus-rest.js'

const group=new T.Group(),targets=new Map()
function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...point(i%(n+1)/n,Math.floor(i/(n+1))/m))
 return g
}
const material=(body,deform,opts,uniforms={})=>new T.ShaderMaterial({uniforms,side:T.DoubleSide})
const k=kit({grid,mesh:(g,m)=>new T.Mesh(g,m),material},null,1)
const context={group,k,motion:[],residents:[],material}
eastTank(byRoom.get(17),targets,{})(context)
const floe=k.objects.find(o=>o.name==='Arctic fjord')
const walrus=targets.get('walrus').info.batch
const {restPose:{value:pose}}=walrus.material.uniforms
const {ivoryTips:{value:tips}}=floe.material.uniforms

test('ice supports all four flippers throughout the head turn',()=>{
 const rest=walrus.matrix.clone()
 const {position,uv}=walrus.geometry.attributes
 const feet=[0,0,0,0],p=new T.Vector3()
 const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0)
 for(let i=0;i<position.count;i++){
  if(uv.getX(i)!==4||position.getY(i)>-.135)continue
  const foot=(position.getX(i)>0?2:0)+(position.getZ(i)>0?1:0)
  if(feet[foot]>=5)continue
  p.fromBufferAttribute(position,i).applyMatrix4(rest)
  ray.set(p,down)
  ray.ray.origin.y+=.15
  const ice=ray.intersectObject(floe,false).find(h=>floe.geometry.attributes.uv.getX(h.face.a)===6)
  assert.ok(ice&&Math.abs(ice.point.y-p.y)<.012,'unsupported foot '+foot)
  feet[foot]++
 }
 assert.deepEqual(feet,[5,5,5,5])
 for(let i=0;i<=260;i++){
  for(const move of context.motion)move(i/10)
  assert.ok(walrus.matrix.equals(rest))
 }
})

test('a sniff, a slow blink and a nap preserve ivory clearance and the moving shadows',()=>{
 const old=new Float32Array(pose.length)
 let high=0,low=1,asleep=0,sniff=0
 for(let i=0;i<60*100;i++){
  context.haul.sample(i/60)
  if(i)for(let j=0;j<4;j++)assert.ok(Math.abs(old[j]-pose[j])<.013)
  old.set(pose)
  if(pose[6]>.99)asleep++
  if(pose[5]>.94)sniff++
  for(const [j,l] of tuskLengths.entries()){
   const s=j*2-1
   const x=.222*pose[2]-(.014-l)*pose[3],z=s*(.095+.003*s)
   const above=.204+.222*pose[3]+(.014-l)*pose[2]+.137
   assert.ok(Math.abs(tips[j].x-(.239+x*pose[0]-z*pose[1]))<1e-6)
   assert.ok(Math.abs(tips[j].y-(z*pose[0]+x*pose[1]))<1e-6)
   assert.ok(tips[j].z>0&&tips[j].w>0&&tips[j].w<1)
   high=Math.max(above,high);low=Math.min(above,low)
  }
 }
 assert.ok(asleep>540&&sniff>60)
 assert.ok(high>.12&&low>.012&&low<.036)
 const sample=Array.from(pose)
 context.haul.sample(0)
 context.haul.sample(5999/60)
 assert.deepEqual(Array.from(pose),sample)
})

test('tracking keeps the flukes and tusk inside the pane over repeated passes',()=>{
 const p=new T.Object3D(),v=new T.Vector3(),focus=new T.Vector3()
 for(const id of ['narwhal','beluga']){
  const view=targets.get(id),height=1.58+eastStops(0)[id][5]
  const fixed=view.aim(0,new T.Vector3(),true)
  const ends=id==='narwhal'?[[.91,.058],[-.523,.16]]:[[.543,.081],[-.523,.187]]
  const size=lengths[id][0]
  let worst=0,speed=0,previous
  for(let n=0;n<5400;n++){
   const t=n/30
   eastPose(id,t,p)
   view.aim(t,focus,false).sub(group.position)
   if(n)speed=Math.max(speed,Math.abs(focus.x-previous)*30)
   previous=focus.x
   const depth=.98-focus.z,dy=focus.y-height
   for(const [x,z] of ends)for(const sign of [-1,1]){
    v.set(x,0,sign*z).multiplyScalar(size).applyQuaternion(p.quaternion).add(p.position)
    const projected=(depth*depth+dy*dy)/(depth*(.98-v.z)+dy*(v.y-height))
    worst=Math.max(worst,2*Math.abs(v.x-focus.x)*projected/view.tracking[2])
   }
  }
  assert.ok(speed<1.3,id+' speed '+speed)
  assert.ok(worst<.97,id+' width '+worst)
  assert.deepEqual(view.aim(179,new T.Vector3(),true),fixed)
 }
})
