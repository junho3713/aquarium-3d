import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {buildPenguins,familyPeriod,gentooPeriod} from '../src/penguins.js'
import {extension,stops} from '../src/annex-route.js'
import {polarFrame} from '../src/penguin-window.js'
import {adelieHeading,adelieZoom} from '../src/adelie-walk.js'

const V=(...args)=>new T.Vector3(...args)
const group=new T.Group(),motion=[],residents=[]
function grid(n,m,fn){
 const g=new T.PlaneGeometry(1,1,n,m)
 for(let y=0;y<=m;y++)for(let x=0;x<=n;x++){
  g.attributes.position.setXYZ(y*(n+1)+x,...fn(x/n,y/m))
 }
 g.computeVertexNormals()
 return g
}
const material=(body,pose,opts,uniforms={},decl='',vertex='')=>new T.ShaderMaterial({
 vertexShader:vertex+pose,fragmentShader:decl+body,uniforms,side:T.DoubleSide,...opts
})
const mesh=(geo,mat)=>{const o=new T.Mesh(geo,mat);group.add(o);return o}
const k=kit({mesh,material,grid},null,3691)
// Keep the test geometry in gallery space, but exercise the same
// world-space foot uniforms as a gallery rotated off the main tunnel.
const annexYaw=.93
const toGallery=new T.Quaternion().setFromAxisAngle(V(0,1,0),-annexYaw)
buildPenguins({k,material,group,motion,residents,annexYaw})
const update=t=>motion.forEach(f=>f(t))
update(0)
const birds=new Map(residents.map(({model,o})=>[model,o]))

test('the upper ledge stays clear behind the diver and the family at every walking phase',()=>{
 const [x,d]=stops['king-family']
 const portrait={x,z:extension-d},takeoff=polarFrame(2,false,16/9,60)
 const diver=residents.find(r=>r.featuredDiver).o
 const parents=residents.filter(r=>r.model==='king-penguin'&&r.o.position.y>2&&r.o.position.x<34)
 const walkers=residents.filter(r=>r.model==='adelie'&&r.o.position.y>2)
 const angle=(cam,o)=>Math.atan2(o.position.z-cam.z,o.position.x-cam.x)
 assert.equal(parents.length,2)
 assert.ok(walkers.length>1)
 const shots=[]
 for(let i=0;i<=44;i++){
  update(2+i/20)
  shots.push(angle(takeoff,diver))
 }
 for(let i=0;i<200;i++){
  update(i/20)
  for(const {o} of walkers){
   for(const yaw of shots)assert.ok(Math.abs(angle(takeoff,o)-yaw)>.075)
   for(const parent of parents)assert.ok(Math.abs(angle(portrait,o)-angle(portrait,parent.o))>.08)
  }
 }
 update(0)
})

test('nest partners exchange bows and alternate the first raised bill every round',()=>{
 const pair=residents.slice(5,7).map(({o})=>o.material.uniforms)
 const sample=()=>pair.map(({birdPose,bodyPose,birdMeal,birdCycle})=>
  [birdPose.value.y,birdPose.value.z,bodyPose.value.z,birdMeal.value.x,birdCycle.value.y])
 for(let r=0;r<2;r++){
  const first=[null,null],bow=[null,null]
  let previous
  for(let i=0;i<=gentooPeriod*60;i++){
   const t=r*gentooPeriod+i/60
   update(t)
   const state=sample()
   state.forEach(([spread,look,nod,gape,preen],j)=>{
    if(nod<-.56&&!bow[j])bow[j]=t
    if(gape>.21){
     if(!first[j])first[j]=t
     assert.ok(nod>.48&&spread>.13&&gape<.82)
     assert.equal(preen,0)
    }
    if(previous)for(let k=0;k<5;k++)assert.ok(Math.abs(state[j][k]-previous[j][k])<.09)
   })
   previous=state
  }
  for(const times of [bow,first])assert.ok(Math.abs(times[1-r]-times[r]-.59)<.04)
  update(r*gentooPeriod+5.13)
  const moment=sample()
  update(87.13)
  update(r*gentooPeriod+5.13)
  assert.deepEqual(sample(),moment)
 }
 update(0)
})

