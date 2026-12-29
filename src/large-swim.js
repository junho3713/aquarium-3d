import {swimTime} from './swim-rhythm.js'
import {Vector3,Vector4,Float32BufferAttribute,Quaternion,Euler} from 'three'
import {R,halls} from './course.js'
import {podRoute} from './pod-hunt.js'

const {PI,sin,cos,min,max,hypot,atan2,tanh,floor}=Math
const tau=2*PI
const vector=()=>new Vector3()
const limit=(x,amount)=>max(-amount,min(amount,x))

// A closed horizontal course in metres. Its radius of curvature is
// r + stretch*cos(angle)^8. Extend the two broadside passes independently
// of the minimum turn radius. Tabulate distance once, never uniform angle.
function circuit(r,stretch){
 const n=1024,step=tau/n,arc=new Float64Array(n+1)
 for(let i=0;i<n;i++)arc[i+1]=arc[i]+step*(r+stretch*cos((i+.5)*step)**8)
 const length=arc[n]
 function sample(metres){
  const distance=metres-length*floor(metres/length)
  let lo=0,hi=n
  while(hi-lo>1){
   const mid=(lo+hi)>>1
   if(arc[mid]<=distance)lo=mid
   else hi=mid
  }
  const a=(lo+(distance-arc[lo])/(arc[hi]-arc[lo]))*step
  const s=sin(a),c=cos(a),w=s*s
  const along=r*s+stretch*s*(1+w*(-4/3+w*(6/5+w*(-4/7+w/9))))
  const side=r*c+stretch*c**9/9
  return {along,side,a}
 }
 return {sample,length,half:r+stretch/9}
}

function plane(station){
 const a=station/R,c=cos(a),s=sin(a)
 return (radius,along,y)=>new Vector3(R-c*radius+s*along,y,-s*radius-c*along)
}

// The current varies speed along the track without reversing it.
function bay(home,gap,r,stretch,speed,offset,height,timed=false){
 const track=circuit(r,stretch),at=plane(home)
 return t=>{
  // The humpback and its calf share a separate surfacing clock.
  if(!timed)t=swimTime(t,home,'passage')
  const distance=offset+speed*t+.9*sin(.107*t+home)+.47*sin(.058*t+offset)
  const {along,side,a}=track.sample(distance)
  const radial=R+gap+Math.sign(gap)*(track.half-side)
  return at(radial,along,height(t,a))
 }
}

// The two largest animals have room for a continuous passage in the
// central basin. They reach their original viewing halls on separate legs,
// keeping their angular separation even after hours of play.
function deepPass(home,blue){
 return t=>{
  t=swimTime(t,62,'passage')
  const a=home/R+.048*t+.074*sin(.067*t+home)+.029*sin(.108*t)
  const r=26.45-4.87*cos(2*(a-1.19))+(blue?-.48:.61)*sin(.078*t)
  const height=blue?3.27+.49*sin(.112*t+.63)+.29*cos(.071*t):
    2.98+.66*sin(.137*t)+.48*cos(.092*t+.89)
  const rise=1.68*(.5+.5*cos(a+.14))**5
  return new Vector3(R-r*cos(a),height+rise,-r*sin(a))
 }
}

