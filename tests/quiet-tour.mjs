import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Group,Vector2,Vector3} from 'three'
import {Overlook} from '../src/overlook.js'
import {composeShot,cue,programs} from '../src/discovery.js'
import {dayLength,lightingAt} from '../src/daylight.js'
import {notebook,clues} from '../src/field-notes.js'
import {largeRoutes} from '../src/large-swim.js'
import {rayPath} from '../src/ray-camera.js'

test('the cinematic itinerary eases each wide view and cuts only under the curtain',()=>{
 const reel=programs.find(p=>p.id==='cinema')
 const view=new Overlook()
 let elapsed=0
 for(const shot of reel.shots){
  assert.equal(cue(reel,elapsed).shade,1)
  const [a,b,c,d,e,f]=shot.camera
  composeShot(view,shot,0)
  assert.deepEqual([view.tilt,view.turn,view.zoom],[a,c,e])
  for(let i=1;i<=shot.duration*60;i++){
   const {tilt,turn,zoom}=view
   composeShot(view,shot,i/60)
   assert.ok(Math.abs(view.tilt-tilt)<.04&&Math.abs(view.turn-turn)<.04)
   assert.ok(Math.abs(view.zoom-zoom)<.0003)
   assert.ok(view.zoom>=1&&view.zoom<=1.16)
   assert.equal(view.turn,view.goal)
  }
  assert.deepEqual([view.tilt,view.turn,view.zoom],[b,d,f])
  elapsed+=shot.duration
 }
 assert.equal(cue(reel,elapsed).shot,reel.shots[0])
})

test('rotation and inclination settle smoothly and photo restoration keeps the same pane',()=>{
 const lens=new Overlook()
 const tanks=[{room:5,key:'5',group:new Group(),x:0,z:0,width:14.19,depth:8.81,top:6.14}]
 lens.select(tanks)
 lens.tilt=30
 lens.incline(-40)
 lens.swivel(51)
 assert.ok(lens.advance(1/60))
 assert.ok(lens.tilt>10&&lens.tilt<30&&lens.turn>0&&lens.turn<22)
 for(let i=0;i<120;i++)lens.advance(1/60)
 assert.equal(lens.tilt,10)
 assert.equal(lens.turn,22)
 assert.ok(!lens.advance(1/60))
 for(const angle of [-22,-7,0,6,22])for(const pitch of [10,30,65,90])for(const aspect of [.45,1,1.78,2.39]){
  lens.swivel(angle);lens.incline(pitch);lens.advance(.01,true)
  lens.zoom=1.25
  lens.pan(100,-100)
  const cam=lens.frame(aspect)
  const radians=angle*Math.PI/180
  const span=14.19*Math.cos(radians)-8.81*Math.abs(Math.sin(radians))
  assert.ok(Math.abs(lens.dx)+cam.right<=span*.5+1e-6)
  assert.ok(Math.abs(cam.getWorldDirection(new Vector3()).y+Math.sin(pitch*Math.PI/180))<1e-6)
  const saved=lens.snapshot()
  lens.reset();lens.restore(saved)
  assert.deepEqual(lens.snapshot(),saved)
 }
 lens.restore({dx:0,dz:0,zoom:1,elevation:30})
 assert.equal(lens.turn,0)
})

test('dawn, daylight, sunset and night blend across the loop without a jump',()=>{
 const p=new Vector2(),q=new Vector2()
 assert.deepEqual(lightingAt(70,p).toArray(),[0,0])
 assert.deepEqual(lightingAt(151,p).toArray(),[1,0])
 assert.deepEqual(lightingAt(200,p).toArray(),[0,1])
 for(let i=0;i<=dayLength*8;i++){
  const t=i/8
  lightingAt(t,p);lightingAt(t-.016,q)
  assert.ok(p.x>=0&&p.y>=0&&p.x+p.y<=1.0000001)
  assert.ok(p.distanceTo(q)<.0011)
  assert.deepEqual(lightingAt(t+dayLength,q),p)
 }
})

test('habitat jumps reveal no answers and accepted finds survive a reload or blocked storage',()=>{
 const html=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8')
 const stops=html.split('<select id="stops"')[1].split('</select>')[0]
 const data=new Map()
 const storage=()=>({getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)})
 const log=notebook(storage)
 for(const [id,area] of clues){
  assert.ok(stops.includes('value="'+area+'"'))
  assert.ok(!log.mark(area))
  assert.ok(log.mark(id))
  assert.ok(!log.mark(id))
 }
 assert.equal(notebook(storage).seen.size,clues.length)
 assert.deepEqual(notebook(storage).seen,log.seen)
 const denied=notebook(()=>{throw Error('disabled')})
 assert.equal(denied.seen.size,0)
 assert.ok(denied.mark(clues[0][0]))
 assert.ok(!denied.mark(clues[0][0]))
})

test('calf exhales near its crest on successive passes and rays cross their current without a skip',()=>{
 const routes=largeRoutes()
 let count=0
 const p=new Vector3(),q=new Vector3()
 for(let i=0;i<7200;i++){
  const t=i/20,phase=routes.crest(t)
  if(Math.abs(phase-Math.round(phase))<.03){
   assert.ok(routes.calf(t).y>6.7)
   count++
  }
  for(let j=0;j<3;j++){
   rayPath(t,j,p)
   rayPath(t+.016,j,q)
   assert.ok(p.distanceTo(q)<.014)
  }
 }
 assert.ok(count>300)
})
