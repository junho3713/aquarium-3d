import {glacier} from './ice-detail.js'
// Snow cornices, pressure ridges and loose ice share one shallow cove.
// Coordinates are relative to the gallery, with d along the viewing axis.
const {PI,cos,sin,abs,max,min,pow}=Math
import {breathPeriod} from './seal-time.js'
import {sealWake} from './seal-contact.js'
import {trimBuriedStones} from './pond-culling.js'
import {polarLighting,polarSky,polarLight} from './polar-night.js'
const tau=PI*2,level=2.42
const mid=28.76
const slate=[.241,.282,.335],snow=[.873,.931,.969],silt=[.434,.479,.49]

const sky=`
 uniform sampler2D fjordSky;
 uniform vec2 fjordAxis;
 vec2 fjordAngles(vec3 dir){
  // Invert the building yaw. As the observer walks past the pane,
  // the remote peaks remain fixed while the near headlands move.
  vec2 q=mat2(fjordAxis.x,fjordAxis.y,-fjordAxis.y,fjordAxis.x)*dir.xz;
  return vec2(atan(q.x,-q.y),asin(clamp(dir.y,-1.,1.)));
 }
 vec3 mountains(vec2 a){
  // 2 radians in azimuth, 1 in elevation. The small angular lift
  // places the sea horizon just beyond the rear of the raised pool.
  vec2 uv=vec2(.5+.5*a.x,.859-a.y);
  uv.x=1.-abs(mod(uv.x,2.)-1.);
  return texture(fjordSky,clamp(uv,.002,.998)).rgb;
 }
`
const coast=sky+polarSky+`
 uniform sampler2D plumage;
 vec3 plate(float ice,vec2 uv){
  vec2 mirror=1.-abs(mod(uv,2.)-1.);
  return texture(plumage,vec2(ice,1.)*.5+.013+mirror*.474).rgb;
 }
`
const shore=`
 float kind=floor(U.x+.5);
 float y=L.y-2.42;
 if(kind==2.&&y>=0.){
  vec2 a=isOrthographic?vec2((L.x-28.76)*.118,.043+(L.y-2.42)*.141):fjordAngles(rd);
  vec3 peaks=mountains(a);
  float cloud=fb(rd.xz*5.1+vec2(.005*t,rd.y*13.));
  vec3 highSky=vec3(.194,.374,.532)+vec3(.323,.319,.315)*cloud;
  col=mix(peaks,highSky,smoothstep(.631,.862,a.y));
  if(mood.y>.001){
   vec2 uv=vec2(1.-abs(mod(.5+.5*a.x,2.)-1.),.859-a.y);
   col=mix(col,moonlit(col,a,uv),mood.y);
  }
 }else{
  float depth=smoothstep(37.4,45.84,-L.z);
  float edge=smoothstep(4.82,7.24,abs(L.x-28.76));
  float rim=pow(sat(1.+dot(rd,norm)),3.);
  vec2 q=vec2(L.x+.731*L.z,L.y-.123*L.x-.167*L.z);
  vec2 uv=mix(q,L.xz,top*top);
  float crust=fb(uv*3.21);
  float fleck=n(uv*237.);
  float seam=fb(q*vec2(2.52,21.63)+.76*crust);
  float wet=exp(-abs(y)*4.45);
  vec3 key=normalize(vec3(-.48,.685,.54));
  if(kind==1.){
   vec3 sand=habitatTex(vec2(1.),.573*uv);
   float shell=n(463.*uv);
   float ridge=sin(3.4*L.x+25.3*L.z+4.22*crust);
   col=B*(.71+.23*crust+.13*fleck+.086*ridge+.15*shell)*(.64+.838*sand);
   col*=1.-.61*sat(edge+.94*smoothstep(41.22,44.2,-L.z));
  }else if(kind==3.||kind==4.){
   vec3 frost=plate(1.,.824*uv+.049*crust);
   float fissure=fb(q*vec2(5.81,1.08)+.276*seam);
   float crystal=smoothstep(.54,.76,fissure+.149*fleck);
   vec3 blueIce=mix(vec3(.103,.403,.552),vec3(.665,.867,.922),.53*crust+.47*crystal);
   vec3 powder=vec3(.94,.961,.975)*(.681+.29*top+.096*fleck);
   col=mix(blueIce,powder,smoothstep(.23,.8,top+.28*seam-.27*wet));
   col*=.593+.593*frost;
   col+=vec3(.158,.101,.064)*top*sat(dot(norm,key));
   col*=.813+.187*U.y;
  }else if(kind==2.){
   col=mix(vec3(.013,.12,.17),vec3(.04,.33,.441),crust);
  }else{
   vec3 granite=plate(0.,.742*uv+.086*seam);
   vec3 rough=microNormal(P,norm,.017*valueOf(granite)+.007*fleck);
   float lit=sat(dot(rough,key));
   float split=smoothstep(.288,.733,.62*crust+.59*seam);
   float mica=pow(sat(dot(key,reflect(rd,rough))),19.);
   vec3 stone=mix(B,granite,.592)*(.52+.463*split+.22*fleck);
   col=stone*(.55+.67*lit+.18*top)*(.633+.437*U.y);
   col*=1.-.393*wet;
   col+=vec3(.135,.181,.203)*(rim*.37+mica*(.482+.691*wet));
   float drift=smoothstep(.63,.861,top+.37*(seam-.5))*smoothstep(.117,.59,y);
   col=mix(col,vec3(.844,.913,.978)*(.843+.187*fleck+.063*lit),drift);
  }
  if(y<0.){
   // Red light drops out first on the long view through the water.
   float h=smoothstep(-2.58,.114,y);
   float ca=caustic(P,1.94);
   float bend=L.x+.226*L.z-.384*y;
   float ray=fb(vec2(bend*1.832+.064*t,.113*y-.033*t));
   float shafts=pow(sat(ray+.096),4.)*(.49+.51*h);
   vec3 sea=mix(vec3(.004,.102,.164),vec3(.038,.461,.554),h);
   sea*=1.-.314*edge;
   col*=vec3(.322,.783,.937)*(.603+.217*h+.61*ca);
   float haze=kind==2.?.915:.073+.529*depth+.11*edge;
   col=mix(col,sea,haze);
   col+=vec3(.109,.286,.278)*(shafts+.427*ca)*(.612+.359*h);
   if(kind==4.)col+=vec3(.069,.223,.265)*h;
  }else if(mood.y>.001){
   // Anchor the light on the ice in cove coordinates. Only its
   // specular edge changes when a visitor moves along the glass.
   float az=atan(L.x-28.76,-L.z-33.32);
   vec3 wash=polarWash(az,crust,rim);
   float catchLight=.039+.181*top+.064*wet+.055*rim;
   vec3 lit=col*vec3(.98,.822,.661)+wash*catchLight*(.56+.68*col);
   col=mix(col,lit,mood.y);
  }
 }
`

