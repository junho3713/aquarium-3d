import {Float32BufferAttribute,Vector3} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {section} from './anatomy.js'
import {finishSurface} from './field-detail.js'

const {PI,abs,cos,sin,acos,exp,min,max,round}=Math,tau=2*PI
const V=(...p)=>new Vector3(...p)
const bell=x=>exp(-x*x)
const mix=(a,b,u)=>a+(b-a)*u
function ramp(a,b,x){
 const t=min(1,max(0,(x-a)/(b-a)))
 return t*t*(3-2*t)
}

// An artistic reconstruction. Work in the existing flank atlas, with
// different stations for the overhanging forehead and the lower arcade.
// Upper x, crown, upper lip, breadth, lower x, lower lip, chin, breadth.
const face=[
 [10,373,374,.6,51,476,478,.5],
 [11,284,382,29,52,473,492,19],
 [14,237,388,52,56,470,506,37],
 [22,204,393,74,65,467,517,54],
 [34,187,397,92,75,465,524,69],
 [49,174,399,109,86,464,529,83],
 [67,166,400,122,102,463,532,98],
 [87,160,401,135,119,461,534,109],
 [116,155,402,149,143,458,536,121],
 [150,152,402,159,174,454,537,130],
 [194,150,403,167,214,448,539,139],
 [254,148,403,175,267,440,543,150],
 [312,146,402,181,319,430,549,161],
 [362,145,402,187,365,422,556,172],
 [394,144,406,191,395,416,559,182],
 [418,143,411,194,418,414,562,191],
 [440,141,417,196,440,417,565,196]
]
const trunk=[
 [460,139,423,568,198],[480,136,427,570,201],
 [496,134,428,571,204],[512,133,425,572,206],[532,132,418,572,207],
 [556,131,407,573,208],[585,130,392,573,208],[619,128,373,574,210],
 [667,127,355,574,213],[718,128,351,575,214],[790,132,351,573,206],
 [905,136,350,565,189],[1044,145,348,551,169],[1148,150,345,537,150],
 [1235,158,338,517,134],[1317,167,328,489,119],[1391,175,323,471,111],
 [1480,192,319,446,101],[1569,207,315,423,89],[1690,245,318,391,69],
 [1810,278,319,360,46],[1900,301,326,351,32],[1960,315,330,344,22],[1991,329,330,331,.8]
].map(([x,top,lip,bottom,w])=>[x,top,lip,w,x,lip,bottom,w])
const outline=face.concat(trunk)
const hinge=(face.length-1)/(outline.length-1)
const axial=6*(outline.length-1)
const rows=Array.from({length:axial+1},(_,i)=>section(outline,i/axial))
function station(x,lower=false){
 let a=0,b=1
 for(let i=0;i<16;i++){
  const u=(a+b)*.5
  if(section(outline,u)[lower?4:0]<x)a=u
  else b=u
 }
 return section(outline,(a+b)*.5)
}

