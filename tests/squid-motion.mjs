import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3, Quaternion, SphereGeometry} from 'three'
import {SquidPose, jetTime, stroke} from '../src/squid-motion.js'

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
