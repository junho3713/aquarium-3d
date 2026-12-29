import test from 'node:test'
import assert from 'node:assert/strict'
import {PerspectiveCamera,Vector3} from 'three'
import {R,floorY} from '../src/course.js'
import {playView,playSide,playStart,playEnd,playWindow,playZoom,pufferRoute,playfulRoute} from '../src/puffer-play.js'

const route=playfulRoute(),s=playWindow-1.36
function cameraAt(t,aspect){
 const fov=60+24*Math.max(0,1.18-aspect)
 const cam=new PerspectiveCamera(fov,aspect,.1,100)
 const radius=R-playSide(aspect)
 cam.position.set(R-radius*Math.cos(s/R),floorY(s)+1.58,-radius*Math.sin(s/R))
 cam.lookAt(playView(t))
 cam.zoom=playZoom(t,aspect,fov)
 cam.updateMatrixWorld()
 cam.updateProjectionMatrix()
 return cam
}
function nose(t){
 const along=route(t+.32).sub(route(t-.32)).normalize()
 const up=new Vector3(0,1,0).addScaledVector(along,-along.y).normalize()
 return route(t).addScaledVector(along,.925).addScaledVector(up,-.059)
}

const screens=[.36,390/844,.8,.87,1,1.18,4/3,16/9,2.4]
test('both nudges, the floating puffer and the diving calf stay in the pane after rotation',()=>{
 for(const aspect of screens){
  let previous
  for(let i=0;i<=Math.floor((playEnd-playStart)*60);i++){
   const t=playStart+i/60,cam=cameraAt(t,aspect)
   const fish=pufferRoute(t)
   const depth=-fish.clone().applyMatrix4(cam.matrixWorldInverse).z
   // Include the tip of a raised spine, even during partial inflation.
   const radius=.206*cam.projectionMatrix.elements[5]/depth
   const p=fish.project(cam)
   assert.ok(depth>0&&Math.abs(p.x)+radius/aspect<.88&&Math.abs(p.y)+radius<.73)
   if(t<=10.3){
    const beak=nose(t).project(cam)
    assert.ok(Math.abs(beak.x)<.38&&Math.abs(beak.y)<.85)
   }
   if(t<=8.3)assert.ok(Math.abs(route(t).project(cam).x)<.87)
   if(previous){
    assert.ok(previous.point.distanceTo(p)<.013)
    assert.ok(Math.abs(cam.zoom/previous.zoom-1)<.015)
   }
   previous={point:p,zoom:cam.zoom}
  }
 }
})

test('the second tap brings the spines closer without a push in reduced motion',()=>{
 for(const a of screens){
  const {fov}=cameraAt(playStart,a)
  const at=t=>playZoom(t,a,fov)
  assert.ok(at(5.31)>at(playStart)*1.5)
  assert.ok(at(7.355)>at(5.31)*1.24)
  assert.equal(at(9.82),at(playStart))
  assert.equal(playZoom(7.355,a,fov,true),at(playStart))
  assert.equal(at(playEnd),1)
 }
})

test('changing the pane width no longer snaps the eye to a different window',()=>{
 for(let i=1;i<1200;i++){
  const a=.35+i*.001
  assert.ok(Math.abs(playSide(a)-playSide(a-.001))<.004)
 }
})
