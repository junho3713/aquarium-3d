import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {PerspectiveCamera} from 'three'
import {waterQuality} from '../src/window-light.js'
import {renderRatio,loadGraphics} from '../src/graphics.js'
import {macroFocus} from '../src/macro-focus.js'

const code=readFileSync(new URL('../src/ocean.js',import.meta.url),'utf8')
const between=(a,b)=>code.slice(code.indexOf(a),code.indexOf(b,code.indexOf(a)))

test('adaptive buffer changes leave the pinch zoom and camera alone on a phone',()=>{
 const levels=[],waterPass={},bubbleScale={},waterGrids={full:1,medium:2,low:3}
 const renderer={setDrawingBufferSize(w,h,ratio){
  assert.equal(w,390)
  assert.equal(h,844)
  levels.push(ratio/3)
 }}
 // Only the buffer and the light grid are allowed to change. Neither the
 // projection nor a particular gallery's zoom rules are in this context.
 const sample=runInNewContext([
  between('function resizeBuffer()', "addEventListener('resize',resize)"),
  between('let frames=0,measure=',"document.addEventListener('visibilitychange'"),
  'sampleLoad'
 ].join('\n'),{waterPass,waterGrids,waterQuality,bubbleScale,renderer,renderRatio,graphics:loadGraphics({}),
  innerWidth:390,innerHeight:844,devicePixelRatio:3,min:Math.min,max:Math.max,
  clamp:(lo,hi,x)=>Math.min(hi,Math.max(lo,x)),resize:()=>assert.fail('zoom reset')})
 for(let i=0;i<120;i++)sample(.04)
 assert.deepEqual(levels.map(x=>Math.round(100*x)),[81,66,55])
 assert.equal(waterPass.geometry,waterGrids.low)
 assert.ok(Math.abs(bubbleScale.value-.55*3*844/900)<1e-7)
 for(let i=0;i<7000;i++)sample(.016)
 assert.equal(levels.at(-1),1)
 assert.equal(waterPass.geometry,waterGrids.full)
})

test('moving below 1.6 megapixels under load never adds MSAA to a macro camera',()=>{
 const optics=macroFocus(),scene={},camera=new PerspectiveCamera(),canvas={}
 let target=null
 const samples=[]
 const renderer={domElement:canvas,getRenderTarget:()=>target,setRenderTarget:next=>{target=next},
  render(world){if(world===scene)samples.push(target.samples)}}
 for(const [w,h,full] of [[948,2050,false],[767,1661,false],[643,1392,false],[960,540,true],[960,540,false]]){
  canvas.width=w;canvas.height=h
  optics.render(renderer,scene,camera,1,.02,full)
  assert.equal(target,null)
 }
 assert.deepEqual(samples,[0,0,0,2,0])
 optics.release()
})
