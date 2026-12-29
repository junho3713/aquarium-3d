import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3,MeshBasicMaterial} from 'three'
import {emperorGarden,emperorPane,emperorStillZoom} from '../src/emperor-window.js'
import {advancePilot} from '../src/reef-behavior.js'
import {StudyCamera} from '../src/study-camera.js'
import {Seabed} from '../src/swim-space.js'
import {floorY,R,walkHalfWidth,insideGate} from '../src/course.js'
import {programs} from '../src/discovery.js'

const {cos,sin,atan2,hypot,abs,tan,PI}=Math
const loc=(s,x,y)=>new Vector3(R-(R-x)*cos(s/R),y,-(R-x)*sin(s/R))
const stages=['emperor-young','emperor']

test('the markings tour introduces both views of the same reef in growth order',()=>{
 const film=programs.find(x=>x.id==='patterns')
 assert.deepEqual(film.shots.slice(0,2).map(shot=>shot.id),stages)
 const [young,adult]=stages.map(id=>emperorPane(id,27))
 assert.equal(young.alternate,stages[1])
 assert.equal(adult.alternate,stages[0])
 assert.ok(young.length*4<adult.length)
 assert.notEqual(young.pilot.seed,adult.pilot.seed)
})

test('both lenses keep the entire fish in frame through turns and phone rotation',()=>{
 const {batch,bounds,center}=emperorGarden((a,b,options)=>new MeshBasicMaterial(options),loc)
 const bed=new Seabed(-4.6,R)
 bed.add(batch)
 bed.bake()
 assert.ok(bounds.containsPoint(center))
 for(const id of stages){
  const pane=emperorPane(id,431)
  const {station,offset,length,route,pilot,lateral,height}=pane
  const eye=loc(station,offset,floorY(station)+1.58)
  const mid=loc(station,lateral,floorY(station)+height).sub(eye)
  const pan=new StudyCamera(id,true)
  const world={bed,obstacles:[]}
  assert.ok(offset<walkHalfWidth(station)&&!insideGate(station,1))
  for(let i=0;i<1800;i++){
   const t=i/30
   const aspect=[.425,1.6,2.16][Math.floor(i/150)%3]
   const fov=60+Math.max(0,1.18-aspect)*24
   advancePilot(pilot,t,world)
   const position=route(t)
   assert.ok(position.y-bed.at(position.x,position.z)>.31*length)
   pan.update({o:{position},length},eye,t,fov,aspect)
   const p=position.sub(eye)
   function fits(yaw,pitch,zoom,tracking){
    const half=tan(fov*PI/360)/zoom
    const x=abs(sin(atan2(-p.x,-p.z)-yaw))
    const y=abs(sin(atan2(p.y,hypot(p.x,p.z))-pitch))
    const size=length/(2*p.length())
    assert.ok(x+size<aspect*half,id+' width at '+t)
    assert.ok(y+.72*size<half,id+' height at '+t)
    if(tracking)assert.ok(size/(aspect*half)>.39,id+' fill')
   }
   fits(pan.yaw,pan.pitch,pan.zoom,true)
   fits(atan2(-mid.x,-mid.z),atan2(mid.y,hypot(mid.x,mid.z)),
        emperorStillZoom(pane,mid.length(),{aspect,fov}),false)
  }
 }
})
