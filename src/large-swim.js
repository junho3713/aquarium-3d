import {Vector3,Quaternion,Euler} from 'three'
import {R,halls} from './course.js'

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
function bay(home,gap,r,stretch,speed,offset,height){
 const track=circuit(r,stretch),at=plane(home)
 return t=>{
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
  const a=home/R+.048*t+.074*sin(.067*t+home)+.029*sin(.108*t)
  const r=26.45-4.87*cos(2*(a-1.19))+(blue?-.48:.61)*sin(.078*t)
  const height=blue?3.27+.49*sin(.112*t+.63)+.29*cos(.071*t):
    2.98+.66*sin(.137*t)+.48*cos(.092*t+.89)
  const rise=1.68*(.5+.5*cos(a+.14))**5
  return new Vector3(R-r*cos(a),height+rise,-r*sin(a))
 }
}

export function largeRoutes(){
 const hump=(offset,far)=>bay(252.2,far?17.4:13.4,11.2,10,1.33,offset,
  (t,a)=>far?1.88+.28*cos(2*a):3.45+.41*sin(2*a+.9)+.24*sin(.11*t))
 return {
  blue:deepPass(249.6,true),
  liv:deepPass(halls[0],false),
  whale:hump(-3.4,false),
  second:hump(-3.4+circuit(11.2,10).length*.5,true),
  mega:bay(halls[0],10.66,12.6,15,1.62,-7.6,
   (t,a)=>1.78+.61*sin(2*a+.6)+.32*sin(.087*t-2.4)),
  whaleshark:bay(84,9.75,8.1,11,.96,-3.5,
   (t,a)=>2.42+.63*sin(2*a-.36)+.28*sin(.135*t)),
  // Stagger the pod along the same bend, with a little lateral clearance.
  orcas:[[-8.25,1.73,3.17],[-8.66,-5.57,4.49],[-8.93,-11.94,2.75]].map(
   ([gap,offset,y])=>bay(64,gap,5.45,7.24,1.21,offset,
    (t,a)=>y+.52*sin(2*a+.6)+.29*sin(.131*t+gap)))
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
  const pulse=.9*sin(.121*t+seed)+.67*sin(.067*t+current+seed)
  const distance=start+direction*(t*speed+pulse)
  const {along,side,a}=track.sample(distance)
  const arc=home+along+.92*sin(.047*t+seed)
  const bank=side/track.half
  const pass=bank*bank
  // A modest inward offset clears the ruined columns at the entrance.
  const x=(entrance?.86:0)-side+.27*pass*sin(.185*t+seed+1.32*sin(a))
  const near=Math.abs(R*atan2(sin((arc-4)/R),cos((arc-4)/R)))
  const cliff=1/(1+((near-21)/6)**4)
  const underPod=1/(1+((arc-64)/12)**4)
  const depth=side>0?(white?2.24:2.98)+1.27*cliff:4.05-1.61*underPod
  // Climb before crossing the glass, then settle as the pass straightens.
  const crest=6.14+.21*sin(.114*t+seed)
  const descent=entrance?pass*(.42+.58*pass):pass
  const y=crest+(depth-crest)*descent+.24*sin(.24*t+seed)*descent
  return new Vector3(R-(R-x)*cos(arc/R),y,-(R-x)*sin(arc/R))
 }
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
  this.samples=Array.from({length:9},vector)
  this.local=new Quaternion()
  this.rotation=new Euler(0,0,0,'YZX')
  this.along=vector()
  this.side=vector()
  this.up=vector()
  this.fin=0
 }
 update(o,route,time,tilt,clock=time,drive=0,beat=0){
  const {length:L,kind,points,axes,samples}=this
  const shark=kind==='shark'||kind==='mega'||kind==='whaleshark'
  const mega=kind==='mega'
  // Sample along the actual swimming distance. Each end of the spine has
  // a different heading on entry to, and exit from, the same arc.
  const speed=route(clock+.3).distanceTo(route(clock-.3))/.6
  const dt=L/(8*max(.34,speed))
  const width=dt*.68
  for(let j=0;j<9;j++){
   const at=clock+(j-4)*dt
   const d=samples[j].copy(route(at+width)).sub(route(at-width))
   const flat=hypot(d.x,d.z)
   d.y=flat*limit(d.y/max(.001,flat),shark?.53:.245)
   d.normalize()
  }
  const front=samples[6],back=samples[2]
  const turn=back.x*front.z-back.z*front.x
  const bank=(shark?.31:.47)*tanh(1.64*turn)
  const trim=tilt+bank+.016*sin(.55*time+L)
  this.fin=bank
  const yaw=atan2(-front.z,front.x)
  const pitch=atan2(front.y,hypot(front.x,front.z))
  o.rotation.copy(this.rotation.set(trim,yaw,pitch,'YZX'))
  this.local.copy(o.quaternion).invert()
  const phase=time*1.57+.46*sin(.37*time)+.18*sin(.83*time)+beat
  const power=.81+.16*cos(.53*time-.4)+.09*sin(.31*time)+.33*drive
  for(let i=0;i<=segments;i++){
   const axis=axes[i]
   // The skull is one piece. Blend the neck into the trailing trunk.
   if(i<=shoulder){axis.set(1,0,0);continue}
   const s=(segments-i)/3,j=floor(s)
   axis.lerpVectors(samples[j],samples[j+1],s-j).normalize().applyQuaternion(this.local)
   if(mega){
    const q=(i-shoulder)/(segments-shoulder)
    const wave=(.1*q+.49*q*q)*power*sin(phase-5.4*q)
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
  uniform vec3 pathPoint[${segments+1}];
  uniform vec3 pathAxis[${segments+1}];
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
