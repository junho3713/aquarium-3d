import {section} from './anatomy.js'
import {lamnidEye,orbitalRelief} from './shark-detail.js'

const {PI,sin,cos,sqrt,abs,exp,min,max}=Math,tau=2*PI
const bell=x=>exp(-x*x)
const mix=(a,b,w)=>a+(b-a)*w
function ramp(a,b,q){
 const w=min(1,max(0,(q-a)/(b-a)))
 return w*w*(3-2*w)
}

// Artistic reconstruction in the same lateral atlas as the jaw. Denser
// stations in the branchial basket leave the bite and swimming rig intact.
export const megaSections=[
 [27,674,674,0],[33,665,689,26],[45,658,700,44],[56,651,711,52],
 [74,645,726,63],[99,637,741,86],[145,625,797,104],[197,615,804,123],
 [265,603,812,145],[320,593,816,154],[356,587,818,157],
 [380,584,819,160],[410,580,820,163],[440,577,822,165],[470,574,823,166],
 [505,569,823,167],[543,565,824,168],[611,562,824,166],[771,558,816,148],
 [915,576,800,118],[1078,597,775,92],[1193,616,747,70],[1305,621,724,54],
 [1402,636,707,40],[1480,640,703,31],[1577,658,688,18],[1620,672,672,0]
]
const gills=[386,416,445,472,498]

// Sample the undisturbed cheek at each of the two facial patches. The
// lower jaw loft splits at the lip, so using its angular parameter to
// place an eye would produce a sudden kink when viewed from the front.
function cheek(x,y,top,bottom,w){
 const s=2*(y-top)/max(.001,bottom-top)-1
 const brow=bell((y-652+.14*(x-135))/8)*bell((x-134)/36)
 const hollow=bell((x-137)/17)*bell((y-668)/12)
 const snout=bell((y-688-.17*(x-76))/9)*bell((x-76)/13)
 return sqrt(max(0,1-s*s))*(w+5.3*brow-6.8*hollow-1.77*snout)
}
function face(add,parts,profile,width){
 function lateral(x,y){
  let a=0,b=.42
  for(let i=0;i<15;i++){
   const t=(a+b)*.5
   if(profile(t).x<x)a=t
   else b=t
  }
  const u=(a+b)*.5,q=profile(u)
  return cheek(x,y,q.y,q.z,width(u).x)
 }
 for(const side of [-1,1]){
  // A square-to-disc patch keeps the entire pupil and cornea continuous,
  // with no triangle fan at the pole. The outer fold returns under skin.
  add(44,44,(u,v)=>{
   const a=2*u-1,b=2*v-1
   const i=2.52*a*sqrt(1-.5*b*b),j=2.52*b*sqrt(1-.5*a*a)
   const x=137+10.23*i
   const y=668+8.94*j*(1-.064*i*i)-.78*i
   const h=8.94*orbitalRelief(i,j,.262)
   return [x,y,side*(lateral(x,y)+h),3,i,j]
  },false)
  parts.at(-1).userData.jaw=1
  // The nostril is a short folded slit with a raised anterior flap.
  add(16,20,(u,v)=>{
   const a=2*u-1,b=2*v-1
   const x=76+9.2*a+1.42*b,y=687+10.4*b+.76*a
   const r=a*a+b*b
   const cleft=a+.225*sin(4.86*b+.53)
   const hood=bell((cleft+.241)/.234)*bell((b+.124)/.435)
   const h=.36+1.38*hood+.72*bell((cleft-.29)/.28)-1.83*r*r
   return [x,y,side*(lateral(x,y)+h),3.25,a,b]
  },false)
  parts.at(-1).userData.jaw=1
 }
}

