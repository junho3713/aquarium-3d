import {flow} from './habitat-motion.js'
import * as T from 'three'
import {anatomy,section} from './anatomy.js'

const {PI,sin,cos,exp,sqrt,max,min,floor}=Math
const tau=2*PI,segments=24
const vector=()=>new T.Vector3()
const vectors=()=>Array.from({length:segments+1},vector)
const ease=(a,b,t)=>T.MathUtils.smoothstep(t,a,b)

export const riverPeriod=36,gulpAt=5.6
const lengths=[2.84,.99,.88]
// Lane, breath or patrol offset and cruising height.
// Leave room above the giants' backs for the crossing near the surface.
const passes=[[0,0,1.318],[1,0],[2,0],[0,riverPeriod*.34,1.382],[1,9.8],[2,12.6]]
export const silverSlots=[1,2,4,5]
export const riverBreaths=passes.flatMap(([lane,advance],slot)=>lane===0?[{slot,advance}]:[])
export const riverShadows=passes.map(([lane])=>[.38,.135,.115][lane])

function rig(){
 return {spine:vectors(),axes:vectors(),pose:new T.Vector4(),center:vector()}
}

// Every crossing of the clearing leads to a new excursion. Distances
// between crossings set the turning bank, independently of the breath.
// Integer landmarks make the same path available to the tracking camera,
// a saved photo or an animal reappearing after the room was culled.
function channel(spacing,jitter,radius,seed){
 const mark=i=>spacing*i+jitter*sin(2.524*i+seed+.54*sin(i*.811+seed))
 const cache=Array.from({length:4},()=>({}))
 function leg(i){
  const s=cache[i&3]
  if(s.i!==i){
   s.i=i
   s.start=mark(i)
   s.end=mark(i+1)
   s.run=(s.end-s.start-PI*radius)*.5
   s.dir=i%2?-1:1
   s.bow=.13*sin(i*2.17+seed)
  }
  return s
 }
 return function sample(distance,out){
  let i=floor(distance/spacing),s=leg(i)
  if(distance<s.start)s=leg(i-1)
  else if(distance>=s.end)s=leg(i+1)
  const u=distance-s.start,v=s.end-distance
  const a=min(PI,max(0,(u-s.run)/radius))
  const reach=min(s.run,u,v),x=reach+radius*sin(a)
  const arc=radius*cos(a)
  // Only long excursions have space for the giants to cross back
  // through their wake. Keep the central passing lanes clear.
  const cross=s.run>4.01?ease(1.86,s.run,reach):0
  const z=s.dir*arc*(1-2*cross)
  const bow=s.bow*sin(PI*reach/s.run)**2
  return out.set(s.dir*x,0,-2.262+z+bow)
 }
}
// Each pair exchanges places at the glass. Use the upper water to
// cross the big fish and descend again beside the roots. The short
// crossing falls between air gulps, the longer one can move in time.
function bankTurn(slot,visit){
 const choice=sin(visit*2.13+slot*1.91)
 return slot>3?6+Math.round(.5+.5*choice):12+Math.round(2.5*choice)
}
function silverRoute(slot){
 const left=slot>3,first=slot===1||slot===4,seed=slot*1.91
 const points=Array.from({length:32},()=>vector())
 function bank(i,outer){
  return outer?5.38+.59*cos(i*.71+seed):.574+.259*sin(i*1.79+seed)
 }
 function knot(i){
  const p=points[i&31]
  if(p.key===i)return p
  p.key=i
  const visit=floor(i/24),k=i-24*visit
  const turn=bankTurn(slot,visit)
  const start=k<turn?0:turn,end=k<turn?turn:24
  const front=(k<turn)===first
  const f=(k-start)/(end-start),edge=min(k-start,end-k)
  const phase=visit*2.187+seed+start*.37
  const inward=(slot===1||slot===5)===(k<turn)
  const x0=bank(i-k+start,inward)
  const x1=bank(i-k+end,!inward)
  // A short inspection of the bank interrupts selected crossings.
  // All offsets disappear at each exchange, preserving the breathing gap.
  const probe=.5+.5*sin(1.61*phase+cos(phase))
  const along=f+.035*sin(tau*f)*cos(phase)
  const enter=(1-f)*ease(0,2,k-start),leave=f*ease(0,2,end-k)
  const lead=left?enter-leave:k<turn?enter:-leave
  const x=x0+(x1-x0)*(.74*along+.26*ease(0,1,along))+(inward?-1:1)*(left?.94:1.27)*lead
  const fast=k<3||k>21||left
  const weight=ease(0,fast?1.35:2.31,edge)
  const wave=sin(phase+f*8.4)
  const inspect=probe*ease(7,12,end-start)*sin(PI*f)**4
  const depth=front?.36+(.092+.118*wave)*ease(0,3,edge)+.221*inspect:4.56+.31*wave+.133*inspect
  const level=front?2.139+.061*cos(phase+f*6)+.067*inspect:1.734+.17*wave+.134*inspect
  const lower=fast?ease(1,3,edge):ease(2,4,edge)
  return p.set(x,2.275+(level-2.275)*lower,-(2.36+(depth-2.36)*weight))
 }
 return (time,out)=>{
  const u=(time+(left?-11.78:1.03))*24/riverPeriod,i=floor(u),f=u-i,g=1-f
  return out.copy(knot(i-1)).multiplyScalar(g*g*g/6)
   .addScaledVector(knot(i),(4-6*f*f+3*f*f*f)/6)
   .addScaledVector(knot(i+1),(4-6*g*g+3*g*g*g)/6)
   .addScaledVector(knot(i+2),f*f*f/6)
 }
}
const journeys=passes.map(([lane],slot)=>lane
 ?silverRoute(slot)
 :channel(9.871,1.504,.782,slot*1.393-.9))

// Intercept a drifting insect on the front leg of each individual
// crossing. The four slots have different turning times and do not
// surface in unison. This clock is independent of where the lens is.
export function silverAge(time,slot){
 const phase=time+(slot>3?-11.78:1.03)
 const visit=floor(phase/riverPeriod)
 const turn=bankTurn(slot,visit)
 const middle=.5*turn+(slot===2||slot===5?12:0)
 const variation=.455*sin(1.89*visit+slot)
 return phase-visit*riverPeriod-(middle+variation)*riverPeriod/24
}

