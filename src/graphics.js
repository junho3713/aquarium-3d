// Presets only change rendering budgets. The clock, camera and population
// remain shared across the tunnel, observation decks and annexes.
const profiles={
 low:     {id:'low',     scale:.75, pixels:1000000, caustics:512,  interval:.047, shadows:0,   focus:false},
 standard:{id:'standard',scale:1,   pixels:3000000, caustics:768,  interval:.030, shadows:512, focus:true},
 high:    {id:'high',    scale:1.25,pixels:4800000, caustics:1024, interval:.015, shadows:768, focus:true}
}
const key='aquarium.graphics'
function profile(id){
 return Object.hasOwn(profiles,id)?profiles[id]:profiles.standard
}
export function loadGraphics(host=globalThis,fallback=profiles.standard){
 try{
  const id=host.localStorage.getItem(key)
  if(Object.hasOwn(profiles,id))return profiles[id]
 }catch{}
 return fallback
}
export function saveGraphics(id,host=globalThis){
 const selected=profile(id)
 // Blocked or full storage should never prevent a live switch.
 try{host.localStorage.setItem(key,selected.id)}catch{}
 return selected
}
export function renderRatio(mode,width,height,dpr){
 const density=dpr*mode.scale
 const budget=Math.sqrt(mode.pixels/Math.max(1,width*height))
 return Math.min(mode.id==='low'?Math.min(1.5,density):density,budget)
}

// Use coarse hints only to bound the trial. A high core count alone
// says little about how fast the GPU can draw this particular screen.
export function graphicsTrial({hardwareConcurrency:cores=0,deviceMemory:ram=0}={}){
 const limited=(cores>0&&cores<=2)||(ram>0&&ram<=2)||(cores>0&&cores<=4&&ram>0&&ram<=4)
 const tryHigh=cores>=6&&(!ram||ram>=8)
 let mode=limited?profiles.low:profiles.standard
 let count=0,seconds=0,worst=0,late=0
 // null means keep sampling. Only the final recommendation is saved.
 function sample(dt){
  if(!Number.isFinite(dt)||dt<=0)return null
  if(mode===profiles.low)return mode
  const elapsed=Math.min(dt,.06)
  seconds+=elapsed
  worst=Math.max(worst,elapsed)
  count++
  if(elapsed>.024)late++
  // Drop the worst frame (a shader upload or a focus change). Cut a
  // struggling trial short after a dozen consistently slow frames.
  if(count<12)return null
  const mean=(seconds-worst)/(count-1)
  const misses=(late-Number(worst>.024))/(count-1)
  if(seconds<1.6&&!(mean>.032&&misses>.6))return null
  const smooth=mean<=.0185&&misses<=.08
  if(mode===profiles.high)return smooth?profiles.high:profiles.standard
  if(mean>.022||misses>.22)return profiles.low
  if(!smooth||!tryHigh)return profiles.standard
  // Confirm actual throughput at the higher pixel and shadow budgets.
  mode=profiles.high
  count=seconds=worst=late=0
  return null
 }
 return {get mode(){return mode},sample}
}
