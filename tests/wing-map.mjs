import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {wingGuide,wingPosition,localStop} from '../src/wing-map.js'
import {areaName,circuit,extension,section,stops,threshold} from '../src/annex-route.js'

const html=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8')
const mini=html.slice(html.indexOf('<aside id="wingMap"'),html.indexOf('<div id="area">'))
const routes=mini.slice(mini.indexOf('<dialog'))
const links=[...routes.matchAll(/data-view="([^"]+)" style="--col:(\d);--row:(\d)"[^>]*>([^<]+)</g)]
const floor=p=>section(p)<9&&Math.abs(p.x)<11.72?2:section(p)

test('the folded plan has one control and the expanded plan has all 20 destinations',()=>{
 const compact=mini.substring(0,mini.indexOf('<dialog'))
 assert.equal((compact.match(/<button/g)||[]).length,1)
 assert.match(compact,/aria-controls="wingRoutes"/)
 assert.match(routes,/aria-controls="visitorMap"/)
 const ids=links.map(([,id])=>id)
 assert.deepEqual(ids.sort(),['lagoon-hall','jelly-hall','reef-hall','kelp','trench','penguins',
  'seals','amazon','otters','jelly-gallery','spirals','stream','meadow','gallery','ring-return','mangrove','islet','cretaceous','aurora','koi-pond'].sort())
 const cells=new Set()
 for(const [,id,col,row,label] of links){
  assert.ok(id==='ring-return'||stops[id],id)
  for(const x of [+col,+col+1]){
   assert.ok(x>=1&&x<=6&&+row>=1&&+row<=8)
   const key=x+','+row
   assert.ok(!cells.has(key),label)
   cells.add(key)
  }
  // Estimate a full em per Hangul syllable, accounting for the outer
  // margins, modal padding, grid gutters and hardware insets.
  for(const inset of [0,16,30]){
   const width=360-2*inset
   const font=Math.min(12,width/27)
   const text=label.replaceAll(' ','').length*font+(label.includes(' ')?4:0)
   assert.ok(text+6<(width-24-14)/3-8,label)
  }
 }
})

test('a north-up marker follows the actual rooms and their connecting passages',()=>{
 const a=(x,d)=>({x,d:extension+d})
 const p=a(0,8)
 for(const [q,turn] of [[0,0],[Math.PI/2,-90],[-Math.PI/2,90],[Math.PI,-180]]){
  assert.ok(wingPosition(2,p,q)[2]===turn)
 }
 assert.ok(wingPosition(2,a(3,8),0)[0]>wingPosition(2,p,0)[0])
 assert.ok(wingPosition(2,a(0,6),0)[1]>wingPosition(2,p,0)[1])
 assert.ok(wingPosition(2,{x:0,d:threshold},0)[1]>wingPosition(2,a(0,0),0)[1])
 for(const [room,start,end,d] of [[2,7.7,11.7,18.95],[4,20.68,23.4,18.95],
  [11,11.76,16.35,48.34],[12,-7.23,-2.64,48.34]]){
  let prev=-Infinity
  for(let i=0;i<=20;i++){
   const x=start+(end-start)*i/20
   const u=wingPosition(room,a(x,d),0)[0]
   assert.ok(u>prev,'marker stalled in passage to room '+room)
   prev=u
  }
 }
 const seen=new Set()
 for(const [x,d,heading=0] of [...Object.values(stops),...circuit]){
  const room=floor({x,d})
  seen.add(room)
  const [u,v,angle]=wingPosition(room,{x,d},heading)
  assert.ok(Number.isFinite(angle))
  assert.ok(u>=8&&u<=206&&v>=8&&v<=104,'marker outside frame')
 }
 assert.deepEqual([...seen].sort((a,b)=>a-b),[2,3,4,5,7,8,9,10,11,12,13,14,16,17,19])
 for(const [,id] of links){
  if(id==='ring-return')continue
  const [x,d]=stops[id]
  assert.equal(localStop(floor({x,d}),areaName({x,d})),id)
 }
})

// Exercise the real update and click handlers with a small SVG/dialog stub.
function node(){
 const attrs={}
 return {
  attrs,
  setAttribute(k,value){attrs[k]=value},removeAttribute(k){delete attrs[k]},
  addEventListener(type,listener){this[type]=listener},
  querySelector(key){return this[key]??=node()},
  focus(){},blur(){this.blurred=true},showModal(){this.open=true},close(){this.open=false}
 }
}
test('labels stay outside the moving marker and the full map remains reachable',()=>{
 const map=node(),panel=map.querySelector('dialog')
 const buttons=links.map(([,view])=>({...node(),dataset:{view}}))
 panel.querySelectorAll=()=>buttons
 const actions=[]
 const original=globalThis.document
 globalThis.document={getElementById:()=>({textContent:'열대 바다관',click(){actions.push('visitor')}})}
 try{
  const update=wingGuide(map,id=>actions.push(id),()=>actions.push('open'))
  const east=map.querySelector('.east'),west=map.querySelector('.west')
  for(const [x,d,heading=0] of [...circuit,...Object.values(stops)]){
   const room=floor({x,d}),p={x,d}
   update(room,p,heading,areaName(p))
   const [u,v]=wingPosition(room,p,heading)
   if(west.textContent)assert.ok(u-west.attrs.x>8)
   if(east.textContent)assert.ok(east.attrs.x-u>8)
   if(map['.north'].textContent)assert.ok(v-10>15)
   if(map['.south'].textContent)assert.ok(102-v>15)
   for(const n of ['.wingExits','.wingArrows','#wingMarker']){
    const attrs=map[n].attrs
    assert.doesNotMatch(attrs.transform||attrs.d,/NaN|undefined/)
   }
  }
  update(2,{x:0,d:extension+17.94},0,'가오리관')
  assert.deepEqual([west.textContent,east.textContent],['아마존','다시마 숲'])
  map['#wingExpand'].onclick()
  assert.ok(panel.open)
  assert.deepEqual(buttons.filter(b=>b.attrs['aria-current']).map(b=>b.dataset.view),['lagoon-hall'])
  buttons.find(b=>b.dataset.view==='jelly-gallery').onclick({detail:1})
  assert.ok(map['#wingExpand'].blurred)
  assert.equal(panel.open,false)
  map['#wingExpand'].onclick()
  panel['#wingToMap'].onclick()
  assert.equal(panel.open,false)
  assert.deepEqual(actions,['open','jelly-gallery','open','visitor'])
 }finally{
  if(original)globalThis.document=original
  else delete globalThis.document
 }
})
