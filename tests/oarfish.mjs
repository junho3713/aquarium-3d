import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {oarfish} from '../src/oarfish.js'
import {bodyFor,SwimSpace} from '../src/swim-space.js'

function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m)
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  g.attributes.position.setXYZ(j*(n+1)+i,...point(i/n,j/m))
 }
 g.computeVertexNormals()
 return g
}
function material(fragmentShader,vertexShader,opts,uniforms){
 return new T.ShaderMaterial({fragmentShader,vertexShader,side:T.DoubleSide,...opts,uniforms})
}
const texture=new T.Texture()
const [g,mat]=oarfish({grid,material,texture})
const {position:p,normal,tint,uv}=g.attributes
g.computeBoundingBox()
const span=g.boundingBox.getSize(new T.Vector3())

test('one indexed oarfish uses the existing atlas and has a narrow tapering profile',()=>{
 assert.equal(mat.uniforms.pattern.value,texture)
 assert.equal(g.groups.length,0)
 assert.ok(g.index.count/3<25000)
 assert.ok(g.index.array.every(i=>i<p.count))
 assert.ok(span.x>.98&&span.x<1)
 assert.ok(span.y>.135&&span.y<.17&&span.z<.042)
 for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
 assert.ok(uv.array.every(x=>x>=0&&x<=1))
 const v=new T.Vector3(),rays=new Set()
 let trunk=0,tail=0
 for(let i=0;i<p.count;i++){
  assert.ok(Math.abs(v.fromBufferAttribute(normal,i).length()-1)<1e-5)
  const tag=tint.getX(i)
  if(tag===2)rays.add(tint.getZ(i))
  if(tag===0){
   if(Math.abs(p.getX(i))<.06)trunk=Math.max(trunk,Math.abs(p.getZ(i)))
   if(p.getX(i)<-.39)tail=Math.max(tail,Math.abs(p.getZ(i)))
  }
 }
 assert.equal(rays.size,10)
 assert.ok(trunk>.004&&tail<trunk*.36)
})

test('the iris, both projecting pectorals and the long dorsal web are visible on both sides',()=>{
 const mesh=new T.Mesh(g,mat)
 for(const side of [-1,1]){
  const view=(x,y)=>{
   const ray=new T.Raycaster(new T.Vector3((1090-x)/2160,(622-y)/2160,side),new T.Vector3(0,0,-side))
   const hit=ray.intersectObject(mesh,false)[0]
   assert.ok(hit&&side*hit.point.z>0)
   return tint.getX(hit.face.a)
  }
  assert.equal(view(65.1,614.2),5)
  for(let j=0;j<16;j++){
   const a=j*Math.PI/8
   assert.equal(view(65.1+9.8*Math.cos(a),614.2+9.8*Math.sin(a)),5)
  }
  assert.equal(view(193,653),4)
  assert.equal(view(1040,580),1)
  assert.equal(view(1700,625),1)
 }
})

test('orbital folds and fin roots stay embedded in the body',()=>{
 const mesh=new T.Mesh(g,mat),ray=new T.Raycaster()
 const at=new T.Vector3(),side=new T.Vector3(.013,.029,1).normalize()
 const parts=new Set()
 for(let i=0;i<p.count;i++){
  const tag=tint.getX(i)
  if(tag===0)continue
  if(tag===5?tint.getY(i)<1.44:tint.getY(i)!==0)continue
  parts.add(tag)
  ray.set(at.fromBufferAttribute(p,i),side)
  const hits=ray.intersectObject(mesh,false).filter(hit=>tint.getX(hit.face.a)===0)
  assert.equal(hits.length%2,1,'unattached vertex '+i)
 }
 assert.equal(parts.size,6)
})

test('the two body waves and independent fin excursions fit the ribbon collision volumes',()=>{
 const sea=new SwimSpace({columns:[],sand:-5,at:()=>-5},50,.96,2.735,8.75)
 for(const length of [6.15,4.76]){
  const o=new T.Mesh(g,mat),scale=length/span.x
  o.scale.setScalar(scale)
  const body=bodyFor({o,length},'ribbon')
  assert.ok(body.balls.length<48)
  for(let k=0;k<48;k++){
   const t=k*.14
   sea.begin(t)
   o.position.set(-10,3,-4)
   sea.place(body,o)
   const phase=t*2.74*(.92+.12*Math.sin(44*scale))+scale*188+.37*Math.sin(.99*t+scale*22)
   for(let i=k%7;i<p.count;i+=7){
    const u=.5-p.getX(i),part=tint.getX(i),v=tint.getY(i)
    const wave=.086*(Math.max(0,u-.125)**2+.035)*Math.sin(phase-u*11.2)+.028*Math.sin(5*t-u*21)*u
    // Conservative radius for each animated fin at this station.
    const reach=part===1?v*tint.getZ(i)*.7:part===2||part===3?.009*v*v:
     part===4?.0067*v:part===6?.0023*v*v:0
    const x=p.getX(i)*scale,y=p.getY(i)*scale,z=(p.getZ(i)+wave)*scale
    const covered=body.balls.some(({offset,r})=>{
     const d=r-scale*reach
     return d>0&&(x-offset.x)**2+(y-offset.y)**2+(z-offset.z)**2<=d*d
    })
    assert.ok(covered,'probe misses vertex '+i)
   }
  }
 }
})
