import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {programs,cue} from '../src/discovery.js'
import {tourLighting} from '../src/theme-player.js'
import {divePeriod} from '../src/penguins.js'
import {breathPeriod} from '../src/seal-time.js'
import {wormCycle,wormAlarm} from '../src/tree-worms.js'

const length=p=>p.shots.reduce((seconds,s)=>seconds+s.duration,0)
const close=(x,y)=>assert.ok(Math.abs(x-y)<1e-10,`${x} versus ${y}`)

test('night programme restores the visitor’s lighting unless changed by hand',()=>{
 const night=programs.find(p=>p.id==='night')
 const settings=night.shots.map(s=>s.light)
 assert.deepEqual(settings,['dusk',...Array(11).fill('night'),'day'])
 assert.ok(night.shots.find(s=>s.id==='barreleye').duration>16+2.32)
 assert.ok(night.shots.find(s=>s.id==='vampire-squid').duration>24+2.32)
 let mode='night',changes=[]
 const lights=tourLighting(()=>mode,v=>{mode=v;changes.push(v)})
 for(const light of settings)lights.cue(light)
 lights.finish()
 assert.deepEqual(changes,['dusk','night','day','night'])
 for(const shot of programs.find(p=>p.id==='calm').shots)lights.cue(shot.light)
 lights.finish()
 assert.equal(changes.length,4)
 lights.cue('dusk')
 mode='day';lights.manual()
 lights.cue('night')
 assert.equal(mode,'day')
 lights.finish()
 assert.equal(mode,'day')
 lights.cue('night')
 assert.equal(mode,'night')
 lights.finish()
 assert.equal(mode,'day')
})

test('programs use existing stops without restarting the tunnel clock',()=>{
 const html=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8')
 const select=html.match(/<select[^>]*id="stops"[^>]*>([\s\S]*?)<\/select>/)[1]
 const stops=new Set([...select.matchAll(/<option\s+value="([^"]+)"/g)].map(m=>m[1]))
 const passes=new Set(['mega','liv','mosa','whale','blue','manta','whaleshark','orca-close','dolphin','white','tip','squid','hammer'])
 assert.deepEqual([...html.matchAll(/<button data-program="([^"]+)"/g)].map(m=>m[1]),programs.map(p=>p.id))
 assert.deepEqual([...stops].filter(s=>s.startsWith('film-')),programs.map(p=>'film-'+p.id))
 assert.equal(new Set(programs.map(p=>p.id)).size,programs.length)
 for(const p of programs){
  assert.ok(p.title&&p.description)
  assert.ok(length(p)>=120&&length(p)<=180,p.title)
  for(const shot of p.shots){
   assert.ok(stops.has(shot.id),shot.id)
   assert.doesNotMatch(shot.id,/^(entry$|play$|hunt-)/)
   assert.ok(shot.title&&shot.duration>2.32)
   if(passes.has(shot.id))assert.ok(shot.duration<=14)
  }
 }
})

test('all cuts, including wraparound, occur entirely under the blue dip',()=>{
 for(const p of programs){
  let start=0
  for(const [index,shot] of p.shots.entries()){
   const end=start+shot.duration
   assert.deepEqual(cue(p,start),{shot,index,elapsed:0,shade:1})
   for(const delta of [0,.01,.125,.16]){
    assert.equal(cue(p,start+delta).shade,1)
    assert.equal(cue(p,end-delta).shade,1)
   }
   for(const dt of [.16,.36,.66,.96,1.16,shot.duration*.5]){
    const a=cue(p,start+dt),b=cue(p,end-dt)
    assert.equal(a.shot,shot)
    assert.equal(b.shot,shot)
    close(a.elapsed,dt)
    close(b.elapsed,shot.duration-dt)
    close(a.shade,b.shade)
   }
   close(cue(p,start+.66).shade,.5)
   close(cue(p,start+1.16).shade,0)
   let last=1
   for(let i=0;i<256;i++){
    const shade=cue(p,start+shot.duration*i/512).shade
    assert.ok(shade>=0&&shade<=last)
    last=shade
   }
   assert.equal(last,0)
   start=end
  }
  for(const dt of [0,.125,1,2.25,start-.125]){
   assert.deepEqual(cue(p,dt+start*7),cue(p,dt))
   assert.deepEqual(cue(p,dt-start),cue(p,dt))
  }
 }
})

test('one whole dive and breathing sequence fit outside the fades at any starting phase',()=>{
 // The bird crouches at 2 s and gets back on the rock at 13.36 s.
 // The seal tilts up at 4.2 s and dives again at 10.52 s.
 for(const [id,period,begin,end] of [['penguin-dive',divePeriod,2,13.36],['seal-close',breathPeriod,4.2,10.52]]){
  const shot=programs.flatMap(p=>p.shots).find(s=>s.id===id)
  assert.ok(shot.duration-2*1.16>=period+end-begin,id)
 }
})

test('coral garden follows the wrasse to the colony and holds through the last crown reopening',()=>{
 const garden=programs.find(p=>p.id==='reef')
 assert.equal(garden.title,'산호 정원')
 assert.equal(garden.shots.length,13)
 assert.equal(length(garden),180)
 assert.ok(garden.shots.every(s=>!s.light))
 const ids=garden.shots.map(s=>s.id)
 assert.equal(ids[0],'living-reef')
 for(const id of ['sea-fan','blue-star','sea-urchin','gold-fan','clam-close','clown'])assert.ok(ids.includes(id))
 const index=ids.indexOf('tree-worms')
 assert.deepEqual(ids.slice(index-1,index+2),['wrasse','tree-worms','worm-crown'])
 // The approach starts at 6.4 s. The last tube reopens at 12.1 s,
 // then its crown takes at most 3.76 + 0.247 s to fully extend.
 const at=length({shots:garden.shots.slice(0,index)})
 const begin=6.4,end=12.1+3.76+.247,fade=1.16
 assert.equal(wormAlarm(begin),0)
 assert.equal(wormAlarm(7.2),1)
 assert.equal(wormAlarm(end),0)
 assert.ok(garden.shots[index].duration>=wormCycle+end-begin+2*fade)
 for(let i=0;i<wormCycle*60;i++){
  const phase=i/60
  let next=begin-phase
  if(next<fade)next+=wormCycle
  for(const t of [next,next+end-begin]){
   const shot=cue(garden,at+t)
   assert.equal(shot.index,index)
   close(shot.shade,0)
  }
 }
})
