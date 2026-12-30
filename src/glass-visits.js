import {Vector3} from 'three'
import {R,distance,insideGate} from './course.js'
import {fishTemperament} from './fish-temperament.js'

const {atan2,hypot,sin,cos,abs,min,max,sign}=Math
const station=p=>R*atan2(-p.z,R-p.x)
const gap=p=>R-hypot(R-p.x,p.z)

// Keep the original circuit as the clock. The two ends of the detour
// match its position, velocity and acceleration. Even at the window
// time still advances, so an animal never pivots on the spot.
function visitor(kind,index,base){
 const turtle=kind==='turtle'
 const traits=fishTemperament(turtle?403:811,index)
 const duration=(turtle?9:5.8)+1.3*traits.rest
 const slow=(turtle?.43:.35)+.16*traits.curiosity
 const reach=(turtle?.78:1.22)*(1.16-.32*traits.caution)
 const spot=new Vector3(),before=new Vector3(),after=new Vector3()
 let start=-Infinity,side=1
 function weight(t){
  const u=(t-start)/duration
  return u<=0||u>=1?0:(4*u*(1-u))**3
 }
 function phase(t,w){
  return w?t-slow*w*(t-start-.5*duration):t
 }
 function route(t,out){
  const w=weight(t)
  const p=base.route(phase(t,w),out)
  if(!w)return p
  const r=hypot(R-p.x,p.z)
  const room=max(0,side*(R-r)-(turtle?3.44:3.4)-.12*traits.caution)
  // Linger on a shallow arc at the nearest point. Reversing the
  // lateral velocity too quickly here would snap the head back.
  const hold=.5*w*(3-w*w)
  const shift=-side*hold*reach*Math.tanh(room*room/((room+.17)*reach))/r
  p.x+=(R-p.x)*shift
  p.z-=p.z*shift
  const rise=turtle?.32:.68
  p.y+=hold*rise*Math.tanh((spot.y-p.y)/rise)
  return p
 }
 function look(o,t){
  const w=weight(t)
  if(!w)return
  // A small glance to one side, never a turn to face the camera head on.
  const dx=spot.x-o.position.x,dz=spot.z-o.position.z
  const toward=(-dz*cos(o.rotation.y)-dx*sin(o.rotation.y))/max(1,hypot(dx,dz))
  o.rotation.y+=w*toward*(turtle?.26:.19)
  o.rotation.x-=w*toward*(turtle?.038:.12)
 }
 function pose(o,t){
  const w=weight(t),local=phase(t,w)
  base.pose(o,local)
  if(!w)return
  // Add only the heading change from the approach. The turtle's
  // underlying pose already filters out bobbing from flipper strokes.
  const tangent=route(t+.36,after).sub(route(t-.36,before))
  const dx=tangent.x,dz=tangent.z
  const raw=base.route(phase(t+.36,weight(t+.36)),after)
    .sub(base.route(phase(t-.36,weight(t-.36)),before))
  // Fade the correction on the slowest strokes, where an angular
  // difference between two nearly zero velocities is ill-defined.
  const delta=atan2(dx*raw.z-dz*raw.x,max(.012,dx*raw.x+dz*raw.z))
  o.rotation.y+=.52*Math.tanh(delta/.52)*w/(w+.025)
  look(o,t)
 }
 function score(t,at,eye,gaze){
  const p=base.route(t,before)
  const range=eye.distanceTo(p)
  if(range>10.8||after.subVectors(p,eye).dot(gaze)<range*.57)return -Infinity
  const mid=base.route(t+duration*.5,after)
  const along=abs(distance(station(mid),at))
  if(along>(turtle?4.6:6.2)||abs(gap(mid))>7.5||mid.y-eye.y>3.9)return -Infinity
  // Wait for a pass across the pane. Changing a slow hairpin into
  // a sideways slide looks unnatural, especially for the turtles.
  const from=station(p),to=station(mid)
  const travel=distance(to,from)
  const end=base.route(t+duration,before)
  const finish=station(end)
  if(abs(travel)<(turtle?.85:2.4)||
     sign(travel)*distance(finish,to)<(turtle?.35:1))return -Infinity
  const margin=turtle?.13:.44
  if(sign(travel)*distance(station(base.route(t+1,before)),from)<margin||
     sign(travel)*distance(finish,station(base.route(t+duration-1,before)))<margin)return -Infinity
  return traits.curiosity-.4*traits.caution-.24*along-.13*range
 }
 function begin(t,eye){
  start=t
  spot.copy(eye)
  side=sign(gap(base.route(t,before)))
  return t+duration
 }
 function reset(){start=-Infinity}
 return {route,pose,look,score,begin,weight,traits,reset}
}

// Only seven candidates, evaluated at most six times per second while
// someone lingers. Lock the point of interest until the animal leaves.
export class GlassVisits{
 constructor(){
  this.candidates=[]
  this.anchor=new Vector3()
  this.last=-Infinity
  this.next=-Infinity
  this.active=null
 }
 register(kind,index,base){
  const v=visitor(kind,index,base)
  this.candidates.push(v)
  return v
 }
 advance(time,at,eye,gaze,target){
  if(time===this.last)return
  if(time<this.last||time-this.last>1){
   for(const v of this.candidates)v.reset()
   this.next=time
   this.active=null
   this.waiting=false
  }
  this.last=time
  if(this.active&&time>=this.end)this.active=null
  if(!gaze||this.target!==target||this.anchor.distanceToSquared(eye)>.12){
   this.waiting=false
  }
  if(!gaze)return
  if(!this.waiting){
   if(this.anchor.distanceToSquared(eye)>100)this.next=time
   this.anchor.copy(eye)
   this.target=target
   this.ready=time+.72
   this.waiting=true
  }
  if(time<this.ready||time<this.next||this.active)return
  this.next=time+.18
  if(insideGate(at,.7))return
  let best=-Infinity
  for(const v of this.candidates){
   if(target&&target!==v.route)continue
   const score=v.score(time,at,eye,gaze)
   if(score>best){best=score;this.active=v}
  }
  if(this.active){
   this.end=this.active.begin(time,eye)
   this.next=this.end+7+6*this.active.traits.caution
  }
 }
}
