// The habitat buttons open a wide view. Only inspecting the animal in
// the rendered tank counts, including a keyboard or touch selection.
export const clues=[
 ['garden-eel','eel-garden','모래 정원','모래에서 풀처럼 솟아 있어요. 숨으면 한 걸음 물러나 기다려 보세요.'],
 ['nudibranch','sponge-reef','해면 정원','파란 몸에 노란 테가 있고, 등 뒤에는 주황색 꽃이 핀 듯해요.'],
 ['andrias','stream','계곡의 숲','개울 바닥의 넓적한 바위에 작은 눈이 두 개 달렸어요.'],
 ['river-crab','stream','계곡의 숲','자갈 사이로 집게 두 개를 앞세우고 옆걸음질해요.'],
 ['fiddler','mangrove','맹그로브의 숲','갯벌 위에서 유난히 큰 집게 하나를 들어 인사해요.'],
 ['hermit','islet','산호섬의 해변','하얀 모래 위를 걷는 고둥 껍데기 아래에 다리가 숨어 있어요.'],
 ['crab','wreck','난파선','부러진 갑판 가장자리에서 바위와 닮은 등딱지를 찾아보세요.'],
 ['anemone-shrimp','clown-reef','말미잘 군락','흰동가리 아래에서 흰 점이 박힌 작은 꼬리가 살랑거려요.']
]
const ids=new Set(clues.map(c=>c[0]))
const key='aquarium.field-notes.v1'
export function notebook(storage){
 const seen=new Set()
 try{
  const saved=JSON.parse(storage().getItem(key))
  if(Array.isArray(saved))for(const id of saved)if(ids.has(id))seen.add(id)
 }catch{}
 return {
  seen,
  mark(id){
   if(!ids.has(id)||seen.has(id))return false
   seen.add(id)
   try{storage().setItem(key,JSON.stringify([...seen]))}catch{}
   return true
  }
 }
}

export function fieldNotes({go,name,prepare}){
 const $=id=>document.getElementById(id)
 const panel=$('finds'),list=$('findsList'),badge=$('discoveryBadge')
 const {seen,mark}=notebook(()=>window.localStorage)
 const count=()=>seen.size+' / '+ids.size
 function open(){
  if(panel.open)return
  prepare()
  list.replaceChildren()
  $('findsCount').textContent=seen.size===ids.size?'모두 발견했어요':count()+' 발견'
  for(const [id,area,place,hint] of clues){
   const found=seen.has(id)
   const b=document.createElement('button')
   const label=document.createElement('b'),detail=document.createElement('span')
   b.classList.toggle('found',found)
   label.textContent=found?'✓ '+name(id)+' · '+place:place
   detail.textContent=hint
   b.append(label,detail)
   b.onclick=()=>{panel.close();go(area)}
   list.append(b)
  }
  panel.showModal()
  panel.scrollTop=0
 }
 badge.onclick=open
 $('closeFinds').onclick=()=>panel.close()
 panel.addEventListener('keydown',e=>{
  e.stopPropagation()
  if(e.code==='KeyH'&&!e.repeat)panel.close()
 })
 return {
  open,get active(){return panel.open},
  inspect(id){
   badge.hidden=!ids.has(id)
   if(badge.hidden)return
   badge.textContent=(mark(id)?'새로 발견했어요':'발견 기록')+' · '+count()+'  ›'
  }
 }
}
