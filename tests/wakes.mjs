import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {plankton} from '../src/plankton.js'
import {bodyFor,SwimSpace} from '../src/swim-space.js'
import {DolphinPose} from '../src/dolphins.js'

const V=(...p)=>new T.Vector3(...p)
const wings=['ray','turtle'],vertical=['shark','mega','whaleshark','mosa','tuna','marlin']
const kinds=[...wings,...vertical,'orca','whale','blue','liv','dolphin']
const rate=15,steps=21,burst=10
const close=(a,b)=>assert.ok(Math.abs(a-b)<.00001,a+' differs from '+b)

// Small neutral test shape with deliberately competing probes. A wing,
// a fluke, an upright tail blade and the rearmost point are all distinct.
// Let the real collision solver skin and rotate it before each sample.
function swimmer(kind,i){
 const g=new T.BufferGeometry(),sideways=vertical.includes(kind)
 const points=[[-.49,0,0],[.43,0,0],[-.43,.18,0],[-.43,-.18,0],
  [-.43,0,.18],[-.43,0,-.18],[.082,-.043,.442],[.082,-.043,-.442]]
 g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3))
 g.setAttribute('tint',new T.Float32BufferAttribute(points.flatMap((_,n)=>n>5?[3,0,.91]:[0,0,0]),3))
 g.computeBoundingBox()
 if(kind==='mega'||kind==='tuna'||kind==='marlin')g.userData.stroke=[2.43,.129,.14,4.32]
 const o=new T.Mesh(g),length=1.43+i*.016
 o.scale.setScalar(length)
 o.userData.spine=new T.Vector4(0,0,.12,.17)
 if(kind==='dolphin')o.userData.podPose=new DolphinPose()
 const body=bodyFor({o,length},kind)
 const tips=[-1,1].map(sign=>body.balls.find(({local:p})=>{
  if(wings.includes(kind))return p.z*sign>.4
  return p.x<-.4&&sign*(sideways?p.y:p.z)>.16
 }))
 assert.ok(tips.every(Boolean))
 return {body,o,length,tips}
}

function rig(count=49){
 const swimmers=Array.from({length:count},(_,i)=>swimmer(kinds[i%kinds.length],i))
 const sea=new SwimSpace({columns:[],sand:-8,at:()=>-8},50,.96,2.735,8.75)
 const scene=new T.Scene(),school={},scale={value:1}
 const uniforms={mood:{value:new T.Vector2(0,1)},t:{value:0}}
 const tick=plankton(scene,swimmers,uniforms,scale,school)
 const [wake]=scene.children,attrs=wake.geometry.attributes
 const frame=time=>{uniforms.t.value=time;tick(time)}
 function pose(time){
  sea.begin(time)
  for(const [i,{body,o,length}] of swimmers.entries()){
   o.position.set(18+i%7*3+time*.231,3+.037*i,-12+Math.floor(i/7)*3)
   o.rotation.set(.41+.13*time,.93+.047*i-.24*time,-.32+.068*time,'YZX')
   o.userData.podPose?.update(time,length,1.63,.33,-.17)
   sea.anchor(body,o)
  }
  return swimmers.flatMap(({tips,o})=>tips.map(ball=>o.position.clone().add(ball.offset)))
 }
 const block=time=>Math.floor(time*rate)%steps*2*count*burst
 return {swimmers,scene,wake,attrs,school,uniforms,scale,frame,pose,block}
}

test('hidden swimmers leave their slots free and all following tips trail their own animated probes',()=>{
 const {swimmers,frame,pose,block,attrs:{phase,position,spread}}=rig()
 const start=1.61,end=start+1/rate
 const first=pose(start)
 swimmers.forEach(({o},i)=>{o.visible=i>2&&i%6!==1})
 const visible=swimmers.map(({o})=>o.visible)
 frame(start)
 const second=pose(end)
 for(const {o} of swimmers)o.visible=true
 frame(end)
 for(const [index,to] of second.entries()){
  const i=Math.floor(index/2),side=index%2?1:-1
  const from=visible[i]?first[index]:to
  if(visible[i])assert.ok(to.distanceTo(from)>.0001&&to.distanceTo(from)<.9)
  for(let j=0;j<burst;j++){
   const old=block(start)+burst*index+j,slot=block(end)+burst*index+j
   const u=(j+.5)/burst
   if(visible[i]){
    assert.ok(V().fromBufferAttribute(position,old).distanceTo(first[index])<.00001)
    close(phase.getX(old),start-.067*u)
   }else assert.ok(phase.getX(old)<-1)
   const actual=V().fromBufferAttribute(position,slot)
   const expected=V().lerpVectors(to,from,u)
   assert.ok(actual.distanceTo(expected)<.00001,swimmers[i].body.kind+' tip '+side+' sample '+j)
   close(phase.getX(slot),end-u*(visible[i]?end-start:.067))
   assert.equal(Math.sign(spread.getZ(slot)),side)
   assert.equal(phase.getY(slot)>58,j===0)
  }
 }
})

