import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {bed,colony,feeding,foragePeriod,grip,strideAt} from '../src/crab-rig.js'
import {foraging} from '../src/crab-foraging.js'

const V=(...p)=>new T.Vector3(...p)
function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m)
 for(let i=0;i<g.attributes.position.count;i++)
  g.attributes.position.setXYZ(i,...point((i%(n+1))/n,Math.floor(i/(n+1))/m))
 g.computeVertexNormals()
 return g
}
function scene(){
 const group=new T.Group()
 const mesh=(g,m)=>{const o=new T.Mesh(g,m);group.add(o);return o}
 const material=(fragmentShader,vertexShader,opts={},uniforms={})=>
  new T.ShaderMaterial({fragmentShader,vertexShader,uniforms,...opts})
 const k=kit({grid,mesh,material},null,8261)
 const arm=feeding(),o=new T.Mesh()
 const [x,d,scale,yaw]=colony[0]
 o.scale.setScalar(scale)
 o.rotation.y=yaw
 const crab={o,length:3.32*scale,model:'spider-crab'}
 const shift=t=>strideAt(t,0)
 const update=foraging(k,material,crab,arm,0,shift)
 for(const i of [1,2])foraging(k,material,crab,arm,i)(3)
 const food=group.getObjectByName('Clam meat'),sand=group.getObjectByName('Foraging sediment')
 function sample(t){
  arm.pose(t,0)
  o.position.set(x+Math.cos(yaw)*shift(t),bed,-d-Math.sin(yaw)*shift(t))
  o.updateMatrix()
  update(t)
  food.updateMatrix()
  return food.position.clone().applyMatrix4(o.matrix.clone().invert())
 }
 return {group,food,sand,arm,sample}
}

test('the front adult alone stirs grains and lifts an opaque scrap',()=>{
 const {group,food,sand,sample}=scene()
 assert.equal(group.children.length,2)
 assert.ok(!food.visible&&!sand.visible)
 assert.ok(!food.material.transparent&&sand.material.transparent)
 assert.ok(!sand.material.depthWrite&&sand.material.forceSinglePass)
 assert.ok(food.geometry.index.count/3+ sand.geometry.index.count/3<1600)
 for(const o of group.children){
  for(const attr of Object.values(o.geometry.attributes))assert.ok(attr.array.every(Number.isFinite))
 }
 sample(1.18)
 // The mantle emerges through the sand, hidden when its draw is enabled.
 const p=food.geometry.attributes.position
 for(let i=0;i<p.count;i++)assert.ok(V().fromBufferAttribute(p,i).applyMatrix4(food.matrix).y<bed-.005)
 sample(2.5)
 assert.ok(sand.visible&&food.visible)
 sample(4)
 assert.ok(!sand.visible&&food.visible)
 sample(9)
 assert.ok(!sand.visible&&!food.visible)
})

test('the disturbance stays put in the sand while the crab sidesteps',()=>{
 const {food,sand,sample}=scene()
 for(let i=0;i<12;i++){
  const start=i*foragePeriod
  sample(start+1.81)
  const patch=sand.position.clone()
  assert.ok(Math.abs(patch.y-bed)<1e-9)
  assert.ok(patch.distanceTo(food.position)<.037)
  assert.ok(patch.x>15.55&&patch.x<16.1&&patch.z> -12.751&&patch.z< -12.48)
  for(let t=1.36;t<=3.46;t+=.035){
   sample(start+t)
   assert.ok(sand.visible)
   assert.ok(sand.position.distanceTo(patch)<1e-8)
  }
 }
})

test('the mantle follows both hinged fingers, then transfers to the mouth',()=>{
 const {arm,food,sample}=scene()
 for(const lap of [0,3,32]){
  const start=lap*foragePeriod
  let previous,lowest=Infinity
  for(let tick=142;tick<=844;tick++){
   const t=tick/100,p=sample(start+t)
   assert.ok(food.visible&&food.scale.x>0)
   if(previous)assert.ok(previous.distanceTo(p)<.006)
   previous=p
   if(t<2)lowest=Math.min(lowest,food.position.y)
   if(t>=2.1&&t<7.24){
    const a=V(.005,grip,0).applyMatrix4(arm.matrix[2])
    const b=V(-.005,grip-.002,0).applyMatrix4(arm.matrix[3])
    // The grapple is seated behind the hook even at full lift, with
    // room for the same 9 mm vertical sway as the rendered fingertips.
    assert.ok(p.distanceTo(a)<.037&&p.distanceTo(b)<.037)
    assert.ok(food.position.y>=bed+.04)
   }
   if(t>=7.41)assert.ok(p.distanceTo(V(-.047,.749,-.311))<.084)
  }
  assert.ok(lowest<bed)
  assert.ok(food.scale.length()<.002)
  sample(start+8.46)
  assert.ok(!food.visible)
 }
})

test('entering the tank midway through a feeding cycle reproduces the exact pose',()=>{
 const a=scene(),b=scene()
 const time=foragePeriod*9+2.31
 for(let t=0;t<time;t+=.097)a.sample(t)
 a.sample(time)
 b.sample(time)
 assert.deepEqual(a.food.matrix.elements,b.food.matrix.elements)
 assert.deepEqual(a.sand.position,b.sand.position)
 assert.equal(a.sand.material.uniforms.age.value,b.sand.material.uniforms.age.value)
})