// The banks narrow and the fish pitch to breathe. Re-space the guide
// after those changes, before enforcing bone lengths. A corrected joint
// must never become the target for the next joint's direction.
const rigid=3
const trace=vector(),previous=vector(),guide=Array.from({length:segments*6+1},vector)
const span=new Float64Array(guide.length),targets=vectors()
function fitSpine(spine,step,last){
 let k=1
 targets[0].copy(guide[0])
 for(let i=1;i<=segments;i++){
  const d=i*step
  while(k<last&&span[k]<d)k++
  targets[i].lerpVectors(guide[k-1],guide[k],(d-span[k-1])/(span[k]-span[k-1]))
 }
 spine[0].copy(targets[0])
 for(let i=rigid;i<=segments;i++){
  const prev=i===rigid?0:i-1
  // Estimate direction over several samples. At the operculum, widen
  // the window gently so the shoulders share the turn with the skull.
  const start=max(0,i-4),end=min(segments,i+3)
  spine[i].subVectors(targets[end],targets[start]).setLength(step*(i-prev)).add(spine[prev])
 }
 for(let i=1;i<rigid;i++)spine[i].lerpVectors(spine[0],spine[rigid],i/rigid)
}
function swim({spine,axes,pose,center},slot,time,life){
 const [index,advance,lift]=passes[slot]
 const bite=index?silverAge(time,slot):0
 const approach=index?ease(-3.24,-1.14,bite)*(1-ease(.29,2.68,bite)):0
 const surge=approach?.224*ease(-.74,.131,bite)*(1-ease(.131,2.09,bite)):0
 time+=advance
 const length=lengths[index],silver=index!==0
 const sample=journeys[slot]
 const period=riverPeriod
 const clock=(time-gulpAt)/period
 const cycle=clock-floor(clock+.5),angle=tau*cycle
 const elapsed=cycle*period
 const weight=silver?1:ease(.84,5.1,Math.abs(elapsed))
 const coast=(flow(time,slot+1,.61)-time)*weight
 // A glide can last several seconds at a root. The two giants have
 // similar cruising speeds but reach the banks at different times.
 const roam=sin(.257*time+slot)*1.43+.47*sin(.511*time+.19*slot)
 const offset=slot===3?4.02:0
 // Preserve the two surface appointments and the narrow exchange at
 // the banks. Change progress along a passage, never stretch a spine.
 const a=life?.large[slot]
 const free=silver?1-approach:ease(2.97,6.74,Math.abs(elapsed))
 const delay=a?free*a.lag:0
 const at=silver?time-advance+.48*delay+surge:.478*(time-gulpAt+.64*coast+roam+.52*delay)+offset
 const depthWave=.273*time+slot*3.13
 const wave=(time+.57*coast)*(silver?3.63+index*.13:2.513)+index
 const gulp=silver?.91*ease(-.267,-.035,bite)*(1-ease(.033,.258,bite)):
  ease(-.701,-.112,elapsed)*(1-ease(.14,.73,elapsed))
 pose.set(wave,gulp,silver?1:0,length)
 const step=length/segments
 let last=0,arc=0
 for(let j=0;j<guide.length;j++){
  const q=at-(silver?.109*j:length*j/segments)
  const p=sample(q,guide[j])
  // Silver routes are timed. Measure actual travel along the curve
  // so a slower glide does not squeeze the last vertebrae together.
  if(silver){
   if(j)arc+=p.distanceTo(previous)
   previous.copy(p)
  }
  const u=silver?arc/length:j/segments
  sample(q+(silver?.025:.09),trace).sub(p).normalize()
  const stride=(silver?.087:.074)*(1-.47*trace.z**2)
  const beat=sin(wave-u*7.54)+.113*sin(wave*1.6-u*8.)
  const tail=min(u,1)
  const bend=length*stride*(.032-.121*tail+1.089*tail*tail)*beat
  const across=p.x-bend*trace.z
  const x=across*(silver&&slot>3?-1:1)
  const z=p.z+bend*trace.x+(silver?.018:.047)*sin(.98*x+depthWave)
  let y
  if(silver){
   y=p.y+.009*sin(wave*.44-u*3.)
   if(approach){
    // The cranium reaches the surface first. Allow the shoulder to
    // unroll after contact, without pulling the tail out of the water.
    const m=min(1,u)*length
    const rise=ease(-1.17,.005,bite-.41*m)*(1-ease(.012,1.492,bite-.847*m))
    const surface=2.48-.026*length-.365*(1-exp(-1.64*m))
    y+=(surface-y)*rise*approach
   }
  }else{
   // Raise the snout first. The body follows in a shallower arc, then
   // flattens out after the jaw closes and the mantle of water returns.
   const rest=lift+.183*sin(2*angle-.933*u+.89*sin(depthWave))+.077*cos(angle*5-u*2.4)
   // The lower channel is shared by the feeding shoals. Ease out of a
   // dive before the belly reaches them without changing the surface gulp.
   const cruise=rest+.215*(1-ease(1.06,1.47,rest))
   const offset=elapsed-2.773*u
   const heave=exp(-offset*offset/9.81)
   y=cruise+(2.402-1.074*u+.139*u*u-cruise)*heave
  }
  const open=silver?ease(.89,2.07,Math.abs(z+2.4)):ease(2.2,4.9,Math.abs(x))
  const look=a?free*open*a.side:0
  p.set(x+look*(silver?.33:.21),y,z)
  if(j>0)span[j]=span[j-1]+p.distanceTo(guide[j-1])
  last=j
  if(span[j]>=length)break
 }
 fitSpine(spine,step,last)
 center.copy(spine[segments/2])
 for(let i=0;i<=segments;i++){
  // Keep the whole cranium rigid, even during the breathing pass.
  const left=i<=rigid?0:i-1,right=i<=rigid?rigid:min(i+1,segments)
  axes[i].subVectors(spine[left],spine[right]).normalize()
 }
 for(const p of spine)p.sub(center).multiplyScalar(1/length)
}

const cursor=rig()
export function riverCenter(time,index=0,life,out,lip){
 swim(cursor,index,time,life)
 if(lip)upperLip(cursor,lip)
 return cursor.center.toArray(out)
}

// Follow a single fish. Prefer one about to pass the window, without
// switching subjects mid-shot as a second fish draws nearer.
export function silverFocus(time,preferred){
 if(silverSlots.includes(preferred))return preferred
 let best=Infinity,chosen
 for(const slot of silverSlots){
  swim(cursor,slot,time+1.65)
  const {x,z}=cursor.center
  const score=-z+.21*Math.abs(x)
  if(score<best){chosen=slot;best=score}
 }
 return chosen
}

