import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {gridNormals} from '../src/mesh-build.js'
import {galleryFish} from '../src/gallery-fish.js'
import {fishLOD} from '../src/mesh-lod.js'

const V=(...p)=>new T.Vector3(...p)
function grid(n,m,point){
 const g=new T.BufferGeometry(),vertices=[],idx=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const k=j*(n+1)+i
  vertices.push(...point(i/n,j/m))
  if(i&&j)idx.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 g.setIndex(idx)
 gridNormals(g)
 return g
}
const material=(body,pose,opts,uniforms,header)=>new T.ShaderMaterial({
 side:T.DoubleSide,vertexShader:pose,fragmentShader:header+body,uniforms,...opts
})
const atlas={},[clown,marlin,tuna]=galleryFish(grid,material,atlas)
const [high,skin]=clown,{position,tint,normal}=high.attributes
const part=i=>tint.getX(i)
const o=new T.Mesh(...clown)
fishLOD([{o,model:clown,length:.11}],{clown,marlin,tuna,ray:marlin,school:[],anemone:tuna})
const low=o.geometry

test('atlas, stroke, draw count and geometry budgets stay intact',()=>{
 assert.equal(skin.uniforms.hideMap.value,atlas)
 assert.deepEqual(high.userData.stroke,[13.2,.152,.18,5.9])
 assert.equal(high.groups.length,0)
 assert.equal(low.attributes.position,position)
 assert(high.index.count<=20704*3&&low.index.count<=3600*3)
 assert.equal(marlin[0].index.count,66720)
 assert.equal(tuna[0].index.count,68088)
 assert.deepEqual(marlin[0].userData.stroke,[5.56,.164,.29,5.8])
 assert.deepEqual(tuna[0].userData.stroke,[7.71,.184,.315,5.21])
 for(const [,m] of [marlin,tuna]){
  assert.equal(m.uniforms.hideMap.value,atlas)
  assert.doesNotMatch(m.vertexShader,/breath/)
 }
})

for(const model of [tuna,marlin]){
 const species=model===tuna?'bluefin':'marlin'
 const mesh=new T.Mesh(...model)
 fishLOD([{o:mesh,model,length:2}],{clown,marlin,tuna,ray:clown,school:[],anemone:clown})
 for(const g of [model[0],mesh.geometry]){
  const quality=g===model[0]?'near':'far'
  const {position:p,tint:tags,normal:n,uv}=g.attributes
  const idx=g.index.array,used=new Set(idx)
  test(species+' '+quality+' keeps dorsal pigment inside the atlas and fins embedded',()=>{
   const body=new T.Mesh(g,model[1]),ray=new T.Raycaster(),v=V(),norm=V(),tri=new T.Triangle()
   const end=idx.findIndex(i=>tags.getX(i)!==0)
   assert.ok(end>0)
   if(quality==='far')assert.ok(idx.length<=(model===tuna?14856:11568))
   for(let j=0;j<end;j+=3){
    tri.setFromAttributeAndIndices(p,idx[j],idx[j+1],idx[j+2]).getNormal(norm)
    for(let k=j;k<j+3;k++)assert.ok(v.fromBufferAttribute(n,idx[k]).dot(norm)>.4)
   }
   const spine=new Map()
   g.setDrawRange(0,end)
   try{
    for(const i of used){
     const tag=tags.getX(i),u=tags.getY(i),s=tags.getZ(i)
     if(tag===0&&(s===0||s===1)){
      const outline=(model===tuna?641:242)-p.getY(i)*(model===tuna?1203:1243)
      if(u>.25&&u<.83)assert.ok(uv.getY(i)*1254>outline+4)
      const sample=[p.getX(i),p.getY(i),n.getX(i),n.getY(i),n.getZ(i)]
      if(spine.has(u))assert.deepEqual(spine.get(u),sample)
      else spine.set(u,sample)
     }
     // The tail lobes meet each other aft of the trunk. Test the
     // other bases against the body alone, including the finlets.
     if(u||!tag||tag===5||tag===1&&p.getX(i)<-.30)continue
     ray.ray.origin.fromBufferAttribute(p,i)
     const a=ray.ray.origin
     ray.ray.direction.copy(tag===1||tag===3?V(0,Math.sign(a.y),0):V(0,0,Math.sign(a.z)))
     assert.ok(ray.intersectObject(body,false)[0],species+' loose fin '+tag+' at '+i)
    }
   }finally{g.setDrawRange(0,Infinity)}
   assert.ok(spine.size>=40)
  })
  if(model===tuna)test('bluefin '+quality+' has a continuous lip and recessed mouth lining',()=>{
   const body=new T.Mesh(g,model[1]),edges=[new Map(),new Map()]
   for(const i of used){
    const tag=tags.getX(i)
    if(tags.getY(i)!==0||tag!==0&&tag!==5)continue
    edges[tag===0?0:1].set(tags.getZ(i),V().fromBufferAttribute(p,i))
   }
   assert.ok(edges[0].size>=28)
   assert.deepEqual(edges[0],edges[1])
   for(const z of [-22,-7,0,7,22]){
    const ray=new T.Raycaster(V(.66,-16/1203,z/1203),V(-1,0,0))
    const hit=ray.intersectObject(body,false)[0]
    assert.ok(hit&&tags.getX(hit.face.a)===5)
    assert.ok(hit.point.x<.495&&hit.point.x>.41)
   }
  })
 }
}