function crossSection(row,lower,q){
 const [x0,top,edge,w,x1,jaw,chin,w1]=row
 const x=lower?x1:x0,lip=lower&&x<440?jaw:edge,radius=lower&&x<440?w1:w
 const cut=acos(max(-.63,min(.6,(top+chin-2*edge)/(chin-top))))
 const sweep=lower?PI-cut:cut
 const a=sweep*abs(q),c=cos(a),s=sin(a)
 let y=mix(lower?chin:top,lip,(1-c)/(1-cos(sweep)))
 const brow=bell((x-492)/63)*bell((y-337-.057*(x-496))/15)
 const orbit=bell((x-496)/23)*bell((y-360)/13)
 const muscle=bell((x-743)/107)*bell((y-440)/68)
 const front=1-ramp(379,647,x)
 const sulcus=front*bell((y-lip)/6.9)
 const tuck=front*bell((y-lip)/(lower?21:16))
 const side=Math.sign(q)
 const tail=ramp(1240,1840,x)
 const weight=ramp(4,87,radius)
 const form=1-.24*front+(lower?.125:0)*(1-ramp(327,440,x))+.16*tail
 const blend=ramp(1,.79,abs(q))
 let z=radius*s**form
 // A more vertical temple above a slimmer jaw. Paired longitudinal
 // ridges disappear into the soft tissue at the base of the throat.
 if(lower){
  const throat=ramp(78,170,x)*(1-ramp(390,680,x))
  const cord=bell((s-.49)/.139),groove=bell((s-.264)/.103)
  y+=weight*blend*(throat*(5.8*cord-4.1*groove)+tail*3*bell(s/.34))
  z-=throat*blend*4.7*bell((s-.588)/.19)
 }else{
  const rostrum=front*ramp(20,89,x)
  y-=weight*blend*rostrum*(6.3*bell(s/.55)-2.7*bell((s-.51)/.136))
  // The low dorsal hump and the train of knuckles emerge from the
  // midline of the back. The first crest leans towards the peduncle.
  const raised=bell(s/.31)
  const ridge=59*bell((x-1309)/67)+14*bell((x-1247)/96)+
   12*bell((x-1458)/29)+10*bell((x-1552)/28)+7.2*bell((x-1631)/22)
  y-=raised*ridge*blend
 }
 const roll=x+25*sin((y-228)*.012)-.043*(y-359)
 const neck=ramp(500,585,x)*(1-ramp(731,812,x))*ramp(180,323,y)
 const folds=neck*(4.4*bell((roll-609)/10)+6.2*bell((roll-643)/9)+
  5.8*bell((roll-681)/9)+3.9*bell((roll-710)/12))
 const crest=2.6*bell((y-322-.118*(x-495))/7)*bell((x-497)/52)
 const cheek=9*brow-7.5*orbit+crest+8*muscle
 const jawCorner=bell((x-433)/79)*bell((y-416-.31*(x-433))/5.6)
 const recess=(5.8*sulcus+2.2*tuck)*weight+6.6*jawCorner
 z+=s*weight*(cheek-folds-recess)
 z*=1-.29*tail*bell(s/.42)
 // Portrait coordinates use its closed lip line. Sample above and below
 // the baked teeth separately so the painted and sculpted jaws agree.
 const closed=107+(692-20*bell((x-382)/103)+35*ramp(402,516,x))/2.1
 const mapped=mix(y,closed+(lower?10:-8)+(y-lip)*(lower?1.17:1.075),
  (1-ramp(375,509,x))*bell((y-lip)/109)*(lower?1:ramp(300,390,y)))
 return [x,y,side*z,0,lower?-1:1,sulcus+.74*jawCorner,x,mapped]
}

function cheekZ(row,y){
 const [,,lip]=row
 const low=y>lip
 const cut=acos(max(-.63,min(.6,(row[1]+row[6]-2*lip)/(row[6]-row[1]))))
 const sweep=low?PI-cut:cut,from=low?row[6]:row[1]
 const q=acos(min(1,max(-1,1-(1-cos(sweep))*(y-from)/(lip-from))))/sweep
 return crossSection(row,low,min(1,q))[2]
}

function skull(add){
 const halves=[]
 for(const lower of [false,true]){
  const steps=lower?46:76
  const g=add(axial,steps,(u,v)=>crossSection(rows[round(u*axial)],lower,
   (2*v-1)*(lower?-1:1)))
  halves.push([g.attributes.normal,steps])
 }
 // At and behind the jaw hinge these are two patches of a single skin.
 const [top,base]=halves,normal=V(),other=V()
 for(let i=round(axial*hinge);i<=axial;i++)for(let side=0;side<=1;side++){
  const j=i+side*(axial+1)*top[1],k=i+(1-side)*(axial+1)*base[1]
  normal.fromBufferAttribute(top[0],j).add(other.fromBufferAttribute(base[0],k)).normalize()
  top[0].setXYZ(j,...normal)
  base[0].setXYZ(k,...normal)
 }
}

// The palate, gum rolls and tongue return from the skin at both corners.
// Leave a narrow dark opening behind the interlocking crowns.
function inside(row,lower,q){
 const [x,y,z]=crossSection(row,lower,1)
 const r=abs(q),span=min(1,z/48)
 const f=1-ramp(315,440,x)
 const roll=bell((r-.87)/.087)*4.8*ramp(1,.94,r)
 const palate=(1-r*r)*(lower?8:19)
 const tongue=lower?17*bell(r/.52)*bell((x-273)/105)*(1-ramp(.77,1,r)):0
 const fold=2*sin(.117*x+2.8*r)*bell(r/.59)
 const dy=(roll-palate+tongue+fold*(1-r))*f*span
 // A dark tongue root closes the back of the mouth while the outer
 // gutter and interdental spaces remain open.
 const root=lower?ramp(225,340,x)*(1-ramp(.42,.765,r)):0
 const height=mix(y+(lower?-dy:dy),min(y,400+17*ramp(370,440,x)),root)
 return [x,height,z*q,8,r,lower?-1:1]
}