// Camera target at the centre of the moving upper lip. The fourth
// component is the opening fraction for the matching surface disturbance.
export function riverPass(time,slot=0,out=[],life){
 swim(cursor,slot,time,life)
 return upperLip(cursor,out)
}
function upperLip({center,spine,axes,pose},out){
 const f=axes[0],l=pose.w,j=pose.y
 const n=1/sqrt(f.x*f.x+f.z*f.z)
 const a=.118*j,c=cos(a),s=sin(a)
 const x=.105*c-.028*s-.113,y=.105*s+.028*c
 out[0]=center.x+l*(spine[0].x+f.x*x-f.y*f.x*n*y)
 out[1]=center.y+l*(spine[0].y+f.y*x+y/n)
 out[2]=center.z+l*(spine[0].z+f.z*x-f.y*f.z*n*y)
 out[3]=j
 return out
}

// Same rigid skull and two jaw hinges used by flex below. Coordinates
// are in the floodplain, including the live swimmer's own bank offset.
export function silverLip(out,time,slot,life,depth=0){
 swim(cursor,slot,time,life)
 const {center,spine,axes,pose}=cursor
 const f=axes[0],l=pose.w
 const g=pose.y,a=.118*g,b=-.364*g
 const x=(.105*cos(a)-.0481*sin(a)+.113*cos(b)-.0459*sin(b))*.5-.113-depth
 const y=(.105*sin(a)+.0481*cos(a)+.113*sin(b)+.0459*cos(b))*.5
 const lateral=sqrt(f.x*f.x+f.z*f.z)
 out.copy(spine[0]).addScaledVector(f,x)
 out.x-=f.x*f.y*y/lateral
 out.z-=f.z*f.y*y/lateral
 out.y+=y*lateral
 return out.multiplyScalar(l).add(center)
}
function shadow(state,slot,points){
 for(let j=0;j<3;j++)points[slot*3+j].copy(state.spine[3+j*8])
  .multiplyScalar(state.pose.w).add(state.center)
}

const joints=`
 uniform vec3 riverSpine[25];
 uniform vec3 riverAxis[25];
 uniform vec4 riverPose;
 varying vec3 riverNormal,riverSight;
 varying float height;
 mat2 swivel(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
`
const flex=`
 float part=floor(U.x+.5);
 float dist=.5-p.x;
 float silver=riverPose.z;
 float strokeTime=riverPose.x;
 // The orbit, brow and nares sit on the same plate as the snout.
 // Leaving them in the rest pose exposes the eye inside an open mouth.
 bool skull=silver<.5&&(part==11.||part==12.||part==13.);
 if(skull||part==1.||part==3.||part==14.||part==2.||part==4.||part==15.||part==17.||part==18.){
  float upper=(skull||part==1.||part==3.||part==14.)?1.:0.;
  float gape=riverPose.y;
  float drop=mix(-.301,-.364,silver);
  float action=mix(drop,.118,upper)*gape;
  if(part==18.)action=mix(drop,.118,B.x)*gape;
  float loss=1.-smoothstep(.078,.119,dist);
  mat2 joint=swivel(action*loss);
  vec2 pivot=vec2(.387,0.);
  p.xy=pivot+joint*(p.xy-pivot);
  norm.xy=joint*norm.xy;
  if(part==17.)p.z+=.0028*sin(strokeTime+L.x*113.)*B.x;
 }else if(part==5.||part==6.){
  float beat=sin(strokeTime*.843+sign(p.z)*.93-.8*B.y);
  p.z+=sign(p.z)*B.y*B.y*(.017*beat+.008*riverPose.y);
  p.y+=.012*B.y*sin(strokeTime+.513);
  norm.y+=.091*beat*norm.z;
 }else if(part>=7.&&part<=9.){
  p.z+=.0068*B.y*B.y*sin(1.19*strokeTime-19.*dist);
 }else if(part==10.||part==16.){
  float reach=part==16.?.972:B.y;
  float fan=.0026*(.5+.5*sin(1.21*strokeTime))+.0021*riverPose.y;
  p.z+=sign(p.z)*reach*fan;
 }
 float station=clamp(dist*24.,0.,24.);
 int i=min(23,int(station));
 float v=station-float(i);
 vec3 tangent=normalize(mix(riverAxis[i],riverAxis[i+1],v));
 vec3 lateral=normalize(vec3(-tangent.z,0.,tangent.x));
 vec3 up=cross(lateral,tangent);
 mat3 frame=mat3(tangent,up,lateral);
 p=mix(riverSpine[i],riverSpine[i+1],v)+frame*vec3(p.x-(.5-station/24.),p.y,p.z);
 norm=normalize(frame*norm);
 riverNormal=norm;
 riverSight=((modelMatrix*vec4(p,1.)).xyz-cameraPosition)*mat3(modelMatrix);
 height=p.y*riverPose.w;
`

// Stations from the snout to the caudal peduncle, in body lengths.
// Height and breadth are independent so the larger species has a broad,
// armoured head while the silver fish remains laterally compressed.
const giant=[
 [.119,.061,-.061,.056],[.147,.067,-.071,.061],[.195,.074,-.083,.071],
 [.263,.083,-.093,.078],[.342,.088,-.095,.079],[.432,.087,-.089,.075],
 [.529,.078,-.078,.064],[.621,.066,-.066,.052],[.701,.055,-.052,.038],
 [.782,.042,-.038,.025],[.844,.032,-.029,.018],[.891,.031,-.023,.015],
 [.913,.022,-.015,.008],[.926,.007,-.002,.001]
]
const silverfish=[
 [.119,.071,-.071,.044],[.148,.074,-.081,.045],[.194,.074,-.091,.044],
 [.239,.073,-.093,.041],[.321,.066,-.084,.037],[.408,.059,-.071,.032],
 [.502,.051,-.057,.026],[.606,.041,-.044,.021],[.723,.03,-.031,.016],
 [.839,.018,-.018,.011],[.923,.02,-.014,.008],[.941,.005,-.002,.001]
]

// A monotone horizontal coordinate lets the operculum and fin sockets
// query the exact profile of the flank on which they sit.
function at(rows,s){
 let i=1
 while(i<rows.length-1&&rows[i][0]<s)i++
 const u=min(1,max(0,(s-rows[i-1][0])/(rows[i][0]-rows[i-1][0])))
 const h=u*u*(3-2*u)
 return rows[i].map((b,j)=>{
  const a=rows[i-1][j],l=rows[max(0,i-2)][j],r=rows[min(rows.length-1,i+1)][j]
  return a+(b-a)*h+.5*u*(1-u)*((1-u)*(b-l)-u*(r-a))
 })
}

