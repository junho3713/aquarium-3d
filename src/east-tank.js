import {swimTime,trim} from './swim-rhythm.js'
import {koiPose,goldfishPose,feeding,mealPeriod} from './pond-motion.js'
import {pelletCount,pondFeeding} from './pond-feeding.js'
export {feeding,koiInterest} from './pond-motion.js'
import {flow,drift} from './habitat-motion.js'
import {crossing} from './east-motion.js'
import {Object3D,Vector3,Vector4,ShaderMaterial} from 'three'
import {colony,instanceColony,portrait,wrap,ease,pulse,sculpt,tau} from './brook-kit.js'
import {landscape,bedHeight} from './east-land.js'
import {species} from './east-fauna.js'
import {galleryMosasaur} from './east-mosasaur.js'
import {skinDecl,eastSkin} from './east-material.js'
const {sin,cos,PI,atan2}=Math
export const tide=t=>1.663-.218*cos(t*tau/64)
const levels=[1.663,2.133,8.71,2.622,1.821]
const waterColor=['.197,.413,.257','.201,.838,.827','.087,.512,.681','.188,.525,.711','.363,.523,.247']
export const lengths={
 archer:[.491,.38,.358,.37,.35],mudskipper:[.339,.247],rockskipper:[.269,.26],fiddler:[.209,.157,.171,.193],
 'island-turtle':[1.168,.746],'lagoon-ray':[.924,.647],hermit:[.191,.147,.192,.148,.173],'reef-pup':[1.217,.921,1.085],
 'mosa-pass':[9.62],elasmo:[6.54],archelon:[3.38],
 beluga:[2.526,1.653],narwhal:[2.851],walrus:[1.949],
 koi:Array.from({length:10},(_,i)=>.697+.123*cos(i*2.64)),
 goldfish:Array.from({length:10},(_,i)=>.219+.058*cos(i*1.396)),
 softshell:[.641,.49]
}
// Centre, horizontal and depth radii, angular speed, phase and vertical
// radius. Leave a gap between the fins on the three island crossings.
const routes={
 'mosa-pass':[-.42,4.125,-6.48,6.57,3.35,.128,.12,.4418],
 elasmo:[.41,6.786,-6.56,6.35,3,.15,3.822,.43146],
 archelon:[-.59,1.864,-5.39,5.723,2.42,.189,-.568,.2047],
 beluga:[-.048,1.858,-2.182,3.896,1.056,.166,.37,.136],
 narwhal:[-.045,.846,-3.395,3.453,1.576,.166,3.702,.044],
 'island-turtle':[-.298,1.232,-2.542,5.13,1.638,.172,-.288,.078],
 'lagoon-ray':[0,.683,-2.207,4.85,1.319,.171,.091,.051],
 'reef-pup':[.292,1.764,-2.624,5.54,1.819,.188,.238,.097]
}
const bottomDwellers=new Set(['hermit','fiddler','mudskipper','rockskipper','softshell'])
const archerAim=t=>pulse(2.04,3.476,4.36,6.17,wrap(t,16))
// The two mud shelves cut off the direct route from the central pool.
// Two archers can reach the ends through the open strip at the glass.
const creek=[
 [.31,-2.54],[.57,-2.98],[1.034,-2.71],[1.114,-1.88],[1.379,-1.258],
 [2.5,-.933],[3.84,-.919],[5.12,-.938],[5.93,-1.423],[6.541,-.994],
 [5.917,-.648],[5.16,-.593],[3.74,-.602],[2.378,-.655],[1.242,-.685],
 [.589,-.943],[.332,-1.575]
]
function bankPass(o,t,seed,sign){
 const age=flow(t,seed,.43)+(sign>0?8:0)
 const n=creek.length,u=wrap(age/29.7,1)*n,k=Math.floor(u),f=u-k,g=1-f
 // Uniform cubic spline and its analytic tangent through the shallows.
 const a=creek[k],b=creek[(k+1)%n],c=creek[(k+2)%n],d=creek[(k+3)%n]
 const point=i=>(a[i]*g*g*g+b[i]*(4-6*f*f+3*f*f*f)+c[i]*(4-6*g*g+3*g*g*g)+d[i]*f*f*f)/6
 const speed=i=>.5*(b[i]-a[i])*g*g+(c[i]-b[i])*(.5+f*g)+.5*(d[i]-c[i])*f*f
 const reach=.958+.057*sin(.121*age+seed)
 const x=point(0),reachX=reach*x+.204*sin(.172*age+seed)
 const vx=reach*speed(0)+29.7/n*(.006897*x*cos(.121*age+seed)+.035088*cos(.172*age+seed))
 o.position.set(sign*reachX,1.001+(.019+.124*ease(1.3,3.4,x))*sin(.433*age+seed),point(1))
 o.rotation.set(.071*sin(.91*age),atan2(-speed(1),sign*vx),.122*cos(.433*age+seed),'YZX')
}
export function eastPose(id,t,o,j=0){
 if(id==='koi')return koiPose(t,o,j)
 if(id==='goldfish')return goldfishPose(t,o,j)
 const school=id.charCodeAt(0)*.41+id.length*1.91,seed=school+j*1.73
 const p=o.position
 if(routes[id]){
  const [cx,y,z,w,d,f,start,rise]=routes[id]
  const child=id==='beluga'&&j===1
  // Stagger the pairs so a shortcut clears the other swimmer's flukes.
  const long=w>5.62
  // Share the slow part of each pass where adjacent fins can meet.
  // Independent time offsets here would eventually put paired lanes in phase.
  t=long?swimTime(t,seed,'glide'):id==='beluga'||id==='narwhal'
   ?swimTime(t,41,'glide'):swimTime(t,53,'passage')
  const u=flow(t,seed,long?.46:.31),phase=start+j*(id==='reef-pup'?1.538:2.215)
  const bank=id==='archelon'?.037:id==='lagoon-ray'||id==='island-turtle'?.054:.096
  crossing(o,u,seed,school,cx,y+(child?.162:0),z,w,d,f,phase,rise,bank,long||id==='narwhal',long?0:id==='narwhal'?.065:.391)
  if(id==='beluga'){
   const pass=wrap(f*u+phase,tau)
   const crest=.164+.054*drift(t*.069,seed)
   p.y+=crest*pulse(.64,1.46,1.79,2.57,pass)
   o.rotation.z+=.15*pulse(.64,1,1.12,1.46,pass)-.154*pulse(1.79,2.1,2.21,2.57,pass)
  }
  return
 }
 if(id==='archer'&&j)t=swimTime(t,j>2?seed:school,'graze',o.userData)
 if(id==='softshell'||id==='hermit'||id==='fiddler')t=swimTime(t,seed,'ambush')
 const a=flow(t,seed,.83)+j*5.13
 let yaw=0,pitch=0
 if(id==='walrus'){
  p.set(4.03,3.171,-4.78)
  yaw=PI+.913+.143*drift(.29*t,seed)+.036*cos(.93*a)
 }else if(id==='archer'){
  if(!j){
   const aim=archerAim(t)
   // Complete the surface circuit in the interval between two shots.
   // At both ends the fish is already facing the insect on its branch.
   const hunt=Math.floor((t-6.17)/16)
   const angle=tau*ease(0,16+2.04-6.17,wrap(t-6.17,16))
   const reach=.71+.09*sin(hunt*2.068),look=.173+.36*cos(2.539*hunt),depth=.812+.047*sin(1.7*hunt)
   p.set(-1.428+.101*sin(.829*t)+reach*sin(angle)+look*(1-cos(angle)),
    tide(t)-.147-.072*aim,-2.346+depth*(1-cos(angle)))
   pitch=.061+.868*aim
   yaw=atan2(-depth*sin(angle),reach*cos(angle)+look*sin(angle))+.083*sin(t*.91)*(1-aim)
  }else{
   if(j>2)bankPass(o,t,seed,j===3?1:-1)
   else crossing(o,flow(t,seed,.293),seed,school,0,.693,-1.953,1.543,1.327,.298,j*1.039,.044)
   trim(o)
   return
  }
 }else if(id==='fiddler'){
  p.set([3.273,2.693,-2.983,-3.699][j],1.782+.063*lengths.fiddler[j],[-2.176,-2.166,-3.185,-2.58][j]+.068*sin(1.72*a))
  yaw=-1.193+.126*sin(a)
 }else if(id==='mudskipper'||id==='rockskipper'){
  const sign=id==='mudskipper'?1:-1
  const local=wrap(t+j*5.13+(sign<0?3.7:0)+.95*drift(t*.082,seed),12)
  const hop=pulse(2.4,2.99,7.5,8.09,local)
  p.set(sign*(2.411+(sign===1?0:.693)+.251*hop+j*(sign===1?.385:.293)),1.782+.101*lengths[id][j]+.168*sin(PI*hop),sign===1?-2.41-.169*j:-2.705-.304*j)
  pitch=.082*sin(2*PI*hop)
  yaw=-.367+PI*pulse(6.385,7.43,10.7,11.53,local)
 }else if(id==='hermit'){
  p.set(-3.156+1.512*j+.086*sin(1.2*a),0,-1.352-.267*cos(j*2.628))
  p.y=bedHeight(p.x,p.z)+lengths.hermit[j]*.049
  yaw=-.249+.223*sin(a*.413)
 }else if(id==='softshell'){
  p.set((j?2.854:-2.18)+.213*sin(a*.658),0,-1.214-.378*j+.086*cos(a))
  p.y=bedHeight(p.x,p.z)+lengths.softshell[j]*.166
  yaw=-.467+.228*cos(.64*a)
 }
 o.rotation.set(0,yaw,pitch,'YZX')
}
function tankSchool(context,id,[geometry,source],move){
 // Keep the gallery clock and picking independent of the main course.
 const seconds={value:0}
 const uniforms={...source.uniforms,pickKey:{value:0},brookTime:seconds,exhibitTime:seconds,
  stroke:{value:new Vector3(0,.82,0)},attack:{value:new Vector3()}}
 const shader=new ShaderMaterial({
  side:source.side,uniforms,defines:{EXHIBIT_SCHOOL:1,KELP_FOREST:1},
  vertexShader:'uniform float exhibitTime;\n'+source.vertexShader,fragmentShader:source.fragmentShader
 })
 return instanceColony(context,id,lengths[id],geometry,shader,move,seconds)
}
function windowLife(context,targets,area,clock,pelagic){
 for(const animal of area.animals){
  const {id}=animal
  const size=lengths[id][0]
  const event=id==='archer'||id==='koi'
  const acting=event?clock:null
  const cast=bottomDwellers.has(id)
  const first=context.shadowCount
  if(cast)context.shadowCount+=lengths[id].length
  const life=context.life
  function swim(t,o,j){
   if(id==='koi')return koiPose(t,o,j,life?.byModel.koi?.[j])
   eastPose(id,t,o,j)
   life?.pond(id,o,j)
  }
  const move=(t,o,j)=>{
   swim(t,o,j)
   if(cast){
    const r=lengths[id][j]*(id==='mudskipper'||id==='rockskipper'?.331:.513)
    context.shadows[first+j].set(o.position.x,o.position.z,r,
     Math.max(0,1-Math.max(0,o.position.y-1.82)*6))
   }
  }
  let info
  if(id==='mosa-pass')info=tankSchool(context,id,galleryMosasaur(context,pelagic.marineHide),move)
  else if(pelagic[id])info=tankSchool(context,id,pelagic[id],move)
  else{
   const {shape,motion,skin}=species(id)
   const tail=event||id==='goldfish'?{finDrive:{value:new Float32Array(lengths[id].length)}}:{}
   if(id==='koi')tail.biteDrive={value:context.koiBites}
   info=colony(context,id,lengths[id],shape,move,eastSkin(id,skin),'restAxis=normal;'+motion,acting,tail)
  }
  const pose=new Object3D()
  eastPose(id,0,pose)
  const start=pose.position.clone()
  const near=routes[id],body=size*({
   hermit:1.213,archelon:1.412,walrus:1.184,goldfish:1.239,elasmo:1.216,'mosa-pass':1.077,
   narwhal:1.324,'lagoon-ray':1.821
  }[id]??1)
  const w=id==='archer'?2.171:id==='koi'?4.989:body*1.466
  const h=id==='archer'?2.217:id==='koi'?2.14:body*.816
  const still=near?[1-near[2],h*1.168,2*near[3]+body*1.19]:[1-start.z,h*1.23,w*1.45]
  const center=near?[near[0],near[1],near[2]]:start.toArray()
  if(id==='goldfish'){center.splice(0,3,0,.72,-2.661);still.splice(0,3,3.78,2.41,10.63)}
  if(id==='archer')center.splice(0,3,-1.083,1.996,-2.346)
  if(id==='koi')center.splice(0,3,0,1.32,-2.598)
  if(id==='mudskipper'||id==='rockskipper')still[2]+=.493
  if(id==='hermit'||id==='softshell')still[2]+=.322
  portrait(context,targets,info,[1-center[2],h,w],center,{clock:acting,still,track(t,out){
   if(id==='koi'){
    swim(t,pose,0)
    return out.set(...center).lerp(pose.position,1-feeding(t))
   }
   swim(t,pose,0)
   if(id==='archer')return out.set(...center).lerp(pose.position,1-pulse(0,2.04,6.17,8.21,wrap(t,16)))
   out.copy(pose.position)
   if(id==='archelon')out.y-=.148
   if(id==='elasmo')out.y+=.038
   if(id==='hermit')out.y+=.045
   if(id==='walrus')out.y+=.172
   if(id==='fiddler')out.y+=.038
   if(id==='narwhal')out.addScaledVector(localX.set(1,0,0).applyQuaternion(pose.quaternion),.478)
   if(id==='lagoon-ray')out.addScaledVector(localX.set(1,0,0).applyQuaternion(pose.quaternion),-.201)
  }})
  targets.get(id).glide=!!near||id==='goldfish'||event
 }
}
const localX=new Vector3()
function surface({k,level,material},i,ring,{span,depth}){
 const {add,grid,flush}=k
 add(grid(117,59,(u,v)=>[(u-.5)*(span-.424),0,-(depth-.13)*v]),[1,1,1])
 const o=flush(null,false,material(`
  vec2 q=L.xz;
  vec2 ripple=wave(q*2.81+vec2(t*.193,t*.05))*.35+wave(q*6.8-.287*t)*.147;
  float dist=length(q-ring.xy);
  float rim=sin(87.*dist-ring.z*7.)*ring.w*exp(-8.*abs(dist-ring.z));
  vec3 face=normalize(vec3(ripple.x,1.,ripple.y+rim*.41));
  float edge=pow(1.-abs(dot(rd,face)),4.);
  float sparkle=pow(sat(.22+textureLod(lightMap,q*.263+.157*ripple,2.).r),6.);
  col=mix(vec3(${waterColor[i]}),vec3(.851,.997,.994),sat(sparkle+.49*rim+.24*edge));
  alpha=.179+.497*edge+.272*sparkle+.334*abs(rim);
  if(isOrthographic)alpha*=.46;
  ${i===4?`
  // Project the bridge and lanterns onto the rippled surface. The
  // reflected image fades out as the observer looks straight down.
  vec2 lightRay=vec2(rd.x,-rd.z);
  vec2 sampleAt=q+vec2(.21,.28)*ripple;
  float mirror=smoothstep(.38,.86,lightRay.y)*(1.-smoothstep(.32,.91,abs(rd.y)));
  float height=(sampleAt.y+6.52)*abs(rd.y)/max(.18,lightRay.y);
  float across=sampleAt.x+lightRay.x*(sampleAt.y+6.52)/max(.18,lightRay.y);
  float deck=height-(1.11-.084*across*across);
  float reflection=1.-smoothstep(.084,.251,abs(deck+.061));
  reflection+=.59*(1.-smoothstep(.023,.115,abs(deck-.53)));
  reflection*=1.-smoothstep(2.94,3.21,abs(across));
  col=mix(col,vec3(.557,.183,.079),.67*mirror*reflection);
  float lamp=exp(-5.*abs(abs(across)-3.81)-1.6*abs(height-1.13));
  col+=vec3(1.1,.56,.112)*lamp*(.316+1.616*mood.y)*mirror;
  alpha+=mirror*(.214*reflection+.36*lamp);
  if(q.y< -5.8&&abs(q.x)<1.7){
   float spray=length((q+vec2(.21,7.106)+ripple*.142)*vec2(.76,1.68));
   float foam=(1.-smoothstep(.036,.325,spray))*(.48+.41*n(q*84.-t*1.52));
   float wavelet=sin(48.*spray-7.*t);
   float crest=foam+.32*wavelet*wavelet*wavelet*wavelet*(1.-smoothstep(.16,.89,spray));
   col=mix(col,vec3(.812,.946,.93),crest);
   alpha+=.63*crest;
  }
  alpha=min(1.,alpha);
  `:''}
  ${i===2?`alpha*=1.-smoothstep(9.6,14.49,-q.y);
  alpha*=1.-smoothstep(8.9,12.52,abs(q.x));`:''}
 `,`
  p.y=eastLevel+.013*sin(4.3*p.x+3.7*p.z-1.72*t)+.008*sin(5.1*p.z-2.36*t);
 `,{transparent:true,depthWrite:false,forceSinglePass:true},{eastLevel:level,ring},'uniform vec4 ring;','uniform float eastLevel;'))
 o.frustumCulled=false
 o.renderOrder=2
}

