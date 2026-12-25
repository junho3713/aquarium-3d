import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {seaUrchin,seaStar} from '../src/echinoderms.js'
function grid(n,m,sample){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position,indices=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const s=j*(n+1)+i
  p.setXYZ(s,...sample(i/n,j/m))
  if(i*j)indices.push(s-n-2,s-n-1,s,s-n-2,s,s-1)
 }
 g.setIndex(indices)
 g.computeVertexNormals()
 return g
}
const group=new T.Group()
const material=(body,pose,opts)=>new T.ShaderMaterial({fragmentShader:body,vertexShader:pose,uniforms:{pickKey:{value:0}},side:T.DoubleSide,...opts})
const mesh=(g,m)=>{const o=new T.Mesh(g,m);group.add(o);return o}
const k=kit({mesh,grid,material},null,1526)

const V=(...a)=>new T.Vector3(...a)
const urchin=seaUrchin({k,material}),star=seaStar({k,material})
const tag=hit=>hit.object.geometry.attributes.uv.getX(hit.face.a)
function cast(object,p,d){
 return new T.Raycaster(p,d.clone().normalize()).intersectObject(object,false)
}

test('two opaque single-draw models fit the rock and retain their silhouette at distance',()=>{
 assert.deepEqual(group.children,[urchin,star])
 for(const [o,radius,lo,hi] of [[urchin,.165,.162,.171],[star,.134,.032,.035]]){
  const {index,attributes,groups,boundingSphere}=o.geometry
  assert.equal(o.material.transparent,false)
  assert.equal(groups.length,0)
  assert.ok(index.count/3<28000)
  const {position,normal}=attributes
  for(const attr of Object.values(attributes)){
   assert.equal(attr.count,position.count)
   assert.ok(attr.array.every(Number.isFinite))
  }
  assert.ok(index.array.every(i=>i<position.count))
  const p=V(),n=V()
  for(let i=0;i<position.count;i++){
   p.fromBufferAttribute(position,i)
   assert.ok(p.y>=0&&Math.hypot(p.x,p.z)<radius)
   assert.ok(boundingSphere.containsPoint(p))
   assert.ok(n.fromBufferAttribute(normal,i).lengthSq()>.999)
  }
  const full=new T.Box3().setFromObject(o)
  assert.ok(full.max.y>lo&&full.max.y<hi)
  const far=o.userData.farCount
  assert.ok(far>0&&far<.7*index.count&&far%3===0)
  const box=new T.Box3()
  for(let j=0;j<far;j++)box.expandByPoint(p.fromBufferAttribute(position,index.getX(j)))
  for(const axis of ['x','z']){
   assert.ok(Math.abs(full.min[axis]-box.min[axis])<.001)
   assert.ok(Math.abs(full.max[axis]-box.max[axis])<.001)
  }
 }
})

test('all tubes and spines emerge inside the skin, with feet touching the substrate',()=>{
 for(const o of [urchin,star]){
  const {position:p,uv,tint}=o.geometry.attributes
  // Restrict the ray test to the central body, omitting all appendages.
  const geo=o.geometry
  let central=0
  while(central<geo.index.count&&uv.getX(geo.index.getX(central))===0)central+=3
  geo.setDrawRange(0,central)
  let contacts=0,roots=0
  try{
   for(let i=0;i<p.count;){
    if(uv.getX(i)===(o===star?2:3)&&tint.getX(i)===1&&p.getY(i)<.001)contacts++
    if(uv.getX(i)<2||tint.getX(i)>0){i++;continue}
    const center=V(),start=i
    while(i<p.count&&tint.getX(i)===0)center.add(V().fromBufferAttribute(p,i++))
    center.divideScalar(i-start)
    const crossings=cast(o,center,V(.041,1,.023))
    assert.equal(crossings.length%2,1,'floating appendage at '+center.toArray())
    roots++
   }
  }finally{geo.setDrawRange(0,Infinity)}
  assert.ok(roots>=(o===star?150:380))
  assert.ok(contacts>=(o===star?120:40))
 }
})

test('the orange cone and all five white spots remain visible between quills',()=>{
 const dir=V(0,.82,1).normalize()
 assert.equal(tag(cast(urchin,V(0,.061,0).add(dir),dir.negate())[0]),1)
 for(let i=0;i<5;i++){
  const a=i*2*Math.PI/5,axis=V(Math.sin(a),0,Math.cos(a))
  const d=axis.clone().add(V(0,1,0)).normalize()
  const target=axis.multiplyScalar(.026).add(V(0,.044,0))
  const hit=cast(urchin,target.clone().add(d),d.negate())[0]
  assert.equal(tag(hit),0)
  assert.ok(hit.point.distanceTo(target)<.001)
 }
})