function body(k,silver){
 const {grid,V,add}=k,{surface,sweep}=anatomy(k)
 const rows=silver?silverfish:giant
 const axis=(s,angle,pad=0)=>{
  const [,hi,lo,width]=at(rows,s),c=cos(angle),b=sin(angle)
  const groove=.00116*sin(6*angle+3*s)*sin(2*angle)*.5
  return V(.5-s,.5*(hi+lo+c*(hi-lo)),b*(width+pad+groove))
 }
 const bodyRings=silver?68:94,sides=silver?32:44
 surface(bodyRings,sides,(t,a)=>axis(.119+(rows.at(-1)[0]-.119)*t,a),
  (_x,_y,_z,i)=>{
   const a=tau*floor(i/(bodyRings+1))/sides
   return [cos(a),Math.abs(sin(a)),0]
  },0)

 // Broad transverse lip, heavy projecting chin and a shallow S at
 // the commissure. Profile reference: commons.wikimedia.org/wiki/File:Arapaima_close-up.jpg
 const cheek=silver?
  [[0,.047,.001,.002,.004],[.009,.046,.006,.013,.017],[.024,.039,.017,.028,.023],
   [.051,.023,.037,.046,.031],[.082,.009,.056,.058,.039],[.119,0,.071,.071,.044]]:
  [[0,.028,.0003,.0005,.029],[.008,.027,.008,.016,.034],[.023,.021,.015,.028,.037],
   [.039,.016,.023,.034,.04],[.058,.003,.04,.038,.044],[.076,-.002,.051,.045,.048],
   [.098,-.001,.056,.054,.053],
   [.119,0,.061,.061,.056]]
 function jaw(s,side,upper,pad=0){
  const [,lip,high,low,w]=at(cheek,s)
  const gap=silver?.0011*(1-ease(.082,.119,s)):.0014*(1-ease(.032,.075,s))
  const inset=upper?.008*(1-ease(.0,.072,s)):0
  const tip=upper?ease(0,.019,s):ease(0,.009,s)
  const spread=silver?.001+tip*(w-.001):w
  const a=(side-.5)*PI
  const y=lip+(upper?high*cos(a)+gap:-low*cos(a)-gap)
  const bow=silver?0:.0065*sin(a)**2*(1-ease(0,.031,s))
  return V(.5-s-inset-bow,y,sin(a)*(spread+pad))
 }
 for(const upper of [true,false]){
  const n=33,m=22
  add(grid(n,m,(u,v)=>jaw(.119*u,v,upper)),
   (x,y,z,i)=>[cos(PI*(floor(i/(n+1))/m-.5))*(upper?1:-1),0,0],upper?1:2)
  // Interior roof and muscular floor stay closed against the lip when
  // the lower jaw pivots down to admit air.
  add(grid(19,12,(u,v)=>{
   const s=.12*u
   const q=jaw(s,1,upper)
   if(!silver)q.x+=.0065*(1-(2*v-1)**2)*(1-ease(.0,.031,s))
   q.z*=2*v-1
   const lining=sin(PI*v)*sin(PI*u)
   q.y+=(upper?1:-1)*.006*lining
   // The ridged tongue rises out of the floor and remains attached
   // to the mandible as the mouth closes.
   if(!upper&&!silver)q.y+=.012*lining*(1-.24*exp(-209*(v-.5)**2))
   return q
  }),(_x,_y,_z,i)=>[(i%20)/19,floor(i/20)/12,0],upper?3:4)
  const lip=[]
  for(let i=0;i<=36;i++){
   const a=PI*i/36,s=silver?.113*(1-sin(a)):.09*max(0,1-min(i,36-i)/12)**1.21
   const v=silver?(i<=18?0:1):min(1,max(0,(i-12)/12))
   const pt=jaw(s,v,upper,.0002)
   const thickness=silver?.00057+.00213*sin(a)**.56:.00036+(upper?.00284:.0036)*(1-ease(.005,.088,s))
   lip.push([...pt,thickness,thickness*.87])
  }
  sweep(lip,[upper?.22:.74,.18,.07],upper?14:15,7,1)
 }
 // A narrow membrane closes the rear corner of the mouth during the gulp.
 for(const side of [-1,1]){
  add(grid(10,5,(u,v)=>{
   const s=.058+.059*u+(silver?0:.011*sin(PI*v)*(1-u))
   const a=jaw(s,side>0?1:0,false),b=jaw(s,side>0?1:0,true)
   a.lerp(b,v);a.z*=.93-.078*sin(PI*v)
   return a
  }),(_x,_y,_z,i)=>[floor(i/11)/5,0,0],18)

  // A raised, overlapping gill cover with a ragged bronze trailing edge.
  const rim=(u,v)=>{
   const theta=side*(.457+2.23*u)
   const arc=sin(PI*u)
   const s=.122+.009*cos(PI*u)+v*(.033+.034*arc)
   return axis(s,theta,.00032+.0041*v*arc)
  }
  add(grid(28,8,rim),(_x,_y,_z,i)=>[(i%29)/28,floor(i/29)/8,0],10)
  const lip=[]
  for(let i=0;i<=18;i++){
   const t=i/18
   lip.push([...rim(t,.972),.00038+.00106*sin(PI*t)])
  }
  sweep(lip,[.3,.3,.3],16,5,1)

  const eye=silver?[.071,.041,.0178]:[.064,.021,.00685]
  const [s,y,r]=eye
  const [,lipY,h,_low,w]=at(cheek,s)
  const width=w*sqrt(1-((y-lipY)/h)**2)
  // Scale the orbit depth independently of its diameter. The arowana's
  // broad bony socket must remain shallower than the exposed cornea.
  const eyeX=.5-s,eyeZ=side*(width-.0024)
  const globe=(radius,tag,depth,thickness=.674)=>{
   const g=new T.SphereGeometry(1,20,13).scale(radius,radius,radius*thickness)
   g.rotateY(side*.247)
   if(silver)g.rotateX(-side*.326)
   g.translate(eyeX,y,eyeZ+side*depth)
   add(g,(x,y0,z)=>[(x-eyeX)/r,(y0-y)/r,(z-eyeZ)/r],tag)
  }
  globe(1.359*r,12,silver?-.0026:-.00082,silver?.382:.476)
  globe(r,11,silver?.00178:.00187,silver?.674:.538)
  const brow=[]
  for(let i=0;i<=16;i++){
   const a=PI*(i/16*1.22-.131)
   const X=eyeX+1.26*r*cos(a),Y=y+1.21*r*sin(a)
   const Z=eyeZ+side*(.115*r-.32*(X-eyeX)-.149*(Y-y))
   brow.push([X,Y,Z,(silver?1:.69)*(.0019+.0012*sin(PI*i/16))])
  }
  sweep(brow,[0,0,0],12,7,1)
  if(!silver)for(const i of [0,1]){
   const s=.028+.011*i
   const p=jaw(s,side>0?.783:.217,true)
   const g=new T.SphereGeometry(1,9,6).scale(.00184,.00121,.0016).translate(...p)
   add(g,[.023,.02,.016],13)
  }
  if(silver){
   // The pair of tapered barbels project from the lower jaw only.
   sweep([[.485,.041,side*.011,.0023],[.501,.051,side*.016,.002],
    [.521,.056,side*.022,.0016],[.551,.07,side*.035,.00018]],
    (x)=>[max(0,x-.486)/.065,.36,.26],17,6,4)
  }
 }
}