function mouth(add){
 for(const lower of [false,true]){
  add(round(axial*hinge),32,(u,v)=>inside(rows[round(u*axial*hinge)],lower,2*v-1))
 }
 // The front pair lies much closer to the midline. Each following pair
 // sweeps along the gums, with successively shorter crowns near the hinge.
 const upper=[[22,.33,7.4,36],[31,.66,7.8,34],[47,.824,8.7,35],[70,.87,9.7,35],
  [107,.88,10,32],[146,.88,9.1,30],[186,.88,9.4,29],[228,.88,8.8,25],
  [269,.88,8,21],[305,.88,7.6,16],[338,.88,6,12],[370,.87,5.1,8]]
 const lower=[[64,.34,7,27],[71,.672,7.3,28],[90,.81,8.8,30],[125,.88,9,31],
  [165,.88,9,29],[205,.88,8.4,27],[248,.88,8.4,22],[286,.88,7.9,19],
  [321,.88,7,15],[354,.88,6.1,11],[384,.87,5.4,6]]
 for(const sign of [-1,1])for(const underside of [false,true]){
  for(const [i,[x,q,r,h]] of (underside?lower:upper).entries()){
   const row=station(x,underside),[,y,z]=inside(row,underside,q)
   const dir=underside?-1:1,seed=i*3.17+sign*1.3
   const height=h*(1+.047*sin(seed))
   add(11,14,(u,v)=>{
    const a=tau*v
    const root=r*(.147+.86*(1-u**1.64)**.68)*(1+.027*sin(5*a+seed))
    const lean=(underside?-1:1)*(.112+.034*cos(seed))*height*u*u
    const px=x+lean+root*cos(a)
    const py=y+dir*mix(-r*.93,height,u)+.082*root*cos(a)
    const pz=z+root*.9*sin(a)+u*(2.2-2.65*u)
    return [px,py,sign*pz,4,u,cos(a)]
   },true)
  }
 }
}

function details(add){
 for(const side of [-1,1]){
  // The eye is a convex cap, independent of the dark eye in the atlas.
  // Its skirt extends under both lids, including the oblique canthi.
  const orbital=(r,a,h,id,u,w)=>{
   const x=496+11*r*cos(a),y=360+7.6*r*sin(a)*(1-.24*cos(a)**2)-.067*(x-496)
   const z=cheekZ(station(x),y)+h
   return [x,y,side*z,id,u,w]
  }
  add(13,44,(u,v)=>{
   const a=tau*v,r=.002+1.08*u
   return orbital(r,a,5.7+5.4*(1-r*r),5,r*cos(a),r*sin(a))
  },true)
  const lid=[[.914,5.3],[.955,7.6],[1.034,8.4],[1.17,8.16],[1.33,6.8],[1.49,4.8],
   [1.69,3.27],[1.84,3.08],[2.06,4.1],[2.42,2.7],[2.75,1.7],[3.04,-1.2],[3.24,-4.6]]
  add(lid.length-1,44,(u,v)=>{
   const [r,lift]=lid[round(u*(lid.length-1))],a=tau*v
   const h=lift-1.1*sin(a)+u*.67*sin(6*a+8.3*u)
   return orbital(r,a,h,6,u,sin(a))
  })
 }
 // A single offset valve sits on the left crown of the melon.
 add(13,46,(u,v)=>{
  const a=tau*v,r=.001+u,x=137+38*r*cos(a)
  const z=-42+11*r*sin(a)-4.3*r*cos(a)+6.8*r*r*cos(a)**2
  const row=station(x)
  let left=0,right=.63
  for(let i=0;i<13;i++){
   const q=(left+right)*.5
   if(crossSection(row,false,q)[2]<-z)left=q
   else right=q
  }
  const y=crossSection(row,false,(left+right)*.5)[1]
  const rim=3.73*bell((r-.58)/.143)+.68*bell((r-.79)/.09)
  return [x,y-rim-.96+4*u**7,z,7,r,sin(a)]
 },true)
}

