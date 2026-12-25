import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3,PerspectiveCamera} from 'three'
import {R,floorY,walkHalfWidth,insideGate} from '../src/course.js'
import {reefSpecies,reefOutlines,reefPortrait} from '../src/reef-gallery.js'
import {StudyCamera} from '../src/study-camera.js'
const loc=(a,x,y)=>new Vector3(R-(R-x)*Math.cos(a/R),y,-(R-x)*Math.sin(a/R))

test('each reef skin has its own observation window and matching visitor label',()=>{
 const page=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8')
 assert.equal(new Set(reefSpecies.map(s=>s.id)).size,reefOutlines.length)
 for(const [i,{id,name}] of reefSpecies.entries()){
  assert.ok(page.includes('<option value="'+id+'">'+name+'</option>'))
  const {station,offset}=reefPortrait(i,loc)
  assert.ok(!insideGate(station,1.7)&&Math.abs(offset)<walkHalfWidth(station))
 }
})

test('both ends of the moving reef fish stay in view on narrow and wide displays',()=>{
 for(const [i,{id,size,side}] of reefSpecies.entries()){
  const {station,offset,route}=reefPortrait(i,loc)
  for(const aspect of [.38,.64,1,1.78,2.42]){
   const tracker=new StudyCamera(id,true)
   const fov=60+24*Math.max(0,1.18-aspect)
   const eye=loc(station,offset,floorY(station)+1.58)
   const lens=new PerspectiveCamera(fov,aspect,.02,200)
   lens.position.copy(eye)
   for(let frame=0;frame<900;frame++){
    const t=frame/20,position=route(t)
    const v=route(t+.01).sub(route(t-.01)).divideScalar(.02)
    assert.ok(v.length()>.016&&v.length()<.54)
    assert.ok(side*(R-Math.hypot(R-position.x,position.z))>3.45)
    const {yaw,pitch,zoom}=tracker.update({o:{position},length:size},eye,t,fov,aspect)
    lens.rotation.set(pitch,yaw,0,'YXZ')
    lens.zoom=zoom
    lens.updateProjectionMatrix()
    lens.updateMatrixWorld()
    for(const end of [-.5,.5]){
     const p=position.clone().addScaledVector(v.normalize(),end*size).project(lens)
     assert.ok(Math.abs(p.x)<1&&Math.abs(p.y)<1&&p.z<1&&p.z>0,id+' at '+t+'s on '+aspect)
    }
   }
  }
 }
})
