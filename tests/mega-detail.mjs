import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {megaBody,megaSections,megaFins} from '../src/mega-detail.js'
import {shadowLOD} from '../src/mesh-lod.js'

// The existing bite rig lives in the browser entry module. Load its pure
// geometry functions only, without creating a renderer, DOM or textures.
const source=readFileSync(new URL('../src/ocean.js',import.meta.url),'utf8')
function block(start,end){
 const a=source.indexOf(start),b=source.indexOf(end,a+start.length)
 assert.ok(a>=0&&b>a,start)
 return source.slice(a,b)
}
const v=(...p)=>new T.Vector3(...p)
const clamp=(a,b,x)=>Math.min(b,Math.max(a,x))
const lerp=(a,b,x)=>a+(b-a)*x
const smooth=(a,b,x)=>{const u=clamp(0,1,(x-a)/(b-a));return u*u*(3-2*u)}
const {PI,min,max,abs,pow,exp,cos,sin,sqrt}=Math
const rig=runInNewContext([
 block('function sharkBody(','const jawMotion='),
 '({sharkBody,moveJaw,rigShark})'
].join('\n'),{T,v,mergeGeometries,PI,min,max,abs,pow,exp,cos,sin,sqrt,tau:2*PI,clamp,lerp,eased:smooth})
function curve(points){
 const path=new T.CatmullRomCurve3(points.map(([x,y,z=0])=>v(x,y,z)),false,'catmullrom',.43)
 return u=>path.getPoint(u)
}
const profile=curve(megaSections),width=curve(megaSections.map(row=>[row[3],0]))
const parts=[],offsets=[],shapes=[]
let size=0
function add(n,m,fn,closed=true){
 const p=[],b=[],uv=[],index=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const [x,y,z,id,h,k,s=x,t=y]=fn(i/n,j/m)
  p.push((887-x)/1725,(681-y)/1725,z/1725)
  b.push(id,h,k)
  uv.push(s/1774,t/887)
  const a=j*(n+1)+i
  if(i*j)index.push(a-n-2,a-n-1,a,a-n-2,a,a-1)
 }
 const g=new T.BufferGeometry().setIndex(index)
 for(const [attribute,data,dim] of [['position',p,3],['uv',uv,2],['tint',b,3]]){
  g.setAttribute(attribute,new T.Float32BufferAttribute(data,dim))
 }
 g.computeVertexNormals()
 if(closed)for(let i=0;i<=n;i++){
  const last=i+m*(n+1),a=g.attributes.normal
  const q=v().fromBufferAttribute(a,i).add(v().fromBufferAttribute(a,last)).normalize()
  a.setXYZ(i,...q)
  a.setXYZ(last,...q)
 }
 offsets.push(size)
 shapes.push([n,m])
 size+=g.attributes.position.count
 parts.push(g)
}
const jaw=megaBody(add,parts,profile,width,rig.sharkBody)
megaFins(add)
const geometry=rig.rigShark(parts,jaw)
const {position,tint,jawTravel,jawArc}=geometry.attributes
const rest=position.clone(),model=new T.Mesh(geometry,new T.MeshBasicMaterial({side:T.DoubleSide}))
function pose(open){
 for(let i=0;i<position.array.length;i++){
  position.array[i]=rest.array[i]+open*(jawTravel.array[i]+(1-open)*jawArc.array[i])
 }
 geometry.computeBoundingBox()
 geometry.computeBoundingSphere()
}
function at(i){return v().fromBufferAttribute(position,i)}
const tag=part=>part.attributes.tint.getX(0)

test('one draw within the previous triangle count and swimming envelope',()=>{
 assert.equal(geometry.groups.length,0)
 assert.ok(geometry.index.count/3<=155488)
 for(const a of Object.values(geometry.attributes)){
  assert.equal(a.count,position.count)
  assert.ok(a.array.every(Number.isFinite))
 }
 assert.ok(geometry.index.array.every(i=>i<position.count))
 const shadow=shadowLOD(geometry)
 assert.ok(shadow.index.count<.4*geometry.index.count)
 assert.equal(shadow.attributes.jawTravel,jawTravel)
 pose(.40)
 const {min,max}=geometry.boundingBox
 assert.ok(min.x>-.501&&min.x<-.495&&max.x>.496&&max.x<.501)
 assert.ok(min.y>-.115&&max.y<.138)
 assert.ok(max.z<.26&&max.z>.255&&min.z===-max.z)
})

test('the ventral snout stays closed from the nose to the first mouth station',()=>{
 const [n,m]=shapes[0],first=n-shapes[1][0]
 assert.ok(first>0)
 for(const open of [0,.05,.36,.4,.44,1]){
  pose(open)
  for(let i=0;i<=first;i++){
   const gap=at(i).distanceTo(at(i+m*(n+1)))
   assert.ok(gap<2e-7,`snout ring ${i}, gape ${open}, gap ${gap}`)
  }
 }
})