test('both detail levels have no pinched faces or inverted shading on either side of any fin',()=>{
 const tri=new T.Triangle(),n=V(),v=V()
 for(const idx of [high.index.array,low.index.array])
 for(let i=0;i<idx.length;i+=3){
  tri.setFromAttributeAndIndices(position,idx[i],idx[i+1],idx[i+2])
  assert(tri.getArea()>1e-10)
  tri.getNormal(n)
  for(let j=i;j<i+3;j++){
   v.fromBufferAttribute(normal,idx[j])
   assert(Math.abs(v.length()-1)<1e-5&&n.dot(v)>0)
  }
 }
})

for(const g of [high,low]){
 const mesh=new T.Mesh(g,skin),idx=g.index.array,label=g===high?'near':'far'
 const cast=(from,d)=>new T.Raycaster(from,d).intersectObject(mesh,false)[0]
 test(label+' iris stays visible from both flanks and oblique views',()=>{
  for(const side of [-1,1])for(const yaw of [-.78,-.39,0,.39,.78])for(const pitch of [-.45,0,.45]){
   const target=V(310/752,36/752,.084319*side)
   const d=V(yaw,pitch,side).normalize()
   const hit=cast(target.clone().addScaledVector(d,.45),d.negate())
   assert.equal(part(hit.face.a),3)
   assert(Math.abs(hit.uv.x*1254-329)<.03)
   assert(Math.abs(hit.uv.y*1254-1022)<.03)
  }
 })
 test(label+' eye rims and fin roots sit beneath the cheek or trunk',()=>{
  let end=0
  while(part(idx[end])===0)end+=3
  g.setDrawRange(0,end)
  try{
   for(const i of new Set(idx)){
    const tag=part(i),u=tint.getY(i),v=tint.getZ(i)
    if(tag===0||tag===4)continue
    if(tag===3?(u!==0&&v!==0&&u!==1&&v!==1):u!==0)continue
    const p=V().fromBufferAttribute(position,i)
    const dir=tag===1?V(0,Math.sign(p.y),0):V(0,0,Math.sign(p.z))
    assert(cast(p,dir),'detached margin on part '+tag)
   }
  }finally{g.setDrawRange(0,Infinity)}
 })
 test(label+' lips meet the inner fold around the entire snout',()=>{
  const edges=[new Map(),new Map()]
  for(const i of new Set(idx)){
   if(tint.getY(i)!==0||part(i)!==0&&part(i)!==4)continue
   edges[part(i)===4?1:0].set(tint.getZ(i),V().fromBufferAttribute(position,i))
  }
  assert(edges[0].size>=28)
  assert.deepEqual(edges[0],edges[1])
  for(const y of [1050,1053,1054,1055,1058]){
   const hit=cast(V(.73,(1058-y)/752,0),V(-1,0,0))
   assert.equal(part(hit.face.a),y>=1053&&y<=1055?4:0)
  }
 })
}
