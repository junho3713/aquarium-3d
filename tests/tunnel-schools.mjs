import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene,ShaderMaterial,Matrix4,Vector3,BufferGeometry,Float32BufferAttribute} from 'three'
import {trenchFish} from '../src/trench-shoal.js'
import {R,insideGate,walkHalfWidth} from '../src/course.js'
import {advancePilot} from '../src/reef-behavior.js'
import {reefProfiles} from '../src/reef-profiles.js'
import {schoolIds,schoolSubject,schoolDetail,schoolWindow,schoolOrbit,schoolBatches,selectSchool,stockTrenchShoals} from '../src/tunnel-schools.js'

function residentModels(){
 const models=[],g=new BufferGeometry().setIndex([0,1,2])
 g.setAttribute('position',new Float32BufferAttribute([0,0,0,1,0,0,0,1,0],3))
 g.setAttribute('uv',new Float32BufferAttribute([.03,.5,.27,.51,.28,.62],2))
 g.setAttribute('tint',new Float32BufferAttribute(new Float32Array(9),3))
 models[trenchFish]=[g,new ShaderMaterial({uniforms:{pattern:{value:{}}}})]
 return models
}

function group(){
 const members=Array.from({length:40},(_,i)=>({
   phase:.67*i,u:i-20,x:0,y:.8*Math.cos(3*i),angle:i*2.4,radius:.8+.29*Math.sin(i),
   len:.3,gold:.8,beat:7,body:{stroke:new Vector3(.1,1,.2)}
 }))
 return {members,speed:.64,phase:.24}
}

test('thinning keeps both ends of a school and preserves the spawning order',()=>{
 for(const id of schoolIds){
  const g=group()
  selectSchool(g,id,17)
  const list=g.members
  assert.equal(list.length,17)
  assert.ok(list[0].u< -12&&list.at(-1).u>11)
  assert.equal(new Set(list).size,17)
  assert.equal(list.filter(f=>f.male).length,id==='anthias'?1:0)
  const spec=reefProfiles[id]
  assert.ok(list.every((f,i)=>!i||list[i-1].u<f.u))
  for(const f of list){
   if(spec){
    assert.ok(Math.abs(f.len/spec.length-.935)<.059)
    assert.ok(f.beat>4&&f.beat<15)
   }else if(id==='trench-silver')assert.ok(f.len>=.38&&f.len<=.594&&f.beat>5&&f.beat<11)
   else assert.ok(f.len>.1&&f.len<.43&&f.beat>5&&f.beat<11)
  }
  assert.equal(g.speed<.64,id!=='mackerel')
 }
})

test('school views and follow lenses keep a safe path along the open glass',()=>{
 const a=new Vector3(),b=new Vector3()
 for(const id of schoolIds){
  assert.equal(schoolSubject(schoolDetail(id)),id)
  const g=group()
  selectSchool(g,id,23,true)
  for(const aspect of [.42,1,1.78,2.4]){
   const frame=schoolWindow(id,aspect,60)
   assert.equal(frame.station,g.s0)
   assert.ok(!insideGate(g.s0,1.9)&&Math.abs(frame.offset)<walkHalfWidth(g.s0))
   const close=schoolWindow(id,aspect,60,true)
   assert.ok(close.zoom>frame.zoom*3&&close.zoom<30&&frame.zoom>.28)
  }
  for(let i=0;i<200;i++){
   const t=i*.14
   if(g.pilot)advancePilot(g.pilot,t)
   for(const f of g.members){
    schoolOrbit(g,f,t,a)
    schoolOrbit(g,f,t+.016,b)
    const x=R-Math.hypot(a.x-R,a.z)
    assert.ok(Math.abs(x)>3.15&&a.y>.1&&a.y<4.4)
    assert.ok(a.distanceTo(b)<.019,`${id} at ${t} moved ${a.distanceTo(b)} m`)
   }
  }
 }
 for(const id of [undefined,'blue-close','bait','__proto__-close','constructor-close'])assert.equal(schoolSubject(id),null)
})

test('each school triangle has one stable surface ID at either level of detail',()=>{
 const groups=schoolIds.map(id=>{
  const g=group()
  selectSchool(g,id,8,true)
  return g
 })
 const make=()=>new ShaderMaterial({uniforms:{pickKey:{value:0}}})
 const cloud=schoolBatches(groups,make,null,new Scene(),residentModels())
 for(const g of groups)for(const view of [null,g.kind]){
  cloud.begin(view)
  const {attributes:{uv},index}=g.batch.mesh.geometry
  const part=i=>Math.floor(uv.getX(index.getX(i)))
  for(let i=0;i<index.count;i+=3){
   assert.equal(part(i),part(i+1),g.kind)
   assert.equal(part(i),part(i+2),g.kind)
  }
 }
})