test('the strike target and both split cheeks remain registered to the original jaw',()=>{
 assert.deepEqual([...jaw],[653/1725,-67/1725,.58,.052,773/1725,-58/1725,.021,.012])
 const [top,m]=shapes[0],[lower]=shapes[1]
 const from=top-lower
 for(const open of [0,.05,.4,.5,1]){
  pose(open)
  for(const side of [0,1]){
   for(let i=from+48;i<=top;i++){
    const a=i+side*m*(top+1),b=offsets[1]+i-from+(1-side)*m*(lower+1)
    assert.ok(at(a).distanceTo(at(b))<2e-7)
   }
  }
  for(const under of [0,1]){
   const shift=rig.moveJaw(jaw,jaw[4],jaw[5],0,under,open)
   const expected=v(jaw[4],jaw[5],0).add(v(...shift))
   const vertex=at(under?offsets[1]:from)
   assert.ok(vertex.distanceTo(expected)<.0003,'bite alignment')
  }
 }
})

test('both pupils face the viewer across the bite and remain clear of the sculpted cheek',()=>{
 const eyes=parts.map((part,i)=>tag(part)===3?i:-1).filter(i=>i>=0)
 const distant=new T.Mesh(shadowLOD(geometry),model.material)
 assert.equal(eyes.length,2)
 for(const open of [0,.05,.36,.40,.44,1]){
  pose(open)
  for(const index of eyes){
   const [n,m]=shapes[index]
   const eye=offsets[index]+(m/2)*(n+1)+n/2
   const side=Math.sign(position.getZ(eye))
   assert.equal(parts[index].userData.jaw,1)
   // Both the close-up and the reduced silhouette leave the lens
   // inside the brow. Sample just off the centre vertex of each eye.
   const centre=at(eye)
   for(const mesh of [model,distant]){
    const ray=new T.Raycaster(v(centre.x+.00013,centre.y-.00007,side),v(0,0,-side))
    const hits=ray.intersectObject(mesh,false)
    assert.equal(tint.getX(hits[0].face.a),3)
    const cheek=hits.find(h=>tint.getX(h.face.a)===0)
    const depth=cheek.distance-hits[0].distance
    assert.ok(depth>.0021&&depth<.0047)
   }
   for(const [dx,dy] of [[0,0],[.46,-.43],[.61,.35]]){
    const dir=v(dx,dy,side).normalize()
    const point=at(eye)
    const cast=new T.Raycaster(point.clone().add(dir),dir.negate())
    const hits=cast.intersectObject(model,false)
    assert.equal(tint.getX(hits[0].face.a),3)
    assert.ok(hits[0].point.distanceTo(point)<1e-5)
    const cheek=hits.find(h=>tint.getX(h.face.a)===0)
    assert.ok(cheek.distance>1.002)
   }
   for(const delta of [-6,6,-6*(n+1),6*(n+1)]){
    const point=at(eye+delta)
    const hits=new T.Raycaster(v(point.x,point.y,side),v(0,0,-side)).intersectObject(model,false)
    assert.equal(tint.getX(hits[0].face.a),3)
   }
  }
 }
})

test('the nasal flap is seated flush on both sides throughout the bite',()=>{
 const noses=parts.flatMap((p,i)=>tag(p)===3.25?[i]:[])
 assert.equal(noses.length,2)
 for(const open of [0,.4,1]){
  pose(open)
  for(const index of noses){
   const [n,m]=shapes[index],center=offsets[index]+m/2*(n+1)+n/2
   const sign=Math.sign(position.getZ(center))
   for(const [u,w,exposed] of [[0,0,true],[2,-3,true],[-2,3,true],[7,0,false],[-7,0,false],[0,9,false],[0,-9,false]]){
    const p=at(center+w*(n+1)+u)
    const ray=new T.Raycaster(v(p.x+.00003,p.y-.000012,sign),v(0,0,-sign))
    const hits=ray.intersectObject(model,false)
    const cheek=hits.find(h=>tint.getX(h.face.a)===0)
    const flap=hits.find(h=>tint.getX(h.face.a)===3.25)
    const depth=1725*(cheek.distance-flap.distance)
    if(exposed)assert.ok(depth>.21&&depth<1.48)
    else assert.ok(depth<0)
   }
  }
 }
})

test('five recessed gill slits per flank, flared lip interiors and closed caudal root',()=>{
 pose(.4)
 for(const side of [-1,1]){
  const peaks=new Set()
  for(let i=0;i<offsets[2];i++){
   if(tint.getZ(i)<.78||side*position.getZ(i)<=0)continue
   const x=1774*geometry.attributes.uv.getX(i),y=887*geometry.attributes.uv.getY(i)
   if(Math.abs(y-686)<4)peaks.add([386,416,445,472,498].find(u=>Math.abs(u-x)<4))
  }
  assert.equal(peaks.size,5)
  assert.ok(!peaks.has(undefined))
 }
 const lips=parts.filter(p=>tag(p)===7)
 assert.equal(lips.length,4)
 for(const {attributes:a} of lips){
  const row=49
  const mid=a.position.getY(4*row)
  assert.ok(Math.abs(mid-a.position.getY(0))>.0018)
 }
 const tails=parts.map((p,i)=>tag(p)===1?i:-1).filter(i=>i>=0).slice(-2)
 const [upper,lower]=tails
 for(let j=0;j<=shapes[upper][1];j++){
  const a=offsets[upper]+j*(shapes[upper][0]+1)
  const b=offsets[lower]+j*(shapes[lower][0]+1)
  assert.ok(at(a).distanceTo(at(b))<1e-7)
 }
})
