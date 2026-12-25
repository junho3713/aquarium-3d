import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {dugong} from '../src/dugong.js'

const group=new T.Group()
const mesh=(g,m)=>{const o=new T.Mesh(g,m);group.add(o);return o}
const material=(body,pose,opts,extra,decl,vertexDecl)=>new T.ShaderMaterial({
 fragmentShader:decl+body,vertexShader:vertexDecl+pose,uniforms:extra,side:T.DoubleSide,...opts
})
const k=kit({mesh,material},null,2411)
const whale=dugong({k,material})
const g=whale.geometry,{position,normal,uv,tint}=g.attributes
const indices=g.index.array,far=whale.userData.farCount,near=indices.length-far
const V=(...a)=>new T.Vector3(...a)
const point=i=>V().fromBufferAttribute(position,i)
const part=i=>uv.getX(i)
const close=(a,b,epsilon)=>assert(Math.abs(a-b)<=epsilon,`${a} should be near ${b}`)
assert.equal(group.children.length,1)
assert.equal(whale.children.length,0)
assert.equal(whale.material.transparent,false)
assert.equal(g.groups.length,0)
for(const u of ['feeding','breath','curvature']){
 assert.equal(whale.material.uniforms[u].value,0)
 assert.match(whale.material.vertexShader,new RegExp(u))
}
assert.equal(g.drawRange.start,far)
assert.equal(g.drawRange.count,Infinity)
assert(near<=115000*3&&far<=16000*3)
assert(indices instanceof Uint16Array)
for(const a of [position,normal,uv,tint]){
 assert.equal(a.count,position.count)
 assert(a.array.every(Number.isFinite))
}
const bounds=Array.from({length:10},()=>new T.Box3())
const detailRanges=[]
for(let i=0;i<position.count;i++){
 const at=point(i)
 assert(g.boundingSphere.containsPoint(at))
 bounds[part(i)].expandByPoint(at)
 close(V().fromBufferAttribute(normal,i).length(),1,.00001)
}
for(const [lo,hi] of [[0,far],[far,indices.length]]){
 const seen=new Set()
 for(let i=lo;i<hi;i+=3){
  const a=indices[i],b=indices[i+1],c=indices[i+2],id=part(a)
  assert(Math.max(a,b,c)<position.count)
  assert(id===part(b)&&id===part(c))
  seen.add(id)
  const triangle=new T.Triangle(point(a),point(b),point(c))
  assert(triangle.getArea()>1.e-11,'collapsed face')
  if(lo===far){
   const n=triangle.getNormal(V())
   for(const j of [a,b,c])assert(n.dot(V().fromBufferAttribute(normal,j))>0,'folded detailed surface')
   if(!detailRanges[id])detailRanges[id]=[i,0]
   detailRanges[id][1]=i+3-detailRanges[id][0]
  }
 }
 assert.equal(seen.size,lo===0?8:9)
}
g.computeBoundingBox()
close(g.boundingBox.min.x,-.5,.0002)
close(g.boundingBox.max.x,.5,.0002)
assert(g.boundingBox.min.y>-.135&&g.boundingBox.max.y<.144)
close(bounds[4].max.z,.1686,.001)
close(bounds[4].min.z,-.1686,.001)

// The targeting and feeding anchors must remain the outermost surfaces
// even when only the distant index range is drawn.
function cast(p,d){
 return new T.Raycaster(p,d.normalize()).intersectObject(whale,false)[0]
}
function firstHit(src,dir,id){
 const hit=cast(V(...src),V(...dir))
 assert(hit&&part(hit.face.a)===id,`expected part ${id} from ${src}`)
 return hit.point
}
for(const [start,count] of [[0,far],[far,near]]){
 g.setDrawRange(start,count)
 for(const side of [-1,1]){
  close(firstHit([.393,.004,.2*side],[0,0,-side],6).z,.07312*side,.00015)
  close(firstHit([.442,.2,.017*side],[0,-1,0],7).y,.05212,.00015)
  close(firstHit([.434,-.2,.017*side],[0,1,0],1).y,-.1262,.0003)
  firstHit([.414,-.2,.01*side],[0,1,0],3)
  firstHit([.160,.2,.151*side],[0,-1,0],5)
  firstHit([-.438,.2,.122*side],[0,-1,0],4)
 }
 // Closed cheeks and a notched, bilaterally swept fluke.
 for(const y of [-.057,-.062,-.068,-.074,-.08,-.09]){
  for(const x of [.401,.405,.409,.413])assert(cast(V(x,y,.2),V(0,0,-1)),'hole above mouth')
 }
 const centre=firstHit([-.6,.005,0],[1,0,0],4)
 const lobe=firstHit([-.6,.005,.016],[1,0,0],4)
 assert(centre.x>lobe.x+.01)
}

// Whisker roots are embedded in the same lip that moves them. Verify
// each filament exits its support before reaching its tapered end.
let hairs=0
for(let i=0;i<position.count;i++){
 if(part(i)===5&&uv.getY(i)===0){
  g.setDrawRange(...detailRanges[1])
  const p=point(i)
  assert(cast(p,V(0,0,Math.sign(p.z))),'exposed shoulder rim')
 }
 if(part(i)!==9||uv.getY(i)!==0)continue
 const root=V()
 let count=0
 while(uv.getY(i)===0){root.add(point(i++));count++}
 root.divideScalar(count)
 while(uv.getY(i)<1)i++
 const along=point(i).sub(root),length=along.length()
 g.setDrawRange(...detailRanges[tint.getY(i)===1?2:1])
 const hit=cast(root,along)
 assert(hit&&hit.distance<length&&hit.distance>.00035,'floating or buried vibrissa')
 hairs++
}
assert(hairs>=200)
console.log(`Dugong · one draw · ${near/3} close / ${far/3} distant triangles · both anchor sets visible · ${hairs} embedded bristles`)
