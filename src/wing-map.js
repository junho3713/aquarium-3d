import {extension,threshold,walkways as w} from './annex-route.js'
import {bloom} from './bloom-route.js'
import {spiral} from './spiral-route.js'
import {bay,stream} from './meadow-route.js'
import {east,byRoom,span,eastStart,eastGate} from './east-route.js'

// Like the full plan, the sea tunnel is south and the far windows are
// north. Enlarge each room to fit the same small frame. The labels sit
// outside the walking area, in the direction of the actual openings.
const halls={
 2:{
  bounds:[-7.7,5.6,7.7,20.5],rect:[77,27,60,50],tank:[0,13.4,10],
  exits:{west:[18.95,'아마존'],east:[18.95,'다시마 숲'],south:[0,'해저 터널']},
  glass:'M91 27H123M77 42V61M137 42V61',north:'가오리관'
 },
 3:{
  bounds:[11.7,13.35,20.68,24.45],rect:[82,25,50,62],
  exits:{west:[18.95,'열대관'],east:[18.95,'펭귄관']},
  glass:'M88 25H126M88 87H126M132 31V42M132 70V81',north:'해중림',south:'거미게'
 },
 4:{
  bounds:[23.4,9.44,30.25,28.46],rect:[90,34,34,58],
  exits:{west:[18.95,'다시마 숲'],north:[26.825,'북극 물범관']},
  glass:'M124 40V86'
 },
 5:{
  bounds:[21.71,32.48,35.79,37.24],rect:[77,39,60,34],
  exits:{west:[bloom.axis,'해파리관'],south:[26.825,'펭귄관']},
  glass:'M83 39H131'
 },
 7:{
  bounds:[-17.8,10.95,-11.75,26.95],rect:[90,34,34,58],
  exits:{east:[18.95,'열대관'],north:[-14.87,'해달 만']},
  glass:'M90 40V86'
 },
 8:{
  bounds:[-24.4,31.52,-12.4,36.5],rect:[77,39,60,34],
  exits:{east:[bloom.axis,'해파리관'],south:[-14.87,'아마존']},
  glass:'M83 39H131'
 },
 9:{
  bounds:[bloom.west,bloom.front,bloom.east,bloom.back],rect:[77,34,60,44],
  exits:{west:[bloom.axis,'해달 만'],east:[bloom.axis,'물범관'],north:[spiral.doors,'나선의 바다']},
  glass:'M80 34H90M124 34H134',tank:[bloom.x,bloom.d,6]
 },
 10:{
  bounds:[spiral.left,spiral.front,spiral.right,spiral.back],rect:[77,34,60,44],
  exits:{west:[bay.axis,'계곡의 숲'],east:[bay.axis,'해초 초원'],south:[spiral.doors,'빛의 해파리관']},
  glass:'M82 34H102M112 34H132'
 },
 11:{
  bounds:[bay.left,bay.front,bay.right,bay.glass],rect:[78,36,58,40],
  exits:{west:[bay.axis,'나선의 바다'],east:[bay.axis,'맹그로브']},glass:'M81 36H133'
 },
 12:{
  bounds:[stream.left,stream.front,stream.right,stream.glass],rect:[44,36,76,40],
  exits:{east:[bay.axis,'나선의 바다']},glass:'M50 36H114'
 }
}

for(const {room,x,index} of east){
 const exits={west:[bay.axis,index?east[index-1].name:'해초 초원']}
 if(east[index+1])exits.east=[bay.axis,east[index+1].name]
 halls[room]={bounds:[x-span/2,bay.front,x+span/2,bay.glass],rect:[79,36,56,40],exits,glass:'M82 36H132'}
}

// Give each approach a little track outside the room. In particular,
// keep the full length of the long entrance visible as the user walks in.
function project(room,x,d){
 const {bounds:[left,front,right,back],rect:[a,b,width,height]}=halls[room]
 let u=a+width*(x-left)/(right-left)
 let v=b+height*(back-d)/(back-front)
 if(d<front){
  const edge=room===2?threshold-extension:room===5?w.polarBack-extension:
   room===8?w.riverBack-extension:room===10?bloom.back:front
  if(edge<front)v=b+height+8*(front-d)/(front-edge)
 }
 if(room===2&&Math.abs(x)>right){
  u=a+width/2+Math.sign(x)*(width/2+8*(Math.abs(x)-right)/(11.72-right))
 }
 if(room===4&&x<left)u=a-8*(left-x)/(left-20.68)
 if(room===11&&x<left)u=a-8*(left-x)/(left-spiral.right)
 if(room===13&&x<left)u=a-8*(left-x)/(eastStart-eastGate)
 if(room===12&&x>right)u=a+width+8*(x-right)/(spiral.left-right)
 return [Math.max(a-8,Math.min(a+width+8,u)),Math.max(b-8,Math.min(b+height+8,v))]
}

export function wingPosition(room,wing,heading){
 const [x,y]=project(room,wing.x,wing.d-extension)
 return [Math.round(x*10)/10,Math.round(y*10)/10,Math.round(-heading*180/Math.PI)]
}

