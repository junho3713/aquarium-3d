import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import {section} from '../src/anatomy.js'
import {buildWhaleShark} from '../src/whale-shark.js'
import {shadowLOD} from '../src/mesh-lod.js'
import {windowLight} from '../src/window-light.js'
import {preparePectorals,CoursePose,largeRoutes} from '../src/large-swim.js'
import {Seabed,SwimSpace,bodyFor} from '../src/swim-space.js'

const material=(body,pose,opts,extra,decl,vertex)=>new T.ShaderMaterial({
 vertexShader:vertex+pose,fragmentShader:decl+body,uniforms:extra,side:T.DoubleSide,...opts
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
 assert(skin.vertexShader.endsWith('course'))
 assert.deepEqual(skin.uniforms.feast.value.toArray(),[0,0,0,0])
 assert.match(skin.vertexShader,/uniform vec4 feast;/)
 assert.match(skin.fragmentShader,/uniform vec4 feast;/)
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

// Replay the GPU pose before the spine transform. Use the actual packed
// attributes to catch overflow, mismatched lips and pinched surfaces.
const ease=(a,b,x)=>{
 const u=Math.max(0,Math.min(1,(x-a)/(b-a)))
 return u*u*(3-2*u)
}
function feeding(gape,pull,release,seconds=0){
 const {intake,intakeNormal}=g.attributes
 const geometry=g.clone(),{position:posed,normal:lit}=geometry.attributes
 const q=V(),n=V(),other=V(),move=new T.Vector4()
 for(let i=0;i<position.count;i++){
  q.fromBufferAttribute(position,i)
  const c=tint.getY(i),x=q.x
  if(x<=.28||part(i)!==0&&part(i)!==6)continue
  move.fromBufferAttribute(intake,i).multiplyScalar(.06)
  let bend=gape
  if(part(i)===6){
   q.addScaledVector(move,gape)
   q.y+=pull*c*(1-c)*(.0042*tint.getZ(i)-.002)
  }else{
   const vent=release*(.951+.049*Math.sin(seconds*5.1+51*x))
   q.x+=move.x*gape+move.w*vent
   q.y+=move.y*gape
   q.z+=move.z*vent
   const throat=ease(.349,.398,x)*(1-ease(.418,.481,x))
   q.y-=.0034*pull*throat*ease(.27,.94,-c)
   bend=vent+(gape-vent)*ease(.383,.412,x)
  }
  posed.setXYZ(i,q.x,q.y,q.z)
  n.fromBufferAttribute(normal,i).lerp(other.fromBufferAttribute(intakeNormal,i),bend).normalize().toArray(lit.array,3*i)
 }
 return geometry
}

test('the gulp keeps the entire inner rim welded and preserves the eye and rider surfaces',()=>{
 const m=104,tri=new T.Triangle(),face=V(),p=V(),q=V()
 let inner=0
 while(part(inner)===0)inner++
 assert.equal(part(inner),6)
 for(const [gape,pull,release] of [[0,0,0],[.22,.4,0],[.55,.81,0],[1,1,0],[.48,.1,.4],[0,0,1],[1,1,1]]){
  const geo=feeding(gape,pull,release,gape*3.5)
  const {position:posed,normal:lit}=geo.attributes
  const at=i=>V().fromBufferAttribute(posed,i)
  for(let j=0;j<m;j++)assert(at(j).equals(at(inner+j)),'torn lip')
  const top=at(0),base=at(m/2),centre=top.clone().lerp(base,.5)
  assert(centre.distanceTo(V(.4993975-.0065*gape,-.0045604-.015*gape,0))<.000002)
  assert(Math.abs(top.y-base.y-(.020321+.062*gape))<.000002)
  assert(Math.abs(at(m/4).z-at(3*m/4).z-.154)<.000001)
  for(let i=0;i<position.count;i++){
   const {x,y,z}=p.fromBufferAttribute(position,i)
   const saddle=x<=.339&&y<-.043&&Math.abs(z)<.047
   if(saddle||part(i)===7||part(i)===8||part(i)===1)assert(p.equals(at(i)))
   assert(g.boundingBox.containsPoint(q.fromBufferAttribute(posed,i)))
  }
  for(let i=0;i<index.length;i+=3){
   const a=index[i]
   if((part(a)!==0&&part(a)!==6)||position.getX(a)<.265)continue
   tri.setFromAttributeAndIndices(posed,a,index[i+1],index[i+2])
   assert(tri.getArea()>1e-11)
   tri.getNormal(face)
   for(let j=i;j<i+3;j++)assert(face.dot(p.fromBufferAttribute(lit,index[j]))>0,'turned inside out')
  }
 }
})

test('the filter cavity stays inside the head and the feeding funnel stays clear',()=>{
 const m=104,ray=new T.Raycaster(),direction=V()
 const geo=feeding(1,1,0),mesh=new T.Mesh(geo,skin)
 const at=i=>V().fromBufferAttribute(geo.attributes.position,i)
 for(let i=0;i<24;i++){
  const a=2*Math.PI*i/24
  ray.set(V(.72,-.01956+.032*Math.cos(a),.065*Math.sin(a)),V(-1,0,0))
  const hit=ray.intersectObject(mesh,false)[0]
  assert.equal(part(hit.face.a),6)
  assert(hit.point.x<.46)
 }
 geo.setDrawRange(0,85*m*6)
 let inner=0
 while(part(inner)===0)inner++
 for(let i=inner+m;i<position.count;i++){
  const id=part(i),u=uv.getX(i)
  if(id===1)break
  if(id===6?(i-inner)%13!==0:u!==1)continue
  const p=at(i)
  if(id===6)direction.set(0,tint.getZ(i),p.z/.079).normalize()
  else direction.set(0,0,Math.sign(p.z))
  ray.set(p,direction)
  assert(ray.intersectObject(mesh,false)[0],'inside surface exposed')
 }
})

test('gill release opens all five paired flaps with the mouth already closed',()=>{
 const opened=feeding(0,0,1,.24).attributes.position
 for(const side of [-1,1]){
  const rises=[]
  for(let i=0;i<position.count;i++){
   if(part(i)!==0||Math.abs(tint.getY(i))>.003||Math.sign(position.getZ(i))!==side)continue
   rises.push(side*(opened.getZ(i)-position.getZ(i)))
  }
  assert.equal(rises.filter((v,i)=>v>.001&&v>rises[i-1]&&v>rises[i+1]).length,5)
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
 // Exercise the maximum expansion as well as the ordinary swimming pose.
 const open=feeding(1,1,1).attributes.position
 const expanded=[],v=V()
 for(let i=0;i<position.count;i++){
  if(!point(i).equals(v.fromBufferAttribute(open,i)))expanded.push(i)
 }
 for(let step=0;step<72;step++){
  const time=step*1.4
  fish.position.copy(route(time))
  course.update(fish,route,time,-.052)
  space.begin(time)
  space.anchor(body,fish)
  // Replay the renderer's fin trim, lateral movement and spine in order.
  const sample=Array.from({length:120},(_,k)=>(step*137+k*373)%position.count)
  for(const [ids,vertices] of [[tips.concat(sample),position],[expanded,open]])for(const i of ids){
   const q=v.fromBufferAttribute(vertices,i)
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

test('the shadow follows the full gulp with a watertight lip and the original paired fins',()=>{
 preparePectorals(g,'whaleshark')
 const light=windowLight(),proxy=shadowLOD(g),faces=proxy.index.array
 light.add(fish,true)
 let rendered=false
 const renderer={getRenderTarget(){},setRenderTarget(){},render(scene){
  rendered=true
  const [caster]=scene.children
  assert.equal(caster.geometry,proxy)
  assert.equal(caster.material.uniforms.feast,skin.uniforms.feast)
 }}
 light.render(renderer,fish.position,new T.Vector2(),768)
 assert.ok(rendered&&fish.geometry===g)
 for(const [key,a] of Object.entries(g.attributes))assert.equal(proxy.attributes[key],a)
 assert.ok(faces.length<index.length*.45)
 // The two surfaces duplicate the lip for UVs. Join only that contour
 // for the edge count. Every undirected edge must have two incident faces.
 let inner=0
 while(part(inner)===0)inner++
 const edges=new Map(),weld=i=>i>=inner&&i<inner+104?i-inner:i
 let end=0
 for(;part(faces[end])===0||part(faces[end])===6;end+=3){
  for(let j=0;j<3;j++){
   const a=weld(faces[end+j]),b=weld(faces[end+(j+1)%3])
   const key=Math.min(a,b)*position.count+Math.max(a,b)
   edges.set(key,(edges.get(key)??0)+1)
  }
 }
 assert.ok([...edges.values()].every(count=>count===2))
 assert.deepEqual(faces.subarray(end),index.subarray(index.length-(faces.length-end)))
 const tri=new T.Triangle(),face=V(),p=V()
 for(const pose of [[0,0,0],[1,1,0],[.48,.1,.4],[0,0,1],[1,1,1]]){
  const {position:posed,normal:lit}=feeding(...pose).attributes
  for(let i=0;i<end;i+=3){
   tri.setFromAttributeAndIndices(posed,faces[i],faces[i+1],faces[i+2]).getNormal(face)
   for(let j=i;j<i+3;j++)assert.ok(face.dot(p.fromBufferAttribute(lit,faces[j]))>0)
  }
 }
})
