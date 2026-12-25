import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {reefBody} from '../src/reef-face.js'
import {reefPaddles} from '../src/reef-paddles.js'
import {reefOutlines} from '../src/reef-gallery.js'
import {fishLOD} from '../src/mesh-lod.js'
import {finishSurface} from '../src/field-detail.js'

const spline=points=>{
 const path=new T.CatmullRomCurve3(points.map(([x,y,z=0])=>new T.Vector3(x,y,z)),false,'catmullrom',.43)
 return u=>path.getPoint(u)
}

// Apply the renderer's actual grid order and coarse index selection.
function make([x,y,rows]){
 const parts=[],grids=[]
 const add=(n,m,fn)=>{
  const g=new T.BufferGeometry(),positions=[],uv=[],tint=[],indices=[]
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   const [px,py,pz,f=0,l=0,d=0]=fn(i/n,j/m)
   positions.push((x-px)/604,(y-py)/604,pz/604)
   uv.push(px/1254,py/1254)
   tint.push(f,l,d)
   const k=j*(n+1)+i
   if(i*j)indices.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
  }
  g.setIndex(indices)
  for(const [key,list,size] of [['position',positions,3],['uv',uv,2],['tint',tint,3]])g.setAttribute(key,new T.Float32BufferAttribute(list,size))
  g.computeVertexNormals()
  parts.push(g)
  grids.push([n,m])
 }
 for(const build of [reefBody,reefPaddles])build(add,x,spline(rows),spline(rows.map(a=>[a[3],0])))
 const high=finishSurface(mergeGeometries(parts),grids)
 const o=new T.Mesh(high)
 const spare=[parts[0]]
 fishLOD([{o,length:1}],{school:[[high]],ray:spare,clown:spare,tuna:spare,marlin:spare,anemone:spare})
 return {high,low:o.geometry,x,y}
}

const models=reefOutlines.map(make)

test('both pectorals share the flank projection and reduce from 240 to 120 triangles per pair',()=>{
 for(const {x,y,high,low} of models)for(const g of [high,low]){
  const {position:p,tint:t,uv,normal}=g.attributes
  const fins=g.index.array.filter(i=>t.getX(i)===2)
  assert.equal(fins.length,(g===high?240:120)*3)
  for(const i of new Set(fins)){
   const side=Math.sign(p.getZ(i))
   assert.ok(side*normal.getZ(i)>0)
   assert.ok(side*t.getY(i)>=0&&side*t.getY(i)<=1)
   assert.ok(t.getZ(i)>=0&&t.getZ(i)<=1)
   assert.ok(Math.abs(1254*uv.getX(i)+604*p.getX(i)-x)<.001)
   assert.ok(Math.abs(1254*uv.getY(i)+604*p.getY(i)-y)<.001)
  }
 }
})

// Repeat the local vertex movements before raycasting. The two sides
// paddle slightly out of phase while the gill cover pumps underneath.
function pose(g,i,phase,out){
 const {position,tint:t}=g.attributes
 out.fromBufferAttribute(position,i)
 const u=.5-out.x
 out.z+=.154*(Math.max(0,u-.125)**2+.035)*Math.sin(phase-u*5.5)
 if(t.getX(i)===2){
  const s=t.getY(i),v=Math.abs(s)
  const beat=.94*phase-.72*v-.87*t.getZ(i)+.16*Math.sign(s)
  out.z+=.024*s*Math.sin(beat)
  out.y+=.009*v*Math.cos(beat+.38)
  out.x+=.011*v*Math.sin(beat)
 }else{
  const b=t.getZ(i),pump=.5+.5*Math.sin(.61*phase+.28*Math.sin(.17*phase))
  out.z+=position.getZ(i)*b*(.012+.031*pump)
  out.y-=.0018*b*pump
 }
 return out
}

test('shoulders stay inside and free rays clear the moving skin through a full stroke at both detail levels',()=>{
 const hit=new T.Raycaster(),v=new T.Vector3()
 const mat=new T.MeshBasicMaterial({side:T.DoubleSide})
 for(const {high,low,x} of models)for(const g of [high,low]){
  const body=g.clone(),p=body.attributes.position,t=g.attributes.tint
  body.setDrawRange(0,(g===high?30*16:16*8)*6)
  const skin=new T.Mesh(body,mat)
  const fins=new Set(g.index.array.filter(i=>t.getX(i)===2))
  for(let j=0;j<8;j++){
   const phase=j*Math.PI/4
   for(let i=0;i<31*17;i++){
    pose(g,i,phase,v)
    p.setXYZ(i,v.x,v.y,v.z)
   }
   for(const i of fins){
    pose(g,i,phase,v)
    const side=Math.sign(v.z)
    hit.ray.origin.set(v.x,v.y,side)
    hit.ray.direction.set(0,0,-side)
    const contact=hit.intersectObject(skin,false)[0]
    assert.ok(contact)
    const gap=side*(v.z-contact.point.z)
    assert.ok(t.getY(i)===0?gap<-.003:gap>.003,`tile ${x} at vertex ${i}, phase ${j}, gap ${gap}`)
   }
  }
 }
})