test('tapered tips and contact discs have no inverted highlights',()=>{
 const a=V(),b=V(),c=V(),normal=V()
 for(const o of [urchin,star]){
  const {index,attributes:{position:p,normal:n}}=o.geometry
  for(let i=0;i<index.count;i+=3){
   a.fromBufferAttribute(p,index.getX(i))
   b.fromBufferAttribute(p,index.getX(i+1)).sub(a)
   c.fromBufferAttribute(p,index.getX(i+2)).sub(a)
   const plane=b.cross(c)
   for(let j=0;j<3;j++)assert.ok(normal.fromBufferAttribute(n,index.getX(i+j)).dot(plane)>0)
  }
 }
})

test('long primary quills retain distinct slight bows from base to tip',()=>{
 const {position:p,tint,uv}=urchin.geometry.attributes
 const shafts=new Map()
 for(let i=0;i<p.count;i++){
  if(uv.getX(i)!==2||tint.getZ(i)<.09)continue
  const seed=tint.getY(i),u=tint.getX(i)
  if(!shafts.has(seed))shafts.set(seed,new Map())
  const rings=shafts.get(seed)
  if(!rings.has(u))rings.set(u,new T.Box3())
  rings.get(u).expandByPoint(V().fromBufferAttribute(p,i))
 }
 let curved=0
 for(const rings of shafts.values()){
  const axis=new T.Line3(rings.get(0).getCenter(V()),rings.get(1).getCenter(V()))
  let bow=0
  for(const box of rings.values()){
   const center=box.getCenter(V())
   bow=Math.max(bow,center.distanceTo(axis.closestPointToPoint(center,true,V())))
  }
  assert.ok(bow<.004)
  if(bow>.001)curved++
 }
 assert.ok(curved>shafts.size*.6&&curved>=80)
})

test('a broad central disc leads into five separately tapered rounded arms',()=>{
 const {position:p,tint,uv}=star.geometry.attributes
 const widths=[]
 for(let arm=0;arm<5;arm++){
  const az=.309+arm*2*Math.PI/5,side=V(Math.cos(az),0,-Math.sin(az))
  function width(u){
   const edge=[]
   for(let j=0;j<p.count;j++){
    if(uv.getX(j)!==0||Math.abs(tint.getX(j)-u)>.0086||tint.getY(j)<.95)continue
    const point=V().fromBufferAttribute(p,j)
    if(Math.cos(Math.atan2(point.x,point.z)-az)>.818)edge.push(point.dot(side))
   }
   return Math.max(...edge)-Math.min(...edge)
  }
  const base=width(.03),middle=width(.54),end=width(.813)
  assert.ok(base>.037&&middle<.85*base&&end<.89*middle&&end>.018)
  widths.push(end)
 }
 assert.ok(Math.max(...widths)-Math.min(...widths)>.002)
})

test('Linckia has five continuous asymmetrical arms, a small sieve plate and a closed central disc',()=>{
 const {index,attributes:{position,uv,tint}}=star.geometry
 const edges=new Map(),tips=[],center=V()
 let plate=0
 for(let i=0;i<position.count;i++){
  if(uv.getX(i)===1){
   center.add(V().fromBufferAttribute(position,i))
   plate++
  }else if(uv.getX(i)===0&&tint.getX(i)===1){
   tips.push(Math.hypot(position.getX(i),position.getZ(i)))
  }
 }
 assert.equal(tips.length,5)
 assert.ok(Math.min(...tips)>.118&&Math.max(...tips)-Math.min(...tips)>.008)
 center.divideScalar(plate)
 assert.ok(Math.hypot(center.x,center.z)>.007)
 assert.equal(tag(cast(star,center.add(V(0,1,0)),V(0,-1,0))[0]),1)
 // A shared manifold has exactly one directed edge in each direction.
 for(let i=0;i<star.userData.farCount;i+=3){
  for(let j=0;j<3;j++){
   const a=index.getX(i+j),b=index.getX(i+(j+1)%3)
   const key=a*position.count+b
   assert.ok(a!==b&&!edges.has(key))
   edges.set(key,b*position.count+a)
  }
 }
 for(const other of edges.values())assert.ok(edges.has(other))
})
