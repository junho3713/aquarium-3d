import {Vector3} from 'three'
import {stream} from './meadow-route.js'
import {falls} from './stream-water.js'

// All sounds run through the existing environment bus. The two falls use
// different offsets in the existing noise buffer, avoiding phase locking.
export function brookSound(ctx,environment,noise,root,extension,climate){
 const bus=ctx.createGain()
 bus.gain.value=0
 bus.connect(environment)
 function band(hz,q,offset){
  const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter()
  source.buffer=noise;source.loop=true
  filter.type='bandpass';filter.frequency.value=hz;filter.Q.value=q
  source.connect(filter)
  source.start(0,offset)
  return filter
 }
 function layer(input){
  const gain=ctx.createGain(),pan=ctx.createStereoPanner()
  gain.gain.value=0
  input.connect(gain).connect(pan).connect(bus)
  return {gain:gain.gain,pan:pan.pan}
 }
 const flow=falls.map(([x,y,,d],i)=>({
  at:root.localToWorld(new Vector3(stream.x+x,stream.water,-stream.glass-d-extension)),
  ...layer(band(i?1510:876,.61,i?2.67:.47)),strength:(y-stream.water)*.41
 }))
 const splash=layer(band(1907,.74,4.71))
 const insects=layer(band(4790,16,3.4))
 const relative=new Vector3()
 let audible=false,next=0,last=-1
 function mix(active,camera,t,night,paused){
  const now=ctx.currentTime
  if(active!==audible){
   audible=active
   bus.gain.setTargetAtTime(active?1:0,now,.24)
   next=0;last=-1
  }
  if(!active||now<next)return
  next=now+.059
  const {weights,sky,impactAge}=climate
  const wet=sky.w*(1-weights.w)
  for(const f of flow){
   relative.copy(f.at).applyMatrix4(camera.matrixWorldInverse)
   const dist=Math.max(1,relative.length())
   f.pan.setTargetAtTime(.94*relative.x/dist,now,.091)
   f.gain.setTargetAtTime(f.strength*(.83+.29*wet-.21*weights.w)*9/(dist+1.7),now,.16)
  }
  // A short splash exactly on entry and a softer one on emergence.
  // Sample event age instead of scheduling cues that survive a camera seek.
  const bird=Math.min(impactAge.x,impactAge.y),dipper=Math.min(impactAge.z,impactAge.w)
  const age=Math.min(bird,dipper)
  if(!paused&&last>=0&&t>last&&t-last<.3&&age<t-last){
   splash.pan.setValueAtTime(bird<dipper?-.13:.43,now)
   splash.gain.cancelScheduledValues(now)
   splash.gain.setTargetAtTime(bird<dipper?1.29:.91,now,.014)
   splash.gain.setTargetAtTime(0,now+.049,.093)
  }
  last=t
  const pulse=Math.max(0,Math.sin(4.3*now+.72*Math.sin(1.91*now)))**3
  insects.pan.setTargetAtTime(.56*Math.sin(.37*now),now,.32)
  insects.gain.setTargetAtTime(.65*pulse*night*weights.y*(1-wet),now,.028)
 }
 return mix
}
