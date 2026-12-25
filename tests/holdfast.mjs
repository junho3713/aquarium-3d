import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {holdfast} from '../src/holdfast.js'
import {kit} from '../src/landscapes.js'

const {PI,abs}=Math
const V=(...q)=>new T.Vector3(...q)
const grips=[
 [-.088,.479,.203,.244,.17],[.137,.514,.284,.21,PI-.23],
 [-.757,.293,.39,.191,-.28],[.844,.33,.337,.208,PI+.27],
 [-.405,.711,.625,.175,.42],[.566,.654,.631,.183,PI+.52]
]
function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...point(i%(n+1)/n,Math.floor(i/(n+1))/m))
 g.computeVertexNormals()
 return g
}
const plants=grips.map((grip,i)=>{
 const parts=[],k=kit({grid},null,123),add=k.add
 k.add=(g,...args)=>{parts.push(g);return add(g,...args)}
 const root=holdfast(k,i,grip)
 return {parts,grip,root}
})

test('six rooted colonies remain in the tank with clear views of the heads',()=>{
 for(const {parts,grip,root} of plants){
  const [x,y,,h]=grip
  assert.ok(root.y<.03)
  assert.ok(parts.reduce((count,g)=>count+g.index.count/3,0)<6000)
  for(const g of parts){
   const {position:p,normal:n,uv}=g.attributes
   const q=V()
   for(let i=0;i<p.count;i++){
    assert.ok(q.fromBufferAttribute(n,i).length()>.99)
    assert.equal(uv.getX(i),4)
    assert.ok(uv.getY(i)>.3&&uv.getY(i)<=1)
    q.fromBufferAttribute(p,i)
    assert.ok(abs(q.x)<1.25&&q.y>.01&&q.y<1.19&&q.z>-1.06&&q.z<-.011)
    if(q.y>y+.57*h)assert.ok(abs(q.x-x)>.31*h)
   }
  }
 }
})

test('the straight strand follows each tail axis across the full grip',()=>{
 for(const {parts,grip} of plants){
  const [x,y,d,h,yaw]=grip
  const center=V(x,y,-d),axis=V(0,1,0),q=V(),p=parts[0].attributes.position
  let near=false,far=false
  for(let i=0;i<p.count;i++){
   q.fromBufferAttribute(p,i).sub(center).applyAxisAngle(axis,-yaw).divideScalar(h)
   if(abs(q.z)>.068||Math.hypot(q.x,q.y)>.055)continue
   assert.ok(abs(Math.hypot(q.x,q.y)-.035)<.0001)
   near||=q.z>.035
   far||=q.z<-.035
  }
  assert.ok(near&&far)
 }
})

test('every free tip is capped and each offshoot starts inside an earlier branch',()=>{
 const ray=new T.Raycaster(V(),V(.337,.75,.28).normalize())
 const mat=new T.MeshBasicMaterial({side:T.DoubleSide})
 for(const {parts} of plants){
  const trunks=[]
  for(const g of parts){
   const p=g.attributes.position,n=g.parameters.widthSegments
   const tip=V().fromBufferAttribute(p,n)
   for(let j=n;j<p.count;j+=n+1)assert.ok(tip.distanceTo(V().fromBufferAttribute(p,j))<1e-6)
   // Odd crossings of a closed tube place the new root inside it.
   ray.ray.origin.fromBufferAttribute(p,0)
   if(trunks.length)assert.ok(trunks.some(mesh=>ray.intersectObject(mesh,false).length%2))
   trunks.push(new T.Mesh(g,mat))
  }
 }
})