// Preserve both cuff edges, including the central point used in
// moveJaw(). Only the interior of each dental fold is rounded over.
function shapeLips(parts){
 for(const part of parts){
  const {position:p,tint:b}=part.attributes
  if(b.getX(0)!==7)continue
  const side=part.userData.jaw
  for(let i=0;i<p.count;i++){
   const u=b.getY(i),v=b.getZ(i),taper=(1-.69*u*u)
   const bulge=sin(PI*v)*taper*(1+.12*sin(41*u))
   const back=ramp(.025,.45,u)
   p.setXYZ(i,p.getX(i)+.0012*bulge*(1-back),p.getY(i)-side*.00137*bulge,
    p.getZ(i)+Math.sign(p.getZ(i))*.00118*bulge*back)
  }
  part.computeVertexNormals()
 }
}
export function megaBody(add,parts,profile,width,sharkBody){
 function surface(u,a){
  const {x,y:top,z:bottom}=profile(u),w=width(u).x
  const y=mix(top,bottom,.5-.5*cos(tau*a)),z=w*sin(tau*a)
  return [x,y,z,0,0,0,x,y,top,bottom,w]
 }
 const refined=(n,m,point,closed)=>add(n,m,(u,v)=>{
  const p=point(u,v)
  if(p[3]!==0)return p
  const [x,y,z,,,,,,top,bottom,w]=p,side=Math.sign(z)
  const span=abs(z)/max(w,.01)
  if(x<268&&y<732){
   const skin=cheek(x,y,top,bottom,w)
   // The jaw loft raised the snout underside above the original profile.
   // Keep its true width at the keel, where the two half rings meet.
   const cover=(1-ramp(197,265,x))*(1-ramp(696,728,y))*ramp(.03,.37,span)
   p[2]=mix(z,side*skin,cover)
  }
  // A groove follows each gill cover. The pressure ridge rises towards
  // the trailing margin and relaxes into the base of the pectoral fin.
  if(x>332&&x<571){
   const h=681+(y-681)/(1+.165*ramp(232,457,x))
   for(const [i,g] of gills.entries()){
    const l=h-687+1.27*i
    const slit=x-g+(.00212-.000067*i)*l*l-(i-2)*.011*l
    const reach=ramp(603+2*i,638+2*i,h)*(1-ramp(739+2*i,788-i,h))
    const fold=bell((slit+7.3)/9.3)*4.47-8.54*bell(slit/4.50)
    p[2]+=side*span*reach*fold
    p[5]+=reach*bell(slit/3.81)
   }
  }
  const ridge=bell((x-547)/102)*bell((y-753)/52)
  const hollow=bell((x-515)/53)*bell((y-774)/21)
  const keel=bell((x-1416)/159)*bell((y-676)/8.3)*ramp(980,1277,x)
  const throat=bell((x-324)/98)*bell((span-.47)/.156)*ramp(764,806,y)
  p[2]+=side*span*(11.2*ridge-8.6*hollow+6.13*keel+4.07*throat)*ramp(238,278,x)
  return p
 },closed)
 const jaw=sharkBody(refined,parts,profile,surface,887,681,1725,'mega',278,60)
 shapeLips(parts)
 face(add,parts,profile,width)
 return jaw
}