function fins(k,silver){
 const {grid,V,add}=k
 // A ray runs from [root station, height, half-width] to the matching
 // point on the distal contour. The ribbed membrane follows those rays.
 function web(rows,finRay,part,side=1){
  const bands=finRay*2,n=part===9?10:7
  const g=grid(bands,n,(u,v)=>{
   const [s,y,z,end,tip,w]=section(rows,u)
   const ripple=cos(tau*finRay*u)
   const length=v*(1-.014*v*(1-cos(tau*finRay*u)))
   const fold=.00117*ripple*v
   const sweep=sin(v*PI)
   return V(.5-s-length*(end-s)-.0034*sweep,
    y+(tip-y)*length+(part<7?fold+.006*sweep:0),
    side*(z+(w-z)*length+fold+(part<7?.007:.001)*sweep))
  })
  add(g,(_x,_y,_z,i)=>[(i%(bands+1))/bands,floor(i/(bands+1))/n,finRay],part)
 }
 for(const s of [-1,1]){
  web(silver?[
   [.172,-.024,.04,.231,-.031,.106],[.185,-.027,.036,.337,-.056,.109],
   [.196,-.032,.037,.402,-.083,.096],[.217,-.043,.035,.348,-.092,.078],
   [.23,-.048,.031,.272,-.084,.068]
  ]:[
   [.169,-.019,.059,.208,-.014,.098],[.181,-.022,.063,.267,-.028,.125],
   [.198,-.031,.065,.323,-.064,.129],[.211,-.041,.058,.301,-.083,.113],
   [.226,-.05,.055,.265,-.088,.086]
  ],13,5,s)
  web(silver?[
   [.381,-.068,.01,.464,-.096,.03],[.411,-.062,.013,.561,-.103,.042],
   [.439,-.059,.012,.513,-.078,.03]
  ]:[
   [.498,-.067,.012,.558,-.098,.036],[.521,-.066,.013,.613,-.099,.056],
   [.549,-.061,.015,.604,-.084,.042],[.563,-.056,.014,.589,-.071,.026]
  ],7,6,s)
 }
 web(silver?[
  [.573,.036,0,.593,.047,0],[.618,.031,0,.652,.075,0],[.696,.025,0,.752,.066,0],
  [.791,.014,0,.846,.051,0],[.865,.009,0,.928,.041,0],[.916,.009,0,.944,.022,0]
 ]:[
  [.627,.057,0,.639,.071,0],[.668,.055,0,.692,.091,0],[.714,.043,0,.763,.084,0],
  [.787,.034,0,.846,.069,0],[.851,.023,0,.902,.06,0],[.886,.022,0,.914,.035,0]
 ],29,7)
 web(silver?[
  [.459,-.055,0,.481,-.064,0],[.494,-.051,0,.545,-.095,0],
  [.585,-.039,0,.637,-.09,0],[.688,-.028,0,.74,-.071,0],
  [.804,-.014,0,.865,-.054,0],[.89,-.008,0,.939,-.038,0],[.924,-.009,0,.953,-.018,0]
 ]:[
  [.641,-.052,0,.667,-.069,0],[.684,-.046,0,.737,-.087,0],
  [.754,-.034,0,.829,-.071,0],[.817,-.024,0,.891,-.056,0],
  [.875,-.016,0,.916,-.024,0]
 ],silver?33:22,8)
 web(silver?[
  [.887,.014,0,.914,.029,0],[.912,.014,0,.968,.041,0],[.927,.008,0,.997,.028,0],
  [.933,-.001,0,1,.001,0],[.932,-.006,0,.996,-.024,0],
  [.918,-.011,0,.969,-.032,0],[.892,-.012,0,.936,-.027,0]
 ]:[
  [.873,.019,0,.895,.032,0],[.889,.023,0,.939,.052,0],[.9,.016,0,.979,.054,0],
  [.911,.009,0,.997,.029,0],[.912,.003,0,1,.003,0],[.912,-.006,0,.994,-.029,0],
  [.9,-.014,0,.974,-.045,0],[.893,-.018,0,.934,-.047,0],[.874,-.016,0,.891,-.028,0]
 ],19,9)
}

const skin=`
 uniform vec4 riverPose;
 uniform vec3 riverCenter;
 varying vec3 riverNormal,riverSight;
 varying float height;

 // A point is covered by two staggered rows of cycloid scales. Select
 // the nearest free edge, then keep coordinates relative to its centre.
 // This produces an overlap, including the small crescent of red pigment.
 vec4 scaleAt(vec2 p){
  float row=floor(p.y);
  vec4 best=vec4(2.,0.,0.,0.);
  for(int j=0;j<2;j++){
   float line=row+float(j);
   float v=p.y-line;
   float cap=.716*sqrt(max(0.,1.-v*v*1.791));
   float u=cap-p.x+.5*mod(line,2.);
   float border=fract(u);
   if(abs(v)<.744&&border<best.x){
    best=vec4(border,cap-border,v,n(vec2(floor(u),line)));
   }
  }
  return best;
 }
`

