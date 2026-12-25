import assert from 'node:assert/strict'
import test from 'node:test'
import {BufferGeometry,CatmullRomCurve3,Float32BufferAttribute,Object3D,PerspectiveCamera,Vector3} from 'three'
import {R,first,step,floorY,insideGate,walkHalfWidth} from '../src/course.js'
import {orcaSections} from '../src/orca-detail.js'
import {podShape} from '../src/orca-pod.js'
import {podWindow,PodLens} from '../src/pod-window.js'
import {attack,podRoute} from '../src/pod-hunt.js'
import {CoursePose,preparePectorals} from '../src/large-swim.js'
import {dolphinRoute,DolphinPose} from '../src/dolphins.js'
import {playfulRoute} from '../src/puffer-play.js'

const {sin,cos,PI}=Math
const viewer=(s,side)=>new Vector3(R-(R-side)*cos(s/R),floorY(s)+1.58,-(R-side)*sin(s/R))
const fov=aspect=>60+24*Math.max(0,1.18-aspect)
const at=(a,i)=>new Vector3().fromBufferAttribute(a,i)

// Sample the blade roots and extremities of the 901,309 atlas loft.
function orcaLandmarks(){
 const source=new BufferGeometry(),p=[],b=[],n=[]
 function add(x,y,z,part=0,u=0){
  p.push((901-x)/1690,(309-y)/1690,z/1690)
  b.push(part,u,0);n.push(.36,.48,.8)
 }
 add(56,326,0)
 add(216,320,114,5)
 add(556,435,0)
 add(880,11,0,1,1)
 for(const side of [-1,1]){
  add(526,473,261*side,2,side)
  add(1484+267*.99,333-267*.119,267*side,3,side)
 }
 for(let i=0;i<24;i++){
  const a=i*PI/12,c=cos(a),curve=sin(a)*(1+.29*c),u=.5-.5*c
  add(650+323*u,211,49*curve,1)
  for(const s of [-1,1])add(296+149*u,355+37*curve,s*(73-.24*37*curve),2)
 }
 for(let i=0;i<28;i++){
  const a=i*PI/14,c=cos(a),chord=267*.635
  for(const s of [-1,1])add(1484+chord*(.5-.5*c),333+chord*(sin(a)*(.104+.043*c)+.036*c),s*0,3)
 }
 source.setIndex([0,1,2])
 for(const [key,array] of [['position',p],['normal',n],['tint',b]])source.setAttribute(key,new Float32BufferAttribute(array,3))
 source.setAttribute('uv',new Float32BufferAttribute(new Float32Array(p.length/3*2),2))
 return source
}
const source=orcaLandmarks()
const orcas=[7.6,6.55,4.75].map((length,i)=>{
 const o=new Object3D()
 o.geometry=podShape(source,i)
 preparePectorals(o.geometry,'cetacean')
 o.scale.setScalar(length/o.geometry.boundingBox.getSize(new Vector3()).x)
 o.userData.course=new CoursePose(length,'cetacean')
 return {o,length,route:podRoute(i),podIndex:i}
})
const dolphins=[2.89,2.69,2.42,2.71,1.85].map((length,i)=>{
 const o=new Object3D()
 o.geometry={boundingBox:{max:{y:.1665}}}
 o.scale.setScalar(length)
 o.userData.podPose=new DolphinPose()
 return {o,length,route:i===4?playfulRoute():dolphinRoute(i),i}
})
function swim({o,route,length,podIndex,i},t){
 const p=o.position.copy(route(t))
 if(podIndex!==undefined){
  o.userData.course.update(o,route,t,[-.11,.035,-.058][podIndex],t,attack(t,podIndex))
  return
 }
 const dir=route(t+.32).sub(route(t-.32)),speed=dir.length()/.64
 dir.normalize()
 const ahead=route(t+1.6).sub(p).normalize()
 const bank=Math.min(.24,Math.max(-.24,(dir.z*ahead.x-dir.x*ahead.z)*1.42))+.029*sin(.45*t+length)
 o.rotation.set(.035*sin(i)+bank,Math.atan2(-dir.z,dir.x),Math.asin(dir.y),'YZX')
 const back=route(t-.92).sub(p).normalize().applyQuaternion(o.quaternion.clone().invert())
 const bend=-.53*Math.tanh(back.z*length/Math.max(.9,speed)*2.55)
 o.userData.podPose.update(t,length,speed,bend,bank)
}

const camera=new PerspectiveCamera()
function projectedEdge(info,eye,lens,aspect){
 const {o}=info
 camera.position.copy(eye)
 camera.rotation.set(lens.pitch,lens.yaw,0,'YXZ')
 camera.fov=fov(aspect);camera.aspect=aspect;camera.zoom=lens.zoom
 camera.updateProjectionMatrix();camera.updateMatrixWorld()
 const pose=o.userData.course??o.userData.podPose
 const landmarks=o.userData.course?Array.from({length:8},(_,i)=>at(o.geometry.attributes.position,i)):
  [[.5,-.034,0],[-.094,.1665,0],[-.5,.004,.182],[-.5,.004,-.182],[.049,-.102,.171],[.049,-.102,-.171]].map(q=>new Vector3(...q))
 let edge=0
 for(const [i,v] of landmarks.entries()){
  if(o.userData.course)pose.trimFin(v,o.geometry.attributes.pectoral.getX(i))
  pose.deform(v,i>=4)
  v.multiply(o.scale).applyQuaternion(o.quaternion).add(o.position).project(camera)
  assert.ok(v.z>0&&v.z<1)
  edge=Math.max(edge,Math.abs(v.x),Math.abs(v.y))
 }
 return edge
}

