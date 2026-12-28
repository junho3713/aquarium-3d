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
export function loadGraphics(host=globalThis){
 try{return profile(host.localStorage.getItem(key))}
 catch{return profiles.standard}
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
