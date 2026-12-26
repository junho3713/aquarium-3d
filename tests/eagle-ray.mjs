import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {gridNormals} from '../src/mesh-build.js'
import {eagleRay} from '../src/eagle-ray.js'
import {bodyFor,SwimSpace} from '../src/swim-space.js'
import {shadowLOD,fishLOD} from '../src/mesh-lod.js'

const txt=readFileSync(new URL('../src/ocean.js',import.meta.url),'utf8')
const {grid,paint}=runInNewContext(txt.slice(txt.indexOf('function grid('),txt.indexOf('function mesh('))+';({grid,paint})',{T,gridNormals})
function material(body,pose,opts,uniforms,frag,vert){
 return new T.ShaderMaterial({fragmentShader:frag+body,vertexShader:vert+pose,uniforms,side:T.DoubleSide,...opts})
}
const [g,m]=eagleRay({T,grid,paint,material,animal:''})
const model=new T.Mesh(g,m),v=(...args)=>new T.Vector3(...args)
const {position:p,normal:n,tint:b}=g.attributes
const point=i=>v().fromBufferAttribute(p,i)
const hits=(from,dir,o=model)=>new T.Raycaster(from,dir).intersectObject(o,false)
const side=(x,y,s=1,o)=>hits(v(x,y,2*s),v(0,0,-s),o)
const yAt=(x,z,s=1,o)=>hits(v(x,s,z),v(0,-s,0),o)[0]?.point.y
const eye=(x,y)=>[.732+.033*x,.096+.025*y+.113*.033*x]

const fake=[new T.PlaneGeometry(1,1,8,8)],info={o:model,length:3.58,model:[g,m]}
fishLOD([info],{ray:info.model,school:[],clown:fake,marlin:fake,tuna:fake,anemone:fake})
const low=model.geometry
model.geometry=g

test('one sealed disc with stable source, lagoon, collision and shadow dimensions',()=>{
 assert.equal(g.groups.length,0)
 assert.ok(g.index.count/3<80000)
 assert.ok(low.index.count<g.index.count*.21)
 const shadow=shadowLOD(g)
 assert.ok(shadow.index.count<g.index.count*.22)
 for(const geom of [g,low,shadow]){
  assert.ok(geom.index.array.every(i=>i<p.count))
  assert.equal(geom.attributes.tint,b)
  assert.equal(geom.attributes.position,p)
 }
 for(const a of Object.values(g.attributes)){
  assert.equal(a.count,p.count)
  assert.ok(a.array.every(Number.isFinite))
 }
 for(let i=0;i<n.count;i++)assert.ok(Math.abs(v().fromBufferAttribute(n,i).length()-1)<1e-6)
 const {min,max}=g.boundingBox
 assert.ok(Math.abs(min.x+3.49)<1e-6&&Math.abs(max.x-1.04)<1e-6)
 assert.ok(Math.abs(max.z-1.79)<1e-6&&Math.abs(min.z+1.79)<1e-6)
 assert.ok(min.y>-.26&&max.y<.32)
 assert.ok(m.uniforms.spine.value.isVector4)
 for(let i=0;i<=180;i++){
  const j=180*181+i
  assert.ok(point(i).distanceTo(point(j))<1e-6)
  assert.ok(v().fromBufferAttribute(n,i).equals(v().fromBufferAttribute(n,j)))
  for(let k=0;k<180;k++){
   const index=k*181+i
   const dx=p.getX(index+181)-p.getX(index)
   assert.ok(dx*(k<72?-1:1)>=-1e-7,'folded wing or cheek')
  }
 }
})

test('the brow flows into the back, with the bill still tilted upward',()=>{
 const brow=yAt(.71,0)
 assert.ok(brow<.246&&brow>yAt(.55,0))
 assert.ok(brow-yAt(.55,0)<.015)
 assert.ok(yAt(1.03,0)>yAt(.97,0)+.014)
})

