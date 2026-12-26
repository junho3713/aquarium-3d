import test from 'node:test'
import assert from 'node:assert/strict'
import {statSync} from 'node:fs'
import {galleryPaint,galleryGate,galleryMask} from '../src/gallery-paint.js'

const penguins=1<<4,seals=1<<5,river=1<<7,cove=1<<8,grass=1<<11,brook=1<<12
const flush=()=>new Promise(resolve=>setImmediate(resolve))

test('tunnel needs no gallery JPEGs and direct links share the polar detail image',async()=>{
 const requests=[],uniforms={}
 const paint=galleryPaint(uniforms,{async loadAsync(url){requests.push(url);return {image:{url}}}})
 const texture=uniforms.iceFields.value
 assert.equal(galleryMask,penguins|seals|river|cove|grass|brook)
 assert.equal(paint.needs(1<<2),false)
 assert.equal(paint.load((1<<3)|(1<<9)),null)
 assert.equal(requests.length,0)
 assert.equal(texture.image,null)
 paint.warm(penguins)
 const first=paint.load(penguins)
 assert.equal(requests.length,2)
 assert.equal(paint.needs(penguins),true)
 await first
 assert.equal(uniforms.iceFields.value,texture)
 assert.equal(texture.image.url,'./assets/glacier-bay.jpg')
 assert.equal(texture.flipY,false)
 assert.equal(texture.anisotropy,4)
 assert.equal(texture.version,1)
 assert.equal(paint.needs(penguins),false)
 assert.equal(paint.needs(seals),true)
 await paint.load(seals|penguins)
 assert.equal(requests.length,3)
 assert.equal(paint.load(seals|penguins),null)
 paint.warm()
 await paint.load(galleryMask)
 assert.equal(paint.needs(galleryMask),false)
 assert.equal(requests.length,7)
 assert.equal(new Set(requests).size,7)
 for(const url of requests)assert.ok(statSync(new URL('../docs/'+url,import.meta.url)).size)
})

function setup(){
 const pending=[],actions=[],buttons={}
 const paint=galleryPaint({},{loadAsync(url){
  return new Promise((resolve,reject)=>pending.push({url,reject,finish:()=>resolve({image:{url}})}))
 }})
 const dialog={open:false,querySelector(id){return buttons[id]={}},
  showModal(){this.open=true},close(){this.open=false}}
 const gate=galleryGate(paint,dialog,home=>actions.push(home))
 return {pending,paint,gate,dialog,buttons,actions}
}

test('a failed warm-up can be retried in place without downloading its successful companion',async()=>{
 const {pending,paint,gate,dialog,buttons,actions}=setup()
 paint.warm(penguins)
 pending[0].reject(Error('offline'))
 pending[1].finish()
 await flush()
 assert.equal(gate.wait(penguins),true)
 assert.equal(gate.busy,true)
 pending[2].reject(Error('offline'))
 await flush()
 assert.equal(dialog.open,true)
 assert.equal(buttons['#paintRetry'].hidden,false)
 buttons['#paintRetry'].onclick()
 assert.equal(buttons['#paintRetry'].hidden,true)
 assert.equal(pending.length,4)
 assert.equal(pending[3].url,pending[0].url)
 pending[3].finish()
 await flush()
 assert.equal(dialog.open,false)
 assert.equal(gate.busy,false)
 assert.equal(gate.wait(penguins),false)
 assert.deepEqual(actions,[false])
})

test('a late result cannot resume a cancelled visit or replace a newer one',async()=>{
 const {pending,gate,dialog,buttons,actions}=setup()
 gate.wait(grass)
 buttons['#paintBack'].onclick()
 assert.deepEqual(actions,[true])
 gate.wait(brook)
 pending[0].finish()
 await flush()
 assert.equal(gate.busy,true)
 pending[1].reject(Error('offline'))
 await flush()
 assert.equal(dialog.open,true)
 dialog.oncancel({preventDefault(){}})
 assert.equal(gate.busy,false)
 assert.deepEqual(actions,[true,true])
})

test('retry exits immediately if a parallel preload has since succeeded',async()=>{
 const {pending,gate,dialog,paint,buttons,actions}=setup()
 gate.wait(cove)
 pending[0].reject(Error('offline'))
 await flush()
 const ready=paint.load(cove)
 pending[1].finish()
 await ready
 buttons['#paintRetry'].onclick()
 assert.equal(dialog.open,false)
 assert.equal(gate.busy,false)
 assert.deepEqual(actions,[false])
})
