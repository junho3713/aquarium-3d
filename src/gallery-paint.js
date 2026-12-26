import {Texture} from 'three'

// The annex and the tunnel share the glass, fish and rock materials. Only
// these seven images are exclusive to rooms behind the interior corridors.
// A sightline through a door may include more than one room.
const polar=1<<4,arctic=1<<5
const images=[
 ['iceFields','glacier-bay',polar],
 ['fjordSky','fjord',arctic],
 ['plumage','polar-detail',polar|arctic],
 ['forestSky','floodplain',1<<7],
 ['coveSky','cypress-cove',1<<8],
 ['meadowBay','seagrass-bay',1<<11],
 ['cedarShade','cedar-ravine',1<<12]
]
export const galleryMask=images.reduce((all,[,,mask])=>all|mask,0)

export function galleryPaint(uniforms,loader){
 // Bind a stable texture before building materials, without a network
 // request. Each request populates the original uniform, even after retry.
 let missing=galleryMask
 const entries=images.map(([name,file,mask])=>{
  const tex=new Texture()
  tex.flipY=false
  tex.anisotropy=4
  uniforms[name]={value:tex}
  return {tex,mask,url:'./assets/'+file+'.jpg',request:null}
 })
 function fetchImage(entry){
  if(!entry.request){
   entry.request=loader.loadAsync(entry.url).then(original=>{
    entry.tex.image=original.image
    entry.tex.needsUpdate=true
    missing=0
    for(const e of entries)if(!e.tex.image)missing|=e.mask
   }).catch(error=>{
    // Do not mark failed speculative requests as completed. The next
    // real visit should be able to retry, including when back online.
    entry.request=null
    throw error
   })
  }
  return entry.request
 }
 function load(mask){
  if(!(mask&missing))return null
  const todo=[]
  for(const e of entries)if((mask&e.mask)&&!e.tex.image)todo.push(fetchImage(e))
  return Promise.all(todo)
 }
 return {
  load,
  warm(mask=galleryMask){load(mask)?.catch(()=>{})},
  needs(mask){return !!(missing&mask)}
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
 function wait(mask){
  const task=paint.load(mask)
  if(!task){
   if(active)close(false)
   return false
  }
  clearTimeout(timer)
  active=task
  retry.hidden=true
  label.textContent='전시관을 준비하고 있어요.'
  timer=setTimeout(show,185)
  task.then(()=>{
   if(task===active)close(false)
  },()=>{
   if(task!==active)return
   clearTimeout(timer)
   label.textContent='전시관 배경을 불러오지 못했어요.'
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
