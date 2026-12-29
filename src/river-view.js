import {gulpAt,riverBreaths,riverCenter,riverPeriod,silverAge,silverFocus,silverSlots} from './pirarucu.js'
import {nextFeedingFish} from './silver-hunt.js'

const giants=riverBreaths.map(b=>b.slot)

// Only a direct arrival from another room can cue a new moment. A pick
// or a lens change at the pane must keep the entire tank on its clock.
export function riverView(model,time,{slot,direct=false,still=false,fromPhoto=false,life}={}){
 const silver=model==='arowana',slots=silver?silverSlots:giants
 if(slots.includes(slot))return {slot,time}
 // Older album entries tracked the first giant and did not store its id.
 if(fromPhoto)return {slot:silver?silverFocus(time):giants[0],time}
 if(still&&!direct){
  let front=-Infinity
  for(const id of slots){
   const z=riverCenter(time,id,life)[2]
   if(z>front){front=z;slot=id}
  }
  return {slot,time}
 }

 const lead=still||!direct?0:silver?4.2:2.48
 const start=time+lead
 if(silver){
  slot=nextFeedingFish(start)??silverFocus(start)
  if(!direct)return {slot,time}
  // The interception shifts on every pass. Sample the correct visit
  // before solving for contact, even just before a clock wrap.
  const visit=silverAge(start,slot)>0?start+riverPeriod:start
  return {slot,time:visit-silverAge(visit,slot)-lead}
 }
 let next=Infinity
 for(const breath of riverBreaths){
  const cue=gulpAt-breath.advance
  // Compare in seconds so rounding a cycle fraction just above an
  // integer cannot skip a breath at the exact frame of contact.
  let visit=Math.floor((start-cue)/riverPeriod)
  if(cue+riverPeriod*visit<start)visit++
  const at=cue+riverPeriod*visit
  if(at<next){next=at;slot=breath.slot}
 }
 return {slot,time:direct?next-lead:time}
}
