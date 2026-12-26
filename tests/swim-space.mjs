import test from 'node:test'
import assert from 'node:assert/strict'
import {BoxGeometry,Mesh,Object3D,Vector3} from 'three'
import {Seabed,SwimSpace,smallBody} from '../src/swim-space.js'

test('collision cells forget stale neighbours after a crowd thins, pauses or moves',()=>{
 const sea=new SwimSpace({columns:[]},50,.96,2.735,8.75)
 const p=new Vector3(51,3,1)
 function probe(){
  const fish=smallBody(.4)
  fish.balls.length=1
  fish.balls[0].r=.125
  return fish
 }
 const b=probe()
 const reserve=dx=>sea.reserve(probe(),p.clone().add(new Vector3(dx,0,0)))
 sea.begin(1)
 for(let i=0;i<48;i++)reserve(0)
 assert.equal(sea.contact(b,p,null),.25)
 // A second draw while paused must not see the first draw's occupants.
 sea.begin(1)
 reserve(-.1875)
 reserve(.1875)
 assert.equal(sea.contact(b,p,null),.0625)
 assert.equal(sea.push.x,1)
 sea.begin(1+1/60)
 const previous=p.clone()
 p.x+=10
 reserve(.1875)
 assert.equal(sea.contact(b,previous,null),0)
 assert.equal(sea.contact(b,p,null),.0625)
 assert.equal(sea.push.x,-1)
 sea.begin(0)
 assert.equal(sea.contact(b,p,null),0)
 assert.equal(sea.contact(b,previous,null),0)
})

// Coming back from a one-school portrait can make a much larger
// neighbour visible where a small fish is already swimming.
for(const hz of [30,60,120])test('returning to the tunnel does not launch a displaced fry at '+hz+' Hz',()=>{
 const sea=new SwimSpace({columns:[],sand:-2,at:()=>-2},26,.96,2.735,8.75)
 const small=smallBody(.128),large=smallBody(.43)
 const o=new Object3D(),neighbour=new Object3D()
 const limit=1.06+2.25*small.length
 const prev=new Vector3()
 for(let frame=-4;frame<12;frame++){
  const t=1+frame/hz
  sea.begin(t)
  if(frame>=0){
   neighbour.position.set(-8+.24*t,3,0)
   sea.place(large,neighbour)
  }
  prev.copy(o.position)
  o.position.set(-8+.24*t,3,.038)
  sea.place(small,o)
  if(frame<0)continue
  for(const p of small.balls)for(const q of large.balls)
   assert.ok(Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z)>=p.r+q.r-.00011)
  const speed=prev.distanceTo(o.position)*hz
  if(frame===0)assert.ok(speed>limit*2,'fixture must force an immediate correction')
  else assert.ok(speed<=limit+.01,'kept the speed of the displacement '+speed)
  assert.ok(small.travel.length()<=limit+1e-8)
  assert.ok(small.velocity.length()<=limit+1e-8)
 }
})

// Two free swimmers in open water, far enough from the tunnel and floor
// that all deviations come from the encounter. Lengths and speeds in SI.
function encounter(hz,angle,speed,offset){
 const sea=new SwimSpace({columns:[],sand:-2,at:()=>-2},26,.96,2.735,8.75)
 const a=smallBody(.56),b=smallBody(.54)
 const first=new Object3D(),second=new Object3D()
 const forward=new Vector3(1,0,0),previous=new Vector3()
 let initialTurn=false,minForward=Infinity,maxStep=0,maxBend=0
 for(let i=-2*hz;i<=3*hz;i++){
  const s=i/hz
  sea.begin(s+2)
  first.position.set(-7+Math.cos(angle)*s,3,-Math.sin(angle)*s)
  first.rotation.set(0,angle,0)
  second.position.set(-7+s*speed,3,offset)
  second.rotation.set(0,speed<0?Math.PI:0,0)
  sea.place(a,first);sea.place(b,second)
  for(const p of a.balls)for(const q of b.balls)
   assert.ok(Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z)>=p.r+q.r-.00011,'body intersection')
  const axis=forward.clone().applyQuaternion(second.quaternion)
  const bend=Math.hypot(axis.y,axis.z)
  maxBend=Math.max(maxBend,bend)
  if(s<-.45&&bend>.025)initialTurn=true
  if(i>-2*hz){
   maxStep=Math.max(maxStep,previous.distanceTo(second.position)*hz)
   minForward=Math.min(minForward,Math.sign(speed)*(second.position.x-previous.x)*hz)
  }
  previous.copy(second.position)
 }
 assert.ok(b.shift.length()<.025,'failed to return to course')
 return {initialTurn,minForward,maxStep,maxBend}
}

for(const hz of [30,60,120]){
 for(const [name,angle,speed,offset] of [
  ['head on',0,-1,0],['crossing',Math.PI/2,.75,0],['passing',0,1.4,.06]
 ])test(name+' at '+hz+' Hz',()=>{
  const result=encounter(hz,angle,speed,offset)
  assert.ok(result.initialTurn,'no heading change before contact')
  assert.ok(result.minForward>0,'pushed backwards')
  assert.ok(result.maxStep<2.25,'sudden displacement')
 })
}
test('separated lanes stay straight',()=>{
 assert.ok(encounter(60,0,-1,.9).maxBend<1e-10)
})