// Slow heave is shared by the meniscus and ice floes. Only the upper
// surface of each floe catches the faster wind-driven ripple.
const swell=`
 float sea=.029*sin(.913*p.x+1.477*t+.727*p.z)+.017*sin(1.7*p.z-1.519*t+.796*p.x);
`
const pack=swell+`
 if(U.x==4.){
  p.y+=sea;
  p.x+=.021*sin(1.33*t+.617*p.z);
 }
`
const ripple=swell+`
 p.y+=sea+.012*sin(7.416*p.x+2.391*t+.647*p.z)+.008*cos(6.191*p.z+1.938*t);
`
const water=`
 vec2 rip=wave(L.xz*1.27)+.283*wave(L.xz*5.7);
 float ridge=fb(L.xz*vec2(2.16,7.43)+rip*3.15);
 float streak=pow(sat(1.-abs(rip.x+.036-rd.y*.43)*7.6),4.);
 float rim=pow(sat(1.-abs(rd.y)),4.);
 vec2 a=fjordAngles(rd);
 vec3 horizon=mountains(vec2(a.x+.386*rip.y,.152+.4*abs(rip.x)+.085*ridge));
 vec3 sea=mix(vec3(.056,.334,.394),vec3(.289,.694,.736),ridge);
 col=mix(sea,horizon,.264+.44*rim)+vec3(.41,.533,.543)*streak;
 col+=vec3(.163,.216,.231)*U.x;
 alpha=.184+.103*ridge+.286*streak+.26*U.x;
 // Each crest stays at its own contact point after the animal moves on.
 float breath=mod(t,${breathPeriod}.);
 float foam=0.;
 if(breath>5.8&&breath<12.&&abs(L.x-28.49)<1.83&&L.z> -39.86){
  vec3 ring=breath<9.?sealUp:sealDown;
  float age=breath-ring.z;
  float crest=length(L.xz-ring.xy)+.023*(ridge-.5)-.067-max(0.,age)*.43;
  float wake=smoothstep(-.04,.09,age)*(1.-smoothstep(.28,2.27,age));
  foam=wake*(exp(-abs(crest)*35.)+.42*exp(-abs(crest+.156)*54.));
  float contact=length(L.xz-sealCollar.xy)-sealCollar.z+.037*(ridge-.5);
  foam+=sealCollar.w*exp(-abs(contact)*22.)*(.43+.31*ridge);
 }
 col+=foam*vec3(.42,.527,.616);
 alpha=min(1.,(isOrthographic?.29:1.)*alpha+foam*.33);
 if(mood.y>.001){
  vec3 glass=polarWash(a.x+.432*rip.y,ridge,streak);
  vec3 lit=col*vec3(.796,.644,.527)+glass*(.54+.41*ridge+.213*streak);
  col=mix(col,lit,mood.y);
 }
`

