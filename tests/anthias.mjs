import test from 'node:test'
import assert from 'node:assert/strict'
import {damselBody,damselSkin} from '../src/damsel.js'
import * as T from 'three'
import {anthiasBody,anthiasSkin} from '../src/anthias.js'
const g=anthiasBody(),{position:p,normal:n,uv}=g.attributes
const point=i=>new T.Vector3().fromBufferAttribute(p,i)
const kind=i=>Math.floor(uv.getX(i)+.001)
const index=g.index.array

test('anthias share the school rig within the per-instance budget',()=>{
 assert.deepEqual(Object.keys(g.attributes).sort(),['normal','position','uv'])
 assert.ok(index instanceof Uint16Array&&index.length<=360*3)
 assert.deepEqual([g.boundingBox.min.x,g.boundingBox.max.x],[-.5,.5])
 const bounds=Array.from({length:7},()=>new T.Box3())
 for(const attr of [p,n,uv])assert.ok(attr.array.every(Number.isFinite))
 for(let i=0;i<p.count;i++){
  const v=point(i)
  if(Math.abs(v.z)>.095)assert.equal(kind(i),4,'only pectorals should take the shared flap')
  bounds[kind(i)].expandByPoint(v)
 }
 const trunk=bounds[0].getSize(new T.Vector3())
 assert.ok(trunk.x/trunk.y>2.5&&trunk.x/trunk.y<3)
 assert.ok(bounds[4].max.z>.13&&bounds[4].min.z<-.13)
 assert.ok(bounds[6].max.y>bounds[1].max.y+.07)
})

test('the skin, membranes and narrow rays have valid outward normals',()=>{
 for(let f=0;f<index.length;f+=3){
  const ids=[...index.slice(f,f+3)],tri=new T.Triangle(...ids.map(point))
  const face=tri.getNormal(new T.Vector3())
  assert.ok(tri.getArea()>1e-6)
  for(const i of ids){
   assert.equal(kind(i),kind(ids[0]))
   assert.ok(face.dot(new T.Vector3().fromBufferAttribute(n,i))>.3)
  }
 }
})

const o=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide}))
const cast=(x,y,s)=>new T.Raycaster(new T.Vector3(x,y,s),new T.Vector3(0,0,-s)).intersectObject(o,false)
test('both eyes remain exposed and the two edges of the lyre leave an open centre',()=>{
 for(const side of [-1,1]){
  const [eye]=cast(.386,.049,side)
  assert.equal(kind(eye.face.a),0)
  assert.ok(Math.abs(eye.point.z)>.036)
  assert.equal(kind(cast(-.468,.177*side,side)[0].face.a),3)
  assert.equal(cast(-.468,.064*side,side).length,0)
  assert.equal(kind(cast(.139,.256,side)[0].face.a),6)
 }
})

test('fin roots lie beneath the body on both flanks',()=>{
 for(let i=0;i<p.count;i++){
  if(![1,2,4,5].includes(kind(i))||uv.getY(i)!==0)continue
  const {x,y,z}=point(i),side=Math.sign(z)||1
  const body=cast(x,y,side).find(hit=>kind(hit.face.a)===0)
  assert.ok(body&&Math.abs(body.point.z)>Math.abs(z))
 }
})

for(const [name,body] of [['anthias',g],['damsel',damselBody()]]){
 test(name+' pectorals sweep from embedded joints to clear, tapered tips',()=>{
  const {position,uv}=body.attributes
  const fin=i=>Math.floor(uv.getX(i)+.001)
  const mesh=new T.Mesh(body,o.material)
  for(const side of [-1,1]){
   const spans=[]
   for(let i=0;i<position.count;i++){
    if(fin(i)!==4||position.getZ(i)*side<0||uv.getY(i)!==0)continue
    const base=new T.Vector3().fromBufferAttribute(position,i)
    const tip=new T.Vector3().fromBufferAttribute(position,i+1)
    assert.equal(uv.getY(i+1),1)
    assert.ok(base.x>tip.x)
    spans.push(base.distanceTo(tip))
    // The axial wave is common to the flank and fin. Sample the exposed
    // tip's extra motion from the school shader at the same station.
    for(const p of [base,tip]){
     const reach=T.MathUtils.smoothstep(Math.abs(p.z),.095,.15)
     for(let k=0;k<20;k++){
      const a=Math.PI*k/10
      const y=p.y+.009*reach*Math.cos(a),z=side*p.z+.013*reach*Math.sin(a)
      const ray=new T.Raycaster(new T.Vector3(p.x,y,side),new T.Vector3(0,0,-side))
      const hit=ray.intersectObject(mesh,false).find(h=>fin(h.face.a)===0)
      const gap=z-side*hit.point.z
      assert.ok(p===base?gap<-.003:gap>.004)
     }
    }
   }
   assert.ok(spans[0]>.1&&Math.max(...spans)>.18)
   assert.ok(spans.at(-1)<.05)
  }
 })
}

test('both colours share school fog and only males keep the extended spine',()=>{
 const fog=body=>body.slice(body.indexOf('float hot=max')).trim()
 assert.equal(fog(anthiasSkin),fog(damselSkin))
 assert.match(anthiasSkin,/male=B\.z<0\./)
 assert.match(anthiasSkin,/if\(!male&&fin==6\.\)discard/)
})
