import {C,R,halls,zones,wrap,zoneIndex} from './course.js'

// Clockwise with the entrance at twelve. Bearing is independent of travel,
// so looking behind or across the walkway rotates only the small pointer.
export function ringMap(el,visit){
 const toXY=(s,r=39)=>[56+r*Math.sin(s/R),56-r*Math.cos(s/R)]
 const buttons=zones.map(({name,start},i)=>{
  const end=zones[(i+1)%zones.length].start
  const d='M'+toXY(start+2.5)+' A39 39 0 0 1 '+toXY(end-2.5)
  return '<g role="button" tabindex="0" aria-label="'+name+'로 이동" data-zone="'+i+'"><title>'+name+'</title><path class="track" d="'+d+'"/><path class="hit" d="'+d+'"/></g>'
 })
 const markers=halls.map(s=>{
  const [x,y]=toXY(s)
  return '<circle cx="'+x+'" cy="'+y+'" r="3.3" fill="#ffd798" stroke="#3b3021"/>'
 })
 el.innerHTML='<svg viewBox="0 0 112 112" aria-label="구역 이동 안내도. 금색 점은 전망 홀입니다.">'+
  buttons.join('')+markers.join('')+
  '<g class="bearing"><circle r="7.6" fill="#032438" stroke="#89e4ff" stroke-width="1"/><path fill="#fff" stroke="none" d="M0 -10 5 5 0 2 -5 5Z"/></g></svg>'+
  '<span id="mapText"></span>'
 const paths=[...el.querySelectorAll('[role=button]')]
 const bearing=el.querySelector('.bearing'),label=el.querySelector('#mapText')
 let index=-1,point=-1,turn=-1,previous=''
 const hint=i=>label.textContent=zones[i].name
 for(const [i,button] of paths.entries()){
  button.onclick=event=>{
   if(event?.detail)button.blur()
   visit(zones[i].to)
  }
  button.onkeydown=e=>{
   if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();if(!e.repeat)button.onclick()}
  }
  button.onpointerenter=button.onfocus=()=>hint(i)
  button.onpointerleave=button.onblur=()=>{label.textContent=previous}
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
   if(!el.querySelector('[role=button]:is(:hover,:focus-visible)'))label.textContent=text
  }
  const a=Math.round((s/R-yaw-.026)*180/Math.PI)+90,at=Math.round(s*10)
  if(a!==turn||at!==point){
   turn=a;point=at
   bearing.setAttribute('transform','translate('+toXY(s)+') rotate('+a+')')
  }
 }
}
