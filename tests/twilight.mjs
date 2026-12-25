import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {twilightViews,twilightZoom} from '../src/twilight.js'
import {deepSea,deepViews,nextDeepView} from '../src/deep-sea.js'

const V=(...xyz)=>new T.Vector3(...xyz)
const {abs,hypot,max,min}=Math
function grid(n,m,fn){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...fn(i%(n+1)/n,Math.floor(i/(n+1))/m))
 g.computeVertexNormals()
 return g
}
const material=()=>new T.MeshBasicMaterial({side:T.DoubleSide})
const {animate,residents,scene}=deepSea({grid,material,squid:[new T.BufferGeometry()],t:{value:0},scale:{value:1}})
const heroes=['barreleye','vampire-squid','lanternfish'].map(id=>residents.find(f=>f.model===id))
const shoal=residents.filter(f=>f.model==='lanternfish'&&f!==heroes[2])
const swimmers=heroes.concat(shoal)
const phone=390/844,desktop=16/9
function camera(id,aspect){
 const [x,y,z]=deepViews[id],fov=60+max(0,1.18-aspect)*24
 const eye=new T.PerspectiveCamera(fov,aspect,.035,85)
 eye.lookAt(x,y,z)
 // For the original views, use the widest possible field. Their default
 // zooms can only narrow these frusta.
 if(Object.hasOwn(twilightViews,id))eye.zoom=twilightZoom(id,aspect,fov)
 eye.updateProjectionMatrix()
 eye.updateMatrixWorld()
 return eye.projectionMatrix.clone().multiply(eye.matrixWorldInverse)
}

test('a lap visits every deep stop once and the school shares one distant model',()=>{
 const lap=new Set()
 let id='abyss'
 do{
  assert.ok(Object.hasOwn(deepViews,id)&&!lap.has(id))
  lap.add(id)
  id=nextDeepView(id)
 }while(id!=='abyss')
 assert.deepEqual(lap,new Set(Object.keys(deepViews)))
 for(const [id,view] of Object.entries(twilightViews))assert.deepEqual(deepViews[id],view)
 for(const {o,exhibit,length} of swimmers){
  assert.ok(exhibit&&o.parent===scene&&o.visible)
  assert.equal(o.scale.x,length)
 }
 assert.equal(shoal.length,24)
 assert.equal(new Set(shoal.map(f=>f.o.geometry)).size,1)
 assert.equal(new Set(shoal.map(f=>f.o.material)).size,1)
 assert.ok(shoal[0].o.geometry.index.count<heroes[2].o.geometry.index.count*.2)
})

// Group the real vertices by part and narrow stations. A single box
// around a tilted animal would erroneously put the dorsal height at the
// tail. Include the shader's stroke envelope, not only the rest pose.
function envelope({o,model}){
 const bins=new Map(),points=[]
 function mark(q,part,dx,dy,dz){
  const key=part+':'+Math.floor(40*q.x)
  if(!bins.has(key))bins.set(key,{part,box:new T.Box3()})
  const pad=V(dx,dy,dz)
  bins.get(key).box.expandByPoint(q.clone().add(pad)).expandByPoint(q.clone().sub(pad))
 }
 o.traverse(({geometry})=>{
  const {position,uv,bend,flare}=geometry.attributes
  for(let i=0;i<position.count;i++){
   const part=uv.getX(i),q=V().fromBufferAttribute(position,i)
   if(model==='lanternfish'){
    mark(q,part,.017,.012,.091)
   }else if(model==='barreleye'){
    // The eye tubes stay inside the clear child mesh, also sampled here.
    mark(q,part,.001,part>=10?.036:.006,.011+.224*max(0,.074-q.x)**2)
   }else if(part>=9){
    // Deployed filament, drifting detritus and the gathered return path.
    const b=V().fromBufferAttribute(bend,i)
    mark(b,part,.011,.045,.04)
    mark(V(b.x,.057+.21*(b.y-.057),.06+.38*(b.z-.06)),part,.011,.045,.04)
   }else if(part>=5){
    // The control hull of position + f*bend + f²*flare contains every
    // intermediate arm/web opening, including a little overshoot.
    const b=V().fromBufferAttribute(bend,i),f=V().fromBufferAttribute(flare,i)
    for(const [s,t] of [[-.05,-.05],[-.05,1.04],[1.04,1.04]]){
     mark(q.clone().addScaledVector(b,(s+t)*.5).addScaledVector(f,s*t),part,0,.012,.009)
    }
   }else if(part===2){
    const r=hypot(q.y-.138,abs(q.z)-.173)+.075
    mark(V(q.x,.094,.113*Math.sign(q.z)),part,.013,r,r)
   }else mark(q,part,0,.004,.005)
  }
 })
 for(const {part,box} of bins.values()){
  const thread=model==='vampire-squid'&&part>=9
  for(let i=0;i<8;i++)points.push({thread,p:V((i&1?box.min:box.max).x,
   (i&2?box.min:box.max).y,(i&4?box.min:box.max).z)})
 }
 return points
}