test('the two silver shoals share the crab tank mesh but own their motion, camera and picking',()=>{
 const groups=[],residents=residentModels(),[original,skin]=residents[trenchFish]
 stockTrenchShoals((n,s0,x0,y0,speed,len,span)=>{
  const g={s0,x0,y0,speed,span,members:group().members.slice(0,n)}
  g.members.forEach((f,i)=>{f.len=len;f.u=span*(2*(i+.5)/n-1)})
  groups.push(g)
  return g
 },43)
 assert.deepEqual(groups.map(g=>g.members.length),[8,8])
 const [garden,wreck]=groups
 assert.equal(garden.showcase,'trench-silver')
 assert.equal(garden.s0,schoolWindow(garden.kind,1,60).station)
 assert.ok(!wreck.showcase&&wreck.s0>50&&wreck.s0<54&&wreck.x0<0)
 assert.notEqual(garden.pilot.seed,wreck.pilot.seed)
 const make=(fragmentShader,vertexShader,options,extra)=>new ShaderMaterial({
  fragmentShader,vertexShader,...options,uniforms:{...extra,pickKey:{value:0}}
 })
 const scene=new Scene(),cloud=schoolBatches(groups,make,null,scene,residents)
 assert.equal(scene.children.length,1)
 const {mesh}=garden.batch
 assert.equal(mesh.geometry.attributes.tint,original.attributes.tint)
 assert.equal(mesh.material.uniforms.pattern,skin.uniforms.pattern)
 assert.equal(original.attributes.passMotion,undefined)
 assert.equal(original.attributes.stroke,undefined)
 const p=new Vector3(),next=new Vector3()
 for(const g of groups)for(let tick=0;tick<900;tick++){
  const t=tick/24
  advancePilot(g.pilot,t)
  for(const f of g.members){
   schoolOrbit(g,f,t,p)
   schoolOrbit(g,f,t+.016,next)
   assert.ok(p.distanceTo(next)<.019)
   assert.ok(Math.abs(R-Math.hypot(p.x-R,p.z))>3.2)
  }
 }
 cloud.begin(garden.showcase)
 for(const g of groups)for(const f of g.members)cloud.put(g,f,new Matrix4())
 cloud.finish()
 assert.equal(mesh.count,16)
 assert.equal(cloud.identify(15).model,garden.showcase)
})

test('sardine markings keep their individual seeds after banking, culling and a portrait cut',()=>{
 const g=group(),scene=new Scene()
 selectSchool(g,'sardine',40,true)
 const make=fragmentShader=>new ShaderMaterial({fragmentShader,uniforms:{pickKey:{value:0}}})
 const cloud=schoolBatches([g],make,null,scene)
 const {mesh}=g.batch,skin=mesh.material.fragmentShader
 // Pigment comes from the permanent phase. The position in the instance
 // buffer and the bank-dependent glint must never be part of this seed.
 assert.match(skin,/traits\s*=\s*fract\(B\.x\s*\*/)
 assert.doesNotMatch(skin,/gl_InstanceID|objectKey/)
 assert.ok(skin.match(/\bns\(/g).length<=2,'reuse the existing two noise samples')
 const seeds=new Map(),matrix=new Matrix4()
 for(const [lens,fish,roll] of [
  [null,g.members,0],['sardine',g.members.filter((_,i)=>i%2).reverse(),.51],
  [null,g.members.slice().reverse(),-.28]
 ]){
  cloud.begin(lens)
  for(const f of fish){
   f.body.stroke.x+=.3
   cloud.put(g,f,matrix.makeRotationX(roll))
  }
  cloud.finish()
  const tint=mesh.geometry.getAttribute('tint')
  assert.equal(scene.children.length,1)
  assert.equal(mesh.count,fish.length)
  for(const [i,f] of fish.entries()){
   const seed=tint.getX(i)
   if(seeds.has(f))assert.equal(seed,seeds.get(f))
   else seeds.set(f,seed)
  }
 }
 assert.equal(new Set(seeds.values()).size,g.members.length)
})

test('one batched draw per visible species, distinct pick ranges and no stale selections after a cut',()=>{
 const scene=new Scene(),groups=[group(),...schoolIds.map(id=>{
  const g=group()
  selectSchool(g,id,8,true)
  return g
 })]
 const cloud=schoolBatches(groups,()=>new ShaderMaterial({uniforms:{pickKey:{value:0}}}),null,scene,residentModels())
 assert.equal(scene.children.length,14)
 const matrix=new Matrix4()
 cloud.begin()
 for(const g of groups)for(const f of g.members)cloud.put(g,f,matrix)
 cloud.finish()
 const keys=new Set()
 for(const g of groups){
  const {mesh,features}=g.batch
  assert.equal(mesh.count,g.members.length)
  assert.equal(mesh.instanceMatrix.updateRanges[0].count,16*mesh.count)
  assert.equal(features.getZ(0)<0,g.kind==='anthias')
  for(let i=0;i<mesh.count;i++){
   const key=mesh.material.uniforms.pickKey.value+i
   assert.ok(!keys.has(key)&&key+4096<65536)
   keys.add(key)
   const found=cloud.identify(key)
   assert.equal(found.model,g.kind??mesh)
   assert.ok(Math.abs(found.length-g.members[i].len)<1e-6)
  }
 }
 cloud.begin()
 const g=groups[2]
 cloud.put(g,g.members[2],matrix)
 cloud.finish()
 assert.equal(scene.children.filter(o=>o.visible).length,1)
 for(const key of keys)assert.equal(cloud.identify(key)?.model,key===g.batch.base?g.kind:undefined)
})
