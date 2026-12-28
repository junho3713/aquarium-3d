import test from 'node:test'
import assert from 'node:assert/strict'
import {Camera,Mesh,ShaderMaterial,BoxGeometry,Vector2,Vector3} from 'three'
import {loadGraphics,saveGraphics,renderRatio,graphicsTrial} from '../src/graphics.js'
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

test('first visit and invalid data request calibration, explicit standard is a saved choice',()=>{
 const storage={localStorage:{getItem:()=>null}}
 assert.equal(loadGraphics(storage,null),null)
 storage.localStorage.getItem=()=>'auto'
 assert.equal(loadGraphics(storage,null),null)
 storage.localStorage.getItem=()=>'standard'
 assert.equal(loadGraphics(storage,null),standard)
 const denied={get localStorage(){throw Error('blocked')}}
 assert.equal(loadGraphics(denied,null),null)
})

const fast={hardwareConcurrency:12,deviceMemory:8}
function sample(trial,interval){
 for(let i=0;i<600;i++){
  const result=trial.sample(interval(trial.mode,i))
  if(result)return result
 }
 assert.fail('trial did not complete')
}

test('a weak machine starts at low, missing CPU or memory hints are not a sign of failure',()=>{
 for(const hw of [{hardwareConcurrency:2},{deviceMemory:2},{deviceMemory:4,hardwareConcurrency:4}]){
  const trial=graphicsTrial(hw)
  assert.equal(trial.mode,low)
  assert.equal(trial.sample(.02),low)
 }
 assert.equal(sample(graphicsTrial(),()=>1/60),standard)
 assert.equal(sample(graphicsTrial(),()=>1/30),low)
 assert.equal(sample(graphicsTrial({hardwareConcurrency:8}),()=>1/60),high)
})

test('a strong CPU needs sustained smooth frames at both graphics budgets',()=>{
 const trial=graphicsTrial(fast)
 assert.equal(trial.mode,standard)
 for(let i=0;i<90;i++)assert.equal(trial.sample(1/60),null)
 assert.equal(trial.mode,standard)
 assert.equal(sample(trial,mode=>mode===high?1/35:1/60),standard)
 assert.equal(sample(graphicsTrial(fast),()=>1/60),high)
 assert.equal(sample(graphicsTrial(fast),()=>1/50),standard)
 assert.equal(sample(graphicsTrial(fast),(_,i)=>i%3===1?1/30:1/60),low)
 const slow=graphicsTrial(fast)
 for(let i=0;i<11;i++)assert.equal(slow.sample(.05),null)
 assert.equal(slow.sample(.05),low)
})

test('one long upload per pass does not demote an otherwise smooth scene',()=>{
 const trial=graphicsTrial(fast),seen=new Set()
 for(const dt of [NaN,0,-1,Infinity])assert.equal(trial.sample(dt),null)
 assert.equal(sample(trial,mode=>{
  if(seen.has(mode))return 1/60
  seen.add(mode)
  return .7
 }),high)
 assert.equal(seen.size,2)
})
