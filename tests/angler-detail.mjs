import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {angler,esca} from '../src/angler.js'
import {kit} from '../src/landscapes.js'

function grid(n,m,at){
 const g=new T.PlaneGeometry(1,1,n,m)
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  g.attributes.position.setXYZ(j*(n+1)+i,...at(i/n,j/m))
 }
 g.computeVertexNormals()
 return g
}

const material=new T.MeshBasicMaterial({side:T.DoubleSide})
const k=kit({grid,mesh:g=>new T.Mesh(g,material)},null,7281)
const parts=[],add=k.add
k.add=(g,tint,kind=0,ao)=>{
 parts.push({g,kind})
 return add(g,tint,kind,ao)
}
angler(k)
const fish=k.flush(null,false)
const byType=kind=>parts.filter(p=>p.kind===kind).map(p=>p.g)
const vec=(g,i)=>new T.Vector3().fromBufferAttribute(g.attributes.position,i)

// Cast through the centroids of real corneal facets, rather than aiming
// right at a shared vertex or at an idealised eyeball inside the skull.
test('both pupils and the visible iris clear the orbital rim on the near pass',()=>{
 const ray=new T.Raycaster()
 const eyes=byType(4)
 assert.equal(eyes.length,2)
 for(const eye of eyes){
  const side=Math.sign(vec(eye,0).z)
  for(const yaw of [.27,.64,1.04]){
   const dir=new T.Vector3(Math.sin(yaw),-.05,side*Math.cos(yaw)).normalize()
   let pupil=0,iris=0
   for(let i=0;i<eye.index.count;i+=21){
    const ids=[0,1,2].map(j=>eye.index.getX(i+j))
    const [a,b,c]=ids.map(id=>vec(eye,id))
    const tri=new T.Triangle(a,b,c)
    if(tri.getArea()<1e-10)continue
    const position=tri.getMidpoint(new T.Vector3())
    const uv=ids.map(id=>new T.Vector3().fromBufferAttribute(eye.attributes.tint,id))
    const local=new T.Triangle(...uv).getMidpoint(new T.Vector3())
    const radius=Math.hypot(local.x,local.y)
    if(radius>.84)continue
    if(radius<.53)pupil++
    else if(radius>.67)iris++
    ray.set(position.addScaledVector(dir,3.35),dir.clone().negate())
    const hit=ray.intersectObject(fish,false)[0]
    assert.equal(fish.geometry.attributes.uv.getX(hit.face.a),4)
   }
   assert.ok(pupil>6&&iris>4)
  }
 }
})

// The rims are separate surfaces with distinct materials but their
// positions and jaw weights must agree around the whole circumference.
test('the skin, gums and folded oral cavity have coincident moving seams',()=>{
 const [skin]=byType(0),[gum]=byType(1),[throat]=byType(2)
 function perimeter(g){
  const points=new Map()
  for(let i=0;i<g.attributes.position.count;i++){
   const key=vec(g,i).toArray().map(x=>x.toFixed(6)).join(',')
   points.set(key,g.attributes.uv.getY(i))
  }
  return points
 }
 const rim=perimeter(gum)
 for(const other of [skin,throat]){
  const pairs=[...perimeter(other)].filter(([key])=>rim.has(key))
  assert.ok(pairs.length>=70)
  for(const [key,w] of pairs)assert.equal(w,rim.get(key))
 }
})

function axis(g){
 // In each six-sided tooth the final radial segment duplicates the
 // seam. Average the unique samples to recover its curved centreline.
 const line=[]
 for(let j=0;j<7;j++){
  const ring=Array.from({length:6},(_,i)=>vec(g,j+7*i))
  const p=ring.reduce((sum,v)=>sum.add(v),new T.Vector3()).multiplyScalar(1/ring.length)
  line.push({p,r:Math.max(...ring.map(v=>p.distanceTo(v)))})
 }
 return {line,weight:g.attributes.uv.getY(0)}
}
function rotate({line,weight},breath){
 return line.map(({p,r})=>{
  const angle=.125*breath*weight*T.MathUtils.smoothstep(p.x,-.042,.169)
  const hinge=new T.Vector3(.068,-.138,0)
  const v=p.clone().sub(hinge).applyAxisAngle(new T.Vector3(0,0,1),angle).add(hinge)
  return {p:v,r}
 })
}

test('recurved tooth tips stay clear of the opposite jaw throughout a breath',()=>{
 const upper=byType(3).map(axis),lower=byType(5).map(axis)
 for(const teeth of [upper,lower]){
  assert.ok(teeth.length>30)
  assert.ok(teeth.every(({line})=>line.at(-1).r<.1*line[1].r))
  assert.ok(teeth.some(({line})=>line[1].p.distanceTo(line.at(-1).p)>.126))
 }
 const segment=new T.Line3(),closest=new T.Vector3()
 function check(tips,opposite){
  for(const tooth of tips)for(const other of opposite){
   const tip=tooth.at(-1)
   for(let j=1;j<other.length;j++){
    const a=other[j-1],b=other[j]
    segment.set(a.p,b.p)
    const u=segment.closestPointToPointParameter(tip.p,true)
    const gap=segment.at(u,closest).distanceTo(tip.p)-tip.r-T.MathUtils.lerp(a.r,b.r,u)
    assert.ok(gap>0)
   }
  }
 }
 for(let i=0;i<=8;i++){
  const a=upper.map(t=>rotate(t,i/8)),b=lower.map(t=>rotate(t,i/8))
  check(a,b)
  check(b,a)
 }
})

test('the luminous tissue encloses the corona anchor and overlaps the stalk',()=>{
 const [stalk]=byType(8),[bulb]=byType(9)
 bulb.computeBoundingBox()
 const centre=new T.Vector3(...esca)
 assert.ok(bulb.boundingBox.containsPoint(centre))
 let overlap=0
 for(let j=0;j<stalk.attributes.position.count;j++){
  if(bulb.boundingBox.containsPoint(vec(stalk,j)))overlap++
 }
 assert.ok(overlap>6)
})
