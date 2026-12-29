import {Texture} from 'three'
import {roomQueue} from './walk-ahead.js'

// The annex and the tunnel share the glass, fish and rock materials.
// Each gallery requests the maps it can see, including adjacent rooms.
// A sightline through a door may include more than one room.
const polar=1<<4,arctic=1<<5,fjord=1<<17
const images=[
 ['iceFields','glacier-bay',polar],
 ['fjordSky','fjord',arctic|fjord],
 ['plumage','polar-detail',polar|arctic|fjord],
 ['forestSky','floodplain',(1<<7)|(1<<13)],
 ['coveSky','cypress-cove',1<<8],
 ['meadowBay','seagrass-bay',1<<11],
 ['cedarShade','cedar-ravine',(1<<12)|(1<<19)],
 ['eastDetail','east-detail',(1<<13)|(1<<14)|(1<<16)|(1<<17)|(1<<19)]
]
export const galleryMask=images.reduce((all,[,,mask])=>all|mask,0)

export const tunnel=1<<1,abyss=1<<6
const reef=1<<2,kelp=1<<3
// A material may also be used in a second tank, e.g. the green turtle
// and the silver shoal in the kelp forest. All 16 maps serve the tunnel.
export const skins={
 reef:tunnel|reef|kelp,clown:tunnel|reef,turtle:tunnel|kelp|(1<<14),
 blacktip:tunnel|(1<<14),mosasaur:tunnel|(1<<16),
 habitat:tunnel|reef|kelp|arctic|abyss|(1<<7)|(1<<8)|(1<<13)|(1<<14)|(1<<16),
 sand:tunnel|reef|kelp|(1<<10)|(1<<11),
 rock:tunnel|(1<<10)|(1<<11)|(1<<12)
}

const preload=0,sideWindow=1,visit=2
export function galleryPaint(uniforms,loader,prepareTexture){
 const entries=[]
 let missing=0
 function register(mask,start){
  const entry={mask,start,request:null,done:false,priority:preload,upload:null}
  entries.push(entry)
  missing|=mask
  return entry
 }
 function texture(url,mask){
  // Bind once. When a fallback or retry succeeds all materials still
  // reference this texture, including the shared picking shaders.
  const tex=new Texture()
  tex.flipY=false
  tex.anisotropy=4
  const entry=register(mask,async()=>{
   const preferred=url.replace(/\.png$/,'.webp')
   let original
   try{original=await loader.loadAsync(preferred)}
   catch(error){
    if(preferred===url)throw error
    original=await loader.loadAsync(url)
   }
   tex.image=original.image??original
   tex.needsUpdate=true
   // Decoded pixels alone aren't ready to draw. Exposing the window
   // before its uploads finish would make Three bind them all at once.
   entry.upload=prepareTexture?.(tex,mask)
   if(entry.priority>preload)entry.upload?.promote?.(entry.priority===visit)
   try{await entry.upload}
   finally{entry.upload=null}
  })
  return tex
 }
 for(const [name,file,mask] of images)uniforms[name]={value:texture('./assets/'+file+'.jpg',mask)}
 async function start(e){return e.start()}
 function request(e,priority){
  // A direct visit can overtake a preview before or after decoding.
  if(priority>e.priority){
   e.priority=priority
   e.upload?.promote?.(priority===visit)
  }
  if(!e.request){
   e.request=start(e).then(()=>{
    e.done=true
    missing=0
    for(const other of entries)if(!other.done)missing|=other.mask
   }).catch(error=>{
    e.request=null
    e.priority=preload
    throw error
   })
  }
  return e.request
 }
 function load(mask,meter,priority=visit){
  if(!(mask&missing)){
   if(meter){meter.files(1);meter.loaded()}
   return null
  }
  const todo=entries.filter(e=>!e.done&&(e.mask&mask))
  meter?.files(todo.length)
  return Promise.all(todo.map(e=>{
   const task=request(e,priority)
   return meter?task.then(()=>meter.loaded()):task
  }))
 }
 return {
  texture,register,load,
  warm(mask=galleryMask,meter){load(mask,meter,preload)?.catch(()=>{})},
  needs(mask){return !!(missing&mask)}
 }
}

// A side window entering the lens must never freeze the active camera.
// Request a single missing room per idle callback, hide only that exhibit
// until ready, then repaint even if the visitor has paused playback.
export function backgroundRooms(paint,schedule,refresh){
 const enqueue=roomQueue(bit=>{
  const task=paint.load(bit,undefined,sideWindow)
  // Explicit visits still use the normal retry UI after a failure.
  if(task)task.then(refresh,()=>{})
  else refresh()
 },schedule)
 return function pending(mask){
  let missing=0
  for(let bits=mask;bits;bits&=bits-1){
   const bit=bits&-bits
   if(!paint.needs(bit))continue
   missing|=bit
  }
  enqueue(missing)
  return missing
 }
}

// During a fast shortcut, hold the last good frame until all visible
// backgrounds are ready. Never let an abandoned request change the view.
export function galleryGate(paint,dialog,resume){
 const back=dialog.querySelector('#paintBack'),retry=dialog.querySelector('#paintRetry')
 const label=dialog.querySelector('#roomMessage')
 let active=null,timer
 function close(home){
  active=null
  clearTimeout(timer)
  if(dialog.open)dialog.close()
  resume(home)
 }
 function show(){
  if(!dialog.open)dialog.showModal()
 }
 function wait(mask,opening=false){
  const task=paint.load(mask)
  if(!task){
   if(active)close(false)
   return false
  }
  clearTimeout(timer)
  active=task
  retry.hidden=true
  label.textContent='전시관을 준비하고 있어요.'
  // On a direct link the first-frame progress screen is still visible.
  if(!opening)timer=setTimeout(show,185)
  task.then(()=>{
   if(task===active)close(false)
  },()=>{
   if(task!==active)return
   clearTimeout(timer)
   label.textContent='전시관을 불러오지 못했어요.'
   retry.hidden=false
   retry.onclick=()=>wait(mask)
   show()
  })
  return true
 }
 back.onclick=()=>close(true)
 dialog.oncancel=e=>{e.preventDefault();close(true)}
 return {wait,get busy(){return !!active}}
}
