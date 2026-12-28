import test from 'node:test'
import assert from 'node:assert/strict'
import {Camera,Mesh,ShaderMaterial,BoxGeometry,Vector2,Vector3} from 'three'
import {loadGraphics,saveGraphics,renderRatio} from '../src/graphics.js'
import {windowLight,waterQuality} from '../src/window-light.js'

const values=new Map()
const browser={localStorage:{getItem:key=>values.get(key),setItem:(key,id)=>values.set(key,id)}}
const [low,standard,high]=['low','standard','high'].map(id=>saveGraphics(id,browser))

test('the profile persists across visits and tolerates invalid or blocked storage',()=>{
 values.clear()
 assert.equal(loadGraphics(browser).id,'standard')
 for(const id of ['low','high','standard']){
  saveGraphics(id,browser)
  assert.equal(loadGraphics(browser).id,id)
 }
 values.set('aquarium.graphics','__proto__')
 assert.equal(loadGraphics(browser),standard)
 const locked={get localStorage(){throw Error('blocked')}}
 assert.equal(loadGraphics(locked),standard)
 assert.equal(saveGraphics('low',locked),low)
 assert.equal(saveGraphics('bad',browser),standard)
})

test('standard retains the previous buffer budget while low and high scale around it',()=>{
 for(const [w,h,dpr] of [[320,568,2],[390,844,3],[1366,768,1],[1920,1080,1.25],[3840,2160,2]]){
  const ratio=g=>renderRatio(g,w,h,dpr)
  assert.equal(ratio(standard),Math.min(dpr,Math.sqrt(3000000/(w*h))))
  assert.ok(ratio(low)<ratio(standard)&&ratio(high)>ratio(standard))
  for(const g of [low,standard,high])assert.ok(ratio(g)**2*w*h<=g.pixels+.01)
 }
 assert.equal(waterQuality(1,1400,low.id),'low')
 assert.equal(waterQuality(1,800,standard.id),'medium')
 assert.equal(waterQuality(1,800,high.id),'full')
 assert.equal(waterQuality(.55,800,high.id),'low')
 assert.ok(!low.focus&&standard.focus&&high.focus)
 assert.ok(low.caustics<standard.caustics&&standard.caustics<high.caustics)
})

test('switching shadow budgets clears stale silhouettes without moving the source',()=>{
 const light=windowLight(),animal=new Mesh(new BoxGeometry(),new ShaderMaterial())
 light.add(animal)
 animal.position.set(1,2,3)
 const sizes=[],eye=new Vector3(),mood=new Vector2()
 let target=null
 const renderer={getRenderTarget:()=>target,setRenderTarget:t=>{target=t},render(scene,camera){
  assert.ok(camera instanceof Camera)
  sizes.push(target.width)
  assert.ok(scene.children[0].matrix.equals(animal.matrix))
 }}
 const texture=light.uniforms.silhouettes.value
 for(const g of [standard,low,high,standard]){
  light.render(renderer,eye,mood,g.shadows)
  assert.equal(light.uniforms.lightPatch.value.z,g===low?0:1)
  assert.equal(light.uniforms.silhouettes.value,texture)
  assert.equal(target,null)
  assert.deepEqual(animal.position.toArray(),[1,2,3])
 }
 assert.deepEqual(sizes,[512,768,512])
})
