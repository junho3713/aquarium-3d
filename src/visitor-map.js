// Numbered rooms are stable across all the smaller observation stops.
// Only touch the DOM when the visitor crosses a room boundary.
export function visitorMap(go,onOpen){
 const byId=id=>document.getElementById(id)
 const map=byId('visitorMap'),button=byId('locations')
 // The floor plan is laid out with CSS. Only numbered stops, in catalogue
 // order, count towards the stamp book and the field guide's room filter.
 const rooms=[...map.querySelectorAll('.itinerary button[data-view]')]
 const numbers=rooms.map((el,i)=>Number(el.dataset.room)||i+1)
 const shortcuts=new Map([...byId('wingMap').querySelectorAll('button[data-view]')].map(b=>[b.dataset.view,b]))
 const progress=byId('visitCount'),visited=new Set()
 const storageKey='aquarium-3d.rooms'
 try{
  const ids=(sessionStorage.getItem(storageKey)||'').split(',')
  for(const room of rooms)if(ids.includes(room.dataset.view))visited.add(room)
 }catch{} // The tour also works when browser storage is disabled.
 function stamp(){
  for(const [i,room] of rooms.entries()){
   room.classList.toggle('visited',visited.has(room))
   const name=numbers[i]+'번 '+room.querySelector('b').textContent
   room.setAttribute('aria-label',name+' 바로가기'+(visited.has(room)?' · 방문 완료':''))
  }
  progress.textContent=visited.size===rooms.length?'모든 전시관을 둘러봤어요!':'방문한 전시관  '+visited.size+' / '+rooms.length
 }
 stamp()
 let current
 button.onclick=()=>{
  if(map.open||!current)return
  onOpen()
  map.showModal()
  current.focus({preventScroll:true})
 }
 byId('closeMap').onclick=()=>map.close()
 map.addEventListener('click',e=>{
  if(e.target!==map)return
  const bounds=map.getBoundingClientRect()
  if(e.clientX<bounds.left||e.clientX>bounds.right||e.clientY<bounds.top||e.clientY>bounds.bottom)map.close()
 })
 for(const room of rooms)room.onclick=()=>{
  map.close()
  go(room.dataset.view)
 }
 addEventListener('keydown',e=>{
  if(e.code!=='KeyB'||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
  if(e.target.isContentEditable||e.target.matches?.('input,textarea,select'))return
  if(map.open)map.close()
  else button.click()
 })
 return number=>{
  const room=rooms[numbers.indexOf(number)]
  if(!room||room===current)return
  if(current){
   current.removeAttribute('aria-current')
   shortcuts.get(current.dataset.view)?.removeAttribute('aria-current')
  }
  current=room
  room.setAttribute('aria-current','location')
  shortcuts.get(room.dataset.view)?.setAttribute('aria-current','location')
  const title=room.querySelector('b').textContent
  byId('venueName').textContent=title
  byId('venueIndex').textContent=String(number).padStart(2,'0')
  byId('mainTag').hidden=number!==1
  // The deep observatory uses the room name itself as its soundtrack key.
  byId('zone').hidden=room.dataset.view==='abyss'
  button.setAttribute('aria-label',number+'번 '+title+' · 아쿠아리움 안내도 열기')
  button.style.setProperty('--room',room.style.getPropertyValue('--room'))
  if(!visited.has(room)){
   visited.add(room)
   stamp()
   try{sessionStorage.setItem(storageKey,[...visited].map(r=>r.dataset.view).join(','))}catch{}
  }
 }
}