function drawRoom(map,room){
 const plan=halls[room],{rect:[x,y,width,height],tank}=plan
 const floor=map.querySelector('.wingFloor'),drum=map.querySelector('.wingDrum')
 for(const [k,n] of Object.entries({x,y,width,height}))floor.setAttribute(k,n)
 map.querySelector('.wingGlass').setAttribute('d',plan.glass)
 drum.setAttribute('r',tank?.[2]||0)
 if(tank){
  const [u,v]=project(room,tank[0],tank[1])
  drum.setAttribute('cx',u)
  drum.setAttribute('cy',v)
 }
 let exits='',arrows=''
 const directions=[]
 for(const [side,dx,dy,caption] of [['north',0,-1,'위'],['south',0,1,'아래'],['west',-1,0,'왼쪽'],['east',1,0,'오른쪽']]){
  const [opening,label]=plan.exits[side]||[]
  const text=map.querySelector('.'+side)
  text.textContent=label||plan[side]||''
  if(text.textContent)directions.push(caption+' '+text.textContent)
  if(!label)continue
  for(const axis of [].concat(opening)){
   const [u,v]=project(room,dx?0:axis,dy?0:axis)
   const a=dx<0?x:dx>0?x+width:u,b=dy<0?y:dy>0?y+height:v
   const point=(along,side=0)=>(a+along*dx-side*dy)+' '+(b+along*dy+side*dx)
   exits+='M'+point(0)+'L'+point(10)
   arrows+='M'+point(9,3)+'L'+point(12)+'L'+point(9,-3)
   if(dx){
    const space=dx<0?a-23:214-a-23
    text.setAttribute('x',a+dx*18)
    text.setAttribute('y',b)
    if(label.replaceAll(' ','').length*15>space){
     text.setAttribute('textLength',space)
     text.setAttribute('lengthAdjust','spacingAndGlyphs')
    }else text.removeAttribute('textLength')
   }
  }
 }
 map.querySelector('.wingExits').setAttribute('d',exits)
 map.querySelector('.wingArrows').setAttribute('d',arrows)
 return directions.join(', ')
}

// The room stamp is owned by visitorMap. Smaller windows get their own
// highlight when opening the shortcut panel, without adding extra stamps.
export function localStop(room,name){
 if(byRoom.has(room))return byRoom.get(room).id
 if(room===2)return {'중앙 수조':'gallery','해파리관':'jelly-hall','산호초관':'reef-hall','가오리관':'lagoon-hall'}[name]
 if(room===3&&name==='일본거미게 수조')return 'trench'
 return ({3:'kelp',4:'penguins',5:'seals',7:'amazon',8:'otters',9:'jelly-gallery',
  10:'spirals',11:'meadow',12:'stream'})[room]
}

export function wingGuide(map,go,onOpen){
 const marker=map.querySelector('#wingMarker'),toggle=map.querySelector('#wingExpand')
 const panel=map.querySelector('dialog'),close=panel.querySelector('#wingClose')
 const stops=[...panel.querySelectorAll('button[data-view]')]
 let current,zone,transform,lastX,lastD,lastAngle
 toggle.onclick=()=>{
  if(panel.open||!current)return
  onOpen()
  const id=localStop(current,zone)
  for(const b of stops){
   if(b.dataset.view===id)b.setAttribute('aria-current','location')
   else b.removeAttribute('aria-current')
  }
  panel.querySelector('#wingHere').textContent=document.getElementById('venueName').textContent+' · '+zone
  panel.showModal()
  close.focus({preventScroll:true})
 }
 close.onclick=()=>panel.close()
 panel.querySelector('#wingToMap').onclick=()=>{
  panel.close()
  document.getElementById('locations').click()
 }
 // Keep Escape local to the open panel. Outside it, Escape returns to
 // the tunnel, so it must not also reach the walking controls.
 panel.addEventListener('keydown',e=>{
  if(e.code==='KeyB'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey)panel.close()
  else e.stopPropagation()
 })
 panel.addEventListener('click',e=>{
  if(e.target!==panel)return
  const r=panel.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()
 })
 for(const b of stops)b.onclick=e=>{
  panel.close()
  if(e?.detail)toggle.blur()
  go(b.dataset.view)
 }
 return (room,wing,angle,name)=>{
  if(!wing){
   if(panel.open)panel.close()
   current=null
   return
  }
  zone=name
  if(current!==room){
   const directions=drawRoom(map,room)
   current=room
   toggle.setAttribute('aria-label','주변 경로 · '+directions+' · 전체 보기')
  }else if(lastX===wing.x&&lastD===wing.d&&lastAngle===angle)return
  lastX=wing.x;lastD=wing.d;lastAngle=angle
  const [x,y,turn]=wingPosition(room,wing,angle)
  const next='translate('+x+' '+y+') rotate('+turn+')'
  if(transform!==next){marker.setAttribute('transform',next);transform=next}
 }
}
