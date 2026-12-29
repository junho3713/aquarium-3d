import test from 'node:test'
import assert from 'node:assert/strict'
import {ringMap} from '../src/map.js'
import {R,zones} from '../src/course.js'

function map(){
 const label={},visits=[]
 const buttons=Array.from({length:zones.length+1},()=>({
  setAttribute(key,value){this[key]=value},
  blur(){this.onblur()}
 }))
 const el={querySelectorAll:()=>buttons,querySelector:key=>key==='#mapText'?label:{setAttribute(){}}}
 const update=ringMap(el,s=>visits.push(s),()=>visits.push('passage'))
 update(0,0)
 return {html:el.innerHTML,buttons,label,visits,update}
}

test('tunnel buttons use the Korean destination particle and activate once with Enter or Space',()=>{
 const {html,buttons,visits}=map()
 const names=[...html.matchAll(/role="button" tabindex="0" aria-label="([^"]+)"/g)].map(m=>m[1])
 assert.deepEqual(names,['산호 정원으로 이동','상어 터널로 이동','고대 바다로 이동','먼바다로 이동',
  '고래 해역으로 이동','열대 바다관 연결 통로로 이동'])
 for(const key of ['Enter',' ']){
  visits.length=0
  for(const button of buttons)for(const repeat of [false,true]){
   let prevented=false,stopped=false
   button.onkeydown({key,repeat,preventDefault(){prevented=true},stopPropagation(){stopped=true}})
   assert.ok(prevented&&stopped)
  }
  assert.deepEqual(visits,[...zones.map(z=>z.to),'passage'])
 }
})

test('wide pointer targets meet at each zone boundary without overlapping round caps',()=>{
 const {html}=map()
 const hits=[...html.matchAll(/class="hit" ([^>]*?)d="M([^ ]+) A39 39 0 0 1 ([^"]+)"/g)]
 assert.equal(hits.length,zones.length)
 for(const [i,[,style,start,end]] of hits.entries()){
  assert.match(style,/stroke-linecap:butt/)
  assert.equal(end,hits[(i+1)%hits.length][2])
  const angle=zones[i].start/R
  assert.deepEqual(start.split(',').map(Number),[56+39*Math.sin(angle),56-39*Math.cos(angle)])
 }
})

test('leaving a hover restores keyboard focus and then the latest distance',()=>{
 const {buttons,label,update,visits}=map()
 buttons[0].onfocus()
 buttons[2].onpointerenter()
 update(188,0)
 assert.equal(label.textContent,'고대 바다')
 buttons[2].onpointerleave()
 assert.equal(label.textContent,'산호 정원')
 buttons[0].onblur()
 assert.equal(label.textContent,'188 m')
 buttons[4].onpointerenter()
 buttons[4].onfocus()
 buttons[4].onclick({detail:1})
 assert.deepEqual(visits,[zones[4].to])
 assert.equal(label.textContent,'고래 해역')
 buttons[4].onpointerleave()
 assert.equal(label.textContent,'188 m')
})
