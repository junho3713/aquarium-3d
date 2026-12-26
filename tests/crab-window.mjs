import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {crabStops,extension,section,stops} from '../src/annex-route.js'
import {crabFrame} from '../src/crab-window.js'
import {foragePeriod} from '../src/crab-rig.js'
import {programs} from '../src/discovery.js'
import {kit} from '../src/landscapes.js'
import {buildTrench} from '../src/spider-crabs.js'
function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...point((i%(n+1))/n,Math.floor(i/(n+1))/m))
 return g
}

test('The crab limbs and the meal fit the moving and fixed compositions over two full cycles',()=>{
 const group=new T.Group(),residents=[],motion=[]
 const mesh=(g,m)=>{const o=new T.Mesh(g,m);group.add(o);return o}
 const material=(_f,_v,opts={},uniforms={})=>new T.ShaderMaterial({...opts,uniforms})
 const k=kit({grid,mesh,material},null,8261)
 const school=Array.from({length:3},()=>[new T.BoxGeometry(),material()])
 buildTrench({k,group,material,residents,motion,animal:([g,m])=>mesh(g,m),school})
 const crab=residents[0].o,food=group.children.find(o=>o.name==='Clam meat')
 const {position,uv}=crab.geometry.attributes
 const ends=[],tip=new T.Vector3()
 for(let i=0;i<position.count;i++){
  const id=uv.getX(i)
  if((id>=3&&id<=6&&(position.getY(i)<.03||position.getY(i)>1.35||Math.abs(position.getX(i))>1.51))||(id>=11&&position.getY(i)>.516)){
   if(i%5===0)ends.push([new T.Vector3().fromBufferAttribute(position,i),id])
  }
 }
 for(const still of [true,false])for(const portrait of [true,false])for(const feed of [false,true]){
  const aspect=portrait?390/844:16/9
  const fov=60+Math.max(0,1.18-aspect)*24
  const [x,d,y]=crabStops[feed?'crab-feed':'spider-crab']
  const [sx,sd]=stops[feed?'crab-feed':'spider-crab']
  assert.equal(x,sx)
  assert.equal(sd,d+extension)
  assert.equal(section({x,d:sd}),3)
  assert.ok(d>=13.95)
  const c=new T.PerspectiveCamera(fov,aspect,.035,85)
  c.position.set(x,y,-d)
  const stat={h:0,v:0,rate:0}
  let prev=crabFrame(0,feed,aspect,fov,still)
  for(let j=1;j<=720;j++){
   const t=j/18
   for(const move of motion)move(t)
   crab.updateMatrix()
   const m=crab.material.uniforms.chelae.value,feet=crab.material.uniforms.feet.value
   const frame=crabFrame(t,feed,aspect,fov,still)
   stat.rate=Math.max(stat.rate,Math.abs(frame.zoom-prev.zoom)*18)
   prev=frame
   assert.ok(frame.zoom>.3&&frame.focus>0&&frame.zoom<6)
   c.rotation.set(frame.pitch+.17,frame.heading,0,'YXZ')
   c.zoom=frame.zoom;c.updateProjectionMatrix();c.updateMatrixWorld()
   if(feed&&food.visible){
    tip.copy(food.position).project(c)
    stat.h=Math.max(stat.h,Math.abs(tip.x)); stat.v=Math.max(stat.v,Math.abs(tip.y))
   }
   if(feed)continue
   for(const [p,id] of ends){
    tip.copy(p)
    if(id>=11)tip.applyMatrix4(m[id-11])
    else{
     const f=feet[id-3+(p.x>0?4:0)]
     tip.x+=f.x;tip.y+=f.y
    }
    tip.applyMatrix4(crab.matrix).project(c)
    stat.h=Math.max(stat.h,Math.abs(tip.x)); stat.v=Math.max(stat.v,Math.abs(tip.y))
   }
  }
  assert.ok(stat.h>.1&&stat.h<.92&&stat.v>.1&&stat.v<.86,JSON.stringify(stat))
  assert.ok(stat.rate<(still?1e-8:1.1))
 }
})

test('Meal tour leaves room for a whole pick-up and transfer even when arriving mid-cycle',()=>{
 const {shots}=programs.find(p=>p.id==='feeding')
 assert.equal(shots.reduce((n,s)=>n+s.duration,0),154)
 assert.ok(shots.find(s=>s.id==='crab-feed').duration>=foragePeriod+8.45-1.18+2*1.16)
})
