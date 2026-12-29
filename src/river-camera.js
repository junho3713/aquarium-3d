import {riverView} from './river-view.js'
import {riverCenter,riverPass} from './pirarucu.js'
import {feedingLook} from './silver-hunt.js'
import {shoalCenter,discusCenter} from './river-shoal.js'

const focus=new Float64Array(3),lip=new Float64Array(4)
const school=id=>id==='piranha'||id==='discus'

// Keep the batch index separate from riverSlot, which indexes the six
// large swimmers in the freshwater simulation. Never trust a photo id
// until it matches a real resident of this species.
export function selectRiverFish(wing,annex,t,preferred,direct,still,fromPhoto){
 const id=wing.view
 if(school(id)){
  const index=preferred?.shoalSlot
  if(Number.isInteger(index)&&annex.residents.some(f=>f.model===id&&f.shoalSlot===index))
   wing.shoalSlot=index
  return
 }
 const clock=annex.riverClock,time=t+clock.offset
 const choice=riverView(id,time,{slot:preferred?.riverSlot,direct,still,fromPhoto,life:annex.riverLife})
 if(choice.time!==time)clock.offset=choice.time-t
 wing.riverSlot=choice.slot
}

export function riverSubject(wing,fish){
 if(wing.view!==fish.model)return false
 if(!school(wing.view))return fish.riverSlot===wing.riverSlot
 return wing.shoalSlot==null?fish.featured:fish.shoalSlot===wing.shoalSlot
}

// Offset along the glass from its centre. Stay inside the two jambs
// even when following a fish that enters a pocket at the far bank.
export function riverTarget(wing,time,life,aspect){
 const {view,riverSlot,shoalSlot}=wing
 const target=view==='piranha'?shoalCenter(time,focus,life,shoalSlot):
  view==='discus'?discusCenter(time,focus,life,shoalSlot):riverCenter(time,riverSlot,life,focus)
 let offset=0
 if(view==='pirarucu'){
  riverPass(time,riverSlot,lip)
  const lead=aspect<.82?.471:.293
  for(let i=0;i<3;i++)target[i]+=lead*(lip[i]-target[i])
  offset=.82*target[0]-.26
 }else if(view==='arowana'){
  wing.surfaceLook=feedingLook(target,time,riverSlot)
  offset=target[0]-.39
 }else if(shoalSlot!=null){
  offset=target[0]-(view==='discus'?.17:.53)
 }
 wing.paneOffset=Math.min(7.1,Math.max(-7.1,offset))
 return target
}

export function shoalZoom(wing,fov,aspect){
 // Keep enough water around a spread tail and avoid chasing the last
 // few pixels as a fish recedes into the roots.
 const slope=wing.view==='piranha'?4.32:5.78
 const size=wing.focusRange*Math.tan(fov*Math.PI/360)
 return Math.min(14,size*slope*Math.min(1,aspect))
}

export function riverAction(wing){
 if(wing.view==='piranha')return wing.shoalSlot==null?follow:wide
 if(wing.view==='arowana')return breath
 if(wing.view==='discus'||wing.view==='pirarucu')return forest
 return hunt
}
const follow={label:'한 마리 따라보기 ↗',id:'piranha',shoalSlot:7}
const wide={label:'무리 전체 보기 ↗',id:'piranha'}
const hunt={label:'수면 사냥 보기 ↗',id:'arowana'}
const breath={label:'피라루쿠 숨 고르기 ↗',id:'pirarucu'}
const forest={label:'침수림 전체 보기',id:'amazon'}
