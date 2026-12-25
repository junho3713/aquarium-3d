import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {buildGiantSquid,deepJet} from '../src/giant-squid.js'
import {SquidPose} from '../src/squid-motion.js'
import {bodyFor} from '../src/swim-space.js'

function paint(g,colour){
 const p=g.attributes.position,data=new Float32Array(p.count*3)
 for(let i=0;i<p.count;i++)data.set(colour(p.getX(i),p.getY(i),p.getZ(i),i),3*i)
 return g.setAttribute('tint',new T.BufferAttribute(data,3))
}
const V=(...args)=>new T.Vector3(...args)
const material=(fragmentShader,flex,_opts,_uniforms,_decl,vertex)=>
 new T.ShaderMaterial({side:T.DoubleSide,fragmentShader,vertexShader:vertex+flex})
const o=new T.Mesh(...buildGiantSquid({paint,material}))
const g=o.geometry,{position:p,normal,tint,uv,restNormal}=g.attributes,index=g.index.array
const tag=i=>tint.getX(i)
g.computeBoundingBox()

test('one indexed squid fits the existing pose, scale and collision budget',()=>{
 assert.equal(g.userData.species,'squid')
 assert.equal(g.boundingBox.min.x,-.5)
 assert.equal(g.boundingBox.max.x,.5)
 assert.ok(p.count<16000&&index.length/3<30000&&index instanceof Uint16Array)
 assert.ok(bodyFor({o,length:1},'squid').balls.length<=36)
 for(const attr of Object.values(g.attributes))assert.ok(attr.array.every(Number.isFinite))
 for(let i=0;i<p.count;i++)assert.ok(V().fromBufferAttribute(normal,i).length()>.99)
})

test('the mantle, fins and all ten limbs have no exposed angular seams',()=>{
 const edges=new Map(),arms=new Set(),clubs=new Set()
 for(let i=0;i<index.length;i+=3){
  const id=tag(index[i])
  if(id!==0&&id!==7&&id!==8)continue
  for(let j=0;j<3;j++){
   const a=index[i+j],b=index[i+(j+1)%3],key=Math.min(a,b)*p.count+Math.max(a,b)
   edges.set(key,(edges.get(key)||0)+1)
  }
 }
 for(const [key,n] of edges)if(n!==2){
  // Only the rings buried in the head can have a free edge.
  const a=Math.floor(key/p.count),b=key%p.count
  assert.ok(n===1&&(tag(a)===7||tag(a)===8)&&uv.getX(a)===0&&uv.getX(b)===0)
  const q=V().fromBufferAttribute(p,a),dir=V(0,q.y+.004,q.z).normalize()
  const cast=new T.Raycaster(q,dir,0,.04)
  assert.ok(cast.intersectObject(o,false).some(h=>tag(h.face.a)===0))
  if(tag(a)===7)arms.add(uv.getY(a))
  else clubs.add(uv.getY(a))
 }
 assert.equal(arms.size,8)
 assert.equal(clubs.size,2)
})

test('both corneas cover the pupils and tuck under the orbital rim',()=>{
 for(const side of [-1,1])for(let j=0;j<12;j++){
  const angle=j*Math.PI/6
  function seen(r){
   const pt=V(.248+r*.0163*Math.cos(angle),-.002+r*.0158*Math.sin(angle),side)
   const hit=new T.Raycaster(pt,V(0,0,-side)).intersectObject(o,false)[0]
   return tag(hit.face.a)
  }
  assert.equal(seen(0),3)
  assert.equal(seen(.69),3)
  assert.equal(seen(.94),0)
 }
})

test('each cup stays attached and open through contraction while the abyss keeps its own normals',()=>{
 const posed=g.clone(),jet=new SquidPose(posed),pos=posed.attributes.position
 const limbs=Array.from({length:10},()=>[]),cups=[]
 for(let i=0;i<index.length;i+=3){
  const a=index[i]
  if(tag(a)===7||tag(a)===8)limbs[uv.getY(a)].push(i)
 }
 // Each cup is a series of rings closed by one dark centre vertex.
 let current
 for(let i=0;i<p.count;i++)if(tag(i)===9){
  current??={id:uv.getY(i),rim:[],base:[],pit:[]}
  const r=tint.getY(i)
  if(r<.1){
   current.pit.push(i)
   cups.push(current)
   current=null
  }else if(r<.6)current.base.push(i)
  else if(r>.99)current.rim.push(i)
 }
 const q=V(),centre=row=>row.reduce((sum,i)=>sum.add(q.fromBufferAttribute(pos,i)),V()).divideScalar(row.length)
 const ray=new T.Ray(),face=[V(),V(),V()]
 const route=t=>V(12*Math.sin(.22*t),2*Math.sin(.14*t),12*Math.cos(.22*t))
 assert.ok(cups.length>=300)
 for(const time of [.92,2.89,7.81]){
  jet.update(time,route,new T.Quaternion().setFromAxisAngle(V(0,1,0),.22*time))
  for(const cup of cups){
   const rim=centre(cup.rim),base=centre(cup.base),centrePit=centre(cup.pit)
   ray.set(rim,base.clone().sub(rim).normalize())
   let distance=Infinity
   for(const i of limbs[cup.id]){
    for(let j=0;j<3;j++)face[j].fromBufferAttribute(pos,index[i+j])
    if(ray.intersectTriangle(...face,false,q))distance=Math.min(distance,rim.distanceTo(q))
   }
   assert.ok(distance<rim.distanceTo(base)&&distance>rim.distanceTo(centrePit))
  }
 }
 assert.deepEqual(posed.attributes.restNormal.array,restNormal.array)
 assert.notDeepEqual(posed.attributes.normal.array,restNormal.array)
 assert.ok(deepJet.includes('restNormal'))
})