test('the pebble cup is part of the opaque shore and leaves a clear strip for both pairs of feet',()=>{
 const shore=group.children.find(o=>o.isMesh&&!o.material.transparent&&!o.material.uniforms.birdPose)
 const {position:p,uv}=shore.geometry.attributes
 const rim=new Set()
 let high=0,centre=0
 for(let i=0;i<p.count;i++){
  if(uv.getX(i)!==4)continue
  const dx=p.getX(i)-33.68,dz=p.getZ(i)+16.67,y=p.getY(i)
  const r=Math.hypot(dx,dz)
  assert.ok(r<.31&&Math.abs(dz)<.299&&y<2.225)
  if(r<.095)centre=Math.max(centre,y)
  if(r>.16&&y>2.165)rim.add(Math.floor(8+8*Math.atan2(dz,dx)/Math.PI))
  high=Math.max(high,y)
 }
 assert.ok(rim.size>=13&&centre>2.14&&centre<high-.008)
})

// Measure the actual bill endpoints in the same articulated frame as
// the shader. Keep a gap even at the top of the chick's answering nod.
function familyBill(o){
 const {position:p,uv,tint}=o.geometry.attributes
 const tip=new T.Box3()
 for(let i=0;i<p.count;i++){
  if(uv.getX(i)===2&&tint.getX(i)>.999)tip.expandByPoint(V().fromBufferAttribute(p,i))
 }
 const {bodyPose,birdPose}=o.material.uniforms
 const pivot=V(.064,bodyPose.value.w===3?.9:.889,0)
 const nod=V(0,0,1),yaw=V(0,-1,0),nape=V(0,.83,0)
 const local=tip.getCenter(V()).sub(pivot)
 return ()=>{
  const {y:bend,z:pitch}=bodyPose.value,look=birdPose.value.z
  const bill=local.clone().applyAxisAngle(nod,pitch).applyAxisAngle(yaw,look).add(pivot)
  bill.z+=.028*look
  if(bend>.0001){
   bill.sub(nape).applyAxisAngle(nod,-bend)
   bill.x+=.35*(1-Math.cos(bend))/bend
   bill.y+=.48+.35*Math.sin(bend)/bend
  }
  bill.y-=.46
  return o.localToWorld(bill)
 }
}

test('both parents bow in turn and the chick shuffles around to meet each bill',()=>{
 const family=residents.slice(0,3).map(r=>r.o)
 assert.deepEqual(family.map(o=>o.material.uniforms.bodyPose.value.w),[1,1,3])
 const endpoints=family.map(familyBill),best=[Infinity,Infinity],when=[0,0]
 let previous
 for(let i=0;i<=720;i++){
  const t=familyPeriod*i/720
  update(t)
  const pos=endpoints.map(point=>point())
  if(previous)pos.forEach((p,j)=>assert.ok(p.distanceTo(previous[j])<.018,'continuous turn'))
  previous=pos
  for(let j=0;j<2;j++){
   const gap=pos[j].distanceTo(pos[2])
   if(gap<best[j]){best[j]=gap;when[j]=t}
   if(gap<.025){
    assert.ok(family[j].material.uniforms.bodyPose.value.y>.45)
    assert.ok(family[2].material.uniforms.bodyPose.value.z>.65)
    assert.ok(Math.abs(family[2].material.uniforms.birdPose.value.w)<.01)
    assert.ok((pos[2].z-family[2].position.z)*(j?1:-1)>.05,'chick faces the bowing adult')
   }
  }
 }
 for(const gap of best)assert.ok(gap>.004&&gap<.018,'closest tip distance '+gap)
 assert.ok(Math.abs(when[1]-when[0]-familyPeriod*.5)<.18)
})

