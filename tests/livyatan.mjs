import assert from 'node:assert/strict'
import {shadowLOD} from '../src/mesh-lod.js'
import {preparePectorals} from '../src/large-swim.js'
import * as T from 'three'
import {buildLivyatan} from '../src/livyatan.js'
const v=(...a)=>new T.Vector3(...a)
function grid(n,m,fn){
 const count=(n+1)*(m+1),geo=new T.BufferGeometry()
 const xyz=new Float32Array(3*count),uv=new Float32Array(2*count)
 const ii=count>65535?new Uint32Array(6*n*m):new Uint16Array(6*n*m)
 let i=0,j=0
 for(let y=0;y<=m;y++)for(let x=0;x<=n;x++,i++){
  const p=fn(x/n,y/m)
  if(p.isVector3)p.toArray(xyz,i*3)
  else xyz.set(p,i*3)
  uv[i*2]=x/n;uv[i*2+1]=y/m
  if(x*y){
   ii[j++]=i-n-2;ii[j++]=i-n-1;ii[j++]=i
   ii[j++]=i-n-2;ii[j++]=i;ii[j++]=i-1
  }
 }
 geo.setAttribute('position',new T.BufferAttribute(xyz,3))
 geo.setAttribute('uv',new T.BufferAttribute(uv,2))
 geo.setIndex(new T.BufferAttribute(ii,1))
 geo.computeVertexNormals()
 return geo
}

const material=(fragmentShader,vertexShader,opts,uniforms)=>new T.ShaderMaterial({fragmentShader,vertexShader,uniforms,side:T.DoubleSide,...opts})
const skin=new T.Texture(),portrait=new T.Texture()
const [g,m]=buildLivyatan({grid,material,skin,portrait}),model=new T.Mesh(g,m)
g.computeBoundingBox()
const {position:p,tint:b,normal:n,uv}=g.attributes


assert.equal(g.userData.species,'liv')
assert.equal(g.groups.length,0)
assert.ok(g.index.count/3<=110000)
assert.equal(m.uniforms.pattern.value,skin)
assert.equal(m.uniforms.portrait.value,portrait)
const {min,max}=g.boundingBox
assert.ok(min.x<-.498&&min.x>-.504&&max.x>.499&&max.x<.505)
assert.ok(min.y<-.135&&min.y>-.142&&max.y>.10&&max.y<.119)
assert.ok(max.z>.16&&max.z<.187&&min.z===-max.z)
assert.ok(g.index.array.every(i=>i>=0&&i<p.count))
for(const attribute of Object.values(g.attributes)){
 assert.equal(attribute.count,p.count)
 assert.ok(attribute.array.every(Number.isFinite))
}
assert.ok(uv.array.every(c=>c>=0&&c<=1))
const normal=v()
for(let i=0;i<n.count;i++)assert.ok(Math.abs(normal.fromBufferAttribute(n,i).length()-1)<1e-6)

// Every mouth station shares a boundary with the outer skin. Check the
// hinge and the rest of the flank as well, including both mirrored seams.
const gum=b.array.findIndex((x,i)=>i%3===0&&x===8)/3
const stride=gum/(77+47),base=77*stride
const joined=(i,j)=>assert.ok(v().fromBufferAttribute(p,i).equals(v().fromBufferAttribute(p,j)))
for(let side=0;side<2;side++){
 const upper=side*76*stride,lower=base+(1-side)*46*stride
 for(let i=0;i<97;i++){
  joined(upper+i,gum+side*32*97+i)
  joined(lower+i,gum+(33+side*32)*97+i)
 }
 for(let i=96;i<stride;i++)joined(upper+i,lower+i)
}

// Reproduce atlas coordinates to cast from a side and from above.
const cast=(x,y,side)=>new T.Raycaster(v((1085-x)/2150,(337-y)/2150,side),v(0,0,-side)).intersectObject(model,false)
const top=(x,z)=>new T.Raycaster(v((1085-x)/2150,1,z/2150),v(0,-1,0)).intersectObject(model,false)
const tagged=hits=>hits.map(h=>b.getX(h.face.a))
for(const side of [-1,1]){
 for(const x of [488,491,496,499,504])assert.equal(tagged(cast(x,360,side))[0],5,'Lens hidden by cheek')
 for(const y of [350,369])assert.equal(tagged(cast(496,y,side))[0],6,'Lid buried under skin')
 for(const [x,y] of [[22,404],[107,419],[125,439],[275,411]])assert.equal(tagged(cast(x,y,side))[0],4,'Crown hidden')
 assert.equal(tagged(top(867,338*side))[0],2)
 assert.equal(tagged(top(2145,292*side))[0],3)
}
assert.equal(tagged(top(137,-42))[0],7,'Blowhole buried')
assert.equal(tagged(top(137,42))[0],0)
assert.equal(top(2123,0).length,0,'Missing fluke notch')

// Each crown's root must start inside the corresponding gum. Probe the
// centre of the basal ring and verify the gum lies below the root (upper
// jaw) or above it (lower jaw), nearer than the far side of the crown.
const start=b.array.findIndex((x,i)=>i%3===0&&x===4)/3
let teeth=0
for(let offset=start;b.getX(offset)===4;offset+=12*15){
 const root=v()
 for(let j=0;j<14;j++)root.add(v().fromBufferAttribute(p,offset+12*j))
 root.multiplyScalar(1/14)
 const upper=teeth%23<12
 const hit=top(1085-root.x*2150,root.z*2150).filter(h=>b.getX(h.face.a)===8)
 const distances=hit.map(h=>(h.point.y-root.y)*2150*(upper?-1:1))
 assert.ok(distances.some(d=>d>2&&d<11),'Tooth '+teeth+' has no supporting gum')
 teeth++
}
assert.equal(teeth,46)

// Retain the existing shoulder controller and its pinning at both roots.
preparePectorals(g,'cetacean')
const weights=g.attributes.pectoral
let tips=0
for(let i=0;i<p.count;i++){
 const reach=Math.abs(b.getY(i))
 if(b.getX(i)!==2||reach===0)assert.equal(weights.getX(i),0)
 else if(reach===1){assert.ok(weights.getX(i)>.99);tips++}
}
assert.ok(tips>=52)
const shadow=shadowLOD(g)
assert.ok(shadow.index.count<g.index.count*.48)
assert.equal(shadow.attributes.pectoral,weights)
assert.equal(shadow.attributes.position,p)
assert.ok(shadow.index.array.every(i=>i>=0&&i<p.count))
console.log('Livyatan',p.count,'vertices,',g.index.count/3,'triangles,',shadow.index.count/3,'shadow triangles,',teeth,'rooted crowns')
