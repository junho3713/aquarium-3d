import {flow,drift,swim,shoalTime} from './habitat-motion.js'
import {Object3D,Vector3,Vector4,ShaderMaterial} from 'three'
import {colony,instanceColony,portrait,wrap,pulse,sculpt,tau} from './brook-kit.js'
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
// The axis is a shallow ellipse, with the animal already turning as
// the end comes into view. Forward velocity remains nonzero on the arc.
const routes={
 // Last column limits vertical travel to leave room for extended
 // flippers and the narwhal's tusk on turns at the viewing window.
 'mosa-pass':[-.62,4.125,-7.14,5.52,2.38,.128,.12,.94],
 elasmo:[.41,6.786,-7.296,5.051,2.22,.15,3.822,.918],
 archelon:[-.59,1.864,-5.684,5.723,2.179,.189,-.568,.89],
 beluga:[-.511,1.796,-2.593,2.447,.816,.242,.37,.642],
 narwhal:[-.211,.899,-3.298,2.115,1.172,.192,3.702,.47],
 'island-turtle':[-.486,1.217,-2.658,2.624,.923,.229,-.288],
 'lagoon-ray':[0,.642,-2.368,2.766,.936,.279,.091],
 'reef-pup':[.464,1.764,-3.092,2.728,1.124,.367,.238]
}
const bottomDwellers=new Set(['hermit','fiddler','mudskipper','rockskipper','softshell'])
const archerAim=t=>pulse(2.04,3.476,4.36,6.17,wrap(t,16))
export const feeding=t=>pulse(1.15,4.51,9.8,14.6,wrap(t,23))
// The food is present at the same time for the whole pond. Neighbours
// notice it in waves and linger for different lengths of time. The delay
// changes only between meals, when every fish is back on its own route.
export function koiInterest(t,j){
 const beat=wrap(t,23),turn=j*tau/10+Math.floor(t/23)*2.39
 return pulse(.24+.87*(1+sin(turn)),4.51,9.8,13.8+1.58*(1+cos(turn)),beat)
}
export function eastPose(id,t,o,j=0){
 const seed=id.charCodeAt(0)*.41+id.length*1.91+j*1.73
 const p=o.position
 if(routes[id]){
  const [cx,y,z,w,d,f,start,lift=1]=routes[id]
  const child=id==='beluga'&&j===1
  const u=flow(t,seed,w>4?.5:.68),phase=start+j*tau/lengths[id].length
  // Longer rises in the tall Cretaceous tank. Use the same pose
  // for the lens and the animal even when returning mid-dive.
  const rise=(id==='archelon'?.23:w>4?.47:id==='beluga'?.279:.187)*lift
  swim(o,u,seed,cx,y+(child?.162:0),z,w,d,f,phase,rise,id==='archelon'?.037:.096)
  if(id==='beluga'){
   const pass=wrap(f*u+phase,tau)
   const crest=.164+.054*drift(t*.069,seed)
   p.y+=crest*pulse(.64,1.46,1.79,2.57,pass)
   o.rotation.z+=.15*pulse(.64,1,1.12,1.46,pass)-.154*pulse(1.79,2.1,2.21,2.57,pass)
  }
  return
 }
 const a=flow(t,seed,.83)+j*5.13
 let yaw=0,pitch=0
 if(id==='walrus'){
  p.set(4.03,3.171,-4.78)
  yaw=PI+.913+.143*drift(.29*t,seed)+.036*cos(.93*a)
 }else if(id==='archer'){
  if(!j){
   const aim=archerAim(t)
   p.set(-1.428+.101*sin(.829*t),tide(t)-.352+.133*aim,-2.346)
   pitch=.061+.868*aim
   yaw=.083*sin(t*.91)*(1-aim)
  }else{
   return swim(o,a-j*5.13,seed,0,.859,-2.652,1.599,.977,.341,j*1.571,.126)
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
 }else if(id==='koi'){
  const l=koiInterest(t,j),depart=wrap(t,23)>8.4
  // Slow to a hover at the feeding rings, then fan out. Keep the
  // angular ordering of the two concentric rows around the food.
  const u=.148*flow(t,9,.36)-.424*sin(tau*(t-7)/23)+tau*j/10-.183
   +.071*drift(t*.214,seed)*(1-l)
  const b=u+.042*sin(a*.6)
  const r=j%2===0?1.203:1.831
  const x=4.673*sin(u),z=-2.728+1.837*cos(u)
  const dx=r*sin(b),dz=-2.604+r*.673*cos(b)
  p.set(x+l*(dx-x),1.067+.104*(1-l)*sin(a*.861)+l*(.551+.038*cos(4.62*a)),z+l*(dz-z))
  const heading=atan2(1.837*sin(u),4.673*cos(u))
  const delta=atan2(.673*cos(b),-sin(b))-heading
  // Turn away from the food before pushing back out to the banks.
  const look=depart?pulse(.26,4.5,8.4,10.56+.45*sin(j),wrap(t,23)):l
  yaw=heading+look*atan2(sin(delta),cos(delta))
  pitch=.048*cos(a)+(.467+.084*sin(a*2.2))*look-.164*(l-look)
 }else{
  const row=j%2,rank=4-Math.floor(j/2)
  return swim(o,shoalTime(t,6+row,rank,seed),6+row,0,.658+.214*row,-2.283,
   4.156-.31*row,.927,.273+.044*row,j*tau/10+.37,.051)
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
  const move=(t,o,j)=>{
   eastPose(id,t,o,j)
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
   info=colony(context,id,lengths[id],shape,move,eastSkin(id,skin),'restAxis=normal;'+motion,acting)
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
   if(event)return out.set(...center)
   eastPose(id,t,pose)
   out.copy(pose.position)
   if(id==='archelon')out.y-=.148
   if(id==='elasmo')out.y+=.038
   if(id==='hermit')out.y+=.045
   if(id==='walrus')out.y+=.172
   if(id==='fiddler')out.y+=.038
   if(id==='narwhal')out.addScaledVector(localX.set(1,0,0).applyQuaternion(pose.quaternion),.478)
   if(id==='lagoon-ray')out.addScaledVector(localX.set(1,0,0).applyQuaternion(pose.quaternion),-.201)
  }})
  targets.get(id).glide=!!near||id==='goldfish'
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

function petals({k,material,motion},clock,ring){
 const {oval}=sculpt(k)
 const cycle={value:0}
 for(let i=0;i<84;i++){
  oval(0,0,0,.047,.008,.026,[sin(i*17.1)*4.674,-3.27+2.227*cos(i*43.1),i/84],0,0,6,4)
 }
 for(let i=0;i<28;i++){
  oval(0,0,0,.022,.021,.019,[sin(i*15.3),cos(i*15.3),i/28],1,0,6,4)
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
   float a=phase-2.137-6.41*B.z;
   if(a<0.||a>2.316)p=vec3(0.);
   else p+=vec3(B.x*.84*a,1.831+max(0.,2.74-6.16*a*a)-.741*max(0.,a-1.37),-2.604+B.y*.618*a);
  }
 `,{},{phase:cycle},'','uniform float phase;'))
 o.frustumCulled=false
 motion.push(t=>{
  const p=cycle.value=wrap(t+clock.offset,23)
  const ripple=wrap(p-2.807,1.315)
  ring.value.set(0,-2.604,.773*ripple,pulse(2.65,3.51,8.7,10.6,p)*pulse(0,.13,.44,1.312,ripple))
 })
}
export function eastTank(area,targets,pelagic){
 return context=>{
  const i=area.index,level={value:levels[i]},ring={value:new Vector4()}
  const clock={offset:0,period:i===0?16:23,peak:i===0?3.938:6.07}
  context.group.position.set(area.x,0,-54.02)
  context.level=level
  context.skinDecl=skinDecl
  context.skinVertex='varying vec3 restAxis;'
  context.shadowCount=0
  context.shadows=area.animals.flatMap(({id})=>bottomDwellers.has(id)?lengths[id].map(()=>new Vector4()):[])
  landscape(context,i,area)
  surface(context,i,ring,area)
  windowLife(context,targets,area,clock,pelagic)
  if(i===0)strike(context,clock,ring)
  if(i===4)petals(context,clock,ring)
 }
}
