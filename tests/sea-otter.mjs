import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {seaOtter,otterPeriod,otterBite} from '../src/sea-otter.js'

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