export function largeRoutes(){
 const home=252.2,start=-3.4,speed=1.33,gap=13.4
 const radius=11.2,stretch=10,track=circuit(radius,stretch),at=plane(home)
 const hump=(offset,far)=>bay(home,far?17.4:gap,radius,stretch,speed,offset,
  (t,a)=>far?1.88+.28*cos(2*a):3.45+.41*sin(2*a+.9)+.24*sin(.11*t),true)
 // Share the adult's distance clock, with less drift in the current.
 // Lead past the long flipper before climbing or diving. The outside
 // normal of the circuit keeps the calf on the same flank through turns.
 function travel(t){
  const current=.9*sin(.107*t+home)+.47*sin(.058*t+start)
  return start+speed*t+.72*current
 }
 function calf(t){
  const d=travel(t)
  const phase=(d+1.11)*tau/track.length,rise=sin(phase)
  const lead=6.45+1.14*cos(2*phase)+.63*rise
  const {along,side,a}=track.sample(d+lead)
  const flank=4.57+.59*rise+.164*sin(.24*t)
  const height=3.56+3.48*rise+.16*sin(.36*t)+.13*sin(.135*t)+.13*max(0,rise)**4
  return at(R+gap+track.half-side-flank*cos(a),along+flank*sin(a),height)
 }
 return {
  blue:deepPass(249.6,true),
  liv:deepPass(halls[0],false),
  whale:hump(start,false),
  second:hump(start+track.length*.5,true),
  calf,
  // Fraction of the lap since the last crest, with zero at the
  // surface. Use the swimming clock, including the moving current.
  crest:t=>(travel(t)+1.11)/track.length-.25,
  mega:bay(halls[0],10.66,12.6,15,1.62,-7.6,
   (t,a)=>1.78+.61*sin(2*a+.6)+.32*sin(.087*t-2.4)),
  // Rise past the deep-water shark on the west turn, descend on the
  // near, long run past the glass, then bank towards the open sea.
  mosa:bay(151.41,10.85,8.94,7.25,1.48,-5.32,
   (t,a)=>3.41-1.31*cos(a)-1.34*sin(a)+.24*sin(.152*t)),
  // The original shark bay is now occupied by the physical galleries.
  // Stagger the filter feeders vertically at the open-ocean window.
  whaleshark:bay(173.6,9.75,8.1,11,.96,-3.5,
   (t,a)=>2.63+.52*sin(2*a-.36)+.25*sin(.135*t)),
  manta:bay(174.85,8.82,6.93,9.3,.83,-1.02,
   (t,a)=>5.48+.52*sin(2*a+.92)+.276*cos(.193*t)),
  orcas:[0,1,2].map(podRoute)
 }
}

export function sharkRoute(home,length,rate,phase,seed,current,white=false){
 const entrance=home<0
 const r=entrance?4.49:white?4.78:min(4.52,length*.988+1.85)
 const stretch=white?13.4:10.2
 const track=circuit(r,stretch)
 const speed=white?.984:length>3?.79+.85*Math.abs(rate):.62+Math.abs(rate)
 const start=(.25-(phase+(white?.51*cos(phase):0))/tau)*track.length
 const direction=-Math.sign(rate)
 return t=>{
  t=swimTime(t,seed,length<2?'passage':'glide')
  const pulse=.9*sin(.121*t+seed)+.67*sin(.067*t+current+seed)
  // The first pass starts near the crown. Approach on a shallow arc,
  // retaining forward speed through the glide and the subsequent dive.
  const approach=entrance?1/(1+(t/9)**4):0
  const lead=entrance?1.97+1.76*tanh(t*.128):0
  const distance=start+direction*(t*speed+pulse*(1-.74*approach)-lead)
  const {along,side,a}=track.sample(distance)
  const arc=home+along+.92*sin(.047*t+seed)+approach*(-.14+.12*sin(.5*t-.45))
  const bank=side/track.half
  const pass=bank*bank
  // A modest inward offset clears the ruined columns at the entrance.
  const x=(entrance?.86:0)-side+.27*pass*sin(.185*t+seed+1.32*sin(a))
  const near=Math.abs(R*atan2(sin((arc-4)/R),cos((arc-4)/R)))
  const cliff=1/(1+((near-21)/6)**4)
  const underPod=1/(1+((arc-64)/12)**4)
  const depth=side>0?(white?2.24:2.98)+1.27*cliff:4.05-1.61*underPod
  // Climb before crossing the glass, then settle as the pass straightens.
  const crest=6.14+.21*sin(.114*t+seed)+approach*(.116*cos(.53*t)+.176)
  const descent=entrance?pass*(.42+.58*pass):pass
  const y=crest+(depth-crest)*descent+.24*sin(.24*t+seed)*descent
  return new Vector3(R-(R-x)*cos(arc/R),y,-(R-x)*sin(arc/R))
 }
}

