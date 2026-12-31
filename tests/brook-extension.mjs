import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {brookClimate} from '../src/brook-climate.js'
import {brookLife} from '../src/brook-life.js'
import {brookSound} from '../src/brook-sound.js'
import {streamCover} from '../src/stream-cover.js'
import {kit} from '../src/landscapes.js'
import {juvenilePool} from '../src/brook-nursery.js'
import {stream} from '../src/meadow-route.js'

test('the two quiet pockets stay inside the pane, glide through turns and freeze exactly',()=>{
 for(const fps of [12,30,90])for(const diver of [true,false]){
  for(let i=0;i<(diver?3:12);i++){
   const move=juvenilePool(diver,i,9121)
   let prev=move(0,0,0),p=prev.p.clone(),yaw=prev.yaw,pitch=0,air=false,dives=0
   for(let n=1;n<=fps*78;n++){
    const t=n/fps,pose=move(t,t>33?1:0,0)
    const {x,y,z}=pose.p
    assert.ok(z<-.066&&z>-.445&&y>.53&&y<1.64)
    assert.ok(Math.abs(x-(diver?-2.41:2.29))<1.09)
    assert.ok(Math.abs(pose.pitch-pitch)<2/fps)
    assert.ok(Math.abs(pose.yaw-yaw)<2.25/fps)
    assert.ok(Math.abs(pose.yaw-yaw)*.061<Math.hypot(x-p.x,z-p.z)+1e-8)
    if(pose.air>.94){
     assert.ok(diver&&y>1.60&&pose.pitch<-.72)
     air=true
    }
    if(air&&y<1.12){dives++;air=false}
    p.copy(pose.p);yaw=pose.yaw;pitch=pose.pitch
    if(n%31===0){
     const frozen=move(t,0,1)
     assert.ok(frozen.p.equals(p)&&frozen.pitch===pitch&&frozen.yaw===yaw)
    }
   }
   if(diver)assert.ok(dives>=2)
  }
 }
})

test('the winter pool gives shoals longer rests and more shelter below the surface',()=>{
 function samples(season){
  const c=brookClimate()
  c.set(season,0,true)
  let activity=0,height=0
  for(let i=0;i<12;i++){
   const life=brookLife(i+3,c)
   const fish=life.swimmer('amago',[1.3,1,-2],.3)
   for(let n=1;n<=1600;n++){
    const t=n*.08
    c.update(t);life.update(t)
    activity+=fish.speed
    height+=fish.p.y
   }
  }
  return {activity,height}
 }
 const summer=samples('summer'),winter=samples('winter')
 assert.ok(winter.activity<summer.activity*.85)
 assert.ok(winter.height<summer.height)
})

test('foliage keeps a single 16-bit mesh, glass clearance and a cheaper low profile',()=>{
 const material=()=>new T.MeshBasicMaterial()
 const k=kit({mesh:(g,m)=>new T.Mesh(g,m),material},null,515)
 const climate=brookClimate(),mesh=streamCover({k,material,climate})
 const {geometry:g}=mesh
 assert.equal(k.objects.length,1)
 assert.ok(g.index.array instanceof Uint16Array)
 assert.equal(g.drawRange.count,g.index.count)
 climate.coverBudget(true)
 assert.ok(g.drawRange.count<.75*g.index.count&&g.drawRange.count%3===0)
 climate.coverBudget(false)
 assert.equal(g.drawRange.count,g.index.count)
 const {position,uv}=g.attributes
 for(let i=0;i<position.count;i++){
  const z=position.getZ(i),margin=uv.getX(i)===2?.055:0
  assert.ok(z+margin<0&&z-margin> -8.55)
  assert.ok(Math.abs(position.getX(i))<8.13&&position.getY(i)<5.38)
 }
})

test('turning round swaps the two falls, leaving the stream fades the whole mix',()=>{
 const params=[],nodes=[]
 const param=()=>{const p={setTargetAtTime(v){this.value=v},setValueAtTime(v){this.value=v},cancelScheduledValues(){}}
 params.push(p);return p}
 const node=()=>{const n={connect(other){return other},start(){}};nodes.push(n);return n}
 const ctx={currentTime:0,createGain:()=>({...node(),gain:param()}),
  createStereoPanner:()=>({...node(),pan:param()}),
  createBufferSource:node,createBiquadFilter:()=>({...node(),frequency:{},Q:{}})}
 const c=brookClimate(),camera=new T.PerspectiveCamera(),root=new T.Group()
 c.impactAge=new T.Vector4(1,1,1,1)
 camera.position.set(stream.x,1.58,-stream.glass+3)
 camera.updateMatrixWorld()
 const update=brookSound(ctx,node(),{},root,0,c)
 update(true,camera,0,0,false)
 assert.ok(params[2].value<0&&params[4].value>0)
 const count=nodes.length
 camera.rotation.y=Math.PI
 camera.updateMatrixWorld()
 ctx.currentTime=.1
 update(true,camera,.1,0,false)
 assert.ok(params[2].value>0&&params[4].value<0)
 assert.equal(nodes.length,count)
 update(false,camera,.1,0,false)
 assert.equal(params[0].value,0)
})
