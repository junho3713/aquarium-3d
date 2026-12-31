import {programs,cue} from './discovery.js'

// Automatic lighting belongs to the current programme. A visitor changing
// the lamp keeps that choice across subsequent cuts and on exit.
export function tourLighting(read,apply){
 let saved=null,manual=false
 function finish(){
  if(saved!==null&&!manual)apply(saved)
  saved=null;manual=false
 }
 return {
  finish,
  manual(){manual=true},
  cue(light){
   if(!light||manual)return
   if(saved===null)saved=read()
   if(light!==read())apply(light)
  }
 }
}

// The controls operate the live 3D world. A change of viewpoint happens
// only under the opaque part of the fade, never by interpolating through glass.
export function themePlayer({select,play,paused,reduced,lights,forest,resumeGuide,prepare,compose,finish}){
 const $=id=>document.getElementById(id)
 const map=$('visitorMap'),menu=$('themeList'),toggle=$('switchThemes')
 const title=$('mapTitle'),hint=$('mapHint'),mapTitle=title.textContent,mapHint=hint.textContent
 const bar=$('tourBar'),caption=$('tourCaption'),curtain=$('curtain')
 const programsById=new Map(programs.map(p=>[p.id,p]))
 let program=null,time=0,index=-1,changing=false,transition=null,opacity=0,prepared=false
 function setMenu(show){
  title.textContent=show?'테마 관람':mapTitle
  hint.textContent=show?'장면이 자동으로 바뀌며 반복돼요.':mapHint
  toggle.textContent=show?'전시관 안내도':'테마 관람'
  toggle.setAttribute('aria-expanded',String(show))
  menu.hidden=!show
  toggle.title=show?'전시관 안내도':'테마 관람 (T)'
 }
 function choose(){
  if(!map.open)$('locations').click()
  if(!map.open)return
  setMenu(true)
  const first=menu.querySelector('button')
  first.focus({preventScroll:true})
  map.scrollTop=0
 }
 toggle.onclick=()=>{setMenu(menu.hidden);map.scrollTop=0}
 map.addEventListener('close',()=>setMenu(false))
 map.addEventListener('keydown',e=>{
  if(e.target.matches?.('input,textarea,select'))return
  if(e.code!=='KeyT'||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return
  e.stopPropagation()
  if(menu.hidden)choose()
  else map.close()
 })
 for(const button of menu.querySelectorAll('[data-program]')){
  const p=programsById.get(button.dataset.program)
  // A stale cached script can encounter newer markup during a deployment.
  if(!p){button.hidden=true;continue}
  const title=document.createElement('b'),meta=document.createElement('small'),info=document.createElement('span')
  const duration=p.shots.reduce((n,s)=>n+s.duration,0)
  title.textContent=p.title
  meta.textContent=p.shots.length+'장면 · '+Math.floor(duration/60)+'분 '+duration%60+'초'
  info.textContent=p.description
  button.append(title,meta,info)
  button.onclick=()=>start(p.id)
 }
 function fade(alpha){
  if(alpha===opacity)return
  opacity=alpha
  curtain.hidden=alpha===0
  curtain.style.opacity=alpha
 }
 function openShot(current){
  index=current.index
  prepared=false
  changing=true
  try{
   lights.cue(current.shot.light)
   forest?.cue(current.shot)
   select(current.shot.id,current.shot)
   if(current.shot.camera)compose?.(current.shot,reduced?0:current.elapsed)
  }finally{changing=false}
  const position=(index+1)+' / '+program.shots.length
  caption.querySelector('small').textContent=program.title+'  ·  '+position
  caption.querySelector('strong').textContent=current.shot.title
  bar.hidden=false
 }
 function start(id){
  begin(programsById.get(id))
 }
 function begin(p){
  if(!p?.shots.length)return
  if(map.open)map.close()
  lights.finish()
  forest?.finish()
  program=p;index=-1;time=0;transition=null
  caption.title=p.guide?'생물 사진 도감으로 돌아가기 (N)':'다른 테마 선택 (T)'
  play()
  const current=cue(program,0)
  fade(reduced?0:1)
  openShot(current)
 }
 function stop(){
  if(!program||changing)return false
  lights.finish()
  forest?.finish()
  if(program.shots[index]?.camera)finish?.()
  program=null;transition=null;index=-1
  fade(0)
  bar.hidden=true
  return true
 }
 function skip(step){
  if(!program)return
  const i=((transition?.index??index)+step+program.shots.length)%program.shots.length
  const at=program.shots.slice(0,i).reduce((n,s)=>n+s.duration,0)
  if(reduced||paused()){
   transition=null;time=at+1.16
   openShot(cue(program,time));fade(0)
  }else transition={index:i,at,progress:opacity}
 }
 function advance(dt){
  if(!program)return
  if(paused()){
   // Pausing on the threshold still leaves a photographable scene.
   fade(0);return
  }
  if(transition){
   transition.progress=Math.min(1,transition.progress+dt*2.8)
   fade(transition.progress)
   if(transition.progress<1)return
   time=transition.at;transition=null
   openShot(cue(program,time))
   return
  }
  time+=dt
  const current=cue(program,time)
  if(current.index!==index)openShot(current)
  else if(current.shot.camera&&!reduced)compose?.(current.shot,current.elapsed)
  if(!prepared&&current.shot.duration-current.elapsed<=5){
   prepared=true
   prepare?.(program.shots[(index+1)%program.shots.length].id)
  }
  fade(reduced?0:current.shade)
 }
 $('tourPrev').onclick=e=>{skip(-1);if(e.detail)e.currentTarget.blur()}
 $('tourNext').onclick=e=>{skip(1);if(e.detail)e.currentTarget.blur()}
 $('tourEnd').onclick=()=>stop()
 caption.onclick=()=>program?.guide?resumeGuide(program.shots[index].id):choose()
 return {start,begin,advance,choose,stop,skip,get active(){return !!program},get selecting(){return changing}}
}
