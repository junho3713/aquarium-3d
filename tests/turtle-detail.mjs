import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {finishTurtle} from '../src/turtle-detail.js'

// Use smooth undecorated lofts to measure just the relief added by the
// finisher. Coordinates on the cheek are the photograph's pixel positions.
function loft(tag,n,m,sample){
 const g=new T.PlaneGeometry(1,1,n,m),{position,uv}=g.attributes
 const tint=new T.BufferAttribute(new Float32Array(position.count*3),3)
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const h=j*(n+1)+i,u=i/n,angle=j/m*2*Math.PI
  const c=Math.cos(angle),s=Math.sin(angle)
  const [x,y,z,a,b]=sample(u,c,s)
  position.setXYZ(h,x,y,z)
  tint.setXYZ(h,tag,c,u)
  uv.setXY(h,a/1254,b/1254)
 }
 g.setAttribute('tint',tint)
 g.computeVertexNormals()
 return g
}

const head=loft(2,126,80,(u,c,s)=>{
 const x=610+630*u,y=635-265*c
 return [.302+.000175*x,(645-y)*.000178,.063*s,x,y]
})
const plain=head.clone()
const parts=[
 loft(1,16,16,(u,c,s)=>[.67*u-.421,.103*c,.243*s,130+784*u,627+301*s]),
 head,
 loft(5,15,48,(u,c,s)=>[.11*u-.468,.017*c,.023*s,80+87*u,627+13*s])
]
for(const side of [-1,1]){
 parts.push(loft(3,52,48,(u,c,s)=>[.18+.065*s-.06*u,.026*c,side*(.086+.453*u),850+96*s,552-530*u]),
            loft(4,52,48,(u,c,s)=>[-.209+.059*s-.248*u,.023*c,side*(.022+.208*u),153+75*s,605-222*u]))
}
const original=parts.reduce((sum,g)=>sum+g.index.count/3,0)
const [geometry,material]=finishTurtle(parts,()=>new T.MeshBasicMaterial({side:T.DoubleSide}),'')
const {position:p,tint,uv,normal}=geometry.attributes

test('turtle detail remains one indexed surface and both sides retain their scales',()=>{
 assert.equal(geometry.groups.length,0)
 assert.ok(geometry.index.count/3-original<2400)
 assert.ok(geometry.index.array.every(i=>i<p.count))
 for(const attr of Object.values(geometry.attributes))assert.ok(attr.array.every(Number.isFinite))
 const v=new T.Vector3()
 for(let i=0;i<p.count;i++){
  assert.ok(Math.abs(v.fromBufferAttribute(normal,i).length()-1)<1e-5)
  if(tint.getX(i)===3&&uv.getX(i)>=0)assert.equal(uv.getY(i)>.5,p.getZ(i)>0)
 }
})

test('relief raises the cornea and upper bill and recesses the mouth on both cheeks',()=>{
 function delta(x,y,side){
  const i=Math.round((x-610)/5)
  const j=Math.round(Math.acos((635-y)/265)*40/Math.PI)
  const k=(side===1?j:80-j)*127+i
  const h=parts[0].attributes.position.count+k
  assert.equal(uv.getX(h),plain.attributes.uv.getX(k))
  assert.equal(uv.getY(h),plain.attributes.uv.getY(k))
  return side*(p.getZ(h)-plain.attributes.position.getZ(k))
 }
 for(const side of [-1,1]){
  assert.ok(delta(840,505,side)>.0011)
  assert.ok(delta(840,550,side)<-.0007)
  assert.ok(delta(1000,730,side)>.0008)
  assert.ok(delta(1000,763,side)<-.0014)
 }
})

test('all four hooked claws start in their blade and share its continuous stroke weights',()=>{
 const ray=new T.Raycaster(),v=new T.Vector3(),seen=new Set()
 const meshes=parts.slice(3).map(g=>new T.Mesh(g,material))
 for(let i=0;i<p.count;i++){
  if(uv.getX(i)>=0)continue
  const id=tint.getX(i),side=Math.sign(p.getZ(i)),front=id===3
  assert.ok(front||id===4)
  const blade=meshes[(side>0?2:0)+(front?0:1)]
  seen.add(blade)
  const span=Math.abs(p.getZ(i))
  const q=front?(span-.086)/.453:(span-.022)/.208
  assert.ok(Math.abs(q-tint.getZ(i))<1e-5)
  if(uv.getX(i)===-1||uv.getX(i)===-2){
   ray.set(v.fromBufferAttribute(p,i),new T.Vector3(1,.013,.019).normalize())
   const inside=ray.intersectObject(blade,false).length%2===1
   assert.equal(inside,uv.getX(i)===-1)
  }
 }
 assert.equal(seen.size,4)
})
