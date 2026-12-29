import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Scene,PerspectiveCamera,Vector3,ShaderMaterial} from 'three'
import {MandarinHunt,ledgeHeight,mandarinSize,feedInterval} from '../src/mandarin-hunt.js'
import {mandarinWindow,MandarinLens} from '../src/mandarin-window.js'
import {SubCamera} from '../src/sub-camera.js'
import {programs} from '../src/discovery.js'

test('the meal programme gives the dragonet time to complete an unassisted hunt',()=>{
 const clip=programs.find(t=>t.id==='feeding').shots.find(s=>s.id==='mandarin')
 assert.ok(clip.duration>=15)
 const f=new MandarinHunt()
 for(let k=0;k<=clip.duration*60;k++)f.advance(k/60)
 assert.ok(f.catches>=2)
 assert.equal(f.handFed,0)
})

test('actual moving prey must meet the projected lips before being removed',()=>{
 for(let run=0;run<8;run++){
  const f=new MandarinHunt(92+run*243)
  let rests=0,contacts=0,bitten=null
  for(let i=0;i<=120*50;i++){
   if(run%2&&i%960===230)assert.equal(f.feed(),true)
   const last=f.yaw,target=f.target
   f.advance(i/120)
   if(f.state==='rest')rests++
   if(f.holding){
    assert.ok(f.contact<.001)
    assert.ok(f.target.live)
    assert.ok(f.mouth.distanceTo(f.target.pos)<1e-6)
    bitten=f.target
   }
   if(bitten&&!f.holding){
    assert.equal(bitten,target)
    assert.equal(bitten.live,false)
    contacts++;bitten=null
   }
   assert.ok(Math.abs(f.yaw-last)<.017)
   assert.ok(f.mouth.y>ledgeHeight(f.mouth.x,f.mouth.z))
   assert.ok(Math.abs(f.position.x)<.122&&Math.abs(f.position.z)<.078)
   const {x,y,z}=f.mouth
   assert.ok(Number.isFinite(x+y+z))
  }
  assert.ok(rests>1200&&contacts>=8)
  assert.equal(contacts+(f.holding?1:0),f.catches)
  if(run%2)assert.ok(f.handFed>=4)
 }
})

test('a hand feeding adds three sinking prey and cannot be spammed, paused or teleported through',()=>{
 const f=new MandarinHunt()
 const offered=()=>f.prey.filter(m=>m.live&&m.fed)
 f.advance(0)
 assert.equal(offered().length,0)
 assert.equal(f.feed(),true)
 assert.equal(f.feed(),false)
 assert.equal(offered().length,3)
 assert.ok(offered().every(m=>m.pos.y>.05))
 const first=offered()[0]
 f.advance(0);f.advance(81)
 assert.equal(f.time,0)
 for(let i=1;i<=60;i++)f.advance(81+i/60)
 assert.ok(first.pos.y>.004&&first.pos.y<.024)
 for(let i=61;i<60*(feedInterval+1);i++)f.advance(81+i/60)
 assert.ok(f.handFed>0)
 assert.equal(f.feed(),true)
 assert.equal(f.prey.length,15)
})

test('different frame rates converge to the same hunt and contact sequence',()=>{
 const run=hz=>{
  const f=new MandarinHunt(25413)
  for(let i=0;i<=hz*24;i++){
   f.advance(i/hz)
   if(i===hz*4)f.feed()
  }
  return [f.catches,f.handFed,f.target?.pos,f.position,f.rotation]
 }
 assert.deepEqual(run(20),run(144))
})

test('the swimmer, projected mouth and food share the reef frame at real scale',()=>{
 const scene=new Scene(),camera=new PerspectiveCamera(60,1.7,.035,70)
 const material=(a,b,options,extra)=>new ShaderMaterial({...options,uniforms:{...extra,stroke:{value:new Vector3()}}})
 const loc=(s,x,y)=>new Vector3(s,y,-x)
 const win=mandarinWindow({scene,material,loc})
 const {batch,info,food,hunt}=win
 const o=info.o
 assert.equal(o.scale.x,mandarinSize)
 assert.equal(batch.geometry.index.count%3,0)
 win.update(0,camera,null)
 assert.ok(!o.visible&&!food.visible&&!batch.visible)
 const lens=new MandarinLens(win,false),sub=new SubCamera('mandarin',lens)
 const lip=new Vector3(),aim=new Vector3()
 for(let i=0;i<=30*18;i++){
  const t=i/30
  if(i===80)hunt.feed()
  win.update(t,camera,{specimen:info,quiet:true})
  o.updateMatrixWorld(true)
  lip.set(.499+.036*hunt.open,-.032-.021*hunt.open,0).applyMatrix4(o.matrixWorld)
  assert.ok(lip.distanceTo(aim.copy(hunt.mouth).applyMatrix4(batch.matrix))<1e-6)
  assert.equal(food.count,hunt.prey.filter(m=>m.live&&m.size>=.001).length)
  lens.update(o,t,camera)
  camera.zoom=sub.compose()
  camera.position.copy(lens.eye);camera.lookAt(lens.target)
  camera.updateMatrixWorld();camera.updateProjectionMatrix()
  lip.project(camera)
  assert.ok(Math.abs(lip.x)<.9&&Math.abs(lip.y)<.9)
  assert.ok(lens.focus(o)>.09)
 }
 assert.ok(hunt.catches>1)
})
