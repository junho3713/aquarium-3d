import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {arrival,pending} from '../src/arrival.js'

test('the progress bar reaches 100 only after all scenes and the first frame',async()=>{
 const meter={max:100},status={},stages=[]
 const loading=arrival(meter,status,()=>stages.push([meter.value,status.textContent]))
 const main=readFileSync(new URL('../src/ocean.js',import.meta.url),'utf8')
 const rooms=readFileSync(new URL('../src/annex.js',import.meta.url),'utf8')
 function* gallery(){
  for(const [,name] of rooms.matchAll(/^ yield '(.+)'/gm))yield name
  return 7
 }
 const count=(main.match(/\bskin\(/g)||[]).length-1
 loading.files(count)
 for(const [,weight] of main.matchAll(/await welcome.stage\((\d+)/g))await loading.stage(Number(weight))
 for(let i=0;i<count;i++)loading.loaded()
 assert.equal(await loading.gallery(gallery()),7)
 assert.equal(status.textContent,'백악기 바다와 북극을 지나 연못으로 이어지는 길을 열고 있어요')
 assert.ok(stages.length>=10)
 for(const [i,[value]] of stages.entries()){
  assert.ok(value>(i?stages[i-1][0]:0)&&value<100)
 }
 assert.equal(meter.value,97)
 loading.finish()
 assert.equal(meter.value,100)
 loading.loaded() // Late completion of an abandoned first destination.
 assert.equal(meter.value,100)
})

test('preloaded resources exist, match the script version and use the loader request mode',()=>{
 const html=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8')
 const js=html.match(/<script src="([^"]+)"/)[1]
 assert.ok(html.includes('as="script" href="'+js+'"'))
 for(const [link,file] of html.matchAll(/<link rel="preload" as="image" href="([^"]+)"[^>]+>/g)){
  assert.ok(existsSync(new URL('../docs/'+file,import.meta.url)))
  assert.doesNotMatch(file,/\.png|observations/)
  if(file.includes('entrance')){
   const backgrounds=Array.from(html.matchAll(/url\('([^']*entrance\.webp[^']*)'\)/g),m=>m[1])
   assert.deepEqual(backgrounds,[file,file])
  }else assert.match(link,/crossorigin="anonymous"/)
 }
})

test('an early shader or texture failure is reported when the batch is joined',async()=>{
 const failure=Error('missing texture')
 const join=pending([Promise.reject(failure)])
 await new Promise(r=>setImmediate(r))
 await assert.rejects(join(),e=>e===failure)
 const done=pending([Promise.resolve(42),'ok'])
 assert.deepEqual(await done(),[42,'ok'])
})