// Only the shoulder blades steer. Keep the socket fixed, flexing the thin
// outer part of each blade more than the root. Collision probes use the
// same weights as the vertex shader, even on the long humpback flippers.
export function preparePectorals(geometry,kind){
 const {position,tint,pectoral}=geometry.attributes
 if(pectoral)return
 const weights=new Float32Array(position.count)
 for(let i=0;i<weights.length;i++){
  const x=position.getX(i),z=Math.abs(position.getZ(i))
  const blade=kind==='mosa'?false:kind==='whaleshark'?tint.getX(i)===1&&x>0&&z>.05:
    tint.getX(i)===2&&x>-.085
  if(!blade)continue
  const reach=kind==='whaleshark'?(z-.054)/.168:Math.abs(tint.getY(i))
  const w=min(1,max(0,reach*3))
  weights[i]=w*w*(3-2*w)*(.69+.31*reach)*min(1,max(0,(x+.085)/.06))
 }
 geometry.setAttribute('pectoral',new Float32BufferAttribute(weights,1))
}

// An analytic oscillator can be sampled at any time, including by the
// bite predictor. Use the same effort cycle to modulate beat and travel
// of the tail. The forward motion carries on through the quiet part.
function stroke(out,t,length,shark,bank,pitch,drive){
 const seed=length*2.73
 const period=shark?6.35+.39*length:8.9+.51*length
 const cycle=tau*t/period+seed+.31*sin(t*.174+seed)
 const effort=.5+.5*tanh(2.4*(cos(cycle)+.26))
 const low=shark?.36:.19
 const power=low+(1-low)*effort
 const sweep=(shark?.058:.094)*sin(cycle*1.67+.6)+.24*pitch-.072*drive
 const turn=(shark?.47:.41)*bank
 const tip=shark?.027:.045
 out.set(.58*sin(cycle),power+(1-power)*drive,
   sweep-turn+tip*sin(cycle*2.35),sweep+turn+tip*sin(cycle*2.09+1.1))
}

