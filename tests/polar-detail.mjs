import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {buildPenguins} from '../src/penguins.js'

const V=(...args)=>new T.Vector3(...args)
const group=new T.Group(),motion=[],residents=[]
function grid(n,m,fn){
 const g=new T.PlaneGeometry(1,1,n,m)
 for(let y=0;y<=m;y++)for(let x=0;x<=n;x++){
  g.attributes.position.setXYZ(y*(n+1)+x,...fn(x/n,y/m))
 }
 g.computeVertexNormals()
 return g
}
const material=(body,pose,opts,uniforms={},decl='',vertex='')=>new T.ShaderMaterial({
 vertexShader:vertex+pose,fragmentShader:decl+body,uniforms,side:T.DoubleSide,...opts
})
const mesh=(geo,mat)=>{const o=new T.Mesh(geo,mat);group.add(o);return o}
const k=kit({mesh,material,grid},null,3691)
buildPenguins({k,material,group,motion,residents})
const update=t=>motion.forEach(f=>f(t))
update(0)
const birds=new Map(residents.map(({model,o})=>[model,o]))

test('one indexed skin per species and life stage, shared across the colony',()=>{
 assert.equal(birds.size,4)
 const poses=new Set()
 for(const {o,model} of residents){
  assert.equal(o.geometry,birds.get(model).geometry)
  const {uniforms,vertexShader,fragmentShader}=o.material
  assert.ok(!poses.has(uniforms.birdPose.value))
  poses.add(uniforms.birdPose.value)
  assert.match(vertexShader,/U.y=smoothstep\(.994/)
  assert.doesNotMatch(fragmentShader,/BIRD_KIND/)
 }
 for(const [name,o] of birds){
  const g=o.geometry
  assert.ok(g.index.count/3<=(name==='king-chick'?14000:8600))
  for(const attr of Object.values(g.attributes))assert.ok(attr.array.every(Number.isFinite))
  const {normal,uv,position}=g.attributes
  const bounds=new Map(),cheek=new T.Box3()
  for(let i=0;i<normal.count;i++){
   assert.ok(V().fromBufferAttribute(normal,i).length()>.99)
   const part=uv.getX(i)
   if(!bounds.has(part))bounds.set(part,new T.Box3())
   const point=V().fromBufferAttribute(position,i)
   bounds.get(part).expandByPoint(point)
   if(part===1&&point.y>.85&&point.y<.925)cheek.expandByPoint(point)
  }
  assert.equal(bounds.size,6)
  const body=bounds.get(1),bill=bounds.get(2),feet=bounds.get(5)
  assert.ok(body.max.y>=.999&&body.max.y<=1.01)
  assert.ok(bill.min.x<cheek.max.x&&bill.max.x>cheek.max.x+.037)
  assert.ok(feet.max.y>body.min.y+.07&&Math.abs(feet.min.y)<.001)
 }
})

// Reproduce just the cheek and lens articulation. Raycast the skin behind
// each pupil and iris, then through the sunk edge around each orbit.
function cheek(o,swim,pitch,preen,look){
 const g=o.geometry.clone(),{position:p,uv,tint}=g.attributes
 const bird=new T.Mesh(g,o.material)
 const kind=o.material.uniforms.bodyPose.value.w
 const pivot=V(.064,kind===3?.9:.889,0)
 const shift=V(-.064*swim+.018*preen,.022*swim-.063*preen,.021*preen+.028*look)
 const nod=V(0,0,1),yaw=V(0,-1,0)
 const samples=[],tip=new T.Box3()
 const ease=(a,b,x)=>T.MathUtils.smoothstep(x,a,b)
 for(let i=0;i<p.count;i++){
  const id=uv.getX(i),a=V().fromBufferAttribute(p,i),h=a.y
  if(id>3)continue
  const skull=id===1?ease(.552,.834,h):1
  if(id===1){
   const neck=ease(.521,.83,h)
   a.x=T.MathUtils.lerp(a.x,.064*skull+(a.x-uv.getY(i))*(.774+.226*neck),swim)
   a.z*=1-.099*swim*(1-neck)
  }else{
   a.sub(pivot).applyAxisAngle(nod,pitch).add(pivot)
   if(id===3){
    const side=Math.sign(a.z),r=tint.getZ(i)
    if(r<.6||r>1.34)samples.push([i,side,r])
    const seat=.0049*ease(.49,1.12,-pitch)+.00184*ease(.01,.222,pitch)
      +swim*(kind===1?.00211:kind===2?-.00262:-.00094)
    a.z+=side*(kind>2.5?-.0028*ease(.18,.49,Math.abs(pitch)):seat)
   }
  }
  a.sub(pivot).applyAxisAngle(yaw,look*skull).add(pivot).addScaledVector(shift,skull)
  if(id===2&&tint.getX(i)>.999)tip.expandByPoint(a)
  p.setXYZ(i,...a)
 }
 g.computeBoundingSphere()
 assert.ok(samples.length>=120)
 for(const [i,side,r] of samples){
  const out=V(.494,.13,.86*side).normalize().applyAxisAngle(nod,pitch).applyAxisAngle(yaw,look)
  const origin=V().fromBufferAttribute(p,i).addScaledVector(out,.21)
  const ray=new T.Raycaster(origin,out.negate())
  const skin=ray.intersectObject(bird,false).find(h=>uv.getX(h.face.a)===1)
  const gap=skin.distance-.21
  assert.ok(r>1.34?gap<0:gap>0,`eye seat ${kind}, pitch ${pitch}, at r=${r}, gap=${gap}`)
 }
 if(swim){
  assert.ok(tip.min.y>1.09&&tip.max.y<1.16)
  assert.ok(Math.abs(tip.max.x)<.039,'bill follows the extended spine')
 }
}

test('pupils stay exposed and orbital rims stay embedded during preening and swimming',()=>{
 for(const [name,o] of birds){
  cheek(o,0,0,0,0)
  cheek(o,0,name==='king-chick'?-.91:-1.18,1,1.34)
  if(name!=='king-chick')cheek(o,1,1.572,0,0)
 }
})

test('a planted heel and all three toes touch the same ledge as the bird leans and strides',()=>{
 let steps=0
 for(let i=0;i<81;i++){
  update(i*.15)
  for(const {o} of residents){
   const step=o.material.uniforms.birdPose.value.w
   if(o.material.uniforms.birdPose.value.x>0||o.position.y<2.4)continue
   o.updateMatrix()
   const m=o.matrix.elements,size=o.scale.x
   const {position:p,uv}=o.geometry.attributes
   const level=o.position.y-.46*size-.017*Math.abs(step)
   let points=0
   for(let j=0;j<p.count;j++){
    if(uv.getX(j)!==5||p.getY(j)>.001)continue
    const a=V().fromBufferAttribute(p,j),stride=step*Math.sign(a.z)
    if(stride>0)continue
    assert.equal(uv.getY(j),1)
    a.y-=.46;a.x+=stride*.05
    const slope=m[1]*a.x+(m[5]-size)*a.y+m[9]*a.z
    a.y-= (slope+.017*Math.abs(stride))/m[5]
    const height=a.applyMatrix4(o.matrix).y
    assert.ok(Math.abs(height-level)<.001)
    points++
   }
   assert.ok(points>=4)
   if(Math.abs(step)>.7)steps++
  }
 }
 assert.ok(steps>10)
})