const spline=pts=>new CatmullRomCurve3(pts.map(([x,y,z=0])=>new Vector3(x,y,z)),false,'catmullrom',.43)
const profile=spline(orcaSections),breadth=spline(orcaSections.map(p=>[p[3],0]))
// Elliptical trunk cross-section at this point on the atlas.
function trunkRadius(v){
 const x=901-v.x*1690,y=309-v.y*1690
 let lo=0,hi=1
 for(let j=0;j<22;j++){
  const u=(lo+hi)/2
  if(profile.getPoint(u).x<x)lo=u
  else hi=u
 }
 const {y:top,z:bottom}=profile.getPoint(lo)
 return Math.hypot((2*y-top-bottom)/(bottom-top),v.z*1690/breadth.getPoint(lo).x)
}

test('three orcas have distinct dorsal height, paired flippers and flukes without changing the trunk',()=>{
 const src=source.attributes
 let previous
 for(const {o} of orcas){
  const {position:p,normal:n,tint,uv}=o.geometry.attributes
  assert.equal(uv,src.uv)
  assert.equal(tint,src.tint)
  assert.equal(o.geometry.index,source.index)
  assert.notEqual(p,src.position)
  assert.notEqual(n,src.normal)
  assert.ok(p.array.every(Number.isFinite))
  for(let i=0;i<n.count;i++)assert.ok(Math.abs(at(n,i).length()-1)<1e-6)
  for(let i=0;i<3;i++)assert.ok(at(p,i).equals(at(src.position,i)))
  assert.ok(p.getZ(4)<0&&p.getZ(5)<0)
  assert.equal(p.getZ(6),-p.getZ(4))
  assert.equal(p.getZ(7),-p.getZ(5))
  const fins=[p.getY(3),p.getZ(6),p.getZ(7)]
  if(previous)assert.ok(fins.every((v,i)=>v<previous[i]-.005))
  previous=fins
 }
})

test('dorsal and flipper roots are seated inside the skin and the tail seam stays stitched',()=>{
 for(const {o} of orcas){
  const {position:p,tint,pectoral}=o.geometry.attributes
  for(let i=8;i<p.count;i++){
   const v=at(p,i)
   assert.equal(pectoral.getX(i),0)
   if(tint.getX(i)===3){
    // The trailing edge protrudes beyond the peduncle. Both halves
    // meet at the midline, with the leading edge embedded in the body.
    i++
    assert.ok(v.distanceTo(at(p,i))<1e-7)
    if(v.x<-.357)continue
   }else assert.ok(v.equals(at(source.attributes.position,i)))
   assert.ok(trunkRadius(v)<.99)
  }
 }
})

test('automatic and manually selected animals are framed from usable panes on narrow and wide screens',()=>{
 for(const group of [orcas,dolphins]){
  const selected=new Set()
  for(let i=0;i<35;i++){
   const t=(i*.61803398875%1)*250
   for(const aspect of [.43,1,16/9,3.8])for(const chosen of [undefined,...group]){
    const {station,side,info}=podWindow(group,t,viewer,aspect,chosen)
    if(chosen)assert.equal(info,chosen)
    else selected.add(info)
    assert.ok(group.includes(info))
    assert.ok(Math.abs(Math.cos((station-first)/step*PI))<1e-7)
    assert.ok(!insideGate(station,1.8)&&Math.abs(side)<walkHalfWidth(station))
    const eye=viewer(station,side)
    swim(info,t)
    const lens=new PodLens(t,group===orcas).update(info,eye,t,fov(aspect),aspect)
    const edge=projectedEdge(info,eye,lens,aspect)
    assert.ok(edge>.09&&edge<.91)
   }
  }
  assert.ok(selected.size>1)
 }
})

const state=lens=>[lens.yaw,lens.pitch,lens.zoom]
test('fast passes retain the chosen animal before easing into a stationary observation',()=>{
 for(const [group,who,start] of [[orcas,0,7],[orcas,1,27],[orcas,2,135.255],
   [dolphins,2,126.64445],[dolphins,4,31.153],[dolphins,4,121.323]]){
  const killer=group===orcas,end=killer?17:9
  for(const aspect of [.43,16/9]){
   const {station,side,info}=podWindow(group,start,viewer,aspect,group[who])
   const eye=viewer(station,side),lens=new PodLens(start,killer)
   for(let frame=0;frame<=end*60+1;frame++){
    const age=frame/60,t=start+age
    const [yaw,pitch,zoom]=state(lens)
    swim(info,t)
    lens.update(info,eye,t,fov(aspect),aspect)
    assert.ok(lens.zoom>=.54&&lens.zoom<=5.18)
    if(frame){
     const angle=lens.yaw-yaw
     assert.ok(Math.abs(Math.atan2(sin(angle),cos(angle)))*60<(killer?.24:.48))
     assert.ok(Math.abs(lens.pitch-pitch)*60<(killer?.17:.34))
     assert.ok(Math.abs(lens.zoom/zoom-1)*60<(killer?.25:.65))
    }
    if(age<end-(killer?3.8:1.9))assert.ok(projectedEdge(info,eye,lens,aspect)<1)
    if(frame>end*60)assert.deepEqual(state(lens),[yaw,pitch,zoom])
    assert.equal(lens.done,t-start>=end)
   }
  }
 }
})

test('pause is stable, and a seek or orientation change re-frames immediately',()=>{
 const info=orcas[1],eye=viewer(first+11.5*step,1.54)
 const lens=new PodLens(20,true)
 for(const [t,aspect] of [[35,1.8],[21,1.8],[21,.46],[23,1.8]]){
  swim(info,t)
  const args=[info,eye,t,fov(aspect),aspect]
  lens.update(...args)
  const expected=state(new PodLens(20,true).update(...args))
  assert.deepEqual(state(lens),expected)
  assert.deepEqual(state(lens.update(...args)),expected)
 }
})