// Cross-sections are rigid. Integrating unit tangents from the centre out
// avoids shortening the trunk or sweeping a rigid tail across the turn.
const segments=24,mid=segments/2,shoulder=6
const arrays=()=>Array.from({length:segments+1},vector)
const section=1/segments
export class CoursePose {
 constructor(length,kind){
  this.length=length
  this.kind=kind
  this.points=arrays()
  this.axes=arrays()
  // The rigid head follows sample 6. The first flexible section
  // interpolates samples 5 and 6, so no tangent ahead of it is needed.
  this.samples=Array.from({length:7},vector)
  this.local=new Quaternion()
  this.rotation=new Euler(0,0,0,'YZX')
  this.along=vector()
  this.side=vector()
  this.up=vector()
  this.motion=new Vector4(0,1,0,0)
 }
 update(o,route,time,tilt,clock=time,drive=0,beat=0){
  const {length:L,kind,points,axes,samples}=this
  const white=kind==='white'
  const shark=white||kind==='shark'||kind==='mega'||kind==='whaleshark'||kind==='mosa'
  const mega=kind==='mega'
  // Sample along the actual swimming distance. Each end of the spine has
  // a different heading on entry to, and exit from, the same arc.
  const speed=route(clock+.3).distanceTo(route(clock-.3))/.6
  const dt=L/(8*max(.34,speed))
  const width=dt*.68
  for(let j=0;j<samples.length;j++){
   const at=clock+(j-4)*dt
   const d=samples[j].copy(route(at+width)).sub(route(at-width))
   const flat=hypot(d.x,d.z)
   d.y=flat*limit(d.y/max(.001,flat),shark?.53:.245)
   d.normalize()
  }
  const front=samples[6],back=samples[2]
  const turn=back.x*front.z-back.z*front.x
  const bank=(shark?.31:.47)*tanh(1.64*turn)
  // A small counter-swing of the rigid head leads the axial wave.
  const rhythm=white?time*2.42+.29*sin(.64*time+L)+1.47*L+beat:0
  const trim=tilt+bank+.016*sin(.55*time+L)+(white?.038*sin(rhythm-.7):0)
  const yaw=atan2(-front.z,front.x)+(white?.026*sin(rhythm):0)
  const pitch=atan2(front.y,hypot(front.x,front.z))
  stroke(this.motion,time,L,shark,bank,pitch,drive)
  o.rotation.copy(this.rotation.set(trim,yaw,pitch,'YZX'))
  this.local.copy(o.quaternion).invert()
  const phase=white?rhythm:time*1.57+.46*sin(.37*time)+.18*sin(.83*time)+beat+this.motion.x
  const power=white?(.57+.43*this.motion.y)*(1+.36*drive):(.93+.1*cos(.53*time-.4)+.33*drive)*this.motion.y
  for(let i=0;i<=segments;i++){
   const axis=axes[i]
   // The skull is one piece. Blend the neck into the trailing trunk.
   if(i<=shoulder){axis.set(1,0,0);continue}
   const s=(segments-i)/3,j=floor(s)
   axis.lerpVectors(samples[j],samples[j+1],s-j).normalize().applyQuaternion(this.local)
   if(mega||white){
    const q=(i-shoulder)/(segments-shoulder)
    const wave=white?(.085*q+.492*q*q)*power*sin(phase-4.65*q):
      (.1*q+.49*q*q)*power*sin(phase-5.4*q)
    const x=axis.x,z=axis.z
    axis.x=x*cos(wave)-z*sin(wave)
    axis.z=x*sin(wave)+z*cos(wave)
    axis.y+=.018*q*sin(phase-3.2*q)
    axis.normalize()
   }
  }
  points[mid].set(0,0,0)
  for(const dir of [-1,1]){
   for(let i=mid+dir;i>=0&&i<=segments;i+=dir){
    points[i].addVectors(axes[i],axes[i-dir]).setLength(-dir*section).add(points[i-dir])
   }
  }
 }
 trimFin(p,weight){
  const sign=Math.sign(p.z),a=weight*(sign<0?this.motion.z:this.motion.w)
  const y=p.y+.031,z=Math.abs(p.z)-.062
  p.y=y*cos(a)+z*sin(a)-.031
  p.z=sign*(z*cos(a)-y*sin(a)+.062)
 }
 // Same basis and interpolation as the shader, for collision and biting.
 deform(p){
  const {along,side,up,points,axes}=this
  const {x,y,z}=p
  const w=max(0,min(segments,(.5-x)*segments)),i=min(segments-1,floor(w))
  along.lerpVectors(axes[i],axes[i+1],w-i).normalize()
  side.set(-along.z,0,along.x).normalize()
  up.crossVectors(side,along)
  return p.lerpVectors(points[i],points[i+1],w-i)
   .addScaledVector(along,x-(.5-w*section)).addScaledVector(side,z).addScaledVector(up,y)
 }
}

export const courseUniforms=`
 #ifdef COURSE_POSE
  uniform vec4 swimMotion;
  attribute float pectoral;
  uniform vec3 pathPoint[${segments+1}];
  uniform vec3 pathAxis[${segments+1}];
 #endif
`
export const trimPectorals=`
 #ifdef COURSE_POSE
  if(pectoral>0.){
   float flank=sign(p.z);
   float angle=flank*pectoral*(flank<0.?swimMotion.z:swimMotion.w);
   mat2 hinge=mat2(cos(angle),-sin(angle),sin(angle),cos(angle));
   vec2 socket=vec2(-.031,.062*flank);
   p.yz=socket+hinge*(p.yz-socket);
   norm.yz=hinge*norm.yz;
  }
 #endif
`
export const followCourse=`
 #ifdef COURSE_POSE
  float joint=clamp((.5-p.x)*${segments}.,0.,${segments}.);
  int slot=min(${segments-1},int(joint));
  float blend=joint-float(slot);
  vec3 tangent=normalize(mix(pathAxis[slot],pathAxis[slot+1],blend));
  vec3 lateral=normalize(cross(tangent,vec3(0.,1.,0.)));
  mat3 basis=mat3(tangent,cross(lateral,tangent),lateral);
  vec3 centre=mix(pathPoint[slot],pathPoint[slot+1],blend);
  p=centre+basis*vec3(p.x-(.5-joint/${segments}.),p.yz);
  norm=basis*norm;
 #endif
`
