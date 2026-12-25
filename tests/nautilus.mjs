import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {nautilusModel,nautilusShader} from '../src/nautilus.js'

const clock={value:0},night={value:0}
const g=nautilusModel(),m=nautilusShader(clock,night),o=new T.Mesh(g,m)
const {position:p,normal:n,tissue:b,uv}=g.attributes
const V=(...p)=>new T.Vector3(...p)
const point=i=>V().fromBufferAttribute(p,i)
const tagAt=h=>b.getX(h.face.a)
const hits=(start,dir)=>new T.Raycaster(start,dir).intersectObject(o,false)
const side=(x,y,s)=>hits(V(x,y,s),V(0,0,-s))
const vertices=Array.from({length:p.count},(_,i)=>i)

test('one finite, nondegenerate indexed draw with a one-diameter shell and an animated envelope',()=>{
 assert.equal(g.groups.length,0)
 assert.ok(g.index.count/3<36000)
 assert.ok(g.index.array.every(i=>i<p.count))
 for(const a of Object.values(g.attributes)){
  assert.equal(a.count,p.count)
  assert.ok(a.array.every(Number.isFinite))
 }
 const shell=new T.Box3()
 for(const i of vertices){
  assert.ok(Math.abs(V().fromBufferAttribute(n,i).length()-1)<1e-5)
  if(b.getX(i)===0)shell.expandByPoint(point(i))
 }
 for(let i=0;i<g.index.count;i+=3){
  const a=point(g.index.getX(i)),ab=point(g.index.getX(i+1)).sub(a)
  const ac=point(g.index.getX(i+2)).sub(a)
  assert.ok(ab.cross(ac).lengthSq()>1e-24)
 }
 assert.ok(Math.abs(shell.max.y-.5)<.001&&Math.abs(shell.min.y+.5)<.001)
 assert.ok(shell.max.x>.49&&shell.min.x<-.48&&shell.getSize(V()).z>.55)
 assert.ok(g.boundingBox.max.x<1.18&&g.boundingBox.min.y>-.64)
 assert.ok(g.boundingSphere.radius>1)
})

test('the venter traces an expanding whorl and the nacreous return shares the entire open edge',()=>{
 const mid=vertices.filter(i=>b.getX(i)===0&&uv.getY(i)===.5)
 const edge=vertices.filter(i=>b.getX(i)===0&&uv.getX(i)===1)
 const lip=vertices.filter(i=>b.getX(i)===1&&uv.getX(i)===0)
 assert.ok(edge.length>42)
 assert.equal(edge.length,lip.length)
 for(const [j,i] of edge.entries())assert.ok(point(i).distanceTo(point(lip[j]))<1e-7)
 const spiral=mid.map(i=>point(i).sub(V(-.005,.123,0)))
 let winding=0
 for(let i=1;i<spiral.length;i++){
  const a=spiral[i-1],c=spiral[i]
  assert.ok(c.length()>a.length())
  winding+=Math.atan2(a.x*c.y-a.y*c.x,a.dot(c))
 }
 assert.ok(winding>2*Math.PI)
 assert.ok(spiral.at(-1).length()>2.8*spiral[0].length())
})

test('the nacre return stays inside both cheeks from the umbilicus to the aperture',()=>{
 for(const s of [-1,1])for(const x of [.011,.033,.061,.09,.113,.136]){
  let previous
  for(let j=0;j<21;j++){
   const hit=side(x,.054+.0048*j,s)[0]
   assert.equal(tagAt(hit),0,'the lining protrudes through the outer whorl')
   if(previous){
    assert.ok(Math.abs(hit.point.z-previous.point.z)<.008,'abrupt step at the callus')
    assert.ok(hit.normal.normalize().dot(previous.normal.normalize())>.926)
   }
   previous=hit
  }
 }
})

test('both pinholes are recessed in the eyes, visible beneath the hood and set out from the stalks',()=>{
 for(const s of [-1,1]){
  const pupil=side(.534,-.061,s)
  assert.equal(tagAt(pupil[0]),4)
  assert.ok(pupil[0].distance+.013<pupil.find(h=>tagAt(h)===3).distance)
  assert.ok(side(.519,-.059,s)[0].distance+.009<pupil[0].distance)
  assert.equal(tagAt(side(.52,.112,s)[0]),5)
 }
})

test('94 distinct tactile tentacles and the jet originate inside the soft body',()=>{
 const stems=new Set(),tips=new Set()
 for(const i of vertices){
  const tag=b.getX(i)
  if(tag<6)continue
  if(tag!==10&&uv.getX(i)===1)tips.add(b.getY(i))
  if(uv.getX(i)!==0||uv.getY(i)===1)continue
  const q=point(i)
  const xs=hits(V(1.6,q.y,q.z),V(-1,0,0)).filter(h=>[2,3,5].includes(tagAt(h))).map(h=>h.point.x)
  assert.ok(q.x>Math.min(...xs)&&q.x<Math.max(...xs))
  if(tag!==10)stems.add(b.getY(i))
 }
 assert.equal(stems.size,94)
 assert.deepEqual(stems,tips)
})

test('individuals share the tank clock and night uniform with independent phase and pick keys',()=>{
 const other=nautilusShader(clock,night,1.37)
 for(const mat of [m,other]){
  assert.ok(mat.isShaderMaterial)
  assert.equal(mat.uniforms.time,clock)
  assert.equal(mat.uniforms.night,night)
  assert.equal(mat.side,T.DoubleSide)
  assert.equal(mat.transparent,false)
  assert.match(mat.vertexShader,/time\+phase/)
 }
 assert.equal(m.uniforms.phase.value,0)
 assert.equal(other.uniforms.phase.value,1.37)
 other.uniforms.pickKey.value=8
 assert.equal(m.uniforms.pickKey.value,0)
})
