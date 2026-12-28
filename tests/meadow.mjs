import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Vector3,Vector4} from 'three'
import {advance,areaName,extension,section,stops} from '../src/annex-route.js'
import {bay,bayViews,bayNext} from '../src/meadow-route.js'
import {spiral} from '../src/spiral-route.js'
import {dugongPeriod,dugongPose,breathAt,grazeAt} from '../src/dugong-path.js'
import {programs} from '../src/discovery.js'

const mid=extension+bay.axis,span=bay.half-.6
const west=spiral.right-.61,east=bay.left+.61
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} and ${b}`)
function step(p,dx,dd=0){assert.equal(advance(p,0,dd,dx),false)}

test('the sign and each viewing position are inside the walkable route',()=>{
 for(const id of ['meadow-entry',...bayViews]){
  const [x,d]=stops[id],p={x,d}
  step(p,0)
  close(p.x,x);close(p.d,d)
  if(id==='meadow-entry')assert.equal(section(p),10)
  else{
   assert.equal(section(p),11)
   assert.equal(areaName(p),'듀공 수조')
  }
 }
 const cycle=[]
 for(let id=bayNext(null);!cycle.includes(id);id=bayNext(id))cycle.push(id)
 assert.deepEqual(cycle,bayViews)
 assert.equal(bayNext(cycle.at(-1)),cycle[0])
})

test('the full corridor and both exact edges allow uninterrupted movement in both directions',()=>{
 for(const d of [mid-span,mid,mid+span]){
  const p={x:west-1,d}
  const route=[west-1,west+.02,spiral.right-.01,spiral.right+.01,(east+west)*.5,bay.left+.01,east+1,bay.x]
  for(const x of [...route,...route.reverse()]){
   step(p,x-p.x)
   close(p.x,x);close(p.d,d)
   assert.equal(section(p),x>spiral.right?11:10)
   if(x>spiral.right&&x<bay.left)assert.equal(areaName(p),'해초길')
  }
 }
})

test('the four jambs, passage walls, glass and far wall block oblique shortcuts',()=>{
 for(const side of [-1,1])for(const direction of [-1,1]){
  const x=direction>0?west:east
  const p={x:x-direction*.4,d:mid+side*(span+.001)}
  step(p,4*direction);close(p.x,x)
  step(p,.65*direction,-.12*side)
  assert.ok((p.x-x)*direction>.46)
  step(p,0,3*side);close(p.d,mid+span*side)
  step(p,0,-3*side);close(p.d,mid-span*side)
 }
 const p={x:bay.x,d:mid}
 step(p,21,21);close(p.x,bay.right-.61);close(p.d,extension+bay.glass-.62)
 step(p,-23);close(p.x,east)
 step(p,0,-20);close(p.d,extension+bay.front+.61)
})

test('the dugong clears the glass and returns smoothly after grazing and surfacing',()=>{
 const o=new Object3D(),nose=new Vector3(),mouth=new Vector4(),body=new Vector4()
 const u={curvature:{},feeding:{},breath:{}}
 o.material={uniforms:u}
 function pose(time){return dugongPose(time,o,mouth,body,nose)}
 const dt=.01,prev=new Vector3(),rot=o.quaternion.clone()
 let graze=0,breath=0
 pose(-dt)
 for(let i=0;i<=dugongPeriod/dt;i++){
  prev.copy(o.position);rot.copy(o.quaternion)
  const age=pose(i*dt)
  const speed=prev.distanceTo(o.position)/dt
  assert.ok(speed>.14&&speed<.67&&rot.angleTo(o.quaternion)<.41*dt)
  assert.ok(Math.abs(u.curvature.value)<1.15&&Math.abs(o.rotation.z)<.67)
  assert.ok(Math.abs(body.x)<5.85&&body.z< -1.32&&body.z> -6.8)
  assert.ok(nose.y<=bay.water+.03201)
  if(mouth.w===1){
   assert.ok(mouth.y>.23&&mouth.y<.27)
   close(body.z,-2.14)
   graze+=dt
  }
  if(u.breath.value>.95){
   assert.ok(nose.y>bay.water&&age>24&&age<27&&body.z> -1.5)
   breath+=dt
  }
 }
 assert.ok(graze>11&&breath>1)
 pose(grazeAt);close(mouth.w,1)
 pose(breathAt);close(u.breath.value,1)
 const sequence=programs.find(({id})=>id==='life').shots.map(({id})=>id)
 assert.equal(sequence[sequence.indexOf('graze')+1],'surface-breath')
})

test('successive dugong crossings change depth and surfacing spot while the mouth finds the same grass',()=>{
 const o=new Object3D(),nose=new Vector3(),mouth=new Vector4(),body=new Vector4()
 o.material={uniforms:{curvature:{},feeding:{},breath:{}}}
 const pose=t=>dugongPose(t,o,mouth,body,nose)
 const breath=[],crossing=[]
 for(let lap=-2;lap<10;lap++){
  const start=lap*dugongPeriod
  pose(start+grazeAt)
  close(mouth.w,1)
  assert.ok(Math.abs(mouth.z+2.14)<.02)
  pose(start+breathAt)
  close(o.material.uniforms.breath.value,1)
  breath.push(body.x)
  for(let t=41;t<49;t+=.04){
   pose(start+t)
   if(body.x<0){crossing.push(body.z);break}
  }
 }
 assert.equal(crossing.length,12)
 assert.ok(Math.max(...breath)-Math.min(...breath)>1.04)
 assert.ok(Math.max(...crossing)-Math.min(...crossing)>2.21)
})
