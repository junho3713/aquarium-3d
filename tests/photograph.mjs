import test from 'node:test'
import assert from 'node:assert/strict'
import {photograph} from '../src/album.js'

// A WebGL drawing buffer need not remain readable beyond the current task.
test('landscape and portrait photographs copy the current frame before returning',async()=>{
 for(const [width,height] of [[1800,900],[390,844],[148,82]]){
  const calls=[],encode=(callback,type)=>{calls.push(type);queueMicrotask(()=>callback(new Blob(['frame'],{type})))}
  const main={width,height,toBlob:encode}
  const small={getContext(){return {drawImage(...args){calls.push(args)}}},toBlob:encode}
  const previous=globalThis.document
  globalThis.document={createElement(tag){assert.equal(tag,'canvas');return small}}
  try{
   const snapshot=photograph(main,{title:'해달',view:{subject:'otter-close'}})
   const scale=Math.min(1,448/Math.max(width,height))
   assert.deepEqual(calls,[[main,0,0,Math.round(width*scale),Math.round(height*scale)],'image/jpeg','image/jpeg'])
   const p=await snapshot
   assert.equal(p.width,width)
   assert.equal(p.height,height)
   assert.equal(p.view.subject,'otter-close')
   assert.equal(p.image.type,'image/jpeg')
   assert.ok(p.thumb.size)
  }finally{
   if(previous)globalThis.document=previous
   else delete globalThis.document
  }
 }
})