test('a teleport, long absence or rewind never joins unrelated stroke positions',()=>{
 const {swimmers,frame,pose,block,attrs:{phase,position}}=rig(2)
 function landed(time){
  frame(time)
  const {tips,o}=swimmers[1]
  for(let i=0;i<2*burst;i++){
   const index=block(time)+2*burst+i
   const tip=tips[Math.floor(i/burst)]
   const origin=V().fromBufferAttribute(position,index)
   assert.ok(origin.distanceTo(o.position.clone().add(tip.offset))<.00001)
  }
 }
 pose(.214)
 landed(.214)
 swimmers[1].o.position.x+=1.25
 landed(.284)
 swimmers[1].o.visible=false
 frame(.355)
 frame(.424)
 swimmers[1].o.position.y-=.24
 swimmers[1].o.visible=true
 landed(.494)
 // Fill the entire history, then jump back by less than one body length.
 for(let i=8;i<48;i++)frame((i+.2)/rate)
 swimmers[0].o.visible=false
 swimmers[1].o.position.x-=.22
 phase.clearUpdateRanges()
 landed(.081)
 assert.ok(phase.updateRanges.some(r=>r.start===0&&r.count===phase.array.length))
 for(let i=0;i<phase.count;i++){
  const fresh=i>=block(.081)+2*burst&&i<block(.081)+4*burst
  if(fresh)assert.ok(phase.getX(i)>=0&&phase.getX(i)<=.081)
  else assert.ok(phase.getX(i)<-1,'old particle survived replay at '+i)
 }
})

test('daylight, dusk, pausing and repeated renders in one sample leave the buffers untouched',()=>{
 const {frame,uniforms,scale,school,wake,attrs:{phase,position}}=rig(3)
 assert.equal(wake.material.uniforms.t,uniforms.t)
 assert.equal(wake.material.uniforms.mood,uniforms.mood)
 assert.equal(wake.material.uniforms.scale,scale)
 for(const dusk of [0,1]){
  uniforms.mood.value.set(dusk,0)
  frame(dusk)
  assert.equal(wake.visible,false)
  assert.equal(school.visible,false)
  assert.equal(phase.version,0)
  assert.equal(position.version,0)
 }
 uniforms.mood.value.set(0,1)
 frame(2.01)
 assert.ok(wake.visible&&school.visible)
 const before=[phase,position].map(a=>[a.version,a.array.slice()])
 for(let i=0;i<60;i++)frame(2.01)
 frame(2.052)
 for(const [i,a] of [phase,position].entries()){
  assert.equal(a.version,before[i][0])
  assert.deepEqual(a.array,before[i][1])
 }
 uniforms.mood.value.y=0
 frame(2.081)
 assert.ok(!wake.visible&&!school.visible)
 assert.equal(phase.version,before[0][0])
})

test('a hidden pod leaves its last light to fade without uploading empty slots',()=>{
 const {swimmers,frame,attrs}=rig()
 frame(.35)
 for(const {o} of swimmers)o.visible=false
 const before=Object.values(attrs).map(a=>a.version)
 for(let i=1;i<=80;i++)frame(.35+i/rate)
 assert.deepEqual(Object.values(attrs).map(a=>a.version),before)
})

test('49 swimmers share one bounded particle ring with one dynamic slice per tick',()=>{
 const {scene,frame,pose,block,wake,attrs}=rig()
 const perTick=49*2*burst
 assert.equal(scene.children.length,1)
 assert.ok(wake.isPoints&&!wake.frustumCulled)
 assert.equal(wake.material.blending,T.AdditiveBlending)
 assert.equal(wake.material.depthWrite,false)
 const storage=Object.values(attrs).map(a=>a.array)
 assert.equal(storage.reduce((sum,a)=>sum+a.byteLength,0),3*3*4*steps*perTick)
 pose(.01)
 for(let i=0;i<steps*24;i++){
  const time=(i+.25)/rate
  frame(time)
  for(const a of [attrs.position,attrs.phase]){
   assert.equal(a.count,steps*perTick)
   assert.equal(a.usage,T.DynamicDrawUsage)
   assert.deepEqual(a.updateRanges,[{start:3*block(time),count:3*perTick}])
   // Three clears each pending slice once the GPU upload completes.
   a.clearUpdateRanges()
  }
  close(attrs.phase.getX(block(time)),time-.05*(i?1/rate:.067))
 }
 assert.equal(attrs.spread.version,0)
 assert.equal(wake.geometry.attributes,attrs)
 for(const [i,a] of Object.values(attrs).entries()){
  assert.equal(a.array,storage[i])
  assert.ok(a.array.every(Number.isFinite))
 }
})