test('one indexed skin per species and life stage, shared across the colony',()=>{
 assert.equal(birds.size,4)
 const poses=new Set()
 for(const {o,model} of residents){
  assert.equal(o.geometry,birds.get(model).geometry)
  const {uniforms,vertexShader,fragmentShader}=o.material
  assert.ok(!poses.has(uniforms.birdPose.value))
  poses.add(uniforms.birdPose.value)
  assert.match(vertexShader,/U.y=smoothstep\(.994/)
  assert.doesNotMatch(fragmentShader,/BIRD_KIND/)
 }
 for(const [name,o] of birds){
  const g=o.geometry
  assert.ok(g.index.count/3<=(name==='king-chick'?14000:8600))
  for(const attr of Object.values(g.attributes))assert.ok(attr.array.every(Number.isFinite))
  const {normal,uv,position}=g.attributes
  const bounds=new Map(),cheek=new T.Box3()
  for(let i=0;i<normal.count;i++){
   assert.ok(V().fromBufferAttribute(normal,i).length()>.99)
   const part=uv.getX(i)
   if(!bounds.has(part))bounds.set(part,new T.Box3())
   const point=V().fromBufferAttribute(position,i)
   bounds.get(part).expandByPoint(point)
   if(part===1&&point.y>.85&&point.y<.925)cheek.expandByPoint(point)
  }
  assert.equal(bounds.size,6)
  const body=bounds.get(1),bill=bounds.get(2),feet=bounds.get(5)
  assert.ok(body.max.y>=.999&&body.max.y<=1.01)
  assert.ok(bill.min.x<cheek.max.x&&bill.max.x>cheek.max.x+.037)
  assert.ok(feet.max.y>body.min.y+.07&&Math.abs(feet.min.y)<.001)
 }
})

// Reproduce just the cheek and lens articulation. Raycast the skin behind
// each pupil and iris, then through the sunk edge around each orbit.
function cheek(o,swim,pitch,preen,look){
 const g=o.geometry.clone(),{position:p,uv,tint}=g.attributes
 const bird=new T.Mesh(g,o.material)
 const kind=o.material.uniforms.bodyPose.value.w
 const pivot=V(.064,kind===3?.9:.889,0)
 const shift=V(-.064*swim+.022*preen,.022*swim-.046*preen,.021*preen+.028*look)
 const display=kind===0?(1-swim)*T.MathUtils.smoothstep(pitch,.17,.82):0
 shift.x-=.039*display
 shift.y+=.055*display
 const nod=V(0,0,1),yaw=V(0,-1,0)
 const samples=[],tip=new T.Box3()
 const ease=(a,b,x)=>T.MathUtils.smoothstep(x,a,b)
 const ruff=kind===3?ease(0,.216,pitch):0
 for(let i=0;i<p.count;i++){
  const id=uv.getX(i),a=V().fromBufferAttribute(p,i),h=a.y
  if(id>3)continue
  const skull=id===1?ease(.516,.822,h):1
  if(id===1){
   const neck=ease(.521,.83,h)
   if(kind===0&&h>.908)a.y-=(h-.908)*.294*(1-swim)*ease(.908,.954,h)
   const turn=pitch*skull*(1-swim)*(1-.94*ruff)
   a.sub(pivot).applyAxisAngle(nod,turn).add(pivot)
   a.x-=.444*Math.sin(turn)*(1-skull)*skull
   a.x-=.055*display*Math.max(0,-tint.getX(i))*ease(.58,.731,h)*(1-ease(.81,.887,h))
   if(kind===3&&pitch>0&&a.x<0&&h<.85)assert.ok(Math.abs(a.y-h)<.017,'down retains its volume as the chick looks up')
   a.x=T.MathUtils.lerp(a.x,.064*skull+(a.x-uv.getY(i))*(.739+.261*neck),swim)
   a.z*=1-.099*swim*(1-neck)
  }else{
   a.sub(pivot).applyAxisAngle(nod,pitch).add(pivot)
   if(id===3){
    const side=Math.sign(a.z),r=tint.getZ(i)
    if(r<.6||r>1.34)samples.push([i,side,r])
    a.z+=side*swim*(kind===1?.00211:kind===2?-.00262:-.00094)
    a.z-=side*.0138*ruff*ease(.115,.875,pitch)
   }
  }
  a.sub(pivot).applyAxisAngle(yaw,look*skull).add(pivot).addScaledVector(shift,skull)
  if(id===2&&tint.getX(i)>.999)tip.expandByPoint(a)
  p.setXYZ(i,...a)
 }
 g.computeBoundingSphere()
 assert.ok(samples.length>=120)
 for(const [i,side,r] of samples){
  const out=V(.494,.13,.86*side).normalize().applyAxisAngle(nod,pitch).applyAxisAngle(yaw,look)
  const origin=V().fromBufferAttribute(p,i).addScaledVector(out,.21)
  const ray=new T.Raycaster(origin,out.negate())
  const skin=ray.intersectObject(bird,false).find(h=>uv.getX(h.face.a)===1)
  const gap=skin.distance-.21
  assert.ok(r>1.34?gap<0:gap>0,`eye seat ${kind}, pitch ${pitch}, at r=${r}, gap=${gap}`)
 }
 if(swim){
  assert.ok(tip.min.y>1.09&&tip.max.y<1.16)
  assert.ok(Math.abs(tip.max.x)<.039,'bill follows the extended spine')
 }
}

test('pupils stay exposed and orbital rims stay embedded during preening and swimming',()=>{
 for(const [name,o] of birds){
  cheek(o,0,0,0,0)
  cheek(o,0,name==='king-chick'?-.91:-1.18,1,1.34)
  if(name==='king-chick'){
   for(const pitch of [.16,.28,.385,.47,.59,.72])cheek(o,0,pitch,0,.2)
   cheek(o,0,.878,0,.33)
   cheek(o,0,.878,0,-.33)
  }
  if(name==='king-penguin')cheek(o,0,-.298,0,0)
  if(name==='penguin'){
   cheek(o,0,.861,0,.086)
   cheek(o,0,-.702,0,-.04)
  }
  if(name!=='king-chick')cheek(o,1,1.572,0,0)
 }
})

// Mirror the vertex shader's planted foot branch. Height alone would
// exclude the chick at rest, where its centre is only 2.386 m high.
function planted(o){
 o.updateMatrix()
 const m=o.matrix.elements,size=o.scale.x,step=o.material.uniforms.birdPose.value.w
 const {position:p,uv}=o.geometry.attributes,points=[]
 const toBody=o.quaternion.clone().invert().multiply(toGallery)
 assert.ok(m[5]/size>=.91)
 for(let j=0;j<p.count;j++){
  if(uv.getX(j)!==5||p.getY(j)>.001)continue
  const a=V().fromBufferAttribute(p,j),stride=step*Math.sign(a.z)
  if(stride>0)continue
  assert.equal(uv.getY(j),1)
  const side=Math.sign(a.z),{leftSole,rightSole}=o.material.uniforms
  const sole=(side<0?leftSole:rightSole).value
  if(sole.z**2+sole.w**2>.5){
   const x=a.x,z=a.z-side*.085
   a.set(sole.x+sole.z*x-sole.w*z,a.y-.46-.017*Math.abs(stride)/size,sole.y+sole.w*x+sole.z*z)
   a.applyQuaternion(toBody)
   points.push(a.applyMatrix4(o.matrix))
   continue
  }
  a.y-=.46;a.x+=stride*.05
  const slope=m[1]*a.x+(m[5]-size)*a.y+m[9]*a.z
  a.y-=(slope+.017*Math.abs(stride))/m[5]
  points.push(a.applyMatrix4(o.matrix))
 }
 assert.ok(points.length>=4)
 return points
}

test('a planted heel and all three toes touch the same ledge as the bird leans and strides',()=>{
 let steps=0
 for(let i=0;i<81;i++){
  update(i*.15)
  for(const {o} of residents){
   const step=o.material.uniforms.birdPose.value.w
   if(o.material.uniforms.birdPose.value.x>0)continue
   const level=o.position.y-.46*o.scale.x-.017*Math.abs(step)
   for(const p of planted(o))assert.ok(Math.abs(p.y-level)<.001)
   if(Math.abs(step)>.7)steps++
  }
 }
 assert.ok(steps>10)
})

test('the Adélie keeps its toes still through each stance without jolting at heel strike',()=>{
 const walker=residents.find(r=>r.featuredAdelie).o
 let held=0,peak=0
 for(const hz of [60,120]){
  let prev,side,y,dy
  for(let i=0;i<=12*hz;i++){
   update(i/hz)
   const step=Math.sign(walker.material.uniforms.birdPose.value.w)
   const p=planted(walker)
   if(prev&&side===step&&step){
    assert.equal(prev.length,p.length)
    for(let j=0;j<p.length;j++)assert.ok(p[j].distanceToSquared(prev[j])<1e-14)
    held++
   }
   const v=(walker.position.y-y)*hz
   if(i>1)peak=Math.max(peak,Math.abs(v-dy)*hz)
   prev=p;side=step;y=walker.position.y;dy=v
  }
 }
 update(0)
 assert.ok(held>2000)
 assert.ok(peak<24,'vertical acceleration '+peak)
})

test('the Adélie fits both the following lens and the still lens throughout the walk',()=>{
 const [x,d,heading,pitch,,lift]=stops.adelie
 const walker=residents.find(r=>r.featuredAdelie).o
 const point=V()
 for(const aspect of [9/19.5,16/9])for(const still of [false,true]){
  const cam=new T.PerspectiveCamera(60,aspect,.035,85)
  cam.position.set(x,1.58+lift,extension-d)
  cam.zoom=adelieZoom(aspect,cam.fov,still)
  cam.updateProjectionMatrix()
  for(let i=0;i<=240;i++){
   const t=i/12
   update(t)
   cam.rotation.set(.17+pitch,still?heading:adelieHeading(t),0,'YXZ')
   cam.updateMatrixWorld()
   const p=walker.position
   for(const y of [2.64,3.388])for(const dz of [-.265,.265]){
    point.set(p.x,y,p.z+dz).project(cam)
    assert.ok(Math.max(Math.abs(point.x),Math.abs(point.y))<.97)
   }
  }
 }
 update(0)
})

function checkSnow(bird,area,seconds){
 // Raycast the actual indexed shore, including its irregular front edge.
 // The nominal 2.14 m ledge height misses local depressions in this mesh.
 const shore=group.children.find(o=>o.isMesh&&!o.material.transparent&&!o.material.uniforms.birdPose)
 const {index,attributes:{position}}=shore.geometry
 const triangle=new T.Triangle(),near=[]
 for(let i=0;i<index.count;i+=3){
  triangle.setFromAttributeAndIndices(position,index.getX(i),index.getX(i+1),index.getX(i+2))
  if(area.intersectsTriangle(triangle))near.push(triangle.clone())
 }
 const ray=new T.Ray(V(),V(0,-1,0)),hit=V()
 let worst=0,when=0
 for(let i=0;i<=seconds*30;i++){
  const t=i/30
  update(t)
  for(const p of planted(bird)){
   ray.origin.set(p.x,area.max.y,p.z)
   let y=-Infinity
   for(const {a,b,c} of near){
    if(ray.intersectTriangle(a,b,c,false,hit))y=Math.max(y,hit.y)
   }
   const gap=Math.abs(p.y-y)
   if(gap>worst){worst=gap;when=t}
  }
 }
 update(0)
 assert.ok(worst<.0013,`foot-to-snow gap ${worst*1000} mm at ${when} s`)
}

test('the chick has snow under every planted toe through both turns at the lip',()=>{
 const chick=residents.find(r=>r.model==='king-chick').o
 checkSnow(chick,new T.Box3(V(33.34,2,-21.3),V(33.76,2.28,-20.75)),familyPeriod)
})

test('the chick pivots on the supporting foot and holds both prints while reaching up',()=>{
 const chick=residents.find(r=>r.model==='king-chick').o
 const {birdPose,leftSole,rightSole}=chick.material.uniforms
 const h=chick.scale.x,hz=120
 function toe({value:sole},side){
  const stride=side*birdPose.value.w
  // Middle toe on the chick's wider foot, fully weighted to the sole.
  return V(sole.x+.122*sole.z-.02*side*sole.w,
   -.46-.017*Math.abs(stride)/h+.066*Math.max(0,stride),
   sole.y+.122*sole.w+.02*side*sole.z).applyQuaternion(toGallery).multiplyScalar(h).add(chick.position)
 }
 let prev,step,paused=0,peak=0
 for(let i=0;i<=familyPeriod*hz;i++){
  const t=i/hz
  update(t)
  const next=birdPose.value.w,pair=[toe(leftSole,-1),toe(rightSole,1)]
  assert.ok(pair[0].distanceTo(pair[1])>.05)
  if(prev)for(let j=0;j<2;j++){
   const speed=pair[j].distanceTo(prev[j])*hz
   peak=Math.max(peak,speed)
   if(j?Math.max(step,next)<=0:Math.min(step,next)>=0)assert.ok(speed<1e-9)
  }
  if(!next)paused++
  if(i%61===0){
   update(87.23)
   update(t)
   assert.deepEqual([toe(leftSole,-1),toe(rightSole,1)],pair)
  }
  prev=pair;step=next
 }
 assert.ok(paused>200&&peak>.2&&peak<.48)
 update(0)
})

test('the Adélie stands on the actual upper shelf through both turns',()=>{
 const walker=residents.find(r=>r.featuredAdelie).o
 checkSnow(walker,new T.Box3(V(34.59,2.6,-18.74),V(35.04,2.68,-17.18)),12)
})

test('both feet and their contact shadows stay planted as the adults bow and turn',()=>{
 update(0)
 const shadows=group.children.filter(o=>o.material?.fragmentShader.includes('float foot='))
 const adults=[0,1,3,5,6,8,9,11,12].map(i=>{
  const {o}=residents[i],patch=shadows[i],pads=planted(o)
  // Check the terrain once, then compare every pad against this pose
  // through both rounds of the nest display and the family exchange.
  checkSnow(o,new T.Box3().setFromCenterAndSize(o.position,V(.55,.96,.61)),0)
  assert.ok(patch.visible)
  patch.updateMatrix()
  for(const side of [-1,1]){
   const centre=V(.076*.385,0,side*.337*.251).applyMatrix4(patch.matrix)
   assert.ok(pads.some(p=>p.distanceTo(centre)<.018),'shadow under toe pad '+i)
  }
  return {o,patch,pads,matrix:patch.matrix.clone()}
 })
 for(let frame=1;frame<=2*gentooPeriod*10;frame++){
  update(frame/10)
  for(const {o,patch,pads,matrix} of adults){
   const contact=planted(o)
   assert.equal(contact.length,pads.length)
   for(let j=0;j<contact.length;j++)assert.ok(contact[j].distanceToSquared(pads[j])<1e-14)
   patch.updateMatrix()
   assert.ok(patch.visible&&patch.matrix.equals(matrix))
  }
 }
 update(0)
})
