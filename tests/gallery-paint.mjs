import test from 'node:test'
import assert from 'node:assert/strict'
import {statSync} from 'node:fs'
import {galleryPaint,galleryGate,galleryMask,tunnel,abyss,skins} from '../src/gallery-paint.js'

const penguins=1<<4,seals=1<<5,river=1<<7,cove=1<<8,grass=1<<11,brook=1<<12
const flush=()=>new Promise(resolve=>setImmediate(resolve))

test('shared textures are prepared once on decode, including overlapping first visits',async()=>{
 const warmed=[]
 const paint=galleryPaint({},{
  async loadAsync(url){return {image:{url}}}
 },(tex,mask)=>warmed.push([tex.image.url,tex.version,mask]))
 paint.warm(penguins)
 await paint.load(penguins|seals)
 assert.equal(warmed.length,3)
 assert.deepEqual(warmed.filter(([url])=>url.endsWith('polar-detail.jpg')),
  [['./assets/polar-detail.jpg',1,penguins|seals|(1<<17)]])
})

test('tunnel needs no gallery JPEGs and direct links share the polar detail image',async()=>{
 const requests=[],uniforms={}
 const paint=galleryPaint(uniforms,{async loadAsync(url){requests.push(url);return {image:{url}}}})
 const texture=uniforms.iceFields.value
 assert.equal(galleryMask,penguins|seals|river|cove|grass|brook|(1<<13)|(1<<14)|(1<<16)|(1<<17)|(1<<19))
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
 assert.equal(requests.length,8)
 assert.equal(new Set(requests).size,8)
 for(const url of requests)assert.ok(statSync(new URL('../docs/'+url,import.meta.url)).size)
})

test('east coast links load the shared landscapes only once, including a first visit to the Arctic',async()=>{
 const urls=[],m={}
 const paint=galleryPaint(m,{async loadAsync(url){urls.push(url);return {image:{url}}}})
 paint.texture('./assets/abyss-materials.jpg',skins.habitat)
 await paint.load(1<<17)
 assert.ok(m.fjordSky.value.image&&m.plumage.value.image)
 assert.equal(m.iceFields.value.image,null)
 assert.equal(urls.length,3)
 await paint.load(1<<13)
 assert.ok(urls.includes('./assets/abyss-materials.jpg'))
 const count=urls.length
 for(const room of [14,16,5,17])await paint.load(1<<room)
 assert.equal(urls.length,count)
 assert.equal(new Set(urls).size,count)
})

test('all five east rooms share a single skin atlas without a tunnel request',async()=>{
 const images=[],uniforms={}
 const paint=galleryPaint(uniforms,{async loadAsync(url){images.push(url);return {image:{url}}}})
 await paint.load(tunnel|(1<<12)|(1<<5))
 const atlas=uniforms.eastDetail.value
 assert.equal(atlas.image,null)
 await Promise.all([17,14,16,13,19].map(room=>paint.load(1<<room)))
 assert.equal(atlas.image.url,'./assets/east-detail.jpg')
 assert.equal(images.filter(url=>url===atlas.image.url).length,1)
 assert.equal(atlas.flipY,false)
 for(const room of [13,14,16,17,19]){
  const m={}
  const cache=galleryPaint(m,{async loadAsync(url){return {image:{url}}}})
  await cache.load(1<<room)
  assert.equal(m.eastDetail.value.image.url,atlas.image.url)
 }
})

test('direct polar and deep links skip ocean atlases and reuse maps when switching rooms',async()=>{
 const urls=[],m={count:0,files(n){this.total=n},loaded(){this.count++}}
 const paint=galleryPaint({},{async loadAsync(url){urls.push(url);return {image:{url}}}})
 for(const [file,mask] of Object.entries(skins))paint.texture(file+'.png',mask)
 const shark=paint.texture('shark.png',tunnel)
 paint.warm(penguins,m)
 await paint.load(penguins)
 assert.equal(m.total,2)
 assert.equal(m.count,2)
 assert.equal(urls.length,2)
 assert.equal(shark.version,0)
 await paint.load(abyss)
 assert.deepEqual(urls.slice(2),['habitat.webp'])
 await paint.load((1<<2)|(1<<3))
 assert.equal(shark.version,0)
 assert.deepEqual(urls.slice(3).sort(),['clown.webp','reef.webp','sand.webp','turtle.webp'])
 await paint.load(tunnel)
 assert.equal(shark.version,1)
 assert.equal(new Set(urls).size,urls.length)
 assert.equal(paint.needs(abyss|tunnel|penguins),false)
})

test('a failed WebP falls back to the same texture and a retry never repeats a completed upload',async()=>{
 const urls=[]
 const paint=galleryPaint({},{async loadAsync(url){
  urls.push(url)
  if(url.endsWith('.webp'))throw Error('unsupported')
  return {image:{url}}
 }})
 const texture=paint.texture('./reef.png',tunnel)
 let attempts=0
 paint.register(tunnel,()=>{if(!attempts++)throw Error('program unavailable')})
 await assert.rejects(paint.load(tunnel),/program unavailable/)
 await paint.load(tunnel)
 assert.equal(attempts,2)
 assert.equal(texture.version,1)
 assert.equal(texture.image.url,'./reef.png')
 assert.deepEqual(urls,['./reef.webp','./reef.png'])
})

test('a program registered after textures starts exactly once and keeps the gate closed until ready',async()=>{
 const {paint,pending,gate,actions}=setup()
 const first=paint.load(penguins)
 pending.forEach(req=>req.finish())
 await first
 assert.equal(gate.wait(penguins),false)
 let count=0,release
 paint.register(penguins,()=>new Promise(resolve=>{count++;release=resolve}))
 paint.warm(penguins)
 assert.ok(gate.wait(penguins))
 assert.equal(count,1)
 assert.ok(gate.busy)
 assert.deepEqual(actions,[])
 release()
 await flush()
 assert.ok(!gate.busy)
 assert.deepEqual(actions,[false])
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
