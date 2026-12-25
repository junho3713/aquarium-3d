import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {sharksucker} from '../src/sharksucker.js'

const V=(...p)=>new T.Vector3(...p)
const material=(body,deform,opts,uniforms,fragment,vertex)=>new T.ShaderMaterial({
 fragmentShader:fragment+body,vertexShader:vertex+deform,side:T.DoubleSide,...opts,uniforms
})
const full=sharksucker({material}),far=sharksucker({material,coarse:true})
const close=(x,goal)=>assert(Math.abs(x-goal)<1e-6,`${x} differs from ${goal}`)

test('switching geometry preserves lighting, motion, bindings and the projected outline',()=>{
 const [a,ma]=full,[b,mb]=far
 assert.equal(ma.defines.OPEN_SEA,1)
 assert.deepEqual(ma.defines,mb.defines)
 assert.equal(ma.vertexShader,mb.vertexShader)
 assert.equal(ma.fragmentShader,mb.fragmentShader)
 assert.deepEqual(ma.uniforms,mb.uniforms)
 assert.deepEqual(a.boundingSphere,b.boundingSphere)
 assert(b.attributes.position.count<a.attributes.position.count/6)
 // A complete tail stroke may be added or removed at any time. Fractional
 // phase multipliers make the smaller fins and jaw jump at that wrap.
 assert.doesNotMatch(ma.vertexShader,/\bphase\s*[*/]|[*/]\s*phase\b/)
 function outlines(geo,d){
  const widths=Array(11).fill(-Infinity)
  const {position,tint}=geo.attributes
  for(let i=0;i<position.count;i++){
   const tag=tint.getX(i)
   const h=d.x*position.getX(i)+d.y*position.getY(i)+d.z*position.getZ(i)
   widths[tag]=Math.max(widths[tag],h)
  }
  return widths
 }
 // Bound the LOD step to less than a third of a pixel on a 100px fish.
 for(let j=0;j<6;j++)for(let i=0;i<32;i++){
  const u=i*Math.PI/16,v=j*Math.PI/6
  const d=V(Math.cos(u),Math.sin(u)*Math.cos(v),Math.sin(u)*Math.sin(v))
  const near=outlines(a,d),farther=outlines(b,d)
  for(const tag of [0,1,2,5,6,7,8,9,10]){
   assert(Math.abs(near[tag]-farther[tag])<.003,`outline of part ${tag}`)
  }
 }
})

