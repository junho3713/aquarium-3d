import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene,Vector2,Vector3,Object3D} from 'three'
import {attack,bait,formation,passesAt,period,podRoute} from '../src/pod-hunt.js'
import {plankton} from '../src/plankton.js'
import {trackFor} from '../src/music.js'
import {deepViews} from '../src/deep-sea.js'
import {readFileSync} from 'node:fs'

const routes=[0,1,2].map(podRoute)
test('pod approaches from three sides with separate passes and no seam jump',()=>{
 for(let time=-5;time<period;time+=.05){
  const positions=routes.map(route=>route(time))
  for(const [i,p] of positions.entries()){
   assert.ok(p.distanceTo(routes[i](time+period))<1e-10)
   assert.ok(p.distanceTo(positions[(i+1)%3])>7)
  }
  assert.ok(routes.filter((_,i)=>attack(time,i)>0).length<=1)
 }
 for(const [i,t] of passesAt.entries()){
  assert.equal(attack(t,i),1)
  assert.equal(formation(t),1)
  const target=new Vector3()
  bait(t,0,0,0,0,target)
  assert.ok(routes[i](t).distanceTo(target)<1.2)
  for(const j of [0,1,2])if(i!==j)assert.ok(routes[j](t).distanceTo(target)>8)
 }
})
test('the bait ball opens at each strike and closes between them',()=>{
 const gap=t=>{
  const a=new Vector3(),b=new Vector3()
  bait(t,Math.PI/2,.72,0,0,a)
  bait(t,-Math.PI/2,.72,0,0,b)
  return a.distanceTo(b)
 }
 for(const at of passesAt)assert.ok(gap(at)>gap(at-5)+2)
 // Individuals bob independently of the hunting clock. Crossing its
 // boundary must not snap them back to a fixed vertical phase.
 assert.ok(Math.abs(gap(period-.001)-gap(period+.001))<.001)
})
test('night wakes have bounded storage, pause with the simulation and reset on replay',()=>{
 const scene=new Scene(),o=new Object3D(),school={}
 const uniforms={mood:{value:new Vector2()},t:{value:0}}
 const frame=plankton(scene,[{o,length:2}],uniforms,{value:1},school)
 const wake=scene.children[0],attr=wake.geometry.attributes.phase
 frame(1)
 assert.equal(wake.visible,false)
 assert.equal(school.visible,false)
 assert.equal(attr.version,0)
 uniforms.mood.value.y=1
 frame(2)
 assert.equal(school.visible,true)
 const before=attr.version
 frame(2)
 assert.equal(attr.version,before)
 for(let i=31;i<72;i++)frame(i/15)
 assert.equal(wake.geometry.attributes.phase,attr)
 frame(1)
 for(let i=0;i<attr.count;i++)assert.ok(attr.getX(i)<=1)
})
test('new observation stops exist and user-selected music stays selected',()=>{
 const html=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8')
 for(const view of [...Object.keys(deepViews),'hunt-orca','lobster','crab','lionfish']){
  assert.ok(html.includes('value="'+view+'"'))
 }
 assert.equal(trackFor('auto','심해 관측소','day'),'abyss')
 assert.equal(trackFor('reef2','심해 관측소','night'),'reef2')
})
