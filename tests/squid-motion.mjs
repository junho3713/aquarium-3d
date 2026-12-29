import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3, Quaternion, SphereGeometry} from 'three'
import {SquidPose, jetTime, squidRoute, stroke} from '../src/squid-motion.js'
import {R} from '../src/course.js'

test('the squid glides clear of the canyon ledge then sinks on the return without a speed jump',()=>{
 const rock=squidRoute(28)
 assert.ok(rock.y>6.3&&Math.hypot(rock.x-R,rock.z)-R<15)
 assert.ok(squidRoute(62).y<2)
 let before=squidRoute(0),velocity
 for(let i=1;i<=9000;i++){
  const p=squidRoute(i/30),v=p.clone().sub(before).multiplyScalar(30)
  assert.ok(p.y>.6&&p.y<7.5)
  assert.ok(v.length()>.12&&v.length()<3&&Math.abs(v.y)<.7)
  if(velocity)assert.ok(v.distanceTo(velocity)<.1)
  before=p;velocity=v
 }
})

test('the jet accelerates the squid without a pause, reversal or clock jump',()=>{
 let min=Infinity,max=0
 for(let i=0;i<9000;i++){
  const t=i/60
  const rate=60*(jetTime(t+1/60)-jetTime(t))
  min=Math.min(min,rate)
  max=Math.max(max,rate)
 }
 assert.ok(min>.25 && min<.8)
 assert.ok(max>1.5 && max<2)
})

test('the head pulls in before the mantle narrows, then extends on refill',()=>{
 const peaks=[]
 for(const key of ['pull','squeeze']){
  let peak=0
  for(let i=0;i<300;i++)if(stroke(i/100)[key]>stroke(peak)[key])peak=i/100
  peaks.push(peak)
 }
 assert.ok(peaks[1]-peaks[0]>.15 && peaks[1]-peaks[0]<.4)
 assert.ok(stroke(peaks[0]+1.65).pull<.01)
})

test('offscreen probes keep swimming and the first visible frame writes the latest pose once',()=>{
 const geo=new SphereGeometry(.4,12,8),deferred=new SquidPose(geo)
 const reference=new SquidPose(new SphereGeometry(.4,12,8))
 const route=t=>new Vector3(8*Math.sin(t*.3),Math.sin(t*.52),8*Math.cos(t*.3))
 const facing=new Quaternion(),{position,normal}=geo.attributes
 const versions=()=>[position.version,normal.version]
 const initial=versions()
 const probe=pose=>pose.deform(new Vector3(),-.35,.01,.012)
 for(const t of [1,2.05,4.73]){
  facing.setFromAxisAngle(new Vector3(0,1,0),t*.3)
  reference.update(t,route,facing)
  deferred.update(t,route,facing,false)
  assert.deepEqual(probe(deferred),probe(reference))
  assert.deepEqual(versions(),initial)
 }
 deferred.commit()
 const visible=versions()
 assert.ok(visible[0]>initial[0]&&visible[1]>initial[1])
 assert.deepEqual(position.array,reference.geo.attributes.position.array)
 assert.deepEqual(normal.array,reference.geo.attributes.normal.array)
 deferred.commit()
 assert.deepEqual(versions(),visible)
 // A paused camera can reveal a previously hidden pose on the same tick.
 deferred.update(5,route,facing,false)
 deferred.update(5,route,facing)
 assert.ok(position.version>visible[0])
})

test('both eyes stay rigid and the arms retain their length through turns',()=>{
 const geo=new SphereGeometry(.4,10,6)
 const pose=new SquidPose(geo)
 const route=t=>new Vector3(12*Math.sin(.22*t),2*Math.sin(.14*t),12*Math.cos(.22*t))
 const head=(x,y,z)=>pose.deform(new Vector3(),x,y,z)
 for(let i=0;i<100;i++){
  const t=i*.25
  pose.update(t,route,new Quaternion().setFromAxisAngle(new Vector3(0,1,0),.22*t))
  const left=head(.248,-.002,-.0295),right=head(.248,-.002,.0295)
  assert.ok(Math.abs(left.distanceTo(right)-.059)<1e-6)
  assert.ok(Math.abs(left.distanceTo(head(.2622,-.002,-.0295))-.0142)<1e-6)
  const length=pose.line.slice(1).reduce((sum,p,k)=>sum+p.distanceTo(pose.line[k]),0)
  assert.ok(Math.abs(length-.73)<1e-6)
  const rest=geo.attributes.rest
  const q=head(rest.getX(33),rest.getY(33),rest.getZ(33))
  assert.ok(q.distanceTo(new Vector3().fromBufferAttribute(geo.attributes.position,33))<1e-6)
 }
})
