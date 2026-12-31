import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3,Mesh,BoxGeometry} from 'three'
import {bodyFor,smallBody,Seabed,SwimSpace} from '../src/swim-space.js'

const at=(x,y,z)=>new Vector3(x,y,z)
function large(){
 const o=new Mesh(new BoxGeometry(1,.21,.23,12,3,3))
 o.geometry.computeBoundingBox()
 return bodyFor({o,length:1},'tuna')
}

test('a missed articulated body skips its probes and resumes at the next reservation',()=>{
 const sea=new SwimSpace({columns:[]},50,.96,2.735,8.75)
 sea.begin(0)
 assert.equal(sea.groupProbes,false)
 for(let i=0;i<180;i++)sea.active.push(smallBody(.23))
 sea.begin(1)
 assert.equal(sea.groupProbes,true)
 const a=large(),b=large(),p=at(51.63,3,1),fish=smallBody(.23)
 sea.reserve(a,at(50.4,3,1))
 sea.reserve(b,p)
 const probe=a.balls[Math.floor(a.balls.length/2)]
 const x=probe.x
 let reads=0
 Object.defineProperty(probe,'x',{get(){reads++;return x}})
 const d=sea.contact(fish,p,null)
 assert.ok(d>0)
 assert.equal(reads,0)
 assert.equal(sea.contact(fish,p,b),0)
 a.envelope=null
 assert.equal(sea.contact(fish,p,null),d)
 assert.ok(reads>0)
 sea.begin(2)
 assert.equal(sea.groupProbes,false)
})

test('whole-body rejection preserves every contact, pressure and wake through cell reuse',()=>{
 const bed=new Seabed(-4,50)
 bed.column(49.46,1.17,1.82,3.01,.22)
 const sea=new SwimSpace(bed,50,.96,2.735,8.75)
 const models=[large(),large(),large()]
 const fish=smallBody(.28),wide=smallBody(.96)
 let hits=0,warnings=0
 for(let frame=0;frame<19;frame++){
  const t=frame/30
  sea.begin(t)
   sea.groupProbes=frame%3!==1
  for(const j of frame%2?[0,1,2]:[2,0]){
   const b=models[j]
   for(const [k,a] of b.balls.entries()){
    a.offset.set(a.local.x+.08*Math.sin(6*t+j),a.local.y+.07*Math.cos(k+t),a.local.z+.13*Math.sin(k+9*t))
   }
   sea.reserve(b,at(49.06+.89*j,3.01+.13*j,1.12+.45*Math.cos(7*t+j)))
   b.started=true
   if(!j)sea.reserve(smallBody(.25),at(49.86,3.17,1.13))
  }
  for(let i=0;i<142;i++){
   const p=at(48.06+(i*29%141)*.03,2.14+(i*17%61)*.03,.02+(i*13%43)*.05)
   const query=i%3?fish:wide,skip=i%5<3?models[i%5]:null
   const margin=[0,.07,.23,.41][i%4]
   function sample(){
    sea.push.set(0,0,0);sea.escape.set(0,0,0);query.wake.set(0,0,0)
    const depth=sea.contact(query,p,skip,margin)
    return [depth,...sea.push.toArray(),...sea.escape.toArray(),...query.wake.toArray()]
   }
   const result=sample()
   if(result[0]>0)hits++
   if(query.wake.lengthSq()>0)warnings++
   const grouped=sea.groupProbes
   sea.groupProbes=false
   assert.deepEqual(result,sample())
   sea.groupProbes=grouped
  }
 }
 assert.ok(hits>120&&warnings>40)
})
