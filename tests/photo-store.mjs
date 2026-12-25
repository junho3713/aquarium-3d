import test from 'node:test'
import assert from 'node:assert/strict'
import {photoStore} from '../src/photo-store.js'

const photo=created=>({
 image:new Blob(['original '+created],{type:'image/jpeg'}),thumb:new Blob(['thumb '+created]),
 created,title:'해달 만',zone:'해안 통로',width:1024,height:768,view:{wing:{x:-18.4,d:32},pitch:-.27}
})

// Node has no IndexedDB. Exercise the request/commit boundary with isolated
// writes and controlled failures, including a late success after onblocked.
function install(t){
 const saved=Object.getOwnPropertyDescriptor(globalThis,'indexedDB')
 t.after(()=>{
  if(saved)Object.defineProperty(globalThis,'indexedDB',saved)
  else delete globalThis.indexedDB
 })
 const stores={},api={reads:[],open(){
  const request={result:db}
  queueMicrotask(()=>{
   if(api.blocked)request.onblocked()
   if(!stores.photos)request.onupgradeneeded()
   request.onsuccess()
  })
  return request
 }}
 const db={
  close(){},
  createObjectStore(name,options){stores[name]={rows:new Map(),next:1,...options}},
  transaction(names,mode){
   const copy=structuredClone(stores),queue=[]
   const tx={
    abort(){tx.aborted=true},
    objectStore(name){
     assert.ok(names.includes(name))
     const store=copy[name]
     return {
      add(value,id){
       assert.equal(mode,'readwrite')
       if(api.failImage&&name==='images')throw new DOMException('image write','DataCloneError')
       const row=structuredClone(value)
       if(store.autoIncrement)row[store.keyPath]=id=store.next++
       store.rows.set(id,row)
       const request={result:id}
       queue.push(request)
       return request
      },
      getAll(){api.reads.push(name);return {result:[...store.rows.values()]}},
      get(id){return {result:store.rows.get(id)}},
      delete(id){store.rows.delete(id)}
     }
    }
   }
   queueMicrotask(()=>{
    for(const req of queue)if(!tx.aborted)req.onsuccess?.()
    if(tx.aborted||api.commitError){
     tx.error=api.commitError
     tx.onabort()
    }else{
     if(mode==='readwrite')Object.assign(stores,copy)
     tx.oncomplete()
    }
   })
   return tx
  }
 }
 Object.defineProperty(globalThis,'indexedDB',{value:api,configurable:true})
 return api
}

test('album reads only thumbnails and metadata, in capture order with stable ties',async t=>{
 const api=install(t),store=photoStore(),record=photo(30)
 const a=await store.add(record),b=await store.add(photo(10)),c=await store.add(photo(30))
 record.view.wing.x=99
 const reopened=photoStore(),rows=await reopened.list()
 assert.deepEqual(api.reads,['photos'])
 assert.deepEqual(rows.map(p=>p.id),[c,a,b])
 assert.equal(typeof a,'number')
 const {thumb,...meta}=rows[1],{image,thumb:small,...expected}=photo(30)
 assert.deepEqual(meta,{...expected,id:a})
 assert.equal(await thumb.text(),await small.text())
 assert.equal(await (await reopened.image(a)).text(),await image.text())
 assert.equal(await reopened.remove(a),undefined)
 await reopened.remove(a)
 assert.equal(await store.image(a),undefined)
 assert.deepEqual((await store.list()).map(p=>p.id),[c,b])
})

test('quota failures reject even after successful requests, preserving both halves of earlier photos',async t=>{
 const api=install(t),store=photoStore(),id=await store.add(photo(1))
 api.commitError=new DOMException('full','QuotaExceededError')
 await assert.rejects(store.add(photo(2)),api.commitError)
 await assert.rejects(store.remove(id),api.commitError)
 api.commitError=null
 api.failImage=true
 await assert.rejects(store.add(photo(3)),{name:'DataCloneError'})
 assert.deepEqual((await store.list()).map(p=>p.id),[id])
 assert.equal(await (await store.image(id)).text(),'original 1')
})

test('a blocked open cannot silently replay a capture after fallback',async t=>{
 const api=install(t),store=photoStore()
 await store.list()
 api.blocked=true
 await assert.rejects(store.add(photo(7)),{name:'InvalidStateError'})
 api.blocked=false
 assert.deepEqual(await store.list(),[])
})

test('empty captures and disabled storage reject without breaking initialization',async t=>{
 install(t)
 delete globalThis.indexedDB
 const store=photoStore()
 await assert.rejects(store.add({...photo(4),image:new Blob()}),TypeError)
 await assert.rejects(store.list(),{name:'NotSupportedError'})
 Object.defineProperty(globalThis,'indexedDB',{configurable:true,get(){throw new DOMException('denied','SecurityError')}})
 await assert.rejects(store.add(photo(5)),{name:'SecurityError'})
})
