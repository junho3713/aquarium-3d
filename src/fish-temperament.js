// One draw per trait at spawn. Keep this sequence independent of the
// route generator so creating a personality never moves a feeding site.
export function fishTemperament(seed,index=0){
 let state=(seed^Math.imul(index+1,0x9e3779b1))>>>0
 function trait(){
  state=(Math.imul(state,1664525)+1013904223)>>>0
  return state/4294967296
 }
 return {curiosity:trait(),caution:trait(),activity:trait(),rest:trait()}
}