// A fleshy shoulder, tapered wrist and swept outer blade. Unlike the
// adjacent flank, the underside never samples the cut-out atlas margin.
const arm=[
 [658,819,139,413,42,3],[683,819,171,429,41,6],[709,834,201,453,34,8],
 [729,865,232,484,28,9],[750,896,264,511,23,8],[776,921,298,535,19,5],
 [805,941,332,563,15,3],[839,955,359,588,11,1],[877,963,376,608,7,-3],
 [910,964,385,624,4.3,-5],[938,959,388,630,2,-3],[949,950,389,632,.28,-.3]
]
// Canted flukes with a central V, a strongly bowed leading margin,
// a recessed trailing edge and softly rounded tips.
const tail=[
 [1848,2046,0,331,25,0],[1854,2074,18,331,24,1],[1869,2097,47,333,22,2],
 [1893,2105,90,335,19,3],[1920,2109,135,336,17,4],[1949,2113,175,337,16,6],
 [1980,2123,214,336,14,6],[2019,2138,251,331,12,6],[2062,2153,283,320,9,3],
 [2100,2159,302,310,7,2],[2131,2158,313,301,4,1],[2145,2155,317,298,2,.6],
 [2150,2151,318,297,.3,0]
]
function blades(add){
 for(const sign of [-1,1])for(const fluke of [false,true]){
  const profile=fluke?tail:arm
  add(fluke?54:42,26,(u,v)=>{
   const [leading,trailing,span,mid,r,twist]=section(profile,u)
   const c=cos(tau*v),s=sin(tau*v)
   const rough=fluke?2.6*sin(43*u+.66*sign)*bell((u-.529)/.27)*(1-c)**2*.25*sin(PI*u):0
   const x=mix(leading,trailing,.5-.5*c)+rough
   const camber=r*s*(1+.321*c+.061*cos(13*c+1.2*u)*bell((u-.48)/.24))
   const y=mid+camber-twist*c+2.57*sign*sin(PI*u)**2
   const z=sign*(span-(fluke?0:.24*camber))
   return [x,y,z,fluke?3:2,sign*u,s]
  })
 }
}

const stroke=`
 #ifdef COURSE_POSE
  float u=.5-p.x;
  float phase=t*.92+.54*sin(t*.53)+.7+swimMotion.x;
  float strength=.078*(.94+.06*cos(.47*t))*swimMotion.y;
  float trailing=max(0.,u-.22);
  float arg=phase-u*5.5;
  float sway=strength*trailing*trailing*sin(arg);
  float slope=strength*trailing*(2.*sin(arg)-5.5*trailing*cos(arg));
  p.y+=sway;
  p.x+=.14*trailing*slope*slope;
  norm.x+=norm.y*slope;
  if(B.x>2.5&&B.x<3.5){
   float hinge=.016*swimMotion.y*sin(arg-.8);
   p.y+=hinge*B.y*B.y;
   norm.z-=norm.y*13.5*B.y*hinge;
  }
  p.z+=.009*swimMotion.y*trailing*sin(.54*phase-4.*u);
 #endif
`