for(const model of [full,far]){
const [g,mat]=model,coarse=model===far
const check=(name,run)=>test((coarse?'far':'full')+' • '+name,run)
const fish=new T.Mesh(g,mat),{position,normal,uv,tint}=g.attributes
const point=i=>V().fromBufferAttribute(position,i)
const tag=i=>tint.getX(i)
const ray=(p,dir)=>new T.Raycaster(p,dir).intersectObject(fish,false)[0]
const fromAbove=(x,z)=>ray(V(x,.14,z),V(0,-1,0))

check('one opaque mesh with normalized length, complete surface normals and no collapsed faces',()=>{
 assert.equal(g.groups.length,0)
 assert(!mat.transparent)
 assert.equal(fish.children.length,0)
 assert(g.index.count/3<=(coarse?3000:22000))
 assert(g.index.array instanceof Uint16Array)
 assert(mat.uniforms.hitch.value.isVector4)
 assert.match(mat.vertexShader,/uniform vec4 hitch;/)
 assert.match(mat.fragmentShader,/uniform vec4 hitch;/)
 g.computeBoundingBox()
 close(g.boundingBox.max.x,.5)
 close(g.boundingBox.min.x,-.5)
 close(g.boundingBox.max.y,.06)
 for(const a of Object.values(g.attributes)){
  assert.equal(a.count,position.count)
  assert(a.array.every(Number.isFinite))
 }
 const face=new T.Triangle(),v=V(),n=V(),idx=g.index.array
 for(let i=0;i<idx.length;i+=3){
  const a=idx[i],b=idx[i+1],c=idx[i+2]
  assert(Math.max(a,b,c)<position.count)
  assert.equal(tag(a),tag(b))
  assert.equal(tag(a),tag(c))
  face.setFromAttributeAndIndices(position,a,b,c)
  assert(face.getArea()>1e-10)
  face.getNormal(n)
  for(const j of [a,b,c]){
   v.fromBufferAttribute(normal,j)
   close(v.length(),1)
   assert(v.dot(n)>0,'folded face')
  }
 }
})

check('contact lip stays planar and the disc floor supports the near laminae',()=>{
 const disc=new T.Box3(),plates=new Set()
 let rim=0
 for(let i=0;i<position.count;i++){
  const p=point(i)
  assert(p.y<=.06)
  if(tag(i)<2||tag(i)>4)continue
  disc.expandByPoint(p)
  assert(((p.x-.308)/.138)**2+(p.z/.052)**2<1.000001)
  if(tag(i)===2&&(tint.getZ(i)===6||tint.getZ(i)===7)){
   close(p.y,.06)
   rim++
  }
  if(tag(i)===3)plates.add(tint.getZ(i))
 }
 assert.equal(rim,coarse?32:128)
 close(disc.min.x,.170);close(disc.max.x,.446)
 close(disc.min.z,-.052);close(disc.max.z,.052)
 assert.equal(plates.size,coarse?0:22)
 for(const j of plates){
  const x=.308+(j-10.5)*.01064-.00125
  for(const side of [-1,1]){
   const crest=fromAbove(x,.006*side)
   assert.equal(tag(crest.face.a),3)
   assert.equal(tint.getZ(crest.face.a),j)
   assert(crest.point.y>.055&&crest.point.y<.06)
   if(j===21)continue
   const valley=fromAbove(x+.00532,.006*side)
   assert.equal(tag(valley.face.a),2)
   assert(crest.point.y-valley.point.y>.007)
  }
 }
})

check('both eyes show above the lateral skin and the lower jaw extends past the open mouth',()=>{
 for(const side of [-1,1]){
  const hit=ray(V(.412,.009,.2*side),V(0,0,-side))
  assert.equal(tag(hit.face.a),5)
  assert(hit.point.z*side>.044)
 }
 const front=y=>ray(V(.62,y,0),V(-1,0,0))
 assert.equal(tag(front(.007).face.a),1)
 assert(front(-.001).point.x-front(.014).point.x>.02)
})

check('no exposed eye rims, shoulder sockets or dorsal and anal fin roots',()=>{
 let end=0
 while(tag(g.index.getX(end))===0)end+=3
 g.setDrawRange(0,end)
 try{
  for(let i=0;i<position.count;i++){
   const kind=tag(i),u=uv.getX(i)
   const side=(kind===5&&u===1)||((kind===6||kind===7)&&u===0)
   const web=(kind===8||kind===9)&&(u===1||u===0||tint.getY(i)===0)
   if(!side&&!web)continue
   const p=point(i)
   const d=side?V(0,0,Math.sign(p.z)):V(0,kind===8?1:-1,0)
   assert(ray(p,d),'unattached margin')
  }
 }finally{g.setDrawRange(0,Infinity)}
})

check('across the attached stroke the head stays locked and the tail clears the host',()=>{
 const p=V(),q=V()
 let left=0,right=0
 for(let i=0;i<position.count;i++){
  p.fromBufferAttribute(position,i)
  if(p.x>=.12){
   assert(p.y<=.06)
   continue
  }
  assert(tag(i)<2||tag(i)>=8,'moving disc or head')
  const part=tag(i),h=(.12-p.x)/.62
  for(let step=0;step<16;step++){
   const phase=step*Math.PI/8-4.23*h
   for(const effort of [0,1]){
    const dz=(.03+.055*effort)*.2*h*h*Math.sin(phase)
    q.copy(p)
    q.x+=1.05*dz*dz
    q.y-=.008*h*h
    q.z+=dz
    if(part===8||part===9)q.z+=.0029*tint.getY(i)**2*(.26+.74*effort)*Math.cos(phase-.9)
    if(part===10){
     q.z-=.0058*(1-tint.getY(i))*(.23+.77*effort)*Math.cos(phase)
     left=Math.min(left,q.z)
     right=Math.max(right,q.z)
    }
    assert(q.y<=.06)
    assert(g.boundingSphere.containsPoint(q))
   }
  }
 }
 assert(left<-.015&&right>.015)
})
}