for(const hero of heroes)test(hero.model+' fits desktop and mobile during its full movement cycle',()=>{
 const {model,o}=hero,points=envelope(hero),mvp=new T.Matrix4()
 const q=V(),pocket=V(.001,.057,.06),smooth=T.MathUtils.smoothstep
 for(const aspect of [phone,desktop,1/phone]){
  const view=camera(model,aspect)
  let edge=0
  for(let j=0;j<1200;j++){
   const t=j*.25,age=t%24
   const reach=.001+.999*smooth(age,11.27,15.48)*(1-smooth(age,18.74,23.31))
   animate(t)
   o.updateMatrixWorld(true)
   mvp.multiplyMatrices(view,o.matrixWorld)
   for(const {thread,p} of points){
    if(thread)q.lerpVectors(pocket,p,reach)
    else q.copy(p)
    q.applyMatrix4(mvp)
    edge=max(edge,abs(q.x),abs(q.y))
    if(!(abs(q.z)<1))assert.fail(model+' outside camera depth at '+t)
   }
  }
  assert.ok(edge<1&&edge>.43,model+' projected edge at '+aspect+' was '+edge)
 }
})

test('the wide view keeps the leader and a representative part of the school',()=>{
 const q=V()
 for(const aspect of [phone,desktop]){
  const projection=camera('lantern-school',aspect)
  const frustum=new T.Frustum().setFromProjectionMatrix(projection)
  for(let step=0;step<360;step++){
   animate(step*.31)
   q.copy(heroes[2].o.position).applyMatrix4(projection)
   assert.ok(abs(q.x)<.3&&abs(q.y)<.3&&abs(q.z)<1)
   const count=shoal.filter(({o})=>frustum.containsPoint(o.position)).length
   assert.ok(count>=(aspect===phone?12:23),'only '+count+' fish in view at '+aspect)
  }
 }
})

test('the new residents never obscure the old observation windows',()=>{
 const views=['abyss','angler','vents','medusa','isopod']
 const old=residents.filter(f=>['angler','medusa','isopod'].includes(f.model))
 const bounds=old.map(()=>new T.Sphere())
 for(const {o} of old)if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere()
 const cones=views.flatMap(id=>[phone,desktop,32/9].map(aspect=>({
  id,frustum:new T.Frustum().setFromProjectionMatrix(camera(id,aspect))
 })))
 const orb=new T.Sphere()
 for(let j=0;j<1200;j++){
  const time=j*.25
  animate(time)
  // Several of the smaller medusae also drift behind the new exhibits.
  // Keep their physical volumes clear, even outside the original views.
  for(let i=0;i<old.length;i++){
   const {o}=old[i]
   o.updateMatrixWorld(true)
   bounds[i].copy(o.geometry.boundingSphere).applyMatrix4(o.matrixWorld)
  }
  for(const {o,model} of swimmers){
   o.updateMatrixWorld(true)
   orb.copy(o.geometry.boundingSphere).applyMatrix4(o.matrixWorld)
   for(const resident of bounds){
    if(orb.intersectsSphere(resident))assert.fail(model+' touches a resident at '+time)
   }
   for(const {frustum,id} of cones){
    if(frustum.intersectsSphere(orb))assert.fail(model+' crosses '+id+' at '+time)
   }
  }
 }
})

test('the three lanes stay separated and each school member faces its continuous path',()=>{
 const dt=1/30,velocity=V(),forward=V(),delta=V()
 const history=swimmers.map(()=>({prev:V(),pos:V(),rot:new T.Quaternion()}))
 let gap=Infinity,alignment=1,speed=0,acceleration=0,turn=0
 for(let step=0;step<=300/dt;step++){
  animate(step*dt)
  for(let i=0;i<swimmers.length;i++){
   const {o,length}=swimmers[i],{prev,pos,rot}=history[i]
   if(step){
    velocity.subVectors(o.position,pos).divideScalar(dt)
    speed=max(speed,velocity.length())
    turn=max(turn,o.quaternion.angleTo(rot)/dt)
    if(step>1)acceleration=max(acceleration,velocity.distanceTo(prev)/dt)
    if(i>=heroes.length){
     forward.set(1,0,0).applyQuaternion(o.quaternion)
     alignment=min(alignment,forward.dot(delta.copy(velocity).normalize()))
    }
    prev.copy(velocity)
   }
   pos.copy(o.position)
   rot.copy(o.quaternion)
   if(swimmers[i].model!=='lanternfish')continue
   for(let j=0;j<i;j++){
    const other=swimmers[j]
    if(other.model!=='lanternfish')continue
    gap=min(gap,pos.distanceTo(other.o.position)-.54*(length+other.length))
   }
  }
 }
 // Inflated body spheres include the bent tail, with much more than
 // one frame of travel between them even at peak crossing speed.
 assert.ok(gap>2*speed*dt,'smallest separation '+gap+' m')
 assert.ok(speed<.35&&acceleration<.14&&turn<.8)
 assert.ok(alignment>.999,'forward tangent alignment '+alignment)
})