function strike({k,level,material,motion},clock,ring){
 const aim=new Vector3(-.691,2.862,-2.346)
 const jet={value:new Vector3()},cycle={value:0},fish=new Object3D()
 const {oval,surface}=sculpt(k)
 // A continuous, tapering jet with a free leading edge. The wet
 // stream and the separate spray meet at the same ballistic point.
 surface(76,8,(u,a)=>[u,cos(a),sin(a)],[1,1,1],2)
 for(let i=0;i<43;i++){
  const r=.0038+.004*(.5+.5*cos(i*4.77))
  oval(0,0,0,r,r*1.6,r,[i/42,sin(41*i),cos(53*i)],0,0,6,4)
 }
 oval(0,0,0,.052,.025,.022,[.221,.12,.05],1)
 for(const s of [-1,1])oval(-.033,.018,.026*s,.053,.006,.018,[.796,.637,.295],1,.42)
 const drops=k.flush(null,false,material(`
  if(U.x>1.5){
   float glint=pow(sat(.46+.48*L.y+.12*sin(44.*L.x)),5.);
   col=mix(vec3(.39,.65,.722),vec3(.964,.995,1.),glint+.29*abs(L.z));
  }else col=U.x<.5?mix(vec3(.363,.788,.917),vec3(1.),.46+.466*top):B*(.63+.54*top);
 `,`
  float fall=max(phase-4.01,0.);
  if(U.x>1.5){
   float head=clamp((phase-3.52)/.423,0.,1.);
   float end=clamp((phase-3.826)/.423,0.,1.);
   float u=mix(end,head,p.x);
   vec3 tangent=normalize(target-mouth+vec3(0.,.38*(1.-2.*u),0.));
   vec3 side=vec3(-tangent.y,tangent.x,0.);
   float r=(.006+.005*u+.0015*sin(67.*u-phase*155.))*smoothstep(.0,.061,head-end);
   vec3 path=mix(mouth,target,u)+vec3(0.,.38*u*(1.-u),0.);
   norm=side*p.y+vec3(0.,0.,p.z);
   p=path+r*norm;
  }else if(U.x<.5){
   float flight=(phase-3.52-B.x*.306)/.423;
   float scatter=max(.0,flight-1.);
   if(flight<.47||scatter>1.48)p=mouth;
   else{
    float u=min(flight,1.);
    p+=mix(mouth,target,u)+vec3(0.,.38*u*(1.-u),0.);
    p+=vec3(B.y,.73*B.z,B.z)*(.003+.021*smoothstep(.47,1.,u)+.271*scatter);
    p.y-=.926*scatter*scatter;
   }
  }else{
   p+=target+vec3(.18*fall,-4.7*fall*fall,.051*fall);
  }
 `,{},{mouth:jet,phase:cycle,target:{value:aim}},'','uniform vec3 mouth,target;uniform float phase;'))
 drops.frustumCulled=false
 motion.push(t=>{
  const now=t+clock.offset
  level.value=tide(now)
  cycle.value=wrap(now,16)
  eastPose('archer',now,fish)
  jet.value.set(.49*.491,.042*.491,0).applyQuaternion(fish.quaternion).add(fish.position)
  const impact=cycle.value-4.01-Math.sqrt((aim.y-level.value)/4.7)
  ring.value.set(aim.x+.09,aim.z+.026,Math.max(0,impact*.456),pulse(0,.102,.236,1.82,impact))
 })
}

