import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,Vector3,Vector4} from 'three'
import {rayPath,closestRay,balcony,RayLens} from '../src/ray-camera.js'
import {extension,stops,section,advance} from '../src/annex-route.js'

const {abs,cos,sin,min,max,PI,tan,hypot}=Math
const ray=i=>{
 const o=new Group()
 o.scale.setScalar(.86+.104*i)
 o.userData.spine=new Vector4()
 return o
}
const tips=[[-.48,.09,1.79],[-.48,.09,-1.79],[1.04,.091,0],[.02,.275,0],[-3.49,-.024,-.074]]
const sample=(o,t,x,y,z,phase)=> {
 const span=abs(z)/1.79,tail=max(-x,0)
 const {w,z:b}=o.userData.spine
 const s=min(1,max(0,(tail-.9)/2.7))
 const lift=.758*span*span*sin(t*1.19-2.7*span+x*.72+phase)
 return new Vector3(x,y+.13*b*tail*tail+lift,z+.15*w*tail*tail+.24*s*s*(3-2*s)*cos(t*1.2+x))
  .multiply(o.scale).applyQuaternion(o.quaternion).add(o.position)
}
test('three lagoon discs and flexing whips leave the full coral and scad lanes clear',()=>{
 const animals=[0,1,2].map(ray)
 for(let tick=0;tick<5400;tick++){
  const t=tick/18
  for(const [i,o] of animals.entries()){
   rayPath(t,i,o.position,o)
   for(const p of tips){
    const q=sample(o,t,...p,0)
    assert.ok(q.y>.54&&q.y<3.68,'sand and surface')
    assert.ok(abs(q.x)<6.53&&-q.z<29.8&&-q.z>20.81,'side, rear and glass')
   }
   // Even at the extreme wing beat the rear bank stays open.
   const phi=-t*1.19+2.7+.48*.72
   for(const dir of [-1,1])for(const s of [-1,1]){
    const q=sample(o,t,-.48,.09,s*1.79,phi+dir*PI/2)
    assert.ok(q.y>.5&&q.y<3.69&&abs(q.x)<6.53&&-q.z<29.8&&-q.z>20.81)
   }
  }
 }
})
test('the raised gallery lens has an unobstructed approach and a continuous turn',()=>{
 const out=new Vector3()
 const [,d,,,factor,lift]=stops['eagle-ray']
 assert.ok(factor>0)
 for(const aspect of [.443,1,1.9]){
  const fov=60+max(0,1.18-aspect)*24
  for(let i=0;i<3;i++){
   const q=ray(i),last=new Vector3()
   let first=true
   for(let step=0;step<2500;step++){
    const t=step/30
    const zoom=balcony(t,i,d-extension,lift,aspect,fov,false,out)
    const wing={x:out.x,d}
    advance(wing,0,0,0)
    assert.equal(section(wing),2)
    assert.equal(wing.x,out.x)
    assert.equal(wing.d,d)
    assert.ok(zoom>=.45&&zoom<5)
    rayPath(t,i,q.position)
    const dx=out.x-q.position.x,dd=-q.position.z-d+extension
    const angle=Math.atan2(dx,dd),pitch=Math.atan2(q.position.y-1.58-lift,hypot(dx,dd))
    const view=tan(PI*fov/360)/zoom
    assert.ok(abs(angle-out.y)<view*aspect*.205&&abs(pitch-out.z)<view*.19)
    if(!first)assert.ok(out.distanceTo(last)<.031,'no jump at turn')
    last.copy(out);first=false
    const selected=closestRay(t)
    assert.ok([0,1,2].includes(selected))
    assert.ok(cos(t*.185+selected*2*PI/3+.59)>.4999)
   }
  }
 }
})
test('the tunnel lens follows both discs continuously over the angle seam and reframes a resize',()=>{
 const rays=[ray(0),ray(1)],eye=new Vector3(),lens=new RayLens()
 const last={}
 for(let k=0;k<1440;k++){
  const a=2*PI*k/1440
  rays.forEach((o,i)=>{
   o.position.set(5*sin(a-.23*i),1.5+1.43*i,5*cos(a-.23*i))
   o.rotation.set(.13,a-.41,.021)
  })
  const aspect=k<720?1.78:.465
  const snap=lens.update(rays,eye,k/60,60,aspect)
  assert.equal(snap,k===0||k===720)
  assert.ok(lens.zoom>=.54&&lens.zoom<=4.33)
  if(!snap){
   assert.ok(abs(lens.yaw-last.yaw)<.03)
   assert.ok(abs(lens.pitch-last.pitch)<.012)
   assert.ok(abs(lens.zoom/last.zoom-1)<.006)
  }
  Object.assign(last,{yaw:lens.yaw,pitch:lens.pitch,zoom:lens.zoom})
 }
})
