import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import {section} from '../src/anatomy.js'
import {buildWhaleShark} from '../src/whale-shark.js'
import {preparePectorals,CoursePose,largeRoutes} from '../src/large-swim.js'
import {Seabed,SwimSpace,bodyFor} from '../src/swim-space.js'

const material=(body,pose,opts,extra,decl)=>new T.ShaderMaterial({
 vertexShader:pose,fragmentShader:decl+body,uniforms:extra,side:T.DoubleSide,...opts
})
const [g,skin]=buildWhaleShark({line:section,common:'',lateral:'course',material})
const fish=new T.Mesh(g,skin)
const {position,normal,tint,uv}=g.attributes
const V=(...args)=>new T.Vector3(...args)
const point=i=>V().fromBufferAttribute(position,i)
const part=i=>tint.getX(i)
const index=g.index.array
g.computeBoundingBox()

test('one indexed whale shark preserves span, winding and smooth shared tips',()=>{
 assert.equal(g.userData.species,'whaleshark')
 assert.equal(g.groups.length,0)
 assert.equal(skin.vertexShader,'course')
 assert(index instanceof Uint16Array)
 assert(index.length<=53000*3)
 const {min,max}=g.boundingBox
 assert(Math.abs(min.x+.516)<.001&&Math.abs(max.x-.503)<.001)
 assert(Math.abs(min.y+.104)<.001&&Math.abs(max.y-.18942)<.001)
 assert(Math.abs(min.z+.222)<.0001&&Math.abs(max.z-.222)<.0001)
 for(const attr of Object.values(g.attributes)){
  assert.equal(attr.count,position.count)
  assert(attr.array.every(Number.isFinite))
 }
 const face=new T.Triangle(),n=V(),v=V()
 for(let i=0;i<index.length;i+=3){
  const a=index[i],b=index[i+1],c=index[i+2]
  assert(Math.max(a,b,c)<position.count)
  assert(part(a)===part(b)&&part(a)===part(c))
  face.setFromAttributeAndIndices(position,a,b,c)
  assert(face.getArea()>1e-11,'degenerate face')
  face.getNormal(n)
  for(const j of [a,b,c]){
   v.fromBufferAttribute(normal,j)
   assert(Math.abs(v.length()-1)<1e-5&&n.dot(v)>0,'folded surface')
  }
 }
})

test('five gills and three longitudinal ridges per flank, with continuous signed skin coordinates',()=>{
 for(const side of [-1,1]){
  const gills=[],meridian=[]
  for(let i=0;i<position.count;i++){
   if(part(i)!==0||Math.sign(position.getZ(i))!==side)continue
   if(Math.abs(tint.getY(i))<.003)gills.push(tint.getZ(i))
   if(Math.abs(position.getX(i)-.055)<.00001&&tint.getY(i)>.001)meridian.push(i)
  }
  const peaks=a=>a.filter((v,i)=>v>a[i-1]&&v>a[i+1])
  assert.equal(peaks(gills).filter(x=>x>.8).length,5)
  meridian.sort((a,b)=>tint.getY(b)-tint.getY(a))
  // Divide by the circular section to expose the three actual crests.
  const widths=meridian.map(i=>Math.abs(position.getZ(i))/Math.sqrt(1-tint.getY(i)**2))
  assert.equal(peaks(widths).filter(x=>x>.077).length,3)
  let arc=0
  for(const i of meridian){
   const next=side*uv.getY(i)
   assert(next>arc&&next-arc<.010)
   arc=next
  }
  assert(arc>.11)
 }
})

test('open mouth, visible wet eyes and nose, embedded rims and pectoral roots',()=>{
 const cast=(origin,d)=>new T.Raycaster(origin,d).intersectObject(fish,false)[0]
 const mouth=cast(V(.61,-.005,0),V(-1,0,0))
 assert.equal(part(mouth.face.a),6)
 assert(mouth.point.x<.403)
 for(const side of [-1,1]){
  for(const [x,y,id] of [[.449,.003,7],[.472,.0016,8]]){
   const hit=cast(V(x,y,.19*side),V(0,0,-side))
   assert.equal(part(hit.face.a),id)
   assert(Math.abs(hit.point.z)>.086)
  }
  const lip=cast(V(.61,-.005,.083*side),V(-1,0,0))
  assert.equal(part(lip.face.a),0)
  assert(lip.point.x>.48)
 }
 let end=0
 while(part(index[end])===0)end+=3
 g.setDrawRange(0,end)
 try{
  for(let i=0;i<position.count;i++){
   const rim=(part(i)===7||part(i)===8)&&uv.getX(i)===1
   const root=part(i)===1&&uv.getX(i)===0&&tint.getZ(i)!==6
   if(!rim&&!root)continue
   const at=point(i)
   const dir=root&&tint.getZ(i)<4?V(0,Math.sign(at.y),0):V(0,0,Math.sign(at.z))
   assert(cast(at,dir),'rim or fin root detached from the body')
  }
 }finally{g.setDrawRange(0,Infinity)}
})

test('trim drives only the paired blades and contact probes follow their sweep around the route',()=>{
 preparePectorals(g,'whaleshark')
 const {pectoral}=g.attributes,tips=[]
 for(let i=0;i<position.count;i++){
  const w=pectoral.getX(i)
  if(w>0)assert(part(i)===1&&tint.getZ(i)===4&&Math.abs(position.getZ(i))>.054)
  if(w>.9999)tips.push(i)
 }
 assert.equal(tips.length,2)
 const course=fish.userData.course=new CoursePose(10.6,'whaleshark')
 const space=new SwimSpace(new Seabed(-4.6,50),50,.96,2.735,8.75,true)
 const route=largeRoutes().whaleshark
 fish.scale.setScalar(10.6/g.boundingBox.getSize(V()).x)
 const body=bodyFor({o:fish,length:10.6},'whaleshark')
 assert(body.balls.some(b=>b.local.flipper!==null))
 for(let step=0;step<72;step++){
  const time=step*1.4
  fish.position.copy(route(time))
  course.update(fish,route,time,-.052)
  space.begin(time)
  space.anchor(body,fish)
  // Replay the renderer's fin trim, lateral movement and spine in order.
  const sample=Array.from({length:120},(_,k)=>(step*137+k*373)%position.count)
  for(const i of tips.concat(sample)){
   const q=point(i)
   course.trimFin(q,pectoral.getX(i))
   const u=Math.max(0,.33-q.x)
   const wave=.151*course.motion.y*u*u*Math.sin(time*1.42-.16*Math.sin(time*.57)+course.motion.x-6*u)
   q.z+=wave
   q.x+=.23*u*wave*wave
   course.deform(q).multiplyScalar(fish.scale.x).applyQuaternion(fish.quaternion)
   assert(body.balls.some(b=>q.distanceToSquared(b.offset)<=b.r*b.r),'unprotected vertex')
  }
 }
})
