import {R,halls,zones,wrap,zoneIndex} from './course.js'
import {entrance} from './annex-route.js'

function destination(name){
 // A final vowel or ㄹ takes 로. Other final consonants take 으로.
 const final=(name.charCodeAt(name.length-1)-0xac00)%28
 return name+(final===0||final===8?'로 이동':'으로 이동')
}

// Clockwise with the entrance at twelve. Bearing is independent of travel,
// so looking behind or across the walkway rotates only the small pointer.
export function ringMap(el,visit,passage){
 const toXY=(s,r=39)=>[56+r*Math.sin(s/R),56-r*Math.cos(s/R)]
 const arc=(start,end)=>'M'+toXY(start)+' A39 39 0 0 1 '+toXY(end)
 const buttons=zones.map(({name,start},i)=>{
  const end=zones[(i+1)%zones.length].start
  // Only the visible arc has rounded ends. A round cap on the 31px
  // touch stroke steals the last part of the adjoining destination.
  return '<g role="button" tabindex="0" aria-label="'+destination(name)+'" data-zone="'+i+'"><title>'+name+'</title>'+
   '<path class="track" pointer-events="none" d="'+arc(start+2.5,end-2.5)+'"/>'+
   '<path class="hit" style="stroke-linecap:butt" d="'+arc(start,end)+'"/></g>'
 })
 const markers=halls.map(s=>{
  const [x,y]=toXY(s)
  return '<circle cx="'+x+'" cy="'+y+'" r="3.3" fill="#ffd798" stroke="#3b3021"/>'
 })
 const [x,y]=toXY(entrance,54)
 const branch='<g class="branch" role="button" tabindex="0" aria-label="열대 바다관 연결 통로로 이동"><title>열대 바다관 연결 통로</title>'+
  '<path d="M'+toXY(entrance)+' L'+x+' '+y+'" stroke="#75ffda" stroke-width="3"/>'+
  '<circle cx="'+x+'" cy="'+y+'" r="6" fill="#063c47" stroke="#75ffda" stroke-width="3"/>'+
  '<circle cx="'+x+'" cy="'+y+'" r="13" fill="transparent" class="branchHit"/></g>'
 el.innerHTML='<svg viewBox="0 0 112 112" aria-label="구역 이동 안내도. 금색 점은 전망 홀, 민트색 원은 열대 바다관 입구입니다.">'+
  buttons.join('')+markers.join('')+branch+
  '<g class="bearing"><circle r="7.6" fill="#032438" stroke="#89e4ff" stroke-width="1"/><path fill="#fff" stroke="none" d="M0 -10 5 5 0 2 -5 5Z"/></g></svg>'+
  '<span id="mapText"></span>'
 const paths=[...el.querySelectorAll('[role=button]')]
 const bearing=el.querySelector('.bearing'),label=el.querySelector('#mapText')
 let index=-1,point=-1,turn=-1,previous=''
 let hovered=null,focused=null
 const hint=i=>label.textContent=i==null?previous:zones[i]?.name??'열대 바다관 입구'
 for(const [i,button] of paths.entries()){
  button.onclick=event=>{
   if(event?.detail)button.blur()
   if(zones[i])visit(zones[i].to)
   else passage()
  }
  button.onkeydown=e=>{
   if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();if(!e.repeat)button.onclick()}
  }
  button.onpointerenter=()=>{hovered=i;hint(i)}
  button.onpointerleave=()=>{hovered=null;hint(focused)}
  button.onfocus=()=>{focused=i;hint(i)}
  button.onblur=()=>{focused=null;hint(hovered)}
 }
 return (s,yaw)=>{
  const k=zoneIndex(s)
  if(index!==k){
   for(const [i,p] of paths.entries())p.setAttribute('aria-current',String(k===i))
   index=k
  }
  const text=Math.floor(wrap(s))+' m'
  if(text!==previous){
   previous=text
   if(hovered===null&&focused===null)label.textContent=text
  }
  const a=Math.round((s/R-yaw-.026)*180/Math.PI)+90,at=Math.round(s*10)
  if(a!==turn||at!==point){
   turn=a;point=at
   bearing.setAttribute('transform','translate('+toXY(s)+') rotate('+a+')')
  }
 }
}
