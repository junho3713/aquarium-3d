// Keep the originals out of album reads. Each write commits both stores together.
const both=['photos','images']

function transact(names,mode,work){
 return new Promise((resolve,reject)=>{
  if(!globalThis.indexedDB)throw new DOMException('IndexedDB is unavailable','NotSupportedError')
  const open=indexedDB.open('aquarium-3d.photos',1)
  let blocked=false
  open.onblocked=()=>{
   // A blocked request can succeed later, long after the caller used its fallback.
   blocked=true
   reject(new DOMException('Album upgrade is blocked by another tab','InvalidStateError'))
  }
  open.onerror=()=>reject(open.error)
  open.onupgradeneeded=()=>{
   if(blocked)return open.transaction.abort()
   open.result.createObjectStore('photos',{keyPath:'id',autoIncrement:true})
   open.result.createObjectStore('images')
  }
  open.onsuccess=()=>{
   const db=open.result
   let tx
   function fail(error){
    reject(error)
    tx?.abort()
   }
   try{
    if(blocked)return
    tx=db.transaction(names,mode)
    tx.onabort=()=>reject(tx.error??new DOMException('Album transaction aborted','AbortError'))
    const request=work(tx,fail)
    // Even a successful add request can be rolled back at commit (e.g. quota).
    tx.oncomplete=()=>resolve(request?.result)
   }catch(error){fail(error)}
   finally{db.close()} // Pending transactions finish before the connection closes.
  }
 })
}

export function photoStore(){
 return {
  async add({image,thumb,created,title,zone,width,height,view}){
   if(!(image instanceof Blob&&image.size&&thumb instanceof Blob&&thumb.size))
    throw new TypeError('Photo and thumbnail must be nonempty Blobs')
   return transact(both,'readwrite',(tx,fail)=>{
    const images=tx.objectStore('images')
    const request=tx.objectStore('photos').add({thumb,created,title,zone,width,height,view})
    request.onsuccess=()=>{
     try{images.add(image,request.result)}catch(error){fail(error)}
    }
    return request
   })
  },
  async list(){
   const photos=await transact(['photos'],'readonly',tx=>tx.objectStore('photos').getAll())
   return photos.sort((a,b)=>b.created-a.created||b.id-a.id)
  },
  image(id){
   return transact(['images'],'readonly',tx=>tx.objectStore('images').get(id))
  },
  remove(id){
   return transact(both,'readwrite',tx=>{
    for(const name of both)tx.objectStore(name).delete(id)
   })
  }
 }
}
