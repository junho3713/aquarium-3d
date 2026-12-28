import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {floatingOtter} from '../src/otter-cove.js'
import {ayuSchool,ayuPose} from '../src/ayu.js'
import {brookFish,amagoPose,chubPose,forage} from '../src/brook-fish.js'

test('the companion otter drifts alongside the adult and back into the cove',()=>{
 const adult=new Float64Array(5),mate=new Float64Array(5)
 const resting=[]
 for(let lap=-1;lap<=5;lap++){
  let near=0,far=0
  for(let i=0;i<48*24;i++){
   const t=lap*48+i/24
   const x=mate[0],z=mate[2]
   floatingOtter(t,false,adult)
   floatingOtter(t,true,mate)
   if(i)assert.ok(Math.hypot(x-mate[0],z-mate[2])<.52/24)
   assert.ok(Math.hypot(adult[0]-mate[0],adult[2]-mate[2])>1.68)
   if(mate[2]> -1.5)near++
   if(mate[2]< -3.2)far++
   if(mate[2]< -3.4)resting.push(mate[0])
  }
  assert.ok(near>4*24&&far>4*24)
 }
 assert.ok(Math.max(...resting)-Math.min(...resting)>1.3)
})

test('the current changes the turning points of all three schools between visits',()=>{
 const p=new T.Vector3()
 for(const [pose,rate] of [[ayuPose,.123],[amagoPose,.181],[chubPose,.204]]){
  const period=2*Math.PI/rate,turns=[]
  for(let i=0;i<8;i++){
   let near=-Infinity,far=Infinity
   for(let s=0;s<period;s+=1/12){
    pose(i*period+s,p)
    near=Math.max(near,p.z)
    far=Math.min(far,p.z)
   }
   assert.ok(near> -1.55)
   turns.push(far)
  }
  assert.ok(Math.max(...turns)-Math.min(...turns)>.42,pose.name)
 }
})

test('the three stream schools pass the glass in separate lanes, including feeding dives',()=>{
 const group=new T.Group(),residents=[],motion=[]
 const material=(_body,_pose,opts,uniforms)=>new T.ShaderMaterial({...opts,uniforms})
 const mesh=(g,m)=>{const o=new T.Mesh(g,m);group.add(o);return o}
 const grid=(n,m,fn)=>{
  const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
  for(let i=0;i<p.count;i++)p.setXYZ(i,...fn(i%(n+1)/n,Math.floor(i/(n+1))/m))
  return g
 }
 const context={k:kit({grid,material,mesh},null,14401),group,material,residents,motion}
 ayuSchool(context)
 brookFish(context,new Map())
 const swimmers=residents.filter(f=>f.model!=='ayu'&&f.model!=='sculpin')
 const divers=swimmers.filter(f=>f.model==='chub').filter((_,i)=>i%6===2)
 assert.equal(swimmers.length,19)
 assert.equal(divers.length,2)
 const ayu=residents.filter(f=>f.model==='ayu').flatMap(({o,length,featured})=>
  o.material.uniforms.station.value.slice(0,featured?1:5).map(slot=>({o,slot,length,p:new T.Vector3()})))
 const matrix=new T.Matrix4(),limits=swimmers.map(()=>new T.Box3())
 const last=swimmers.map(()=>new T.Quaternion())
 for(let i=0;i<180*12;i++){
  const t=i/12
  for(const update of motion)update(t)
  for(const fish of ayu)fish.p.setFromMatrixPosition(matrix.multiplyMatrices(fish.o.matrix,fish.slot))
  for(const [j,{o,length}] of swimmers.entries()){
   const p=o.position
   limits[j].expandByPoint(p)
   assert.ok(p.z+length/2<-.36&&p.y<1.54&&p.y>.64)
   if(i)assert.ok(last[j].angleTo(o.quaternion)<.29)
   last[j].copy(o.quaternion)
   for(const fish of ayu)assert.ok(p.distanceTo(fish.p)>.5*(length+fish.length))
   for(let k=0;k<j;k++)assert.ok(p.distanceTo(swimmers[k].o.position)>.5*(length+swimmers[k].length))
  }
  for(const {o} of divers){
   const side=Math.sign(o.position.x)
   if(forage(t,side)===1)assert.ok(o.position.distanceTo(new T.Vector3(2.71*side,.656,-.729))<1e-6)
  }
 }
 for(const [j,{min,max}] of limits.entries()){
  assert.ok(max.z>(swimmers[j].model==='amago'?-2:-1.02))
  assert.ok(max.z-min.z>.5)
 }
})