const colour=`
 float kind=floor(U.x+.5);
 float silver=riverPose.z;
 float s=.5-L.x;
 float y=L.y;
 float waterHeight=riverCenter.y+height;
 vec2 uv=L.xy+vec2(.213,.697)*abs(L.z);
 float marble=fb(uv*34.);
 float grain=n(uv*877.);
 float dapple=n(uv*136.);
 float raw=mix(1.,.59,silver);
 float luster=.096;
 float cavity=1.;
 float relief=.00016*grain;
 float fleck=0.;
 vec3 back=mix(vec3(.096,.167,.129),vec3(.217,.284,.314),silver);
 vec3 side=mix(vec3(.396,.463,.326),vec3(.773,.796,.894),silver);
 vec3 belly=mix(vec3(.683,.647,.494),vec3(.937,.923,1.047),silver);
 if(kind==0.&&(silver>.5||s>.14)){
  float latitude=atan(B.x,max(.001,B.y));
  float fade=smoothstep(.228,.932,s);
  // About 32 scales over the exposed lateral line of O. bicirrhosum.
  // https://nas.er.usgs.gov/queries/FactSheet.aspx?speciesID=799
  vec2 tile=vec2(s*mix(43.3,39.8,silver),latitude*mix(4.7,2.84,silver));
  tile.x+=.327*B.x+.067*(dapple-.5)+.029*sin(16.*s);
  tile.y+=.106*sin(16.*s+latitude*.73)+.074*(marble-.5);
  tile+=mix(.214,.123,silver)*(ns(vec2(14.*s,1.91*latitude)).xy-.5);
  vec4 scale=scaleAt(tile);
  float jitter=scale.w;
  float contour=scale.x;
  float distanceToRoot=length(scale.yz*vec2(1.,.954));
  float aa=clamp(max(length(dFdx(tile)),length(dFdy(tile))),.014,.67);
  float legibility=1.-smoothstep(.331,.741,aa);
  float overlap=1.-smoothstep(.014,.055+aa*.44,contour);
  float lip=1.-smoothstep(.046,.098+aa*.49,abs(contour-.106));
  float rings=.5+.5*cos(94.*distanceToRoot+7.5*dapple);
  float lateral=1.-smoothstep(.025,.125+aa*.21,abs(latitude-.052));
  float sunward=smoothstep(-.47,.814,B.x);
  float under=1.-smoothstep(-.954,-.173,B.x+.067*marble);
  col=mix(mix(side,back,sunward),belly,under);
  if(silver>.5){
   // The edge of each overlapping scale changes from blue-green to
   // pearl as the viewer passes. Its centre retains a warm blush.
   float tilt=abs(dot(norm,rd));
   float shift=.5+.5*cos(6.63*tilt+2.18*latitude+2.53*jitter+1.76*marble);
   float inlay=legibility*smoothstep(.131,.221,s)*(1.-smoothstep(.839,.937,s));
   float border=1.-smoothstep(.069,.238+aa*.173,contour);
   float film=.5+.5*cos(44.*distanceToRoot+3.32*dapple+1.6*marble);
   vec3 pearl=mix(vec3(-.047,.026,.043),vec3(.096,.104,.101),shift);
   col*=.894+.148*marble+.067*grain;
   col+=inlay*(vec3(.064,.018,.019)*(1.-border)+pearl*(.28+.72*border));
   col*=1.+inlay*(.191*(jitter-.5)+.056*(film-.5)-.223*overlap-.139*lateral*border);
   col+=inlay*lip*vec3(.063,.069,.073);
   col+=inlay*shift*shift*(1.-border)*vec3(.027,.049,.074);
   relief+=inlay*(.00086*(1.-distanceToRoot)-.00053*overlap+.00011*film);
   fleck=inlay*(.114+.627*shift)*smoothstep(.234,.743,distanceToRoot);
   luster=.432+.151*shift;
  }else{
  float shoulder=1.-smoothstep(.203,.67,s);
  float sunfall=smoothstep(-.16,.86,B.x+.19*marble);
  col*=vec3(.842,.818,.93)*(.739+.28*marble+.175*grain);
  col+=vec3(.105,.137,.145)*sunfall*shoulder;
  col+=vec3(.069,.081,.095)*legibility*(1.-overlap)*smoothstep(.174,.682,jitter)*shoulder;
  // The shoulder remains olive. Individual vermilion borders become
  // more numerous and wider towards the dorsal and caudal fins.
  float area=smoothstep(.259,.897,s+.083*B.x+.123*(marble-.52));
  float blush=smoothstep(.13,.381,area+jitter*.29-.104);
  float width=(.043+.293*area)*(.651+.729*jitter);
  float crescent=1.-smoothstep(width-.027,width+.044+.25*aa,contour);
  float crimson=blush*crescent*(1.-smoothstep(.677,.964,abs(B.x)))*(1.-silver);
  crimson*=.75+.32*legibility;
  vec3 red=mix(vec3(.445,.059,.033),vec3(1.117,.313,.179),.621*jitter+.25*grain+.18*marble);
  col=mix(col,red,sat(crimson));
  col=mix(col,vec3(.61,.115,.031),area*.082*raw);
  col+=vec3(.12,.106,.086)*lip*(1.-crimson)*legibility;
  col*=1.+legibility*(.287*(jitter-.5)+.084*(rings-.5)-.38*overlap-.175*lateral*overlap);
  relief+=legibility*(.00164*(1.-distanceToRoot)-.00132*overlap+.00023*rings);
  fleck=(.1+.83*jitter)*smoothstep(.277,.711,distanceToRoot)*legibility;
  luster=.203+.183*shoulder;
  }
  // Occlusion at the trailing edge of the operculum and in the lee of
  // the pectoral fin. Avoid a painted black outline around the fin base.
  vec2 underFin=vec2((s-.251)/.087,(y+.031-.367*(.238-s))/.038);
  cavity=1.-.426*exp(-dot(underFin,underFin))-.21*(1.-smoothstep(.165,.199,s));
  col*=1.-.183*smoothstep(.71,.918,s)*smoothstep(.3,.75,abs(B.x));
  if(silver>.5){
   // Continue the cheek across the short strip of skin between
   // the hinges of the jaw and the leading edge of the gill cover.
   float base=1.-smoothstep(.122,.179,s);
   vec3 plate=mix(belly,mix(side,back,.814),smoothstep(-.059,.073,y));
   col=mix(col,plate*(.807+.221*marble+.112*grain),base);
   cavity=mix(cavity,1.,base);
   float tail=smoothstep(.773,.935,s);
   col=mix(col,vec3(.492,.501,.473)+.112*(dapple-.5),.777*tail);
   luster=mix(luster,.318,base+tail);
  }
 }else if(silver>.5&&kind>=5.&&kind<=9.){
  // A fine outer fork on the long median fins. Keep the membrane
  // visible when several rays fit inside a pixel at the far bank.
  float rays=kind==7.?45.:kind==8.?53.:B.z;
  float fan=rays*B.x+.101*(marble-.5)*B.y;
  float edge=smoothstep(.863,.989,B.y);
  float split=.156*smoothstep(.521,.866,B.y);
  float shaft=abs(abs(fract(fan+.5)-.5)-split);
  float aa=clamp(fwidth(fan)*.428,.017,.334);
  float rib=(1.-smoothstep(.028-aa,.114+aa,shaft))*(1.-smoothstep(.292,.789,fwidth(fan)));
  float joint=.5+.5*cos(122.*B.y+1.74*floor(fan+.5));
  vec3 veil=mix(vec3(.332,.428,.462),vec3(.694,.481,.404),
   smoothstep(.238,.826,.673*marble+.096*B.y+.231*dapple+.089*grain));
  vec3 tip=mix(vec3(.72,.656,.529),vec3(.934,.938,1.017),edge);
  col=mix(veil,tip,rib*(.409+.228*joint+.318*edge));
  col+=vec3(.069,.087,.088)*(smoothstep(.107,.771,B.y)+grain-.59);
  col+=vec3(.121,.067,.079)*edge;
  relief+=.00037*rib;
  luster=.213+.143*rib;
  cavity=.831+.169*smoothstep(.04,.392,B.y);
 }else if(silver>.5&&kind==11.){
  // Project onto the tilted cornea's tangent plane. Using B.xy alone
  // pushes the iris off centre and clips it against the lower socket.
  vec3 eye=vec3(B.xy,sign(L.z)*B.z-.1);
  vec2 q=vec2(dot(eye,vec3(.96965,-.07830,-.23162)),dot(eye,vec3(0.,.94733,-.32026)));
  float r=length(q*vec2(.984,1.028));
  float a=atan(q.y,q.x+.00001);
  float spokes=.087*cos(38.*a-4.5*r)+.062*sin(62.*a+1.34*dapple)+.321*(grain-.5);
  vec3 iris=mix(vec3(.201,.194,.124),vec3(.931,.683,.319),sat(.487+spokes-.369*q.y));
  vec3 pupil=vec3(.014,.021,.037)+vec3(.073,.116,.171)*smoothstep(.056,.59,q.y);
  iris+=vec3(.188,.155,.082)*(1.-smoothstep(.017,.074,abs(r-.627)));
  col=mix(pupil,iris,smoothstep(.542,.624,r));
  col=mix(col,vec3(.092,.121,.123),smoothstep(.772,.976,r+.063*(dapple-.5)));
  float crescent=abs(length(q-vec2(.021,-.079))-.52);
  col+=vec3(.15,.25,.366)*smoothstep(.121,.466,q.y)*(1.-smoothstep(.021,.11,crescent));
  col+=vec3(.714,.798,.928)*(1.-smoothstep(.026,.152,length(q-vec2(.197,.262))));
  relief=0.;
  luster=.492;
 }else if(silver>.5&&(kind==14.||kind==15.||kind==17.)){
  // The paired chin filaments turn pale towards their tapered ends.
  float root=kind==17.?smoothstep(.031,.911,B.x):B.x;
  col=mix(vec3(.366,.285,.216),vec3(.907,.852,.747),root);
  col*=.842+.193*dapple+.122*grain;
  luster=.284;
 }else if(silver>.5&&(kind==1.||kind==2.||kind==10.||kind==12.||kind==16.)){
  float plate=fb(uv*vec2(41.,81.)+.17*marble);
  float socket=length(vec2(s-.071,y-.041));
  float cheek=smoothstep(-.059,.073,y);
  col=mix(belly,mix(side,back,.814),cheek);
  col*=.812+.214*plate+.116*grain;
  col+=vec3(.089,.049,.035)*smoothstep(.416,.692,marble);
  col*=.786+.214*smoothstep(.014,.029,socket);
  relief+=.00048*plate;
  luster=.318;
  if(kind==10.){
   float ridge=.5+.5*cos(5.58*B.y+14.73*B.x+3.31*marble);
   float edge=smoothstep(.919,.991,B.y);
   col*=.937+.138*(ridge-.37)+.047*B.y-.106*smoothstep(.731,.98,B.x);
   col+=vec3(.071,.042,.023)*edge+vec3(.081,.026,.016)*smoothstep(.54,.988,B.x)*B.y;
   relief+=.00062*ridge;
  }else if(kind==16.)col*=.768;
 }else if(kind==0.||kind==1.||kind==2.||kind==10.||kind==12.||kind==16.){
  float plate=fb(uv*vec2(42.,92.)+.11*marble);
  float channel=smoothstep(.026,.103,abs(plate-.483));
  float pits=smoothstep(.774,.943,n(uv*461.));
  // Ridges fan out from behind the socket along the bony cheek.
  // The lower jaw is smoother and more silvery than the crown.
  vec2 cheek=vec2(s-.082,y-.015);
  float fan=atan(cheek.y,cheek.x+.00001);
  float folds=fan*34.+s*119.+6.*plate+1.28*dapple;
  float mask=smoothstep(.075,.101,s)*(1.-smoothstep(.124,.164,s))
     *(1.-smoothstep(.38,.98,abs(fan)))*(1.-smoothstep(1.1,3.66,fwidth(folds)));
  float furrow=smoothstep(.13,.94,cos(folds))*mask;
  float cheekbone=1.-smoothstep(.001,.004,abs(y+.003-.108*(s-.075)+.006*(plate-.5)));
  float crown=smoothstep(.002,.056,y+.021*marble);
  float chin=1.-smoothstep(-.048,-.012,y);
  float socket=length(vec2(s-.064,y-.021));
  col=mix(vec3(.289,.213,.184),vec3(.374,.359,.207),crown);
  col=mix(col,vec3(.542,.473,.381),chin);
  col*=.601+.259*channel+.326*grain-.251*pits+.209*plate;
  col*=1.-.37*furrow-.282*cheekbone*smoothstep(.053,.092,s);
  col+=vec3(.143,.127,.098)*mask*smoothstep(.244,.954,sin(folds));
  col+=vec3(.058,.081,.118)*smoothstep(.454,.655,marble);
  col*=.632+.368*smoothstep(.006,.016,socket);
  relief+=.0011*plate-.00047*pits-.00078*furrow-.00028*cheekbone;
  luster=.277+.123*crown;
  if(kind==10.){
   float fold=.5+.5*cos(7.2*B.y+64.2*B.x+4.78*marble+1.24*dapple);
   float border=smoothstep(.93,.995,B.y);
   float blade=smoothstep(.0,.366,B.y);
   col*=1.+blade*(-.22+.346*fold+.09*B.y);
   col+=vec3(.123,.099,.059)*border;
   col+=vec3(.09,.021,.01)*smoothstep(.71,.946,B.y)*smoothstep(.56,.972,B.x);
   relief+=.00076*fold*blade;
  }else if(kind==12.)col*=.47+.369*grain;
  else if(kind==16.)col*=.583;
 }else if(kind==11.){
  // A convex cornea, narrow copper iris and a dark central pupil.
  vec2 q=vec2(.97*B.x-.245*(abs(B.z)-.273),B.y);
  float r=length(q*vec2(.976,1.058));
  float spoke=.5+.5*cos(39.*atan(q.y,q.x+.00001)+1.45*grain);
  float ring=smoothstep(.569,.636,r)*(1.-smoothstep(.757,.937,r));
  vec3 iris=mix(vec3(.297,.149,.072),vec3(.629,.401,.168),.632*spoke+.296*grain);
  col=vec3(.013,.016,.017)+iris*ring*(.768-.44*q.y);
  col+=vec3(.087,.121,.139)*smoothstep(-.161,.608,q.y);
  col+=vec3(.241,.272,.224)*(1.-smoothstep(.05,.21,length(q-vec2(.18,.24))));
  luster=.173;
  relief=0.;
 }else if(kind==3.||kind==4.||kind==18.){
  float edge=pow(abs(2.*B.y-1.),2.);
  col=mix(vec3(.123,.043,.038),vec3(.551,.222,.129),edge*.482+.24*grain);
  if(silver<.5){
   float depth=smoothstep(.01,.073,s);
   float folds=.5+.5*cos(74.*B.x+2.13*dapple+3.26*marble);
   if(kind==18.){
    float seam=1.-smoothstep(.06,.39,abs(B.x-.5));
    col=vec3(.33,.148,.113)*(.58+.29*folds+.17*grain-.24*seam);
   }else{
    float floorLight=kind==4.?1.:.47;
    col=vec3(.347,.157,.137)*(.68+.22*grain+.12*folds+.18*edge)*floorLight;
   }
   col*=1.-.72*depth;
  }
  col*=.43+.57*riverPose.y;
 }else if(kind==13.){
  col=vec3(.107,.087,.048)*(.734+.36*grain);
 }else if(kind==14.||kind==15.||kind==17.){
  col=mix(vec3(.21,.146,.113),vec3(.52,.449,.374),B.x);
  col*=.676+.316*grain+.283*dapple;
  luster=.234;
 }else{
  float finRay=B.z*B.x+.163*(marble-.5);
  float split=.166*smoothstep(.408,.867,B.y);
  float dRay=abs(abs(fract(finRay+.5)-.5)-split);
  float aa=clamp(.37*fwidth(finRay),.011,.278);
  float rib=(1.-smoothstep(.016-aa,.091+aa,dRay))*(1.-smoothstep(.312,.844,fwidth(finRay)));
  float shaft=rib*(.46+.28*cos(B.y*109.+floor(finRay)*2.47)+.261*grain);
  float edge=smoothstep(.834,.994,B.y);
  vec3 amber=mix(vec3(.194,.143,.114),vec3(.561,.281,.14),.192+.391*B.y+.247*marble);
  vec3 velvet=mix(vec3(.117,.064,.061),vec3(.531,.117,.066),smoothstep(.39,.737,marble+.13*grain));
  vec3 pigment=mix(amber,velvet,step(6.5,kind));
  col=pigment*(.796+.289*grain+.281*rib);
  col+=vec3(.123,.102,.063)*shaft;
  col=mix(col,vec3(.085,.095,.031),edge*.394);
  relief+=.00091*rib;
  cavity=.646+.354*smoothstep(.0,.4,B.y);
 }
 // Directional light stays fixed in tank space through the entire turn.
 // Transport the fine relief's world-space slopes to that same frame.
 vec3 tankN=normalize(riverNormal),view=normalize(riverSight);
 if(dot(tankN,view)>0.)tankN=-tankN;
 vec3 bumped=microNormal(P,norm,relief);
 vec3 key=normalize(vec3(-.53,.81,-.31));
 float sunlit=sat(dot(key,tankN)+.618*dot(bumped-norm,sun));
 float skyLight=.5+.5*tankN.y;
 float rim=pow(sat(1.+dot(tankN,view)),2.24);
 vec3 reflection=reflect(view,tankN);
 float spec=pow(sat(dot(reflection,key)),kind==11.?54.:22.);
 float warm=pow(sat(dot(reflection,normalize(vec3(.84,.38,.281)))),11.);
 float glow=smoothstep(.52,.93,reflection.y);
 float ca=caustic(P,2.02);
 float branch=fb(P.xz*.964+P.y*.468+.12*wave(P.xz*.817));
 float light=.618+.249*branch+.242*smoothstep(.539,.783,branch);
 float shade=.874+.126*smoothstep(.36,2.29,waterHeight);
 col*=vec3(.54,.591,.497)+vec3(.377,.334,.241)*skyLight+.611*sunlit*light;
 col*=cavity*(.816+.458*ca+.211*light)*shade;
 col+=vec3(.937,.971,.723)*(luster*spec+.117*rim*skyLight);
 col+=vec3(.992,.722,.373)*warm*(.081+.217*luster);
 col+=vec3(.687,.794,.613)*glow*luster*(.438+.524*fleck);
 col+=vec3(.427,.681,.631)*fleck*rim*(.41+.423*silver);
 float fog=smoothstep(1.21,8.99,d);
 vec3 river=mix(vec3(.057,.174,.133),vec3(.267,.363,.188),smoothstep(.41,2.53,waterHeight));
 col=mix(col*vec3(.993,1.,.923),river,.027+(.171+.085*silver)*fog);
`

