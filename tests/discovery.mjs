import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {programs,cue} from '../src/discovery.js'
import {tourLighting,themePlayer} from '../src/theme-player.js'
import {cleaning} from '../src/reef-life.js'
import {hitchPeriod} from '../src/remora-motion.js'
import {divePeriod,familyPeriod} from '../src/penguins.js'
import {sharkPeriod,sharkViews} from '../src/shark-window.js'
import {riverPeriod} from '../src/pirarucu.js'
import {breathPeriod} from '../src/seal-time.js'
import {wormCycle,wormAlarm} from '../src/tree-worms.js'

const length=p=>p.shots.reduce((seconds,s)=>seconds+s.duration,0)
const close=(x,y)=>assert.ok(Math.abs(x-y)<1e-10,`${x} versus ${y}`)

test('night programme restores the visitor’s lighting unless changed by hand',()=>{
 const night=programs.find(p=>p.id==='night')
 const settings=night.shots.map(s=>s.light)
 assert.deepEqual(settings,['dusk',...Array(12).fill('night'),'day'])
 const encounter=night.shots[night.shots.findIndex(s=>s.id==='angler')+1]
 assert.equal(encounter.id,'lure-shrimp')
 assert.ok(encounter.duration>=8)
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

test('shark and freshwater tours give the cameras and surface breath time to play',()=>{
 const sharks=programs.find(p=>p.id==='sharks').shots
 const rivers=programs.find(p=>p.id==='rivers').shots
 assert.deepEqual(sharks.filter(s=>sharkViews.includes(s.id)).map(s=>s.id),sharkViews)
 for(const shot of sharks)if(sharkViews.includes(shot.id))assert.equal(shot.duration,sharkPeriod)
 assert.ok(rivers.find(s=>s.id==='pirarucu').duration-2.32>riverPeriod)
 assert.ok([...sharks,...rivers].every(s=>!s.light))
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

test('the pairs tour keeps the attachment, cleaning visit and both greeting bows in view',()=>{
 const pairs=programs.find(p=>p.id==='pairs')
 assert.equal(pairs.title,'함께 사는 바다')
 assert.equal(length(pairs),171)
 assert.deepEqual(pairs.shots.map(s=>s.id),['whaleshark','remora','moray','clown','anemone-shrimp','pistol-shrimp','watchman-goby','garden-eel',
  'gentoo-pair','king-family'])
 assert.ok(pairs.shots.every(s=>!s.light))
 const [host,rider,eel]=pairs.shots
 assert.ok(host.duration<=12)
 assert.equal(rider.duration,16)
 // The underwater lens cues its local clock at .25 s. The front
 // passenger peels off at 1.8 s and reseats its disc at 13.15 s.
 for(const age of [1.8,5,9.16,13.15]){
  const view=cue(pairs,host.duration+age-.25)
  assert.equal(view.shot,rider)
  assert.equal(view.shade,0)
 }
 assert.ok(rider.duration+.25<hitchPeriod)
 // Unlike the hitch camera the reef and penguins run on the main
 // clock. Leave room for a complete event even after just missing one.
 assert.equal(cleaning(1).open,0)
 assert.equal(cleaning(5).brush,1)
 assert.equal(cleaning(8.9).open,0)
 assert.ok(eel.duration-2.32>=14+8.9-1)
 const visible=id=>pairs.shots.find(s=>s.id===id).duration-2.32
 assert.ok(visible('gentoo-pair')>=(2*Math.PI+.35)/.418+2)
 assert.ok(visible('king-family')>=familyPeriod+2)
})

test('the pairs button advances through the family, loops and exits cleanly during a fade',()=>{
 const previous=globalThis.document
 const nodes=new Map()
 function element(id){
  if(!nodes.has(id))nodes.set(id,{style:{},addEventListener(){},setAttribute(){},
   close(){this.open=false},querySelector:element})
  return nodes.get(id)
 }
 const button={dataset:{program:'pairs'},append(...children){this.children=children}}
 element('themeList').querySelectorAll=()=>[button]
 globalThis.document={getElementById:element,createElement:()=>({})}
 try{
  const selected=[],pairs=programs.find(p=>p.id==='pairs')
  const player=themePlayer({play(){},paused:()=>false,reduced:false,
   lights:tourLighting(()=>'day',()=>assert.fail('unexpected lighting change')),
   select(id){
    // The normal camera selection cancels a manual walk.
    assert.equal(player.stop(),false)
    selected.push(id)
   }})
  assert.deepEqual(button.children.map(n=>n.textContent),[pairs.title,'10장면 · 2분 51초',pairs.description])
  element('visitorMap').open=true
  button.onclick()
  assert.equal(element('visitorMap').open,false)
  for(const shot of pairs.shots){
   assert.equal(element('strong').textContent,shot.title)
   player.advance(shot.duration)
  }
  assert.deepEqual(selected,[...pairs.shots.map(s=>s.id),'whaleshark'])
  assert.equal(element('curtain').style.opacity,1)
  player.advance(.5)
  assert.ok(element('curtain').style.opacity>0&&element('curtain').style.opacity<1)
  element('tourEnd').onclick()
  assert.ok(!player.active&&element('tourBar').hidden&&element('curtain').hidden)
  player.advance(25)
  assert.equal(selected.length,pairs.shots.length+1)
 }finally{
  if(previous===undefined)delete globalThis.document
  else globalThis.document=previous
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
