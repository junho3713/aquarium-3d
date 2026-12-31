import {swimTime,trim} from './swim-rhythm.js'
import {berth,walrusRest} from './walrus-rest.js'
import {pondWalk,placeFeet,webbing} from './pond-walk.js'
import {koiPose,goldfishPose,koiPortrait,mealPeriod} from './pond-motion.js'
import {pelletCount,pondFeeding,pondLevel,rippleCount} from './pond-feeding.js'
export {feeding,koiInterest} from './pond-motion.js'
import {flow,drift} from './habitat-motion.js'
import {crossing} from './east-motion.js'
import {crossingLens} from './cretaceous-window.js'
import {skipperPose,landingRipple} from './skipper-motion.js'
import {Mesh,Object3D,Sphere,Vector3,Vector4,ShaderMaterial} from 'three'
import {insectMesh,insectSkin,insectStroke} from './river-insect.js'
import {archerLength,archerPose,archerCamera,ArcherHunt,tide,arc,flight,launch,cutoff} from './archer-hunt.js'
import {colony,colonySlots,instanceColony,portrait,wrap,ease,pulse,sculpt,tau} from './brook-kit.js'
import {landscape,bedHeight} from './east-land.js'
import {species} from './east-fauna.js'
import {rayTurn} from './east-benthos.js'
import {addBelugaRings,belugaPlay,firstRing} from './beluga-play.js'
import {addRayForage,firstSift,rayForage} from './ray-forage.js'
import {addShelterView,hermitShelter,pupShadow} from './hermit-shelter.js'
import {galleryMosasaur} from './east-mosasaur.js'
import {skinDecl,eastSkin} from './east-material.js'
const {sin,cos,PI,atan2}=Math
export {tide}
const levels=[1.663,2.133,8.71,2.622,pondLevel]
// These colonies address every per-animal uniform by original member ID.
const slotted=new Set(['archer','fiddler','hermit','koi','goldfish'])
const waterColor=['.197,.413,.257','.201,.838,.827','.087,.512,.681','.188,.525,.711','.363,.523,.247']
export const lengths={
 archer:[archerLength,.38,.358,.37,.35],mudskipper:[.339,.247],rockskipper:[.269,.26],fiddler:[.209,.157,.171,.193],
 'island-turtle':[1.168,.746],'lagoon-ray':[.924,.647],hermit:[.191,.147,.192,.148,.173],'reef-pup':[1.217,.921,1.085],
 'mosa-pass':[9.62],elasmo:[6.54],archelon:[3.38],
 beluga:[2.526,1.653],narwhal:[2.851],walrus:[berth.size],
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
// Unevenly spaced patches of sand. Keep two pairs and a single forager
// clear of the coral heads and of each other's longest antennae.
const hermitPatches=[[-3.042,-1.336],[-2.363,-.744],[-.459,-1.427],[.382,-.863],[2.51,-1.157]]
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
export function eastPose(id,t,o,j=0,floor=bedHeight){
 if(id==='walrus'){
  o.position.set(berth.x,berth.y,berth.z)
  o.rotation.set(0,berth.yaw,0,'YZX')
  return
 }
 if(id==='softshell')return pondWalk(t,o,j,lengths.softshell[j],floor)
 if(id==='archer'&&!j)return archerPose(t,o)
 if(id==='koi')return koiPose(t,o,j)
 if(id==='goldfish')return goldfishPose(t,o,j)
 const school=id.charCodeAt(0)*.41+id.length*1.91,seed=school+j*1.73
 if(id==='mudskipper'||id==='rockskipper')return skipperPose(t,o,j,id==='mudskipper',lengths[id][j],seed)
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
 if(id==='archer')t=swimTime(t,j>2?seed:school,'graze',o.userData)
 if(id==='hermit'||id==='fiddler')t=swimTime(t,seed,'ambush',id==='hermit'?o.userData:null)
 const a=flow(t,seed,.83)+j*5.13
 let yaw=0,pitch=0
 if(id==='archer'){
  if(j>2)bankPass(o,t,seed,j===3?1:-1)
  else crossing(o,flow(t,seed,.293),seed,school,0,.693,-1.953,1.543,1.327,.298,j*1.039,.044)
  trim(o)
  return
 }else if(id==='fiddler'){
  // Keep the small crab behind the right-hand landing lane.
  p.set([3.273,3.508,-2.983,-3.699][j],1.782+.063*lengths.fiddler[j],[-2.176,-2.464,-3.185,-2.58][j]+.068*sin(1.72*a))
  yaw=-1.193+.126*sin(a)
 }else if(id==='hermit'){
  const [cx,cz]=hermitPatches[j],angle=.222*a+.537+j*1.473
  const radius=.253+.021*sin(seed),depth=(j%2?-.167:.173)
  const c=cos(angle),s=sin(angle)
  p.set(cx+radius*s,0,cz-depth*c)
  p.y=bedHeight(p.x,p.z)+lengths.hermit[j]*.049
  yaw=atan2(-depth*s,radius*c)
  // Tilt the shell with the local slope instead of burying its rim on
  // one side. The front limbs follow the forward and transverse slopes.
  const dx=(bedHeight(p.x+.05,p.z)-bedHeight(p.x-.05,p.z))*10
  const dz=(bedHeight(p.x,p.z+.05)-bedHeight(p.x,p.z-.05))*10
  const u=cos(yaw),v=sin(yaw)
  o.rotation.set(-dz*u-dx*v,yaw,dx*u-dz*v,'YZX')
  return
 }
 o.rotation.set(0,yaw,pitch,'YZX')
}
function tankSchool(context,id,[geometry,source],move,clock){
 // Keep the gallery clock and picking independent of the main course.
 const seconds={value:0}
 const uniforms={...source.uniforms,pickKey:{value:0},brookTime:seconds,exhibitTime:seconds,
  stroke:{value:new Vector3(0,.82,0)},attack:{value:new Vector3()}}
 const shader=new ShaderMaterial({
  side:source.side,uniforms,defines:{EXHIBIT_SCHOOL:1,KELP_FOREST:1},
  vertexShader:'uniform float exhibitTime;\n'+source.vertexShader,fragmentShader:source.fragmentShader
 })
 return instanceColony(context,id,lengths[id],geometry,shader,move,seconds,null,clock)
}
function windowLife(context,targets,area,clock,pelagic){
 for(const animal of area.animals){
  const {id}=animal
  const size=lengths[id][0]
  const event=id==='archer'||id==='koi'
  // The two lanes share their swimming clock even when the bubble
  // portrait cues a particular instant or restores a photograph.
  const acting=event||area.room===14||id==='beluga'||id==='narwhal'?clock:null
  const cast=bottomDwellers.has(id)
  const first=context.shadowCount
  if(cast)context.shadowCount+=lengths[id].length
  const life=context.life
  const stride=id==='hermit'?new Float32Array(lengths[id].length):null
  const bend=id==='lagoon-ray'?new Float32Array(lengths[id].length):null
  const feet=id==='softshell'?webbing(lengths[id].length):null
  const skipper=id==='mudskipper'||id==='rockskipper'
  const fins=skipper?{
   skipCurl:{value:new Float32Array(lengths[id].length)},
   skipLift:{value:new Float32Array(lengths[id].length)},
   skipSail:{value:new Float32Array(lengths[id].length)}
  }:null
  function swim(t,o,j){
   if(id==='koi')return koiPose(t,o,j,life?.byModel.koi?.[j])
   if(bend&&!j)return context.huntRay.pose(t,o)
   eastPose(id,t,o,j,context.pondHeight)
   life?.pond(id,o,j)
  }
  const move=(t,o,j)=>{
   swim(t,o,j)
   if(id==='reef-pup')pupShadow(context.shelter.shadows[j],o,lengths[id][j])
   if(stride)context.shelter.update(t)
   if(skipper){
    const {curl,lift,sail}=o.userData
    fins.skipCurl.value[j]=curl
    fins.skipLift.value[j]=lift
    fins.skipSail.value[j]=sail
    landingRipple(t+clock.offset,o,context.landings[j+(id==='mudskipper'?0:2)])
   }
   if(id==='walrus')context.haul.sample(t)
   if(feet)placeFeet(o,j,lengths[id][j],feet,context.contacts,context.pondHeight)
   if(bend){
    bend[j]=rayTurn(o,t)
    const {x,y,z}=o.position
    const above=Math.max(0,y-.255)
    context.rayShadows[j].set(x+.194*above,z-.076*above,o.rotation.y,1/lengths[id][j])
   }
   if(cast){
    const r=lengths[id][j]*(skipper?.331:.513)
    context.shadows[first+j].set(o.position.x,o.position.z,r,
     Math.max(0,1-Math.max(0,o.position.y-1.82)*6))
    if(context.axes){
     const yaw=o.rotation.y
     const crab=id==='fiddler'||id==='hermit'
     const axes=context.axes[first+j]
     axes.set(cos(yaw),sin(yaw),0,0)
     if(crab){
      // Opposite legs move in pairs. Pass their elevation once per animal
      // so the floor can fade out the contact at a raised foot.
      const age=t+j*5.13
      const phase=age*(id==='fiddler'?6.41:5.52)+.51*sin(.63*age)
      const pair=cos(phase),tuck=stride?context.shelter.pose[j]:null
      const drive=tuck?o.userData.drive*(1-tuck.z)*(1-tuck.y):1
      if(tuck){
       stride[j]=drive
       // Carry the contact patch from the feet back under the fixed
       // whorl as the crab pulls its walking legs clear of the sand.
       const contact=context.shadows[first+j],shift=.10*lengths[id][j]*tuck.x
       contact.x-=shift*axes.x
       contact.y+=shift*axes.y
       contact.z*=1-.35*tuck.x
       contact.w=1-tuck.y
      }
      axes.z=1+pair*Math.abs(pair)*(.68+.32*sin(1.314*age+j))*drive
      axes.w=stride ? .057*drive*sin(phase):0
     }else{
      axes.z=-1
      axes.w=o.userData.lift
     }
    }
   }
  }
  let info
  if(id==='mosa-pass')info=tankSchool(context,id,galleryMosasaur(context,pelagic.marineHide),move)
  else if(pelagic[id])info=tankSchool(context,id,pelagic[id],move,acting)
  else{
   const {shape,motion,skin}=species(id)
   const tail=event||id==='goldfish'||bend?{finDrive:{value:new Float32Array(lengths[id].length)}}:{}
   if(bend){
    tail.rayBend={value:bend}
    tail.raySift={value:context.huntRay.sift}
   }
   if(id==='koi')tail.biteDrive={value:context.koiBites}
   if(stride){
    tail.hermitStride={value:stride}
    tail.shelterPose={value:context.shelter.pose}
    tail.shellShade={value:context.shelter.shade}
   }
   if(feet)Object.assign(tail,feet)
   if(fins)Object.assign(tail,fins)
   if(id==='walrus')tail.restPose={value:context.haul.pose}
   if(id==='beluga')tail.belugaFace={value:context.play.head}
   if(id==='archer'){
    tail.archerSpit={value:0}
    tail.archerBite={value:0}
   }
   const paint=id==='beluga'?{...context,skinDecl:skinDecl+'uniform float belugaFace[3];'}:
    stride?{...context,skinDecl:skinDecl+'uniform float shellShade['+stride.length+'];'}:context
   const shade=stride?'col*=1.-vec3(.405,.336,.281)*shellShade[int(individual)];':''
   info=colony(paint,id,lengths[id],shape,move,eastSkin(id,skin)+shade,'restAxis=normal;'+motion,acting,tail)
   if(slotted.has(id))colonySlots(info)
  }
  const pose=new Object3D()
  eastPose(id,0,pose)
  const start=pose.position.clone()
  const near=routes[id],body=size*({
   hermit:1.213,archelon:1.412,walrus:1.032,goldfish:1.239,elasmo:1.216,'mosa-pass':1.077,
   narwhal:1.22,'lagoon-ray':1.821,'island-turtle':1.232,softshell:.885
  }[id]??1)
  const w=id==='archer'?2.171:id==='koi'?4.989:body*1.466
  const h=id==='archer'?2.217:id==='koi'?2.14:body*.816
  const still=near?[1-near[2],h*1.168,2*near[3]+body*1.19]:[1-start.z,h*1.23,w*1.45]
  const center=near?[near[0],near[1],near[2]]:start.toArray()
  if(id==='goldfish'){center.splice(0,3,0,.72,-2.661);still.splice(0,3,3.78,2.41,10.63)}
  if(id==='archer')center.splice(0,3,-1.083,1.996,-2.399)
  if(id==='koi')center.splice(0,3,0,1.32,-2.598)
  if(id==='walrus')center[1]+=.172
  if(skipper){
   center[0]=pose.userData.origin+.5*pose.userData.step
   center[1]+=.086
   still.splice(1,2,.431,.81)
  }
  if(id==='hermit')still[2]+=.322
  if(id==='softshell'){
   center.splice(0,3,-2.115,.329,-1.072)
   still.splice(0,3,2.03,1.17,1.94)
  }
  const tracking=[1-center[2],h,w]
  if(skipper)tracking.splice(1,2,.267+.246*size,.154+1.25*size)
  const longBody=id==='elasmo'||id==='mosa-pass'?crossingLens(id,size,h,w):null
  let goldfish
  portrait(context,targets,info,tracking,center,{clock:acting,still,track(t,out){
   if(id==='goldfish'&&life){
    // Prefer a large fish near the glass, turned slightly towards us.
    // Keep that individual through turns, pauses and changes of lens.
    if(!goldfish){
     const score=a=>3*a.length+.135*a.place.z-Math.abs(sin(a.yaw)+.35)
     goldfish=life.byModel.goldfish.reduce((a,b)=>score(a)>=score(b)?a:b)
     tracking[1]=h*goldfish.length/size
     tracking[2]=w*goldfish.length/size
    }
    return out.copy(goldfish.place)
   }
   if(id==='koi')return koiPortrait(t,out,tracking,swim,pose,lengths.koi)
   swim(t,pose,0)
   if(skipper)return out.set(pose.userData.focusX,pose.userData.focusY,pose.position.z)
   if(id==='archer')return archerCamera(t,pose,out,tracking)
   if(longBody)return longBody(t,pose,out,tracking)
   out.copy(pose.position)
   // The near flipper passes below the plastron on the downstroke.
   if(id==='island-turtle')out.y-=.065
   if(id==='archelon')out.y-=.148
   if(id==='hermit')out.y+=.036
   if(id==='softshell')out.y-=.012
   if(id==='walrus')out.y+=.172
   if(id==='fiddler')out.y+=.038
   if(id==='narwhal'||id==='beluga'){
    // Centre the projected length through turns. In perspective the
    // nearer end travels farther across the pane than the far one.
    const axis=localX.set(1,0,0).applyQuaternion(pose.quaternion)
    const mid=id==='narwhal'?.183*size:0
    const reach=(id==='narwhal'?.716:.515)*size
    out.addScaledVector(axis,mid)
    out.x+=axis.x*axis.z*reach*reach/(.98-out.z)
   }
   if(id==='lagoon-ray')out.addScaledVector(localX.set(1,0,0).applyQuaternion(pose.quaternion),-.256)
  }})
  targets.get(id).glide=!!near||id==='goldfish'||id==='softshell'||event
 }
}
const localX=new Vector3()
const waterHeight='eastLevel+.013*sin(4.3*p.x+3.7*p.z-1.72*t)+.008*sin(5.1*p.z-2.36*t)'
function surface({k,level,material,landings},i,ring,{span,depth},hunt){
 const {add,grid,flush}=k
 const uniforms={eastLevel:level,ring}
 if(hunt){
  uniforms.archerWake={value:hunt.wake}
  uniforms.landings={value:landings}
 }
 add(grid(117,59,(u,v)=>[(u-.5)*(span-.424),0,-(depth-.13)*v]),[1,1,1])
 const o=flush(null,false,material(`
  vec2 q=L.xz;
  vec2 ripple=wave(q*2.81+vec2(t*.193,t*.05))*.35+wave(q*6.8-.287*t)*.147;
  ${i===4?`
  float rim=0.;
  // Test the small feeding patch first. Only the narrow moving band
  // around each impact needs a wave profile.
  if(abs(q.x)<2.1&&abs(q.y+2.604)<2.){
   for(int j=0;j<${rippleCount};j++){
    vec4 drop=ring[j];
    if(drop.w<=0.)continue;
    vec2 offset=q-drop.xy+.024*ripple;
    float d2=dot(offset,offset);
    if(d2>.34)continue;
    float radius=sqrt(d2),delta=radius-drop.z;
    float band=1.-smoothstep(.004,.102,abs(delta));
    float light=dot(offset,vec2(.61,.79))/max(.018,radius);
    rim+=drop.w*(.39+.61*light*light)*band*cos(87.*delta);
   }
   ripple+=vec2(.086,.154)*rim;
  }`:`
  float dist=length(q-ring.xy);
  float rim=sin(87.*dist-ring.z*7.)*ring.w*exp(-8.*abs(dist-ring.z));`}
  ${hunt?`
  // A second front at the mouth can cross the insect's landing rings.
  if(archerWake.w>0.){
   float delta=length(q-archerWake.xy+.016*ripple)-archerWake.z;
   rim+=archerWake.w*cos(71.*delta)*(1.-smoothstep(.0,.132,abs(delta)));
  }
  if(eastLevel>1.78&&abs(q.y+2.71)<.79&&abs(abs(q.x)-3.)<1.09){
   int bank=q.x>0.?0:2;
   for(int j=0;j<2;j++){
    vec4 landing=landings[bank+j];
    if(landing.w<=0.)continue;
    vec2 offset=q-landing.xy+.012*ripple;
    float delta=length(offset*vec2(.893,1.083))-landing.z;
    float wake=landing.w*(1.-smoothstep(.011,.105,abs(delta)));
    rim+=wake*cos(94.*delta)*(.64+.35*sin(offset.x*19.+ripple.y));
   }
  }`:''}
  vec3 face=normalize(vec3(ripple.x,1.,ripple.y+rim*.41));
  float edge=pow(1.-abs(dot(rd,face)),4.);
  float sparkle=pow(sat(.22+textureLod(lightMap,q*.263+.157*ripple,2.).r),6.);
  col=mix(vec3(${waterColor[i]}),vec3(.851,.997,.994),sat(sparkle+.49*rim+.24*edge));
  alpha=.179+.497*edge+.272*sparkle+.334*abs(rim);
  ${hunt?`
  // Soft sky reflections above the sheltered water. Preserve both ripple fronts.
  float shelter=1.-smoothstep(.38,1.72,length(q+vec2(1.06,2.399)));
  vec2 bankGap=vec2(abs(q.x)-(q.x>0.?2.86:3.4),q.y+(q.x>0.?2.36:2.89));
  float shoal=1.-smoothstep(.68,1.21,length(bankGap*vec2(.74,1.)));
  alpha*=1.-max(.47*shelter,.636*shoal)*(1.-sat(1.58*abs(rim)));
  col+=vec3(.413,.486,.461)*shoal*max(0.,rim);`:''}
  if(isOrthographic)alpha*=.46;
  ${i===4?`
  // Project the bridge and lanterns onto the rippled surface. The
  // reflected image fades out as the observer looks straight down.
  vec2 lightRay=vec2(rd.x,-rd.z);
  vec2 sampleAt=q+vec2(.21,.28)*ripple;
  float mirror=smoothstep(.38,.86,lightRay.y)*(1.-smoothstep(.32,.91,abs(rd.y)));
  mirror*=1.-.69*smoothstep(.01,.105,rd.y);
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
  // The leading lip of the wave catches the sky, the trough behind
  // it reflects the dark bank. Keep the rest of the pond transparent.
  col=mix(col,vec3(.981,1.02,.932),sat(1.49*rim));
  col=mix(col,vec3(.071,.183,.108),sat(-1.34*rim));
  alpha+=abs(rim)*(isOrthographic?.47:.41);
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
  p.y=${waterHeight};
  ${hunt?`
  // Shelter the small patch under the branch so the insect rests on
  // the moving tide without waves cutting through its back or the jet.
  vec2 gap=vec2(max(0.,abs(p.x+.98)-.426),p.z+2.399);
  p.y=mix(eastLevel,p.y,smoothstep(.154,.45,length(gap)));`:''}
 `,{transparent:true,depthWrite:false,forceSinglePass:true},uniforms,
 i===4?`uniform vec4 ring[${rippleCount}];`:hunt?'uniform float eastLevel; uniform vec4 ring,archerWake,landings[4];':'uniform vec4 ring;','uniform float eastLevel;'))
 o.frustumCulled=false
 o.renderOrder=2
}

function strike({k,level,material,motion,group},clock,hunt,fish){
 const {archerBite,archerSpit}=fish.material.uniforms
 const cycle={value:0}
 // Reuse the flooded forest insect's geometry recipe and shader program.
 const insect=new Mesh(insectMesh(),material(insectSkin(),insectStroke(),{},{stroke:{value:new Vector3()}}))
 group.add(insect)
 const {oval,surface}=sculpt(k)
 // A continuous, tapering jet with a free leading edge. The wet
 // stream and the separate spray meet at the same ballistic point.
 surface(76,8,(u,a)=>[u,cos(a),sin(a)],[1,1,1],2)
 for(let i=0;i<43;i++){
  const r=.0038+.004*(.5+.5*cos(i*4.77))
  oval(0,0,0,r,r*1.6,r,[i/42,sin(41*i),cos(53*i)],0,0,6,4)
 }
 const drops=k.flush(null,false,material(`
  if(U.x>1.5){
   float glint=pow(sat(.46+.48*L.y+.12*sin(44.*L.x)),5.);
   col=mix(vec3(.39,.65,.722),vec3(.964,.995,1.),glint+.29*abs(L.z));
  }else col=mix(vec3(.363,.788,.917),vec3(1.),.46+.466*top);
 `,`
  if(U.x>1.5){
   float head=clamp((phase-${launch})/${flight},0.,1.);
   float end=clamp((phase-${cutoff})/${flight},0.,1.);
   float u=mix(end,head,p.x);
   vec3 tangent=normalize(target-mouth+vec3(0.,${arc}*(1.-2.*u),0.));
   vec3 side=vec3(-tangent.y,tangent.x,0.);
   float r=(.006+.005*u+.0015*sin(67.*u-phase*155.))*smoothstep(.0,.061,head-end);
   vec3 path=mix(mouth,target,u)+vec3(0.,${arc}*u*(1.-u),0.);
   norm=side*p.y+vec3(0.,0.,p.z);
   p=path+r*norm;
  }else{
   float elapsed=(phase-mix(${launch},${cutoff},B.x))/${flight};
   float scatter=max(.0,elapsed-1.);
   if(elapsed<.47||scatter>1.48)p=mouth;
   else{
    float u=min(elapsed,1.);
    vec3 point=mix(mouth,target,u)+vec3(0.,${arc}*(u*(1.-u)-scatter*scatter),0.);
    point+=vec3(B.y,.73*B.z,B.z)*(.003+.021*smoothstep(.47,1.,u)+.271*scatter);
    p=point+p*smoothstep(.47,.64,u)*smoothstep(mouth.y,mouth.y+.132,point.y);
   }
  }
 `,{},{mouth:{value:hunt.origin},phase:cycle,target:{value:hunt.branch}},'','uniform vec3 mouth,target;uniform float phase;'))
 drops.geometry.boundingSphere=new Sphere(new Vector3(-.93,2.24,-2.399),1.36)
 // Prime under the first tank draw, then skip both effects while absent.
 let primed=false
 drops.onAfterRender=()=>{primed=true}
 motion.push(t=>{
  const now=t+clock.offset
  hunt.sample(now,fish)
  level.value=hunt.level
  cycle.value=hunt.phase
  archerSpit.value=hunt.spit
  archerBite.value=hunt.bite
  drops.visible=!primed||hunt.phase>=launch&&hunt.phase<cutoff+flight*2.48
  insect.visible=hunt.mass>.001
  if(!insect.visible)return
  insect.position.copy(hunt.prey)
  insect.rotation.set(hunt.roll,hunt.yaw,hunt.pitch,'YZX')
  insect.scale.setScalar(.102*hunt.mass)
  insect.material.uniforms.stroke.value.set(now,hunt.effort,0)
 })
}

function petals({k,level,material,motion,residents,koiBites},clock,ring){
 const {oval}=sculpt(k)
 const food=pondFeeding(residents.filter(f=>f.model==='koi'),koiBites)
 ring.value=food.rings
 // A shallow cup with a notched tip. Keep petals and food in one draw.
 function petal(u,v){
  const s=2*v-1,tip=u*u*u
  const w=.002+.024*sin(PI*u*.821)*(.7+.53*u)
  return [.078*(u-.49)-.009*tip*(1-Math.abs(s)),.005*s*s+.003*tip,w*s]
 }
 for(let i=0;i<84;i++){
  k.add(k.grid(4,4,petal),[sin(i*17.1)*4.674,-3.27+2.227*cos(i*43.1),i/84],0,
   (x,y,z,j)=>j%5*.25)
 }
 for(let i=0;i<pelletCount;i++){
  oval(0,0,0,1,.94,.87,[0,0,i],1,0,6,4)
 }
 const o=k.flush(null,false,material(`
  if(U.x<.5){
   float fold=smoothstep(.001,.016,abs(L.z));
   float blush=sat(.16+.66*U.y+.206*fold+.139*sin(114.*B.z));
   col=mix(vec3(.816,.213,.339),vec3(1.11,.951,.946),blush)*(.83+.247*top);
  }else col=vec3(.79,.457,.141)*(.88+.312*top);
 `,`
  if(U.x<.5){
   float a=fract(t*.078+B.z);
   float flight=max(0.,.624-a);
   float air=smoothstep(0.,.096,flight);
   float flutter=1.39*sin(39.*a+B.x)*air;
   float spin=13.*a+B.x+air*sin(28.*a+B.y);
   mat2 roll=mat2(cos(flutter),sin(flutter),-sin(flutter),cos(flutter));
   mat2 turn=mat2(cos(spin),sin(spin),-sin(spin),cos(spin));
   p.xy=roll*p.xy;
   norm.xy=roll*norm.xy;
   p.xz=turn*p.xz;
   norm.xz=turn*norm.xz;
   p*=(.759+.237*cos(B.z*145.))*(1.-smoothstep(.928,1.,a));
   p.xz+=B.xy+vec2(1.27*a+.243*sin(17.*a+B.y),.29*sin(a*12.+B.x));
   p.y+=${waterHeight}+.004+flight*5.48;
  }else{
   vec4 pellet=pellets[int(B.z+.5)];
   p=pellet.xyz+pellet.w*p;
  }
 `,{},{eastLevel:level,pellets:{value:food.pellets}},'',`uniform float eastLevel; uniform vec4 pellets[${pelletCount}];`))
 o.frustumCulled=false
 motion.push(t=>{
  // Window motion runs first, so both lenses use this frame's live mouths.
  food.update(t+clock.offset,t)
 })
}
export function eastTank(area,targets,pelagic){
 return context=>{
  const i=area.index,level={value:levels[i]}
  const hunt=i===0?new ArcherHunt():null,ring={value:hunt?.ring??new Vector4()}
  const clock={offset:0,period:i===0?16:mealPeriod,peak:i===0?3.938:6.07}
  context.group.position.set(area.x,0,-54.02)
  context.level=level
  context.skinDecl=skinDecl
  context.skinVertex='varying vec3 restAxis;'
  context.shadowCount=0
  context.shadows=area.animals.flatMap(({id})=>bottomDwellers.has(id)?lengths[id].map(()=>new Vector4()):[])
  if(i<2)context.axes=context.shadows.map(()=>new Vector4())
  if(i===1){
   context.rayShadows=lengths['lagoon-ray'].map(()=>new Vector4())
   context.shelter=hermitShelter(eastPose,lengths.hermit,lengths['reef-pup'])
   context.siftMark=new Vector4()
   clock.trigger='ray-forage'
   clock.start=firstSift-2.87
   clock.peak=firstSift+.927
  }
  if(i===3){
   context.haul=walrusRest()
   context.play=belugaPlay(eastPose,lengths.beluga[0])
   clock.trigger='beluga-ring'
   clock.peak=firstRing+1.04
  }
  if(i===4)context.contacts=Array.from({length:4*lengths.softshell.length},()=>new Vector4())
  if(i===0)context.landings=Array.from({length:4},()=>new Vector4())
  landscape(context,i,area)
  if(i===1)context.huntRay=rayForage(eastPose,lengths['lagoon-ray'][0],context.sandHeight,context.siftMark)
  surface(context,i,ring,area,hunt)
  if(i===4)context.koiBites=new Float32Array(lengths.koi.length)
  windowLife(context,targets,area,clock,pelagic)
  if(i===0)strike(context,clock,hunt,targets.get('archer').info.o)
  if(i===1){
   addRayForage(context,targets,clock)
   addShelterView(context,targets,clock)
  }
  if(i===3)addBelugaRings(context,targets,clock,context.play)
  if(i===4)petals(context,clock,ring)
 }
}
