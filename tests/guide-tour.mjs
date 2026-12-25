import test from 'node:test'
import assert from 'node:assert/strict'
import {animals,findAnimals} from '../src/animal-index.js'
import {guideTour,guideOrder} from '../src/guide-tour.js'
import {cue} from '../src/discovery.js'
import {themePlayer} from '../src/theme-player.js'
import {readFileSync} from 'node:fs'

test('the guide visits every pictured species without changing lighting or visiting unnamed stops',()=>{
 const tour=guideTour(animals)
 const html=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8')
 const cameras=new Set([...html.matchAll(/<option value="([^"]+)"/g)].map(m=>m[1]))
 assert.equal(tour.shots.length,animals.length)
 let at=0
 for(const [i,shot] of tour.shots.entries()){
  assert.ok(cameras.has(shot.id),shot.id)
  assert.equal(cue(tour,at).index,i)
  assert.equal(cue(tour,at+1.25).shade,0)
  assert.equal(shot.id,animals[i].id)
  assert.equal(shot.title.includes('가상 복원'),animals[i].tags.includes('고대 생물'))
  assert.equal(shot.light,undefined)
  at+=shot.duration
 }
 assert.equal(cue(tour,at).index,0)
})

test('saved order survives search and a running playlist is a snapshot',()=>{
 const saved=new Set(['rabbitfish','seal-close','nautilus','dugong','deleted-id'])
 const results=findAnimals('해초 초원')
 const chosen=guideOrder(results,saved)
 const program=guideTour(chosen,true)
 saved.delete('rabbitfish')
 chosen.pop()
 assert.deepEqual(program.shots.map(s=>s.id),['rabbitfish','dugong'])
 assert.deepEqual(guideOrder(results,saved).map(a=>a.id),['dugong'])
 assert.deepEqual(guideOrder(results,null).map(a=>a.id),['dugong','rabbitfish'])
 assert.deepEqual(guideOrder(results,new Set()),[])
})

test('the player advances, wraps, skips and can return to the active guide card',()=>{
 const prior=globalThis.document
 const nodes=new Map()
 function element(id){
  if(!nodes.has(id))nodes.set(id,{style:{},addEventListener(){},querySelectorAll:()=>[],
   querySelector:element,setAttribute(){},close(){this.open=false}})
  return nodes.get(id)
 }
 globalThis.document={getElementById:element}
 try{
  let selected=[],back=[],paused=false
  const player=themePlayer({select:id=>selected.push(id),resumeGuide:id=>back.push(id),play(){},
   reduced:false,paused:()=>paused,lights:{cue(){},finish(){}}})
  const list=guideTour(findAnimals('해초 초원'),true)
  element('visitorMap').open=true
  player.begin(list)
  assert.equal(element('visitorMap').open,false)
  assert.deepEqual(selected,['dugong'])
  player.advance(list.shots[0].duration)
  element('tourCaption').onclick()
  assert.deepEqual(back,['rabbitfish'])
  paused=true
  player.skip(1)
  player.skip(-1)
  player.advance(200)
  assert.deepEqual(selected,['dugong','rabbitfish','dugong','rabbitfish'])
  assert.ok(player.stop())
  assert.ok(element('tourBar').hidden)
  player.begin(guideTour([]))
  assert.equal(player.active,false)
 }finally{
  if(prior===undefined)delete globalThis.document
  else globalThis.document=prior
 }
})