// Leading margin, trailing margin, height, half-thickness, lateral span.
// Sculpt the free rear tips and a notch below the upper caudal lobe.
// The two lobes share the complete root contour on the centre plane.
const dorsal=[
 [633,968,594,51],[710,918,553,35],[749,897,522,28],[793,880,486,19],
 [838,878,460,13],[861,880,451,8],[873,880,448,2.7],[877.4,877.4,447.7,0]
]
const small=[
 [1221,1364,649,19],[1252,1340,622,14],[1289,1329,606,9],
 [1311,1329,599,5],[1325,1325,597,0]
]
const anal=[
 [1301,1387,708,14],[1336,1377,727,9],[1366,1379,736,4],[1379,1379,738,0]
]
const topTail=[
 [1450,1644,676,31],[1501,1651,640,28],[1542,1660,599,23],
 [1584,1678,561,20],[1624,1699,532,15],[1660,1714,509,12],
 [1681,1712,498,10],[1702,1731,487,7],[1731,1742,476,3.4],[1746,1746,472,0]
]
const lowerTail=[
 [1450,1644,676,31],[1496,1652,716,26],[1524,1663,739,23],
 [1569,1683,775,19],[1616,1702,812,15],[1660,1721,839,12],
 [1699,1736,859,7.4],[1725,1737,868,3.9],[1735,1735,870,0]
]
const pectoral=[
 [484,699,740,46,71],[493,678,750,45,122],[511,677,761,39,163],
 [549,710,777,32,207],[589,737,795,27,249],[638,765,814,23,291],
 [696,800,836,19,342],[755,840,853,13,389],[811,861,863,8,425],
 [846,865,869,4,442],[860,860,870,0,447]
]
const pelvic=[
 [1093,1192,742,22,27],[1126,1185,755,17,65],[1156,1207,770,12,92],
 [1188,1218,783,8,120],[1219,1219,794,0,138]
]
export function megaFins(add){
 for(const [shape,n,m] of [[dorsal,45,22],[small,24,16],[anal,20,16],[topTail,50,24],[lowerTail,46,24],
  [pectoral,52,26],[pelvic,27,18]]){
  const pair=shape===pectoral||shape===pelvic
  for(const sign of pair?[-1,1]:[1]){
   add(n,m,(u,v)=>{
    const [a,b,h,r,span=0]=section(shape,u)
    const c=cos(tau*v),s=sin(tau*v)
    const bend=.5-.5*c
    const scallop=sin(PI*u)**2*(1.22*sin(51*u)+.58*sin(103*u))
    const x=mix(a,b,bend)+scallop*bend**3
    const tissue=r*s*(1+.435*c+.048*sin(4.8*c)*sin(PI*u))
    const y=h+(pair?tissue-u*c*(b-a)*.099:0)
    const z=pair?sign*(span-.22*tissue):tissue
    return [x,y,z,pair?2:1,sign*u,s,x,h]
   })
  }
 }
}

