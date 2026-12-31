import {riverView} from './river-view.js'
import {riverCenter,gulpAt,riverPeriod,riverBreaths} from './pirarucu.js'
import {MathUtils} from 'three'
import {feedingLook} from './silver-hunt.js'
import {shoalCenter,discusCenter} from './river-shoal.js'

const focus=new Float64Array(3),lip=new Float64Array(4)
const school=id=>id==='piranha'||id==='discus'
const breathAt=[]
for(const {slot,advance} of riverBreaths)breathAt[slot]=gulpAt-advance
const smooth=MathUtils.smoothstep

// Keep the batch index separate from riverSlot, which indexes the six
// large swimmers in the freshwater simulation. Never trust a photo id
// until it matches a real resident of this species.
export function selectRiverFish(wing,annex,t,preferred,direct,still,fromPhoto){
 const id=wing.view
 if(id==='discus-fry'){
  wing.shoalSlot=0
  return
 }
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
 if(wing.view==='discus-fry')return fish.model==='discus'&&fish.featured
 if(wing.view!==fish.model)return false
 if(!school(wing.view))return fish.riverSlot===wing.riverSlot
 return wing.shoalSlot==null?fish.featured:fish.shoalSlot===wing.shoalSlot
}

// Offset along the glass from its centre. Stay inside the two jambs
// even when following a fish that enters a pocket at the far bank.
export function riverTarget(wing,time,life,aspect,reduced=false){
 const {view,riverSlot,shoalSlot}=wing
 // A stationary lens needs to cover the adult's whole feeding pocket.
 if(view==='discus-fry'){
  wing.fixedBrood=reduced
  if(reduced){
   wing.paneOffset=0
   focus.set([.04,1.17,-.536])
   return focus
  }
 }
 const target=view==='piranha'?shoalCenter(time,focus,life,shoalSlot):
  view==='discus'||view==='discus-fry'?discusCenter(time,focus,life,shoalSlot):riverCenter(time,riverSlot,life,focus,view==='pirarucu'?lip:null)
 let offset=0
 if(view==='pirarucu'){
  // One live spine supplies both landmarks, including the offset of
  // this particular visit. Ease towards the mouth before it breaks
  // the surface, then reveal the rest of the swimmer on the descent.
  const dt=time-breathAt[riverSlot??0]
  const age=dt-Math.round(dt/riverPeriod)*riverPeriod
  const look=smooth(age,-3.05,-.29)*(1-smooth(age,.47,3.52))
  const wide=smooth(aspect,.68,1.49)
  const lead=.112+look*(.359+.264*wide)
  wing.breathLook=look
  const across=lip[0]-target[0],approach=lip[2]-target[2]
  for(let i=0;i<3;i++)target[i]+=lead*(lip[i]-target[i])
  // Open the angle slightly on a head-on approach, so a silver fish
  // crossing the foreground is less likely to hide the entire gulp.
  offset=.82*target[0]-.26-.946*look*across*approach
 }else if(view==='arowana'){
  wing.surfaceLook=feedingLook(target,time,riverSlot)
  offset=target[0]-.39
 }else if(shoalSlot!=null){
  offset=target[0]-(view==='piranha'?.53:.17)
 }
 wing.paneOffset=Math.min(7.1,Math.max(-7.1,offset))
 return target
}

export function pirarucuZoom(wing,fov,aspect){
 const size=2*wing.focusRange*Math.tan(fov*Math.PI/360)
 const full=Math.min(1/2.13,aspect/3.84)
 const detail=Math.min(1/1.034,aspect/(2.23-.584*smooth(aspect,.72,1.58)))
 // A hard stop changes zoom speed in a single frame on a distant gulp.
 const zoom=size*(full+(detail-full)*wing.breathLook)
 return zoom<=4.4?zoom:4.4+.56*Math.tanh((zoom-4.4)/.56)
}

export function shoalZoom(wing,fov,aspect){
 // Keep enough water around a spread tail and avoid chasing the last
 // few pixels as a fish recedes into the roots.
 const slope=wing.view==='piranha'?4.32:wing.view==='discus-fry'?8.01:5.78
 const size=wing.focusRange*Math.tan(fov*Math.PI/360)
 if(wing.fixedBrood)return size*Math.min(2.28,1.23*aspect)
 return Math.min(14,size*slope*Math.min(1,aspect))
}

export function riverAction(wing){
 if(wing.view==='piranha')return wing.shoalSlot==null?follow:wide
 if(wing.view==='arowana')return breath
 if(wing.view==='discus')return brood
 if(wing.view==='discus-fry'||wing.view==='pirarucu')return forest
 return hunt
}
const follow={label:'한 마리 따라보기 ↗',id:'piranha',shoalSlot:7}
const wide={label:'무리 전체 보기 ↗',id:'piranha'}
const hunt={label:'수면 사냥 보기 ↗',id:'arowana'}
const breath={label:'피라루쿠 숨 고르기 ↗',id:'pirarucu'}
const forest={label:'침수림 전체 보기',id:'amazon'}
const brood={label:'치어 가까이 보기 ↗',id:'discus-fry'}
