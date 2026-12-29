import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {seaOtter,otterPeriod,otterBite,feedingPose} from '../src/sea-otter.js'
import {floatingOtter,otterFrame,otterZoom,coveD} from '../src/otter-cove.js'
import {stops,extension} from '../src/annex-route.js'

function grid(n,m,sample){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...sample(i%(n+1)/n,Math.floor(i/(n+1))/m))
 g.computeVertexNormals()
 return g
}
function paint(g,color){
 const p=g.attributes.position,colors=new Float32Array(p.count*3)
 for(let i=0;i<p.count;i++)colors.set(typeof color==='function'?color(p.getX(i),p.getY(i),p.getZ(i),i):color,i*3)
 g.setAttribute('tint',new T.BufferAttribute(colors,3))
}
const material=(skin,pose,opts,uniforms)=>new T.ShaderMaterial({side:T.DoubleSide,uniforms})
const [geometry,mat]=seaOtter({grid,paint,material})
const {position,uv}=geometry.attributes
const parts=Array.from({length:19},()=>[])
for(let i=0;i<position.count;i++)parts[uv.getX(i)].push(new T.Vector3().fromBufferAttribute(position,i))

test('one indexed draw covers a floating adult with staggerable feeding timing',()=>{
 geometry.computeBoundingBox()
 const {min,max}=geometry.boundingBox
 assert.ok(max.x-min.x>1.3&&max.x-min.x<1.45)
 assert.ok(min.y<-.12&&max.y>.22&&min.z>-.23&&max.z<.23)
 assert.equal(geometry.groups.length,0)
 assert.ok(geometry.index.count/3<41000)
 for(const attr of Object.values(geometry.attributes))assert.ok(attr.array.every(Number.isFinite))
 assert.equal(mat.uniforms.otterPhase.value,0)
 assert.ok(otterBite>3&&otterBite+5<otterPeriod)
})

test('both paws hold the rim, with an anchored shoulder and a moving wrist',()=>{
 const shell=parts[14],weight=[]
 for(let i=0;i<position.count;i++)if(uv.getX(i)===16)weight.push(uv.getY(i))
 assert.equal(Math.min(...weight),0)
 assert.equal(Math.max(...weight),1)
 for(const side of [-1,1]){
  const fingers=parts[17].filter(p=>p.z*side>0)
  assert.ok(fingers.some(p=>shell.some(q=>p.distanceToSquared(q)<.004**2)))
 }
})

test('both corneas remain visible between the brow and muzzle',()=>{
 const mesh=new T.Mesh(geometry,mat)
 for(const side of [-1,1]){
  const eye=parts[7].filter(p=>(p.x-.377)*side>0)
  const aim=new T.Box3().setFromPoints(eye).getCenter(new T.Vector3())
  const ray=new T.Raycaster(aim.add(new T.Vector3(0,0,.21)),new T.Vector3(0,0,-1))
  const hit=ray.intersectObject(mesh,false)[0]
  assert.equal(uv.getX(hit.face.a),7)
 }
})

test('both bites bring the clam rim to the lips while the head nods',()=>{
 const pose=feedingPose(0),lip=new T.Vector3(),contact=new T.Vector3()
 const rim=parts[14].reduce((a,b)=>a.x>b.x?a:b)
 let last=0
 for(let i=0;i<=112;i++){
  const [shift,turn,grip,arm,morsel]=feedingPose(otterBite+i/60,pose)
  assert.equal(arm.z,0)
  assert.equal(grip.w,1)
  assert.ok(morsel.y>=last&&morsel.y<=1)
  last=morsel.y
  const forward=.146*turn.z-.041*turn.w
  lip.set(.377+shift.x-forward*turn.y,.159+shift.y-.041*turn.z-.146*turn.w,-.008+shift.z+forward*turn.x)
  contact.set(rim.x+grip.x,rim.y+grip.y,rim.z+grip.z)
  assert.ok(contact.distanceTo(lip)<.014)
 }
 assert.equal(last,1)
 assert.equal(feedingPose(otterBite+.55,pose)[4].y,.54)
 assert.equal(feedingPose(otterBite,pose)[4].y,0)
})

test('paw, whisker, blink and mouth clocks stay continuous across a meal or a seek',()=>{
 const a=feedingPose(0),b=feedingPose(0)
 for(let i=-120;i<=otterPeriod*120;i++){
  const t=i/120
  feedingPose(t,a)
  feedingPose(t+.0001,b)
  for(let j=0;j<a.length;j++){
   assert.ok(b[j].sub(a[j]).length()<.002)
   assert.ok(a[j].toArray().every(Number.isFinite))
  }
 }
 assert.equal(feedingPose(17.63,a)[3].z,1)
 assert.deepEqual(feedingPose(otterBite,a),feedingPose(otterBite))
})

test('close view retains both hind feet, nose and trailing tail throughout the drift',()=>{
 const p=new Float64Array(5),frame={},d=coveD+extension-stops['otter-close'][1]
 for(const aspect of [.49,1,16/9,2.1]){
  let prev=0
  for(let step=0;step<3600;step++){
   floatingOtter(step/20,false,p)
   otterFrame(p,-p[0],d-p[2],frame)
   const zoom=otterZoom(frame,aspect,60)
   assert.ok(zoom>0&&zoom<=5)
   if(step)assert.ok(Math.abs(zoom-prev)<.04)
   prev=zoom
   const c=Math.cos(p[3]),s=Math.sin(p[3])
   for(const [x,z] of [[-.84,.079],[-.84,-.079],[-.61,.207],[-.61,-.207],[.53,.101],[.53,-.101]]){
    const yaw=Math.atan2(-p[0]-x*c-z*s,d-p[2]+x*s-z*c)
    const screen=Math.tan(yaw-frame.yaw)*zoom/(aspect*Math.tan(Math.PI/6))
    assert.ok(Math.abs(screen)<.97,aspect+' at '+step/20+'s projected '+screen)
   }
  }
 }
})
