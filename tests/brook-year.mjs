import assert from 'node:assert/strict'
import test from 'node:test'
import {Vector3} from 'three'
import {frogFrame,frogLens,frogPose,dragonPose} from '../src/brook-shore.js'
import {juvenilePool} from '../src/brook-nursery.js'
import {brookTour} from '../src/brook-tour.js'
import {brookClimate,seasons} from '../src/brook-climate.js'
import {programs} from '../src/discovery.js'
import {streamViews} from '../src/meadow-route.js'

const year=programs.find(p=>p.id==='forest-year')
test('each seasonal chapter opens independently and hands weather back to the visitor',()=>{
 const climate=brookClimate()
 let t=16
 const tour=brookTour(climate,()=>t,key=>climate.set(key,t,true))
 assert.deepEqual([...new Set(year.shots.map(s=>s.season))],seasons)
 assert.equal(year.shots.reduce((n,s)=>n+s.duration,0),166)
 climate.seek(t,27)
 for(const s of year.shots.slice().reverse()){
  assert.ok(streamViews.includes(s.id))
  tour.cue(s)
  assert.equal(climate.season,s.season)
  assert.equal(climate.phase(t),s.weather)
  t+=s.duration
 }
 tour.finish()
 assert.equal(climate.season,'summer')
 assert.equal(climate.phase(t),(27+166)%86)
 tour.cue(year.shots[0])
 tour.seasonChanged()
 climate.set('autumn',t,true)
 tour.cue(year.shots.at(-1))
 assert.equal(climate.season,'autumn')
 assert.equal(climate.phase(t),year.shots.at(-1).weather)
 tour.weatherChanged()
 climate.seek(t,31)
 t+=2
 tour.cue(year.shots[1])
 tour.finish()
 assert.equal(climate.season,'autumn')
 assert.equal(climate.phase(t),33)
 tour.cue(year.shots[0])
 assert.equal(climate.season,'spring')
})

test('both leaps fit the macro lens, including motion damping and a portrait screen',()=>{
 for(const fps of [12,30,60])for(const cold of [0,.5,1])for(const aspect of [.44,1,16/9]){
  const p=new Vector3(),focus=frogFrame(0,new Vector3(),cold),goal=new Vector3()
  const span=2*5.34*Math.tan(Math.PI/6)
  let zoom=frogLens(0,5.34,aspect,60,cold)
  for(let i=0;i<=15*fps;i++){
   const t=i/fps
   frogPose(t,p,0,cold)
   focus.lerp(frogFrame(t,goal,cold),1-Math.exp(-39/fps))
   zoom+=(frogLens(t,5.34,aspect,60,cold)-zoom)*(1-Math.exp(-13/fps))
   const half=span/(zoom*2)
   assert.ok(Math.abs(p.x-focus.x)+.06<half*aspect)
   assert.ok(Math.abs(p.y+.018-focus.y)+.036<half)
  }
 }
 const at=dragonPose(0,new Vector3())
 assert.ok(at.distanceTo(dragonPose(7,new Vector3()))>.2)
 assert.ok(at.equals(dragonPose(7,new Vector3(),0,1)))
})

test('a beetle breath cue changes only the next stroke and never jumps to the surface',()=>{
 for(const fps of [15,30,60]){
  const swim=juvenilePool(true,0,361)
  const pose=swim(0,0,0)
  for(let j=1;j<=17*fps;j++)swim(j/fps,0,0)
  const previous=pose.p.clone()
  swim.breathe()
  assert.ok(previous.equals(swim(17,0,0).p))
  let surfaced=false,back=false
  for(let j=1;j<=13*fps;j++){
   const {p,air}=swim(17+j/fps,0,0)
   assert.ok(previous.distanceTo(p)<.48/fps)
   if(air>.95)surfaced=true
   if(surfaced&&p.y<1.15)back=true
   previous.copy(p)
  }
  assert.ok(surfaced&&back)
 }
})