// Hooks inside giantMaterial, before skin relief and after lighting
// respectively. IDs 3 and 3.25 are facial skin, below the palate range.
// B.z on the trunk is the pressure-modulated depth of the five slits.
export const megaTone=`
 float countershade=0.;
 float mx=887.-1725.*L.x;
 float my=681.-1725.*L.y;
 float pores=n(skinCoord*558.);
 float bloom=fb(skinCoord*27.);
 float cheekMask=1.-smoothstep(224.,431.,mx);
 vec2 irisPx=(vec2(mx,my)-vec2(137.,668.))/vec2(10.23,8.94);
 float eyeDist=length(irisPx);
 float focus=1.-smoothstep(.10,.68,length(fwidth(vec2(mx,my)*.209)));
 if(B.x<.5||B.x>2.75&&B.x<3.5){
  // Replace the painted shoulder below the joint, where a separate
  // solid blade now articulates. Stay within the opaque flank texture.
  float shoulder=smoothstep(480.,516.,x)*(1.-smoothstep(813.,856.,x));
  float pale=smoothstep(710.,776.,y+33.*(bloom-.5));
  vec3 flank=texture(pattern,vec2(.503+.062*sin(11.*L.x),.71+.078*L.z)).rgb;
  base=mix(base,flank,shoulder*pale);
  // The painted eye is wider than the visible cornea. Carry mottled
  // skin across those original texels on both the lid and the cheek.
  base=mix(flank,base,smoothstep(.931,1.404,eyeDist));
  // Replace the upright nostril on the lateral photograph with clean
  // neighbouring skin on both the skull and its much shallower nasal flap.
  vec2 noseUV=(vec2(mx,my)-vec2(79.,689.))/vec2(12.,16.);
  float noseBlend=1.-smoothstep(.81,1.23,length(noseUV));
  if(noseBlend>0.){
   vec3 hide=textureLod(pattern,vec2(102.+.46*(mx-79.),my)/vec2(1774.,887.),.52).rgb;
   base=mix(base,hide,noseBlend);
  }
  // The atlas shows real enamel in the opening. Continue the cheek
  // above the mouth only, leaving the working dental arcade unpainted.
  float edge=smoothstep(700.,722.,my)*(1.-smoothstep(169.,236.,mx));
  base=mix(base,flank,.73*edge);
  float dorsal=.63*bloom+.24*grain+.13*pores;
  float shift=47.*(dorsal-.5)+11.*(grain-.5);
  float joint=smoothstep(492.,558.,mx)*(1.-smoothstep(741.,884.,mx));
  float boundary=694.+23.*smoothstep(208.,441.,mx)+26.*joint-38.*smoothstep(805.,1432.,mx);
  boundary+=shift+7.*sin(.018*mx);
  countershade=smoothstep(boundary-9.,boundary+15.,my)*(1.-smoothstep(1325.,1511.,mx));
  vec3 slate=base*vec3(.72,.77,.81)*(.72+.34*bloom+.186*grain);
  slate+=vec3(.06,.072,.091)*smoothstep(.55,.8,dorsal);
  vec3 ivory=mix(base,vec3(.969,.952,.91),.807)*(.91+.15*grain+.042*pores);
  base=mix(slate,ivory,countershade);
  float crease=my-706.+3.*sin(mx*.046)+5.8*(dorsal-.5);
  float hood=smoothstep(32.,76.,mx)*(1.-smoothstep(159.,232.,mx));
  base*=1.-hood*.22*(exp(-abs(crease)*.62)+.6*exp(-abs(crease-6.)*.57));
  float chin=cheekMask*smoothstep(740.,792.,my);
  float axilla=length((vec2(mx,my)-vec2(532.,755.))/vec2(109.,49.));
  base*=1.-.117*chin-.239*exp(-axilla*axilla);
  if(B.x<.5){
   float gill=clamp(B.z,0.,1.);
   base*=1.-.74*gill;
   base*=1.-.44*B.y;
   float rim=exp(-abs(B.y-.36)*6.);
   base+=vec3(.05,.041,.026)*rim;
   // Fine pits are painted on the skin above the nares.
   vec2 dotGrid=vec2(mx,my)*.209;
   float pit=length(fract(dotGrid+.17*grain)-.5);
   float snout=smoothstep(41.,60.,mx)*(1.-smoothstep(94.,133.,mx));
   float ampullae=snout*(1.-smoothstep(6.,16.,abs(my-672.)));
   base*=1.-.225*(1.-smoothstep(.042,.174,pit))*ampullae*focus;
  }
  base*=.892+.108*smoothstep(.72,1.32,eyeDist);
 }else if(B.x<2.5){
  // Keep the small secondary fins clear of the other animal in this atlas.
  float reach=abs(B.y);
  vec2 tex=vec2(.493+.071*reach,.739+.043*B.z);
  vec3 plate=texture(pattern,tex).rgb;
  float ray=cos(.113*mx+.046*my+1.95*bloom);
  float finishing=smoothstep(.62,.98,reach);
  float ridge=1.-smoothstep(.036,.33,abs(B.z));
  float opacity=.79+.144*bloom+.103*grain+.023*ray;
  vec3 cover=mix(base,plate,.51+.39*ridge)*opacity;
  if(B.x>1.5){
   countershade=smoothstep(-.15,.43,B.z)*(1.-smoothstep(.55,.98,reach));
   cover=mix(plate*.79,cover,.68);
   cover=mix(cover,vec3(.829,.827,.79)*(.90+.145*grain),countershade);
   cover*=.74+.26*smoothstep(.075,.42,reach);
  }
  base=cover*(1.-.174*finishing-.108*ridge);
 }
`
export const megaFace=`
 if(B.x>2.75&&B.x<3.5){
  vec3 dome=normalize(N);
  if(dot(dome,rd)>0.)dome=-dome;
  if(B.x<3.13){
   ${lamnidEye}
   norm=dome;
  }else{
   // Two short lobes divided by a soft flap. Keep the ends in the
   // surrounding skin so a frontal sightline never shows a black slash.
   float a=B.z,b=B.y+.225*sin(4.86*a+.53);
   float front=length(vec2((a+.233)*2.97,(b+.022)*4.47));
   float rear=length(vec2((a-.182)*2.93,(b-.035)*5.65));
   float opening=1.-smoothstep(.39,1.04,min(front,rear));
   float lip=exp(-44.*(b+.223)*(b+.223)-5.4*a*a);
   col=mix(col,vec3(.061,.067,.07),.778*opening);
   col+=vec3(.046,.043,.037)*lip;
  }
 }
`