const coat=`
 vec2 pixel=U*vec2(2172.,724.);
 float x=pixel.x,y=pixel.y;
 vec2 q=L.xy+vec2(.23,.51)*L.z;
 float grain=fb(q*118.);
 float fine=n(q*638.);
 float mottled=n(27.*q);
 float wet=.126;
 float occlusion=1.;
 vec3 base=vec3(.228,.224,.22);
 float micro=.0025*(fine-.5)+.0031*(grain-.5);
 bool eye=B.x>4.5&&B.x<5.5;
 if(B.x<.5||B.x>5.5&&B.x<7.5){
  // The flank photograph includes the near paddle. Extend the shoulder
  // behind the sculpted limb without sampling the transparent cutout.
  vec2 flank=vec2(U.x,clamp(U.y,.214,.76));
  vec4 source=texture(pattern,flank);
  float joint=smoothstep(657.,712.,x)*(1.-smoothstep(944.,992.,x))*smoothstep(385.,435.,y);
  vec2 sampleXY=vec2(.469+.084*sin(x*.004),.412+.086*cos(y*.013)+L.z*.34);
  vec3 shoulder=texture(pattern,sampleXY).rgb;
  base=mix(shoulder,source.rgb,smoothstep(.55,.99,source.a)*(1.-joint));
  // Wrap a clean area of the portrait around the end of the melon.
  // Inset the crown and chin to keep both clear of the pale background.
  float sx=mix(105.+.34*abs(L.z)*2150.+.085*abs(y-269.),x,smoothstep(14.,152.,x));
  float yMin=150.+35.*(1.-smoothstep(80.,274.,sx))-21.*smoothstep(413.,565.,sx);
  float yMax=493.+61.*smoothstep(89.,438.,sx);
  float sy=clamp(y,yMin,yMax)+.088*abs(L.z)*2150.*(1.-smoothstep(66.,116.,x));
  vec2 headUV=vec2(sx*2.,(min(yMax,sy)-107.)*2.1)/vec2(1536.,1024.);
  vec3 cheek=texture(portrait,headUV).rgb*vec3(1.,1.027,1.077);
  float head=1.-smoothstep(565.,728.,x+23.*grain);
  base=mix(base,cheek,head);
  if(B.x<.5){
   occlusion*=1.-.37*B.z;
   float fold=x+25.*sin((y-228.)*.012)-.043*(y-359.);
   float neck=smoothstep(200.,354.,y)*(1.-smoothstep(474.,601.,y));
   float groove=exp(-abs(fold-609.)*.27)+exp(-abs(fold-643.)*.24)+exp(-abs(fold-681.)*.25);
   occlusion*=1.-.29*groove*neck;
   micro-=.0043*neck*groove;
   float belly=smoothstep(443.,560.,y+56.*(grain-.5))*smoothstep(474.,796.,x);
   vec3 silver=vec3(.477,.465,.438)*(.76+.26*mottled+.19*grain);
   base=mix(base,silver,.72*belly);
   // Short, branching creases recede from the outer canthus.
   vec2 eyePos=pixel-vec2(496.,360.);
   float dx=eyePos.x;
   float crease=abs(eyePos.y+5.-.17*dx+3.4*sin(.055*dx)+1.6*(grain-.5));
   float fork=abs(eyePos.y-7.-.24*dx+2.7*sin(.068*dx)-2.1*(grain-.5));
   float lines=(exp(-crease*.63)+.74*exp(-fork*.8))*smoothstep(12.,26.,dx)*(1.-smoothstep(46.,122.,dx));
   micro-=.0027*lines;
   base*=1.-.32*lines;
   float socket=length(eyePos/vec2(32.,21.));
   occlusion*=.65+.35*smoothstep(.43,1.36,socket);
   float root=length((pixel-vec2(732.,448.))/vec2(95.,56.));
   occlusion*=.63+.37*smoothstep(.67,1.35,root);
   // Faint pale rake marks continue over the front rather than ending
   // at the tangent where the source portrait becomes foreshortened.
   vec2 nose=vec2(L.z*2150.,y);
   float scar=abs(nose.y-267.+.51*nose.x+3.8*sin(nose.x*.053)+1.7*(grain-.5));
   float scrape=abs(nose.y-276.+.51*nose.x+3.1*sin(nose.x*.051)+2.4*(grain-.5));
   float frost=(.67*exp(-scar*.96)+.48*exp(-scrape*1.23))*
    (1.-smoothstep(36.,88.,abs(nose.x)))*(1.-smoothstep(22.,87.,x));
   base+=vec3(.34,.31,.283)*frost;
   micro-=.0038*frost;
  }else if(B.x<6.5){
   float shelf=smoothstep(.12,.57,B.y);
   vec3 lid=mix(vec3(.082,.076,.071),vec3(.265,.242,.221),shelf);
   base=mix(lid,base,smoothstep(.36,.89,B.y));
   occlusion=.62+.34*smoothstep(.03,.33,B.y);
   micro*=.41;
   wet=.074;
  }else{
   float slot=1.-smoothstep(.35,.59,B.y+.069*B.z);
   base=mix(base,vec3(.016,.021,.022),slot);
   wet=.176;
  }
  micro+=.0037*(dot(base,vec3(.3,.58,.12))-.26);
 }else if(B.x<3.5){
  float radius=abs(B.y);
  vec2 tile=vec2(.414+.141*radius,.431+.11*B.z+.027*sin(x*.036));
  vec3 plate=texture(pattern,tile).rgb;
  float underside=smoothstep(.02,.76,B.z);
  float tip=smoothstep(.61,.98,radius);
  float trailing=1.-smoothstep(.05,.32,abs(B.z));
  base=plate*vec3(.92,.952,1.)*(.87+.17*grain);
  base+=vec3(.058,.057,.052)*underside*(1.-tip);
  base*=1.-.26*tip-.086*trailing;
  if(B.x<2.5){
   float distal=smoothstep(.004,.37,radius);
   float ray=sin(1.9*x*.064+1.4*radius+grain);
   occlusion=.63+.37*distal;
   micro+=.0042*ray*distal*(1.-tip);
   base*=1.+.038*ray;
  }else{
   float lining=smoothstep(.057,.15,radius);
   float band=exp(-abs(B.z)*8.5);
   base=mix(vec3(.206,.211,.223),base,lining);
   base+=vec3(.035,.041,.048)*band;
  }
 }else if(B.x<4.5){
  float neck=smoothstep(.14,.61,B.y+.081*(grain-.5));
  float stria=.024*cos(32.*B.z+2.*grain+.92*B.y);
  base=mix(vec3(.25,.164,.111),vec3(.854,.773,.607),neck);
  base*=.823+.165*fine+stria+.057*B.z;
  occlusion=.63+.37*neck;
  micro=.0017*stria;
  wet=.083;
 }else if(eye){
  micro=0.;
 }else{
  float gum=smoothstep(.56,.93,B.y);
  float fold=.58+.37*sin(.219*x+6.*B.y+2.3*grain);
  base=mix(vec3(.038,.023,.028),vec3(.324,.173,.143),gum)*(.72+.21*grain+.19*fold);
  occlusion=(.35+.65*gum)*(1.-.72*smoothstep(269.,437.,x));
  micro=.0031*(grain-.5)+.0014*fold;
  wet=.027;
 }
 float footprint=length(fwidth(L));
 norm=microNormal(P,norm,micro*(1.-smoothstep(.001,.008,footprint)));
 top=sat(norm.y);
 facing=sat(dot(norm,sun));
 vec3 reflection=reflect(rd,norm);
 float rim=pow(sat(1.+dot(rd,norm)),3.);
 float sheen=pow(sat(dot(reflection,normalize(vec3(-.39,1.,-.18)))),27.);
 float sunward=caustic(P,1.68);
 float diffuse=.621+.365*top+.41*facing+sunward*(.094+.76*top);
 col=base*vec3(.883,.985,1.036)*diffuse*(.899+.192*grain+.035*(fine-.5))*occlusion;
 col+=vec3(.387,.637,.794)*wet*(1.32*rim+sheen+top*top)*(.39+.61*top);
 col+=vec3(.032,.043,.054)*sat(-norm.y);
 if(eye){
  float dist=length(B.yz);
  float iris=smoothstep(.41,.68,dist)*(1.-smoothstep(.79,1.,dist));
  col=vec3(.009,.016,.021)+vec3(.146,.081,.028)*iris*(.75+.4*grain);
  vec3 halfRay=normalize(sun-rd);
  float glint=pow(sat(dot(norm,halfRay)),111.);
  float skylight=pow(sat(reflection.y),6.);
  col+=vec3(.48,.69,.794)*(.88*glint+.26*skylight+.051*rim);
 }
 vec3 attenuate=exp(-vec3(.057,.041,.032)*max(0.,d-3.));
 col=mix(water(rd),bounceLight(col,norm,rd),attenuate)+rays(rd,d)*.41;
`