const bottom=(x,d)=>.097+.024*sin(d*2.81-.96*x)+.017*sin(x*2.325+d*1.42)

// Keep all relief outside the swim lane, including the heaving ice.
// The central shallows are only 21 cm above the foundation.
function margin(p,zone){
 const x=zone===-1?min(22.324,p.x):zone===1?max(35.196,p.x):p.x
 const d=zone===2?max(43.229,-p.z):-p.z
 return p.set(max(21.77,min(35.75,x)),max(.014,min(zone===0?.211:5.964,p.y)),-max(37.326,min(45.91,d)))
}

function ridge(k){
 const {add,grid,box,blob,V,roll,tint,pick}=k
 // The ceiling shares the same angular sky as the three vertical faces.
 box(mid,6.114,-41.598,14.119,.047,8.692,snow,2)
 box(mid,3.057,-45.943,14.118,6.141,.039,snow,2)
 for(const x of [21.726,35.794])box(x,3.057,-41.598,.038,6.141,8.694,snow,2)
 const terrain=grid(61,39,(u,v)=>{
  const x=21.711+14.098*u,d=37.267+8.681*v
  return V(x,bottom(x,d),-d)
 })
 add(terrain,silt,1)

 function boulder(zone,x,y,d,w,h,l,shade,detail){
  const g=blob(x,y,-d,w,h,l,shade,zone===0?15:0,detail)
  const pos=g.attributes.position,pt=V()
  for(let i=0;i<pos.count;i++){
   margin(pt.fromBufferAttribute(pos,i),zone)
   pos.setXYZ(i,...pt)
  }
 }
 // Scree beneath the headlands, with an open ribbon of pale sand
 // curving from the near right corner out into deep water.
 const shale=[slate,[.146,.182,.187],[.392,.371,.319],[.473,.526,.541]]
 for(let i=0;i<373;i++){
  const x=roll(21.84,35.66),d=roll(37.4,45.82)
  const hollow=abs(x-mid-1.81*sin(d*.569-1.6))
  if(i%4&&hollow<roll(1.53,2.69))continue
  const r=i%5?roll(.024,.117):roll(.109,.269)
  const shade=tint(pick(shale),roll(.76,1.35))
  boulder(0,x,bottom(x,d)-.009,d,1.12*r,.379*r,.786*r,shade,r>.151?1:0)
 }
 // A submerged spur crosses the rear wall, dropping through a broad
 // saddle at the centre so that the distant sea remains visible.
 for(let i=0;i<36;i++){
  const x=21.92+i*.391,d=roll(44.2,45.21)
  const r=roll(.569,1.031),side=min(1,abs(x-mid+.4)*.292)
  const h=roll(.464,.881)+side*1.069
  boulder(2,x,.116,d,r,h,roll(.768,1.22),pick(shale),2)
  boulder(2,x,.114,d-.546,r*.61,h*roll(.373,.626),.516,pick(shale),1)
 }
 for(const side of [-1,1]){
  for(let i=0;i<17;i++){
   const d=37.61+i*.493,h=roll(.287,.97)+.123*(d-37.53)
   boulder(side,mid+6.85*side,.156,d,.332,h,.766,pick(shale),2)
  }
 }

 // The same broken perimeter defines the vertical faults in a cliff
 // slab and the outline of the snow on its bevelled upper surface.
 function slab(zone,x,d,base,w,l,h,kind,lean,order){
  const isIce=kind!==0,n=isIce?10:13
  const shade=isIce?snow:tint(slate,roll(.586,1.177))
  const phase=roll(0,tau),tilt=roll(-.144,.155)
  const outline=Array.from({length:n},(_,i)=>{
   const a=phase+(i+roll(-.211,.211))*tau/n
   const r=roll(.807,1.13)
   return [r*cos(a),r*sin(a),roll(.931,1.049)]
  })
  // Recess the slab's foot, expose two bedding planes and taper the cap.
  const profile=isIce?[[0,0],[.069,.49],[.26,.869],[.72,1],[.87,.894],[.971,.627],[1,0]]:
   [[0,.817],[.35,.961],[.58,1],[.65,.909],[.81,1.023],[.92,.964],[.978,.686],[1,0]]
  const last=profile.length-1
  add(grid(n,last,(u,v)=>{
   const [rise,breadth]=profile[Math.round(v*last)]
   const [a,b,fracture]=outline[Math.round(u*n)%n]
   const j=rise<.9?.047*sin(21.7*rise+order):0
   const X=x+w*a*(breadth+j)+lean*rise
   const D=d+l*b*(breadth+.47*j)
   const y=base+h*rise*(1+breadth*(fracture-1+a*tilt+.068*b))
   return margin(V(X,y,-D),zone)
  }),shade,kind,(_x,_y,_z,i)=>.647+.47*Math.floor(i/(n+1))/last)
 }

 const columns=[
  // x, distance, crag width and depth, top, number of strata
  [22.451,44.91,1.251,1.17,4.91,5],[23.62,45.22,1.268,.917,4.37,5],
  [24.601,44.84,1.138,.93,3.66,4],[25.53,45.34,.769,.613,3.13,3],
  [22.611,43.96,.957,.683,3.41,3],[23.742,43.997,.921,.736,2.867,3],
  [32.203,45.43,.964,.559,2.947,3],[33.102,45.077,.816,.773,3.448,3],
  [34.317,45.104,1.064,.788,3.223,3],[35.368,44.914,.896,1.075,4.343,4],
  [34.697,43.946,.943,.771,3.028,3]
 ]
 for(const [x,d,w,l,h,count] of columns){
  const step=(h-.3)/count
  for(let i=0;i<count;i++){
   const v=i/count
   slab(2,x+.13*sin(i*3+x),d+.27*v,.23+i*step,w*(1.132-.347*v),l,
    step*1.296,0,.147*sin(x+i),i)
  }
  slab(2,x,d+.216,h-.116,w*.819,l*.93,roll(.413,.548),3,0,0)
 }
 // Slim side shelves partly mask the edges of the panoramic background.
 for(const s of [-1,1]){
  for(let i=0;i<7;i++){
   const d=40.721+i*.713
   const x=mid+s*6.938
   const h=1.721+.285*i+.38*sin(i+s)
   slab(s,x,d,.469,.414,.874,h,0,-.086*s,i)
   if(h>2.18)slab(s,x,d,h+.383,.397,.761,.319,3,0,i)
  }
 }
 // Loose pack ice: several irregular plates with broken edges at the
 // shore, followed by much smaller fragments at the edges of the pool.
 const floes=[
  [24.764,43.763,.832,.528,.632],[25.81,44.266,.737,.682,.445],
  [26.729,45.028,.688,.371,.281],[27.569,44.731,.357,.428,.227],
  [30.423,44.486,.611,.425,.228],[31.404,44.363,.813,.589,.442],
  [32.639,43.956,.787,.692,.694],[33.564,44.315,.633,.538,.469]
 ]
 for(const [x,d,w,l,h] of floes)slab(2,x,d,level-h*.635,w,l,h,4,.037,0)
 for(let i=0;i<47;i++){
  const s=i%2?1:-1
  const x=mid+s*roll(1.43,5.821),d=roll(43.37,45.78)
  const r=roll(.059,.283)
  slab(2,x,d,level-r*.406,r,r*roll(.447,1.072),r*.724,4,0,i)
 }
 for(const s of [-1,1])for(let i=0;i<11;i++){
  const h=roll(.129,.49),r=.53*h
  slab(s,mid+6.789*s,37.698+.297*i,level-h*.641,r,r*1.501,h,4,0,i)
 }
 return terrain
}

