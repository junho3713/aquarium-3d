import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3,Object3D} from 'three'
import {selectSchool,schoolOrbit} from '../src/tunnel-schools.js'
import {Seabed,SwimSpace,smallBody} from '../src/swim-space.js'

const {cos,sin,min,max,sqrt}=Math
// Reference calculation from 01b8666. Compare all nine pairs in order,
// even when the neighbours are travelling at nearly the same velocity.
class ReferenceSpace extends SwimSpace {
  sharePair(b,a){
    const vx=b.travel.x-a.travel.x,vy=b.travel.y-a.travel.y,vz=b.travel.z-a.travel.z
    const margin=min(.126,.036+.31*(a.girth+b.girth))
    let need=0,nx=0,ny=0,nz=0
    for(const u of b.balls)for(const v of a.balls){
      const x=u.x-v.x,y=u.y-v.y,z=u.z-v.z
      const d2=x*x+y*y+z*z,limit=u.r+v.r
      if(d2>(limit+.32)**2||d2<1e-12)continue
      const d=sqrt(d2),gap=d-limit
      const closing=-(vx*x+vy*y+vz*z)/d
      const t=min(1,max(0,(gap-.32)/(margin-.32)))
      const correction=(closing+7*(margin-gap))*(t*t*(3-2*t))
      if(correction<=need)continue
      need=correction;nx=x/d;ny=y/d;nz=z/d
    }
    if(need<=0)return
    const amount=min(1.6,need)*this.roomBlend
    const left=amount*(a.length/(a.length+b.length)),right=amount-left
    b.crowd.x+=nx*left;b.crowd.y+=ny*left;b.crowd.z+=nz*left
    a.crowd.x-=nx*right;a.crowd.y-=ny*right;a.crowd.z-=nz*right
  }
}

function fixture(Space,circles,directBank=false){
 const bed=new Seabed(-4.6,50)
 bed.bake()
 const sea=new Space(bed,50,.96,2.735,8.75,true)
 const school=[],mesh=new Object3D(),q=new Vector3()
 if(circles){
  for(const [species,count] of [['anthias',24],['mackerel',43],['damsel',26]]){
   const g={phase:.51,members:Array.from({length:count},(_,i)=>({
    phase:i*2.399,u:i/count,y:.88*cos(2.43*i),len:.28,beat:7,angle:i*2.4,radius:.81+.33*sin(i*1.72)
   }))}
   selectSchool(g,species,count,true)
   for(const f of g.members){
    const b=smallBody(f.len,species==='damsel'?.274:.235)
    school.push({b,f,g})
   }
  }
 }else{
  for(let j=0;j<3;j++)for(const sign of [-1,1])for(let row=0;row<4;row++)for(let i=0;i<8;i++){
   const phase=school.length*2.39996
   const b=smallBody(.34+.035*sin(phase*2))
   school.push({b,phase,sign,row,y:(i%2-.5)*.305,z:(Math.floor(i/2)-1.5)*.305+j*3.1})
  }
 }
 for(const [i,{b}] of school.entries()){
  b.school=true
  b.phase=i%5/5
 }
 function step(frame){
  const t=frame/60
  sea.begin(t)
  for(const f of school){
   let bank
   if(f.g){
    schoolOrbit(f.g,f.f,t,mesh.position)
    bank=frame?.12*sin(f.f.phase+t):0
    if(!frame){
     schoolOrbit(f.g,f.f,t+.099,q).sub(mesh.position).normalize()
     mesh.rotation.set(0,Math.atan2(-q.z,q.x),Math.asin(q.y),'YZX')
    }else if(!directBank)mesh.rotation.set(bank,0,0,'YZX')
   }else{
    const {phase,sign,row,z,y}=f
    mesh.position.set(4.03+z+.065*sin(phase+.54*t)+sign*.028,3+y+.028*cos(phase+t),sign*(.75*t-2-.56*row))
    mesh.rotation.set(0,-sign*Math.PI/2,0,'YZX')
   }
   // The fast path deliberately leaves the preceding fish's rotation
   // on this shared mesh until the swimmer computes its final heading.
   sea.place(f.b,mesh,null,false,directBank?bank:undefined)
  }
 }
 return {sea,school,step}
}