export function buildLivyatan({grid,material,skin,portrait}){
 const parts=[],grids=[],caps=[]
 let count=0
 function add(n,m,sample,close=false){
  const coords=[],tags=[]
  const g=grid(n,m,(u,v)=>{
   const [x,y,z,id,h,k,tx=x,ty=y]=sample(u,v)
   coords.push(tx/2172,ty/724)
   tags.push(id,h,k)
   return [(1085-x)/2150,(337-y)/2150,z/2150]
  })
  g.setAttribute('uv',new Float32BufferAttribute(coords,2))
  g.setAttribute('tint',new Float32BufferAttribute(tags,3))
  // Blade tips are rounded but need a thin end cap. Append all fans
  // after the regular grids so the shadow reducer recognises each part.
  const blade=tags[0]===2||tags[0]===3
  if(close||blade)for(let i=1;i<m-1;i++){
   const a=count+(n+1)*i,b=a+n+1
   if(close)caps.push(count,a,b)
   if(blade||tags[0]===4)caps.push(count+n,b+n,a+n)
  }
  if(tags[0]===0)for(let i=1;i<m;i++){
   const a=count+(n+1)*i
   caps.push(count,a,a+n+1)
  }
  parts.push(g);grids.push([n,m])
  count+=g.attributes.position.count
  return g
 }
 skull(add)
 mouth(add)
 details(add)
 blades(add)
 const geometry=finishSurface(mergeGeometries(parts),grids)
 geometry.setIndex([...geometry.index.array,...caps])
 geometry.userData.species='liv'
 geometry.computeBoundingBox()
 geometry.computeBoundingSphere()
 geometry.boundingSphere.radius+=.028
 const images={pattern:{value:skin},portrait:{value:portrait}}
 const mat=material(coat,stroke,{},images,'uniform sampler2D pattern,portrait;')
 return [geometry,mat]
}
