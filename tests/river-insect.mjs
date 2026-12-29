import test from 'node:test'
import assert from 'node:assert/strict'
import {DoubleSide,Mesh,MeshBasicMaterial,Raycaster,Triangle,Vector3} from 'three'
import {insectMesh,insectSkin,insectStroke} from '../src/river-insect.js'

const g=insectMesh(),index=g.index.array
const {position:p,uv,tint,normal}=g.attributes
const vertices=Array.from({length:p.count},(_,i)=>i)
const tip=id=>vertices.filter(i=>uv.getX(i)===id&&uv.getY(i)===1)

test('one small draw, closed shells, no mixed joints or inverted normals',()=>{
 assert.ok(index.length/3<=2500)
 assert.equal(g.groups.length,0)
 for(const a of [p,uv,tint,normal])assert.ok(a.array.every(Number.isFinite))
 const triangle=new Triangle(),n=new Vector3(),v=new Vector3(),edges=new Set()
 for(let i=0;i<index.length;i+=3){
  triangle.setFromAttributeAndIndices(p,index[i],index[i+1],index[i+2])
  triangle.getNormal(n)
  assert.ok(triangle.getArea()>1e-9)
  for(let j=0;j<3;j++){
   const a=index[i+j],b=index[i+(j+1)%3]
   assert.equal(uv.getX(a),uv.getX(b))
   assert.equal(tint.getZ(a),tint.getZ(b))
   assert.ok(n.dot(v.fromBufferAttribute(normal,a))>0)
   const edge=a*p.count+b
   assert.ok(!edges.has(edge))
   edges.add(edge)
  }
 }
 for(const edge of edges)assert.ok(edges.has((edge%p.count)*p.count+Math.floor(edge/p.count)))
})

test('a seated thorax, paired eyes, folded wings and three pairs of legs',()=>{
 assert.ok(tip(2).every(i=>p.getX(i)===.5))
 for(const id of [3,5,6,9,13,16]){
  assert.deepEqual(tip(id).map(i=>Math.sign(p.getZ(i))),[-1,1])
 }
 for(const i of tip(6))assert.equal(p.getX(i),-.5)
 for(const i of tip(5))assert.ok(p.getX(i)>.7)
 for(const i of tip(7))assert.ok(p.getY(i)>.2)
 for(const id of [9,13,16])for(const i of tip(id))assert.ok(p.getY(i)<-.1)
 const mesh=new Mesh(g,new MeshBasicMaterial({side:DoubleSide}))
 const sideHit=(x,y,side)=>new Raycaster(new Vector3(x,y,side),new Vector3(0,0,-side)).intersectObject(mesh)[0]
 for(const side of [-1,1]){
  assert.equal(uv.getX(sideHit(.407,.063,side).face.a),3)
  const shell=sideHit(.212,0,side)
  assert.equal(uv.getX(shell.face.a),1)
 }
})

// Evaluate the same kick envelope on the actual indexed parts, including
// the hinge shared between the tibia and its five spines.
function pose(out,age,effort){
 const {sin,cos,abs}=Math
 const reach=(z,lo,hi)=>{
  const u=Math.max(0,Math.min(1,(abs(z)-lo)/(hi-lo)))
  return u*u*(3-2*u)
 }
 for(const i of vertices){
  const part=uv.getX(i),u=uv.getY(i),side=tint.getZ(i)
  let x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  const turn=(a,h,k)=>{
   const dx=x-h,dy=y-k
   x=h+dx*cos(a)-dy*sin(a)
   y=k+dx*sin(a)+dy*cos(a)
  }
  const phase=age*13.76+.63*sin(age*4.27)+1.24*side
  if(part===5){
   y+=.327*effort*u*(.102*sin(.831*phase-1.76*u)+.048*sin(2.34*phase-u))
   z+=.027*effort*side*u*sin(phase*.73-2.11*u)
  }else if(part===6){
   const fold=effort*u*u*(.53+.47*sin(25.47*age+.75*side+sin(phase)))
   y+=.023*fold
   z+=.02*fold*side
  }else if(part>=7&&part<=10){
   const kick=effort*(.5+.5*sin(phase+.421*sin(phase-.77)))**3
   if(part!==7)turn(-.64*kick,-.255,.211)
   turn(.073*kick+.034*effort*sin(phase-.81),.121,-.032)
   z+=side*.024*kick*reach(z,.061,.294)
  }else if(part>=11){
   const drive=reach(z,.091,.229)*effort,angle=phase*1.17+1.76*(part>=14)+.58*side
   x+=drive*.039*sin(angle)
   y+=drive*.025*cos(angle)
  }
  out.setXYZ(i,x,y,z)
 }
}

test('kicks keep joints attached to their parent, stay in reach and settle at zero effort',()=>{
 assert.doesNotMatch(insectStroke(),/stroke\.z|\buniform\b/)
 assert.doesNotMatch(insectSkin(),/\buniform\b/)
 const mesh=new Mesh(g.clone(),new MeshBasicMaterial({side:DoubleSide}))
 const out=mesh.geometry.attributes.position
 const ray=new Raycaster(),start=new Vector3(),dir=new Vector3(.233,1,.10233).normalize()
 const piece=[],roots=[]
 for(const i of vertices){
  piece[i]=uv.getY(i)===1?i:piece[i-1]
  if(uv.getY(i)===0&&piece[i]>0)roots.push(i)
 }
 pose(out,.8,0)
 assert.deepEqual(out.array,p.array)
 const [left,right]=tip(9)
 let offset=0
 for(let step=0;step<=72;step++){
  pose(out,step/60,1)
  offset=Math.max(offset,Math.abs(out.getX(left)-out.getX(right)))
  for(const i of vertices){
   start.fromBufferAttribute(out,i)
   assert.ok(g.boundingSphere.containsPoint(start))
   if(uv.getX(i)!==5)assert.ok(Math.abs(start.x)<=.5)
   assert.ok(Math.abs(start.y)<.26&&Math.abs(start.z)<.36)
  }
  if(step%6)continue
  // Each root must remain inside at least one previously fitted part.
  for(const i of roots){
   ray.set(start.fromBufferAttribute(out,i),dir)
   const inside=new Set()
   for(const {face} of ray.intersectObject(mesh)){
    const id=piece[face.a]
    if(id>=piece[i])continue
    if(inside.has(id))inside.delete(id)
    else inside.add(id)
   }
   assert.ok(inside.size>0,`unseated root ${i} on frame ${step}`)
  }
 }
 assert.ok(offset>.15)
})