export function buildRiverFish({k,group,material,residents,motion,points,life}){
 const geometry={},giants=[]
 passes.forEach(([lane],slot)=>{
  const length=lengths[lane],silver=lane!==0,model=silver?'arowana':'pirarucu'
  const state=rig()
  if(!silver)giants[slot]=state
  const uniforms={
   riverSpine:{value:state.spine},riverAxis:{value:state.axes},
   riverPose:{value:state.pose},riverCenter:{value:state.center}
  }
  const surface=material(colour,flex,{},uniforms,skin,joints)
  let o
  if(geometry[model]){
   o=new T.Mesh(geometry[model],surface)
   group.add(o)
  }else{
   body(k,silver)
   fins(k,silver)
   o=k.flush(null,false,surface)
   geometry[model]=o.geometry
   // A turning tail can move outside the straight rest bounds.
   o.geometry.boundingSphere=new T.Sphere(vector(),.634)
  }
  o.scale.setScalar(length)
  residents.push({o,model,length,riverSlot:slot})
  const update=time=>{
   swim(state,slot,time,life)
   o.position.copy(state.center)
   if(points)shadow(state,slot,points)
  }
  update(0)
  motion.push(update)
 })
 // Surface effects run after the fish. The rendered pose is already
 // available even when the camera has cut to a new time.
 return (slot,out)=>upperLip(giants[slot],out)
}