for(const hz of [30,60,120])test('school member banks through a turn at '+hz+' Hz',()=>{
 const sea=new SwimSpace({columns:[],sand:-2,at:()=>-2},26,.96,2.735,8.75)
 const b=smallBody(.36),o=new Object3D(),last=new Vector3()
 let lastRate=0,angle=0
 for(let frame=0;frame<=5*hz;frame++){
  const t=frame/hz
  sea.begin(t)
  last.copy(o.position)
  o.position.set(-8+Math.sin(t),3,Math.cos(t))
  // A reused draw slot supplies no heading after the initial frame.
  o.rotation.set(0,0,0,'YZX')
  sea.place(b,o)
  if(frame){
   const travel=o.position.clone().sub(last).normalize()
   assert.ok(travel.dot(b.axis)>.94,'body slides across the path')
   assert.ok(Math.abs(b.yawRate-lastRate)*hz<13.001,'angular acceleration')
   angle+=b.yawRate/hz
  }
  lastRate=b.yawRate
 }
 assert.ok(angle>4.6,'turn lost at the wrap through pi')
 assert.ok(b.roll<-.06&&b.stroke.z<-.08,'tail and bank should follow the bend')
 const p=o.position.clone(),q=o.quaternion.clone(),stroke=b.stroke.clone()
 sea.begin(5)
 o.position.set(-8+Math.sin(5),3,Math.cos(5))
 o.rotation.set(0,0,0,'YZX')
 sea.place(b,o)
 assert.ok(o.position.distanceTo(p)<1e-8&&q.angleTo(o.quaternion)<1e-6,'paused pose changed')
 assert.deepEqual(b.stroke,stroke)
 sea.begin(1)
 o.position.set(-10,3,1)
 o.rotation.set(0,0,0,'YZX')
 sea.place(b,o)
 assert.ok(b.axis.x>.999&&b.yawRate===0&&b.stroke.z===0,'turn carried over a seek')
})

test('lowering the reef also lowers its collision surface',()=>{
 const bed=new Seabed(-4.6,50),rock=new Mesh(new BoxGeometry(2,2,2))
 rock.position.set(50,-2.25,0)
 rock.rotation.y=Math.PI/4
 bed.add(rock)
 bed.bake()
 assert.ok(Math.abs(bed.at(50,0)+1.25)<1e-5)
})

// Two dense, opposing schools. Place one entire school first to expose
// one-sided corrections that can eject a member of the second school.
for(const hz of [30,60,120])test('64 fish pass through a narrow shoal at '+hz+' Hz',()=>{
 const sea=new SwimSpace({columns:[],sand:-2,at:()=>-2},26,.96,2.735,8.75)
 const school=[]
 for(const sign of [-1,1])for(let row=0;row<4;row++)for(let j=0;j<8;j++){
  const phase=school.length*2.39996
  const b=smallBody(.34+.035*Math.sin(phase*2))
  b.school=true
  school.push({b,sign,row,phase,y:(j%2-.5)*.305,z:(Math.floor(j/2)-1.5)*.305,
    mesh:new Object3D(),last:new Vector3(),velocity:new Vector3()})
 }
 const step=new Vector3()
 let peak=0
 for(let frame=0;frame<=9*hz;frame++){
  const time=frame/hz
  sea.begin(time)
  for(const {b,sign,row,phase,y,z,mesh,last,velocity} of school){
   mesh.position.set(-8+sign*(.75*time-2-.56*row),3+y+.028*Math.cos(phase+time),
     z+.065*Math.sin(phase+.54*time)+sign*.028)
   mesh.rotation.set(0,sign<0?Math.PI:0,0,'YZX')
   sea.place(b,mesh)
   step.subVectors(mesh.position,last).multiplyScalar(hz)
   if(frame>1)peak=Math.max(peak,step.distanceTo(velocity))
   velocity.copy(step)
   last.copy(mesh.position)
  }
  for(let i=0;i<school.length;i++)for(let j=0;j<i;j++){
   const a=school[i].b,b=school[j].b
   if(a.position.distanceToSquared(b.position)>1)continue
   for(const p of a.balls)for(const q of b.balls)
    assert.ok((p.x-q.x)**2+(p.y-q.y)**2+(p.z-q.z)**2>=(p.r+q.r-.00011)**2,'bodies overlap')
  }
 }
 assert.ok(peak<.6,'velocity jumped by '+peak+' m/s')
 for(const {b} of school)assert.ok(b.shift.length()<.12,'stranded away from the school')
})

test('climbs before the leading probe meets a reef slope',()=>{
 const terrain={columns:[],sand:-2,at:x=>Math.min(2.4,1.35+Math.max(0,x+8.4)*.85)}
 const sea=new SwimSpace(terrain,26,.96,2.735,8.75)
 const b=smallBody(.43),mesh=new Object3D()
 let previous,peak=0,early=false
 for(let i=0;i<220;i++){
  const t=i/40
  sea.begin(t)
  mesh.position.set(-10+t,2,0)
  sea.place(b,mesh)
  const gap=Math.min(...b.balls.map(p=>p.y-terrain.at(p.x)-.21-1.48*p.r))
  assert.ok(gap>-.00001)
  if(gap>.03&&b.travel.y>.12)early=true
  if(previous)peak=Math.max(peak,b.travel.distanceTo(previous))
  if(i)previous=b.travel.clone()
 }
 assert.ok(early,'waited until hitting the slope')
 assert.ok(peak<.6,'vertical velocity jumped by '+peak+' m/s')
})
