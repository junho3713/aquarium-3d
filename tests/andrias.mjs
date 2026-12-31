import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {andrias,palmShadows,yawn,yawnPeak,yawnPeriod} from '../src/andrias.js'
import {kit} from '../src/landscapes.js'

const group=new T.Group()
function mesh(g,m){const o=new T.Mesh(g,m);group.add(o);return o}
const material=(body,vertexShader,opts,uniforms,decl)=>new T.ShaderMaterial({
 vertexShader,fragmentShader:decl+body,side:T.DoubleSide,uniforms,...opts
})
const k=kit({mesh,material},null,504)
const salamander=andrias({k,material})
const g=salamander.geometry,{position,normal,uv,tint}=g.attributes
const V=(...a)=>new T.Vector3(...a)
const p=i=>V().fromBufferAttribute(position,i)
const id=i=>uv.getX(i)
const indices=g.index.array
const close=(a,b,e=.00001)=>assert.ok(Math.abs(a-b)<e,`${a} and ${b}`)

test('one full-size indexed model, smooth rings and no folded faces at elbows or snout',()=>{
 assert.equal(group.children.length,1)
 assert.equal(salamander.children.length,0)
 assert.equal(salamander.material.transparent,false)
 assert.equal(g.groups.length,0)
 assert.ok(indices instanceof Uint16Array&&indices.length<48000*3)
 for(const attr of [position,normal,uv,tint])assert.ok(attr.array.every(Number.isFinite))
 const box=new T.Box3().setFromBufferAttribute(position)
 close(box.min.x,-.91);close(box.max.x,.52);close(box.min.y,0)
 assert.ok(box.max.y<.177&&box.max.y>.16&&box.min.z>-.23&&box.max.z<.23)
 const tri=new T.Triangle(),n=V()
 for(let i=0;i<indices.length;i+=3){
  const a=indices[i],b=indices[i+1],c=indices[i+2]
  assert.ok(id(a)===id(b)&&id(a)===id(c))
  tri.set(p(a),p(b),p(c))
  assert.ok(tri.getArea()>1e-11)
  tri.getNormal(n)
  for(const j of [a,b,c])assert.ok(n.dot(V().fromBufferAttribute(normal,j))>0,`fold at ${i/3}`)
 }
})

test('four front and five rear toes on each side have separate pads at bed level',()=>{
 const pads=new Map(),tips=new Map()
 for(let j=0;j<position.count;j++){
  if(id(j)!==3)continue
  const at=p(j),foot=Math.sign(at.x)+2*Math.sign(at.z)
  if(tint.getX(j)===1){
   if(!tips.has(foot))tips.set(foot,[])
   tips.get(foot).push(at)
  }
  if(at.y===0&&tint.getX(j)>.7){
   if(!pads.has(foot))pads.set(foot,[])
   pads.get(foot).push(at)
  }
 }
 for(const side of [-1,1])for(const dir of [-1,1]){
  const key=dir+2*side,count=dir>0?4:5
  assert.equal(tips.get(key).length,count)
  assert.equal(pads.get(key).length,count)
  for(const point of tips.get(key)){
   const nearest=pads.get(key).filter(q=>q.distanceTo(point)<.012)
   assert.equal(nearest.length,1)
  }
 }
})

test('the paired corneas, nostrils and their surrounds are visible from the viewing window',()=>{
 for(const side of [-1,1]){
  const eye=V(.444478,.120636,.085763*side),nose=V(.507835,.096995,.029034*side)
  for(const [point,tag] of [[eye,4],[nose,5]]){
   for(const offset of [V(.15,.26,.91*side),V(.54,.28,.32*side),V(.81,.15,0)]){
    const ray=new T.Raycaster(point.clone().add(offset),offset.clone().negate().normalize())
    const nearest=ray.intersectObject(salamander,false)[0]
    assert.equal(id(nearest.face.a),tag)
    assert.ok(nearest.point.distanceTo(point)<.00002)
   }
  }
 }
})

test('each head and back tubercle rises from the skin with its base beneath the surface',()=>{
 const skin=new T.Mesh(g.clone(),salamander.material)
 skin.geometry.setDrawRange(0,indices.findIndex(i=>id(i)!==1))
 let n=0
 for(let i=0;i<position.count;i++){
  if(id(i)!==6||tint.getX(i)!==0)continue
  const top=p(i),base=V()
  let count=0
  for(let j=i+1;j<position.count&&tint.getX(j)>0;j++){
   if(tint.getX(j)>1){base.add(p(j));count++}
  }
  base.divideScalar(count)
  const outward=top.clone().sub(base).normalize()
  const ray=new T.Raycaster(top.clone().addScaledVector(outward,.012),outward.negate())
  const hit=ray.intersectObject(skin,false)[0]
  assert.ok(hit.distance>.012&&hit.distance<.012+top.distanceTo(base))
  n++
 }
 assert.ok(n>250)
})

test('the two halves of the mouth part smoothly and share each lip with the lining',()=>{
 const edges=new Set(),inside=[],direction=new Set()
 for(let i=0;i<position.count;i++){
  const point=p(i),sign=uv.getY(i)
  if(point.x<.324-1e-6)continue
  const key=[sign,...point.toArray().map(v=>Math.round(v*1e6))].join()
  if(id(i)===1&&Math.abs(tint.getX(i))<1e-6)edges.add(key)
  if(id(i)===7&&(Math.abs(tint.getY(i))===1||point.x>.519999)){
   inside.push(key)
   direction.add(sign)
  }
 }
 assert.deepEqual(direction,new Set([-1,1]))
 assert.ok(inside.length>150)
 for(const key of inside)assert.ok(edges.has(key),key)
 assert.equal(yawn(0),0)
 assert.equal(yawn(yawnPeak),1)
 assert.equal(yawn(yawnPeak-yawnPeriod),1)
 assert.equal(yawn(8),0)
 for(let n=0;n<yawnPeriod*60;n++){
  const t=n/60,amount=yawn(t)
  assert.ok(amount>=0&&amount<=1)
  assert.ok(Math.abs(amount-yawn(t+1/60))<.017)
 }
 // Check the entire lower jaw at the most open angle. The extra
 // throat excursion is smaller than the minimum clearance here.
 for(let i=0;i<position.count;i++){
  if(uv.getY(i)>0)continue
  const {x,y}=p(i),angle=-.16*T.MathUtils.smoothstep(x,.324,.382)
  assert.ok(.078+Math.sin(angle)*(x-.324)+Math.cos(angle)*(y-.078)>.009)
 }
})

test('palm contacts follow the animated wrists and soften when a foot rises',()=>{
 const patches=palmShadows([{o:salamander,model:'andrias'}])
 assert.equal(patches.length,4)
 const l=patches[0],r=patches[1]
 l.update();r.update()
 const x=l.x,opacity=l.opacity
 assert.ok(l.z<0&&r.z>0)
 const step=salamander.material.uniforms.feet.value[0]
 step.set(.013,.011,.001,0)
 l.update();r.update()
 close(l.x-x,.013)
 assert.ok(l.opacity<.5*opacity)
 assert.equal(r.opacity,opacity)
 step.set(0,0,0,0)
})