function surfaceAndSnow(k,material,params){
 const {V,grid,add,roll,flush}=k
 // Sparse windblown powder hangs over the far ice. Batch it with the
 // transparent surface to avoid another material or per-frame updates.
 for(let i=0;i<74;i++){
  const x=roll(23.424,34.1),d=roll(41.12,45.571)
  const phase=roll(0,1),r=roll(.006,.024)
  add(grid(1,1,(u,v)=>V(x+(u-.5)*r,2.59+phase*3.42+(v-.5)*r,-d)),
   (_x,_y,_z,i)=>[i%2,Math.floor(i/2),phase],2)
 }
 add(grid(109,61,(u,v)=>V(21.736+14.048*u,level,-37.277-8.662*v)),snow,0)
 add(grid(109,1,(u,v)=>V(21.736+14.048*u,level+.031*(v-.5),-37.277)),snow,1)
 const drift=`
  float cycle=fract(B.z-t*(.088+.022*B.z));
  p.x+=1.93*(.5-cycle)+.186*sin(t*1.23+B.z*34.);
  p.y+=3.42*(cycle-B.z);
 `
 const powder=`
  float cycle=fract(B.z-t*(.088+.022*B.z));
  col=vec3(.893,.926,.941);
  alpha=.43*smoothstep(0.,.12,cycle)*(1.-smoothstep(.891,1.,cycle))*(1.-smoothstep(.13,.523,length(B.xy-.5)));
 `
 const surface=flush(null,false,material(
  'if(U.x>1.5){'+powder+'}else{'+water+'}',
  'if(U.x>1.5){'+drift+'}else{'+ripple+'}',
  {transparent:true,depthWrite:false,forceSinglePass:true},params,
  sky+polarLight+'uniform vec3 sealUp,sealDown; uniform vec4 sealCollar;'))
 surface.renderOrder=2
}

export function iceFjord({k,material,annexYaw=0},wake=sealWake().uniforms){
 const params={fjordAxis:{value:[cos(annexYaw),sin(annexYaw)]},...polarLighting()}
 const terrain=ridge(k)
 glacier(k,true)
 const land=k.flush(null,false,material(shore,pack,{},params,coast))
 trimBuriedStones(land.geometry,terrain,61)
 surfaceAndSnow(k,material,{...params,...wake})
}
