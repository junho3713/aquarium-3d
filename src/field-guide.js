import {animals,animalTags,findAnimals} from './animal-index.js'
import {guideTour,guideOrder} from './guide-tour.js'

const storage='aquarium-3d.guide.hearts'
const cols=6,rows=Math.ceil(animals.length/cols)
const byId=id=>document.getElementById(id)
const make=(tag,text)=>{
 const el=document.createElement(tag)
 if(text!=null)el.textContent=text
 return el
}

// The photos are a contact sheet rendered by the actual 3D cameras.
// No image is requested until the visitor opens the guide.
export function fieldGuide(go,play){
 const dialog=byId('visitorMap'),find=byId('findLife'),back=byId('guideBack')
 const title=byId('mapTitle'),hint=byId('mapHint')
 const page=byId('fieldGuide'),results=byId('lifeResults'),empty=byId('lifeEmpty')
 const search=byId('lifeName'),room=byId('lifeRoom'),tags=byId('lifeTag')
 const counter=byId('lifeCount'),liked=byId('lifeFavorites'),reset=byId('lifeReset')
 const watch=byId('lifeTour')
 const rooms=[]
 ;[...dialog.querySelectorAll('.itinerary button[data-view]')].forEach((el,i)=>{
  rooms[(Number(el.dataset.room)||i+1)-1]=el.querySelector('b').textContent
 })
 const mapTitle=title.textContent,mapHint=hint.textContent
 const chosen=new Set(),cards=new Map()
 let onlySaved=false,top=0,focusId,resultsNow=[]
 const palette=animals.map(a=>a.id)
 try{
  for(const id of JSON.parse(localStorage.getItem(storage)||'[]'))if(palette.includes(id))chosen.add(id)
 }catch{} // Temporary storage or offline/private browsing.
 function mark(a,heart){
  const on=chosen.has(a.id)
  heart.setAttribute('aria-pressed',String(on))
  heart.setAttribute('aria-label',a.name+(on?' 찜 해제':' 찜하기'))
  heart.title=heart.getAttribute('aria-label')
 }
 function card(a){
  if(cards.has(a))return cards.get(a)
  const node=make('article'),view=make('button'),heart=make('button'),photo=make('span')
  node.setAttribute('role','listitem')
  const reconstruction=(a.id==='ammonite'||a.room===16)&&!a.name.includes('복원')
  const i=palette.indexOf(a.id),label=make('b',a.name),caption=make('small',a.english+(reconstruction?' · 가상 복원':''))
  const x=i%cols/(cols-1)*100,y=Math.floor(i/cols)/(rows-1)*100
  photo.style.backgroundPosition=x+'% '+y+'%'
  photo.style.backgroundSize=cols*100+'% '+rows*100+'%'
  photo.setAttribute('aria-hidden','true')
  const loc=make('span',rooms[a.room-1])
  loc.className='photoRoom'
  photo.append(loc)
  view.title=a.name+(reconstruction?' (가상 복원)':'')+' 관찰하기 · '+rooms[a.room-1]
  view.setAttribute('aria-label',view.title)
  view.append(photo,label,caption)
  view.onclick=()=>{
   top=results.scrollTop
   focusId=a.id
   dialog.close()
   go(a.id)
  }
  heart.append(liked.querySelector('svg').cloneNode(true))
  mark(a,heart)
  heart.onclick=()=>{
   const index=resultsNow.indexOf(a)
   if(chosen.has(a.id))chosen.delete(a.id)
   else chosen.add(a.id)
   try{localStorage.setItem(storage,JSON.stringify([...chosen]))}catch{}
   mark(a,heart)
   if(onlySaved){
    draw(false)
    const next=resultsNow[Math.min(index,resultsNow.length-1)]
    ;(next?card(next).lastElementChild:liked).focus({preventScroll:true})
   }else count()
  }
  node.append(view,heart)
  cards.set(a,node)
  return node
 }
 function count(){
  counter.textContent=resultsNow.length+'곳'
  counter.setAttribute('aria-label','관찰 지점 '+resultsNow.length+'곳')
  watch.hidden=resultsNow.length<2
  watch.title=(onlySaved?'찜한 순서로 ':'사진 순서로 ')+resultsNow.length+'곳 이어 보기'
  watch.setAttribute('aria-label',watch.title)
  hint.textContent=onlySaved?'찜한 순서로 이어서 볼 수 있어요.':'사진을 누르면 관찰하러 가요.'
  liked.querySelector('span').textContent=chosen.size
  liked.setAttribute('aria-pressed',String(onlySaved))
  reset.disabled=!(onlySaved||search.value||tags.value||room.value!=='0')
 }
 function draw(rewind=true){
  resultsNow=guideOrder(findAnimals(search.value,room.value,tags.value),onlySaved?chosen:null)
  const last=rewind?0:results.scrollTop
  results.replaceChildren(...resultsNow.map(card))
  results.hidden=!resultsNow.length
  results.scrollTop=last
  if(rewind){focusId=null;top=0}
  count()
  empty.hidden=!!resultsNow.length
  if(!empty.hidden){
   const first=onlySaved&&!chosen.size
   empty.querySelector('b').textContent=first?'아직 찜한 생물이 없어요.':'조건에 맞는 생물을 찾지 못했어요.'
   empty.querySelector('p').textContent=first?'사진 오른쪽 위의 하트를 눌러 모아 보세요.':'이름을 짧게 입력하거나 필터를 초기화해 보세요.'
  }
 }
 function close(){
  if(page.hidden)return
  if(dialog.open)top=results.scrollTop
  page.hidden=back.hidden=true
  find.setAttribute('aria-expanded','false')
  title.textContent=mapTitle
  hint.textContent=mapHint
  dialog.scrollTop=0
 }
 function open(keyboard=false){
  if(!dialog.open)byId('locations').click()
  if(!dialog.open)return
  if(!byId('themeList').hidden)byId('switchThemes').click()
  page.hidden=back.hidden=false
  find.setAttribute('aria-expanded','true')
  title.textContent='생물 사진 도감'
  hint.textContent='사진을 누르면 관찰하러 가요.'
  draw(false)
  dialog.scrollTop=0
  results.scrollTop=top
  const selected=resultsNow.find(a=>a.id===focusId)
  const target=keyboard?search:selected?card(selected).firstElementChild:back
  target.focus({preventScroll:true})
  if(keyboard)search.select()
 }
 function option(el,label,value){const o=make('option',label);o.value=value;el.append(o);return o}
 rooms.forEach((name,i)=>option(room,name,i+1).setAttribute('aria-label',(i+1)+'번 '+name))
 for(const tag of animalTags)option(tags,tag,tag)
 search.oninput=()=>draw()
 results.onscroll=()=>{if(dialog.open&&!page.hidden)top=results.scrollTop}
 search.onkeydown=e=>{
  if(e.isComposing)return
  if(e.key==='Enter'&&resultsNow.length){
   e.preventDefault()
   card(resultsNow[0]).firstElementChild.click()
  }else if(e.key==='Escape'&&search.value){
   e.preventDefault()
   search.value='';draw()
  }
 }
 room.onchange=tags.onchange=()=>draw()
 liked.onclick=()=>{onlySaved=!onlySaved;draw()}
 watch.onclick=()=>{
  if(resultsNow.length<2)return
  top=results.scrollTop
  play(guideTour(resultsNow,onlySaved))
 }
 reset.onclick=()=>{search.value=tags.value='';room.value='0';onlySaved=false;draw()}
 find.onclick=()=>open()
 back.onclick=()=>{close();find.focus({preventScroll:true})}
 dialog.addEventListener('close',close)
 dialog.addEventListener('keydown',e=>{
  if(e.target.matches?.('input,textarea,select')||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return
  if(e.code==='KeyN'){e.preventDefault();e.stopPropagation();open(true)}
  else if(e.code==='KeyT'&&!page.hidden)close()
 },true)
 return {open,resume(id){
  focusId=id
  open()
  if(dialog.open&&resultsNow.some(a=>a.id===id))document.activeElement?.scrollIntoView({block:'nearest'})
 }}
}
