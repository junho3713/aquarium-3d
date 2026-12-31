// The tour can borrow either control. A manual choice wins for the rest
// of the programme. Restore the old weather clock with its elapsed time,
// without ever rewinding a fish or changing a bird's dive.
export function brookTour(climate,time,setSeason){
 let saved=null,manualSeason=false,manualWeather=false
 function cue(shot){
  if(!shot.season)return
  const now=time()
  if(!saved)saved={season:climate.season,phase:climate.phase(now),time:now}
  if(!manualSeason)setSeason(shot.season,true)
  if(!manualWeather)climate.seek(now,shot.weather)
 }
 function finish(){
  if(!saved)return
  const now=time()
  if(!manualSeason)setSeason(saved.season,true)
  if(!manualWeather){
   const phase=saved.phase+now-saved.time
   climate.seek(now,phase-86*Math.floor(phase/86))
  }
  saved=null
  manualSeason=manualWeather=false
 }
 return {cue,finish,
  seasonChanged(){if(saved)manualSeason=true},
  weatherChanged(){if(saved)manualWeather=true}}
}
