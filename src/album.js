import {photoStore} from './photo-store.js'

function jpeg(canvas,quality){
 return new Promise((resolve,reject)=>canvas.toBlob(blob=>{
  if(blob?.size)resolve(blob)
  else reject(new Error('Empty photograph'))
 },'image/jpeg',quality))
}

// Copy both sizes synchronously, before the WebGL drawing buffer is released.
// Only JPEG compression and IndexedDB writes run after the capture frame.
export async function photograph(canvas,metadata){
 const {width,height}=canvas,scale=Math.min(1,448/Math.max(width,height))
 const small=document.createElement('canvas')
 small.width=Math.max(1,Math.round(width*scale))
 small.height=Math.max(1,Math.round(height*scale))
 const ctx=small.getContext('2d',{alpha:false})
 ctx.imageSmoothingQuality='high'
 ctx.drawImage(canvas,0,0,small.width,small.height)
 const [image,thumb]=await Promise.all([jpeg(canvas,.95),jpeg(small,.86)])
 return {...metadata,image,thumb,width,height}
}

export function photoAlbum({capture,onOpen,onClose,revisit}){
 const $=id=>document.getElementById(id)
 const dialog=$('album'),snap=$('takePhoto'),grid=$('photoGrid'),list=$('albumList')
 const detail=$('singlePhoto'),back=$('backToRoll'),next=$('nextPhoto'),prev=$('prevPhoto')
 const print=$('print'),link=$('downloadPhoto'),error=$('albumError'),note=$('snapNote')
 const store=photoStore(),temporary=new Map(),thumbs=[]
 const date=new Intl.DateTimeFormat('ko-KR',{year:'numeric',month:'long',day:'numeric',hour:'2-digit',minute:'2-digit'})
 let generation=0,photos=[],selected=-1,printURL,noteURL,timer,sessionId=0,saving=null,removing=false
 function discardNote(){
  clearTimeout(timer)
  note.hidden=true
  if(noteURL)URL.revokeObjectURL(noteURL)
  noteURL=null
 }
 function message(text,record){
  if(dialog.open)return
  discardNote()
  const image=note.querySelector('img')
  image.hidden=!record
  if(record)image.src=noteURL=URL.createObjectURL(record.thumb)
  note.querySelector('span').textContent=text
  note.hidden=false
  timer=setTimeout(discardNote,record?.id<0?8500:3500)
 }
 async function save(){
  try{
   const record=await capture()
   try{
    record.id=await store.add(record)
    message('사진첩에 저장했어요',record)
   }catch{
    // Quota, storage permission or a blocked upgrade. Never drop the shot.
    record.id=--sessionId
    temporary.set(record.id,record)
    message('임시 보관 중이에요. 창을 닫기 전에 JPG로 저장해 주세요.',record)
   }
  }catch{message('촬영하지 못했어요. 다시 시도해 주세요.')}
 }
 snap.onclick=()=>{
  if(saving||dialog.open||!$('loading').hidden)return
  snap.disabled=true
  saving=save().finally(()=>{snap.disabled=false;saving=null})
 }
 function releasePrint(){
  print.removeAttribute('src')
  link.removeAttribute('href')
  if(printURL)URL.revokeObjectURL(printURL)
  printURL=null
 }
 function releaseGrid(){
  grid.replaceChildren()
  for(const u of thumbs)URL.revokeObjectURL(u)
  thumbs.length=0
 }
 function warn(text){
  error.textContent=text
  error.hidden=!text
 }
 function confirm(state){
  $('photoActions').hidden=state
  $('photoConfirm').hidden=!state
  if(state)$('keepPhoto').focus()
 }
 function overview(){
  ++generation
  releasePrint()
  warn('')
  detail.hidden=back.hidden=true
  list.hidden=false
  $('albumTitle').textContent='내 사진첩'
  $('countPhotos').textContent=photos.length+'장'
  if(selected>=0)grid.children[selected]?.focus({preventScroll:true})
  selected=-1
 }
 async function show(i){
  if(!photos[i]||removing)return
  const token=++generation,p=photos[i]
  selected=i
  releasePrint()
  confirm(false)
  warn(p.id<0?'이 사진은 창을 닫으면 사라져요. JPG로 저장해 주세요.':'')
  list.hidden=true
  detail.hidden=back.hidden=false
  next.hidden=prev.hidden=photos.length<2
  link.hidden=print.hidden=true
  $('albumTitle').textContent=p.title
  $('countPhotos').textContent=(i+1)+' / '+photos.length
  $('photoZone').textContent=p.zone
  $('returnToPhoto').textContent=p.view.subject?'다시 관찰하기':'촬영 위치로 이동'
  $('printArea').style.setProperty('--shot-ratio',p.width/p.height)
  $('photoDate').textContent=date.format(p.created)+' · '+p.width+' × '+p.height
  back.focus({preventScroll:true})
  try{
   const image=p.id<0?p.image:await store.image(p.id)
   if(token!==generation||!dialog.open)return
   if(!image)throw new Error('Missing original')
   print.alt=p.title
   print.src=link.href=printURL=URL.createObjectURL(image)
   link.download='아쿠아리움-'+p.title.replace(/[\\/:*?"<>|]/g,'-')+'-'+p.created+'.jpg'
   link.hidden=print.hidden=false
  }catch{
   if(token===generation)warn('사진 원본을 읽지 못했어요. 사진첩을 다시 열어 주세요.')
  }
 }
 async function load(latest=false){
  overview()
  const token=generation
  releaseGrid()
  const empty=$('albumEmpty')
  empty.hidden=false;empty.textContent='사진을 불러오고 있어요.'
  await saving
  if(!dialog.open||token!==generation)return
  let saved=[]
  try{saved=await store.list()}catch{
   if(token===generation)warn('브라우저 저장소를 열 수 없어요. 임시 사진은 지금 내려받아 주세요.')
  }
  if(!dialog.open||token!==generation)return
  photos=[...temporary.values(),...saved].sort((a,b)=>b.created-a.created)
  empty.hidden=!!photos.length
  empty.textContent='아직 사진이 없어요.\n관람 중 카메라 버튼이나 C 키로 첫 장을 남겨 보세요.'
  $('countPhotos').textContent=photos.length+'장'
  const cells=document.createDocumentFragment()
  photos.forEach((p,i)=>{
   const tile=document.createElement('button'),pic=document.createElement('img')
   const title=document.createElement('b'),subtitle=document.createElement('small')
   pic.alt='';pic.loading='lazy';pic.decoding='async'
   thumbs.push(pic.src=URL.createObjectURL(p.thumb))
   title.textContent=p.title
   subtitle.textContent=(p.id<0?'임시 · ':'')+p.zone
   tile.title=date.format(p.created)
   tile.append(pic,title,subtitle)
   tile.onclick=()=>show(i)
   cells.appendChild(tile)
  })
  grid.appendChild(cells)
  if(latest&&photos.length)show(0)
 }
 function open(latest=false){
  if(dialog.open||!$('loading').hidden||$('visitorMap').open)return
  discardNote()
  onOpen()
  dialog.showModal()
  load(latest)
 }
 $('openAlbum').onclick=()=>open()
 note.onclick=()=>open(true)
 $('closeAlbum').onclick=()=>dialog.close()
 dialog.addEventListener('close',()=>{
  ++generation
  releaseGrid()
  releasePrint()
  selected=-1;photos=[]
  onClose()
 })
 dialog.addEventListener('cancel',event=>{
  if(selected<0)return
  event.preventDefault()
  if(!$('photoConfirm').hidden){confirm(false);$('removePhoto').focus()}
  else overview()
 })
 dialog.onclick=e=>{
  if(e.target!==dialog)return
  const b=dialog.getBoundingClientRect()
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()
 }
 back.onclick=overview
 prev.onclick=()=>show((selected+photos.length-1)%photos.length)
 next.onclick=()=>show((selected+1)%photos.length)
 $('returnToPhoto').onclick=()=>{
  const view=photos[selected].view
  dialog.close()
  revisit(view)
 }
 $('removePhoto').onclick=()=>confirm(true)
 $('keepPhoto').onclick=()=>{confirm(false);$('removePhoto').focus()}
 $('confirmPhoto').onclick=async()=>{
  if(removing)return
  const token=generation,id=photos[selected].id
  removing=true
  try{
   if(id<0)temporary.delete(id)
   else await store.remove(id)
   if(dialog.open&&token===generation){load();$('closeAlbum').focus()}
  }catch{
   if(token===generation)warn('사진을 삭제하지 못했어요. 다시 시도해 주세요.')
  }finally{removing=false}
 }
 // Keep the visitor map, motion and playback shortcuts out of the modal.
 dialog.addEventListener('keydown',e=>{
  e.stopPropagation()
  if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return
  if(e.code==='KeyP'&&!e.repeat)dialog.close()
  if(selected<0||!$('photoConfirm').hidden)return
  if(e.code==='ArrowLeft'||e.code==='ArrowRight'){
   e.preventDefault()
   if(e.code==='ArrowLeft')prev.click()
   else next.click()
  }
 })
 return dialog
}