test('exposed pupils and buried skirts from either side, including the low-detail disc',()=>{
 for(const mesh of [model,new T.Mesh(low,m)])for(const sign of [-1,1]){
  for(const [x,y] of [[0,0],[.89,0],[-.89,0],[0,.87],[0,-.87],[.67,.52],[-.67,-.52]]){
   const h=side(...eye(x,y),sign,mesh)
   assert.equal(b.getX(h[0].face.a),1)
   const cheek=h.find(a=>b.getX(a.face.a)===0)
   assert.ok(cheek.distance-h[0].distance>.003)
  }
  for(const [x,y] of [[2,0],[-2,0],[0,2],[0,-2]]){
   const h=side(...eye(x,y),sign,mesh)
   assert.equal(b.getX(h[0].face.a),0)
  }
 }
})

test('five paired gill folds, two recessed spiracles and the lips have real depth under the raised bill',()=>{
 for(const sign of [-1,1]){
  for(let i=0;i<5;i++){
   const z=sign*(.173+.009*i),x=.135+.085*i
   const pit=yAt(x,z,-1)
   for(const dx of [-.02,.02])assert.ok(pit>yAt(x+dx,z,-1)+.012)
  }
  const vent=yAt(.593,sign*.214)
  for(const dx of [-.065,.065])assert.ok(vent<yAt(.593+dx,sign*.214)-.01)
  const mouth=yAt(.675,sign*.002,-1)
  assert.ok(mouth>yAt(.655,sign*.002,-1)+.03)
  assert.ok(mouth>yAt(.695,sign*.002,-1)+.008)
  assert.ok(yAt(1.03,sign*.01,-1)>.045)
 }
})

test('pelvic fins, dorsal and both barbs start inside the skin',()=>{
 const count=[0,0,0,0,0,0]
 for(let i=0;i<p.count;i++){
  const id=b.getX(i)
  if(id<2||b.getY(i)!==0)continue
  count[id]++
  const {x,y,z}=point(i)
  const line=hits(v(x,1,z),v(0,-1,0))
  assert.ok([0,4].some(tag=>{
   if(tag===id)return false
   const ys=line.filter(h=>b.getX(h.face.a)===tag).map(h=>h.point.y)
   return y>Math.min(...ys)&&y<Math.max(...ys)
  }),`detached root on surface ${id}`)
 }
 assert.ok(count.slice(2).every(k=>k>=8))
})

// The shader's wing and tail displacement is scalar arithmetic. Replay
// that exact fragment in JS to compare with the independently posed probes.
test('the vertex pose matches SwimSpace and its normals follow the bent wing and whip',()=>{
 const {sin,cos,abs,max,sign}=Math
 const source=m.vertexShader.slice(m.vertexShader.indexOf('float span=')).replaceAll('float ','const ')
 const bend=runInNewContext(`(p,norm,t,spine,modelMatrix)=>{const L=p.clone();${source};return p}`,
  {sin,cos,abs,max,sign,clamp:(x,a,b)=>Math.min(b,max(a,x))})
 const o=new T.Mesh(g,m),space=new SwimSpace({columns:[]})
 const body=bodyFor({o,length:3.58},'ray')
 assert.ok(body.balls.length>40&&body.balls.length<110)
 o.position.set(12,1,-5)
 const spine=o.userData.spine=new T.Vector4()
 for(let i=0;i<24;i++){
  const t=.43*i
  spine.set(0,0,.23*cos(t),.34*sin(t))
  space.begin(t)
  space.anchor(body,o)
  const pose=(q,N=v())=>bend(q,N,t,spine,[,,,o.position])
  for(const {local,offset} of body.balls){
   const q=pose(v(local.x,local.y,local.z))
   assert.ok(offset.distanceTo(q)<1e-7)
  }
  for(const q of [v(-.23,.03,1.39),v(.17,.02,-.81),v(-2.03,-.04,.05)]){
   const N=v(.32,.91,-.14).normalize()
   const u=v(1,0,0).cross(N).normalize(),w=v().crossVectors(N,u)
   const deformed=N.clone()
   pose(q.clone(),deformed)
   for(const dir of [u,w]){
    const along=pose(q.clone().addScaledVector(dir,1e-5)).sub(pose(q.clone().addScaledVector(dir,-1e-5))).normalize()
    assert.ok(Math.abs(deformed.dot(along))<1e-7)
   }
  }
 }
})