for(const circles of [false,true]){
 const name=circles?'93 fish on three species orbits':'192 fish crossing in opposing shoals'
 test(name+' preserve positions, steering, tail motion and contact offsets exactly',()=>{
  const reference=fixture(ReferenceSpace,circles),current=fixture(SwimSpace,circles,true)
  for(let frame=0;frame<=500;frame++){
   reference.step(frame)
   current.step(frame)
   for(let j=0;j<current.school.length;j++){
    const a=reference.school[j].b,b=current.school[j].b
    assert.ok(a.position.equals(b.position)&&a.shift.equals(b.shift)&&a.travel.equals(b.travel))
    assert.ok(a.axis.equals(b.axis)&&a.stroke.equals(b.stroke)&&a.roll===b.roll)
    assert.ok(a.yawRate===b.yawRate&&a.pitchRate===b.pitchRate)
    for(const u of b.balls){
     const d=sqrt((u.x-b.position.x)**2+(u.y-b.position.y)**2+(u.z-b.position.z)**2)
     assert.ok(d+u.r<=b.reach)
    }
   }
  }
 })
}

test('planning skips only consecutive schoolmates, preserving foreign encounters in order',()=>{
 const sea=new SwimSpace({columns:[]},50,.96,2.735,8.75)
 const a={silver:true},b={cats:true}
 const fish=[a,a,a,b,b,null,null,a,a,b,a,a].map((pilot,i)=>{
  const f=smallBody(.25,.235,pilot)
  f.school=true
  f.position.set(50.1+i*.127,3,1+.024*(i%3))
  f.axis.set(1,0,0)
  f.cruise.x=f.velocity.x=i<6?.75:-.75
  return f
 })
 function plan(f,full){
  // An ungrouped query visits the complete chain. Give encounter the
  // actual swimmer so its self, partner and school checks still apply.
  const query=full?{...f,reef:null,lane:f.lane.clone()}:f
  const visits=[]
  sea.encounter=(_,other,p)=>{
   visits.push(fish.indexOf(other))
   SwimSpace.prototype.encounter.call(sea,f,other,p)
  }
  sea.plan(query,f.position)
  return {visits,partner:fish.indexOf(query.partner),lane:[...query.lane],
   goal:[...sea.goal],score:sea.score,pressure:sea.pressure}
 }
 for(const order of [fish,fish.slice().reverse(),fish.filter(f=>f.reef===a)]){
  sea.active.push(...order)
  sea.begin(1)
  for(const f of order){
   const expected=plan(f,true)
   assert.equal(expected.visits.length,order.length)
   if(f.reef)expected.visits=expected.visits.filter(i=>fish[i].reef!==f.reef)
   if(f===fish[0]&&order===fish){
    assert.ok(expected.pressure>0)
    assert.equal(expected.visits.length,5)
   }
   assert.deepEqual(plan(f,false),expected)
  }
 }
})

test('the fastest converging pair still reacts on the near side of the cutoff',()=>{
 const testbed=new SwimSpace({columns:[]},50,.96,2.735,8.75)
 testbed.begin(0);testbed.begin(1/60)
 const a=smallBody(.37),b=smallBody(.37)
 const margin=min(.126,.036+.31*(a.girth+b.girth))
 for(const speed of [0,.026,.66,1.4,2.1])for(const delta of [-1e-8,1e-8]){
  const gap=min(.32,margin+speed/7)+delta
  const separation=gap+a.balls[0].r+b.balls[0].r+.76*a.length
  a.crowd.set(0,0,0);b.crowd.set(0,0,0)
  a.travel.x=-speed
  for(const p of a.balls)p.x=separation+p.local.x
  for(const p of b.balls)p.x=-p.local.x
  testbed.sharePair(a,b,separation**2)
  assert.equal(a.crowd.x>0,delta<0)
  assert.equal(b.crowd.x<0,delta<0)
 }
})

// Replay one dense frame, isolating the hot loop from the renderer,
// setup and fixture construction. Timing is informational only.
if(process.env.SWIM_BENCH)test('median nanoseconds per candidate pair',()=>{
 for(const circles of [false,true]){
  const {sea,step}=fixture(SwimSpace,circles),pairs=[]
  for(let i=0;i<248;i++)step(i)
  sea.sharePair=(a,b,center2)=>pairs.push(a,b,center2)
  sea.begin(248/60)
  delete sea.sharePair
  function measure(Space){
   const target=new Space({columns:[]},50,.96,2.735,8.75)
   target.roomBlend=sea.roomBlend
   const loops=Math.ceil(300000*3/pairs.length)
   const start=performance.now()
   for(let j=0;j<loops;j++)for(let i=0;i<pairs.length;i+=3)target.sharePair(pairs[i],pairs[i+1],pairs[i+2])
   return Math.round((performance.now()-start)*3e6/(pairs.length*loops))
  }
  const before=[],after=[]
  for(let i=0;i<9;i++){
   if(i%2){before.push(measure(ReferenceSpace));after.push(measure(SwimSpace))}
   else{after.push(measure(SwimSpace));before.push(measure(ReferenceSpace))}
  }
  const median=a=>a.sort((a,b)=>a-b)[4]
  console.log({pairs:pairs.length/3,before:median(before),after:median(after)})
 }
})