function petals({k,material,motion,residents,koiBites},clock,ring){
 const {oval}=sculpt(k)
 const food=pondFeeding(residents.filter(f=>f.model==='koi'),koiBites)
 for(let i=0;i<84;i++){
  oval(0,0,0,.047,.008,.026,[sin(i*17.1)*4.674,-3.27+2.227*cos(i*43.1),i/84],0,0,6,4)
 }
 for(let i=0;i<pelletCount;i++){
  oval(0,0,0,1,.94,.87,[0,0,i],1,0,6,4)
 }
 const o=k.flush(null,false,material(`
  col=(U.x<.5?vec3(1.,.596,.663):vec3(.79,.457,.141))*(.88+.312*top);
 `,`
  if(U.x<.5){
   float a=fract(t*.078+B.z);
   float h=max(0.,3.418-a*5.48);
   float flap=sin(39.*a+B.x)*min(h*4.,1.);
   p.y+=flap*p.x;
   p+=vec3(B.x+1.27*a+.243*sin(17.*a+B.y),1.846+h+.011*sin(t*3.69+B.x),B.y+.29*sin(a*12.+B.x));
  }else{
   vec4 pellet=pellets[int(B.z+.5)];
   p=pellet.xyz+pellet.w*p;
  }
 `,{},{pellets:{value:food.pellets}},'',`uniform vec4 pellets[${pelletCount}];`))
 o.frustumCulled=false
 motion.push(t=>{
  // Window motion runs first, so both lenses use this frame's live mouths.
  food.update(t+clock.offset)
  const p=wrap(t+clock.offset,mealPeriod)
  const ripple=wrap(p-2.807,1.315)
  ring.value.set(0,-2.604,.773*ripple,pulse(2.65,3.51,8.7,10.6,p)*pulse(0,.13,.44,1.312,ripple))
 })
}
export function eastTank(area,targets,pelagic){
 return context=>{
  const i=area.index,level={value:levels[i]},ring={value:new Vector4()}
  const clock={offset:0,period:i===0?16:mealPeriod,peak:i===0?3.938:6.07}
  context.group.position.set(area.x,0,-54.02)
  context.level=level
  context.skinDecl=skinDecl
  context.skinVertex='varying vec3 restAxis;'
  context.shadowCount=0
  context.shadows=area.animals.flatMap(({id})=>bottomDwellers.has(id)?lengths[id].map(()=>new Vector4()):[])
  landscape(context,i,area)
  surface(context,i,ring,area)
  if(i===4)context.koiBites=new Float32Array(lengths.koi.length)
  windowLife(context,targets,area,clock,pelagic)
  if(i===0)strike(context,clock,ring)
  if(i===4)petals(context,clock,ring)
 }
}
