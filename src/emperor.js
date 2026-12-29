import {schoolMesh,refine} from './school-mesh.js'

// Pomacanthus imperator. The juvenile has a rounder, deeper disc with a
// proportionately larger orbit. Distances are fractions of total length.
// https://fishesofaustralia.net.au/Home/species/653
// https://www.kahaku.go.jp/research/db/zoology/Fishes_of_Andaman_Sea/contents/pomacanthidae/06.html
const {sin,cos,PI,exp,abs,sign,min,max}=Math
const eyeOf=young=>young?[.324,.053,.0315]:[.345,.055,.0226]
const lipHeight=-.054

// Body stations run from the small terminal mouth to the caudal peduncle.
// Each pair of heights bounds a vertical ellipse. The last number is the
// half thickness through the middle of the ellipse.
const adult=[
 [.491,-.041,-.064,.016],[.479,-.031,-.078,.027],[.463,-.019,-.09,.034],
 [.443,.001,-.104,.042],[.413,.048,-.125,.052],[.382,.095,-.143,.063],
 [.338,.135,-.166,.072],[.279,.18,-.19,.081],[.216,.211,-.214,.086],
 [.147,.235,-.234,.09],[.067,.246,-.244,.089],[-.006,.242,-.237,.084],
 [-.089,.219,-.208,.073],[-.166,.175,-.165,.061],[-.23,.11,-.103,.046],
 [-.276,.074,-.063,.029],[-.313,.064,-.055,.021],[-.339,.052,-.04,.012]
]
const juvenile=[
 [.491,-.042,-.064,.017],[.478,-.034,-.077,.028],[.461,-.017,-.092,.036],
 [.442,.011,-.108,.044],[.417,.069,-.143,.055],[.378,.123,-.166,.063],
 [.331,.168,-.19,.073],[.275,.205,-.216,.084],[.212,.237,-.241,.091],
 [.144,.259,-.264,.096],[.059,.271,-.274,.096],[-.026,.267,-.264,.088],
 [-.11,.229,-.222,.079],[-.177,.171,-.171,.06],[-.225,.119,-.118,.044],
 [-.267,.083,-.078,.031],[-.306,.067,-.057,.021],[-.328,.055,-.048,.012]
]
function sculpt(young){
 const [ex,ey,r]=eyeOf(young)
 return (x,y,z)=>{
  if(!z)return 0
  const radius=(x-ex)/r,height=((y-ey)-.148*(x-ex))/(r*.894)
  const orbit=exp(-.63*(radius*radius+height*height))
  const brow=exp(-.29*radius*radius-2.26*(height-1.1)**2)
  const cheek=exp(-((x-.307)**2/.0071+(y+.031)**2/.0074))
  const chin=exp(-((x-.383)**2/.0034+(y+.098)**2/.00092))
  const seam=exp(-((x-.202-1.21*y*y)**2/.00018+y*y/.013))
  const muscle=exp(-((x-.176-.38*y)**2/.00093+(y+.021)**2/.0026))
  const back=exp(-((y-.102+.63*x*x)**2/.005+x*x/.043))
  // Thin the dorsal and ventral ridges gradually into their membranes.
  // A circular cross-section would end in a hard, light-catching rim.
  const lip=min(1,max(0,(.255-x)/.117))*min(1,max(0,(abs(y)-.047)/.095))
  const taper=1-.937*lip*max(0,1-z/.055)**2
  return z*taper*(1-.086*orbit+.104*brow+.135*cheek+.087*chin-.081*seam+.127*muscle+.046*back)
 }
}

function head(m,skin,young){
 const [ex,ey,r]=eyeOf(young)
 const cornea=[[0,.507],[.38,.483],[.64,.409],[.84,.292],[.963,.163],
  [1.04,.136],[1.17,.194],[1.31,.119],[1.51,-.311]]
 for(const side of [-1,1]){
  m.disc(cornea.length-1,36,(i,u)=>{
   const [radius,lift]=cornea[i],a=u*2*PI
   const x=ex+r*radius*cos(a),y=ey+.894*r*radius*sin(a)+.148*(x-ex)
   return [x,y,side*(skin(x,y)+r*lift),7+.8*u,radius]
  })
  // Gill plate curled in at the trailing edge. The spine hugs the cheek,
  // emerging from below the lower corner of the cover.
  m.patch(31,10,(u,v)=>{
   const y=-.157+.292*u
   const x=.204+1.4*y*y+.084*v+.006*(1-v)**12
   const free=sin(PI*u)**.7*(1-v)**1.5
   const z=skin(x,y)+.016*free-.013*(1-v)**19-.003
   return [x,y,side*z,10+.8*v,free]
  })
  m.patch(13,10,(u,v)=>{
   const a=v*2*PI,thick=.015*(1-.993*u)**1.31
   const x=.241-u*(young?.074:.095),y=-.075-.073*u+.035*u*u
   const z=.059+.037*sin(1.98*u)+.002*u
   return [x,y+thick*cos(a),side*(z+thick*.42*sin(a)),6+.8*u,v]
  })
 }
 // One continuous strip across the midline. Keep the mouth crease and
 // the muscular ridge of each lip on the same patch during ventilation.
 m.patch(56,18,(u,v)=>{
  const h=2*u-1,c=h*h,q=2*v-1
  const x=.491-.057*c-.007*q**4
  const y=lipHeight-.026*sin(2.21*c)+q*(q<0?.016:.012)*(1-.77*c)
  const flesh=(.0018+.0054*sin(abs(q)*PI)-.004*q**6)*(1-c)
  const z=skin(x,y)*min(1,abs(h)*2.75)*(1-.138*c**6)+flesh*abs(h)
  return [x+(.005+flesh)*(1-c),y,sign(h)*z,8+.8*abs(h),v]
 })
}

// Root and outside edge of each fin are paired splines. Fine scalloping
// is in the web, registered to the same ray positions as the pigment.
const rays=[0,33,23,17,19,6]
function web(mesh,tag,rows,side=1){
 const count=rays[tag],steps=count*(tag===1?3:4),span=tag===5?6:9
 const guide=refine(rows,steps)
 mesh.patch(steps,span,(u,v,i)=>{
  const [x,y,z,b,c,w]=guide[i*(rows.length-1)]
  const rib=.5-.5*cos(2*PI*count*u)
  const spiny=tag===1&&u<.4
  const s=v-rib*(spiny?.069:.021)*v**6
  const bow=(tag===4?.018:.004)*sin(v*PI)*sin(u*PI)
  const flute=(.5-rib)*.0034*v*v
  return [x+s*(b-x),y+s*(c-y),side*(z+s*(w-z)+bow+flute),tag+.8*u,v]
 })
}
export function emperorMesh(young=false){
 const m=schoolMesh({distant:true})
 const skin=m.trunk(refine(young?juvenile:adult,3),[.495,lipHeight,0],
  [young?-.34:-.354,.007,0],36,sculpt(young))
 head(m,skin,young)
 // The continuous dorsal fringe ends in an elongated ray in the adult.
 const h=young?.036:0
 web(m,1,[
  [.252,.169+h,0,.228,.217+h,0],[.197,.182+h,0,.144,.257+h,.001],
  [.123,.194+h,0,.057,.281+h,.002],[.042,.207+h,0,-.041,.292+h,.003],
  [-.024,.196+h,0,-.142,.29+h,.002],[-.086,.181+h,0,-.221,.273+h,.001],
  [-.137,.144+h,0,-.293,.247+h,.005],[-.177,.126,0,young?-.344:-.421,young?.226:.235,.007],
  [-.217,.094,0,-.357,.184+h,.006],[-.245,.077,0,-.356,.132+h,.003],
  [-.274,.058,0,-.34,.092+.6*h,.001],[-.292,.044,0,-.311,.051,0]
 ])
 web(m,2,[
  [.049,-.203-h,0,.013,-.25-h,0],[-.034,-.202-h,0,-.07,-.269-h,.001],
  [-.088,-.16-h,0,-.164,-.264-h,.001],[-.148,-.134,0,-.242,-.24-h,.002],
  [-.209,-.087,0,-.318,-.195-h,.005],[-.244,-.069,0,-.353,-.145-h,.005],
  [-.269,-.049,0,-.341,-.095-h*.6,.002],[-.292,-.041,0,-.309,-.046,0]
 ])
 web(m,3,[
  [-.284,.049,0,-.423,.119,.002],[-.308,.037,0,-.473,.102,.005],
  [-.317,.019,0,-.494,.058,.003],[-.319,.006,0,-.501,.007,0],
  [-.318,-.016,0,-.493,-.055,-.002],[-.307,-.033,0,-.473,-.092,-.004],
  [-.285,-.048,0,-.427,-.109,-.002]
 ])
 for(const side of [-1,1]){
  web(m,4,[
   [.196,.009,.054,.036,.057,.138],[.187,.005,.074,-.016,.043,.149],
   [.177,-.008,.08,-.048,.012,.149],[.165,-.029,.079,-.041,-.031,.142],
   [.158,-.046,.068,-.001,-.057,.132],[.157,-.052,.054,.073,-.078,.111]
  ],side)
  web(m,5,[
   [.198,-.169-h,.03,.112,-.256-h,.056],[.179,-.181-h,.032,.015,-.312-h,.069],
   [.159,-.184-h,.031,.025,-.284-h,.058],[.132,-.199-h,.025,.045,-.253-h,.04],
   [.104,-.206-h,.018,.06,-.227-h,.02]
  ],side)
 }
 return m.finish()
}

// The pilot supplies accumulated phase. Bend the peduncle through a
// travelling wave, rotate cross sections by its local tangent and let the
// soft rays lag a little behind the bony front of each fin.
export function emperorStroke(young=false){
 return `
 float part=floor(U.x+.001),u=1.25*(U.x-part),v=U.y;
 float side=sign(L.z),power=clamp(stroke.y,.12,1.28);
 float phase=stroke.x*${young?'2.34':'1.54'};
 // Buccal intake leads the opening of the opercular slit. Pass both
 // pressures to the fragment stage to keep each crease on its rim.
 float pump=t*${young?'5.1':'3.7'}+.46*sin(.91*t)+.23*sin(1.72*t);
 float draw=smoothstep(.025,.96,.5+.5*sin(pump-.28*cos(pump)));
 float flush=smoothstep(.025,.96,.5+.5*sin(pump-2.16+.25*cos(pump)));
 float beat=t*${young?'9.4':'6.73'}+.43*sin(1.69*t)+.37*side;
 B=vec3(draw,flush,sin(beat-1.05));
 if(part==7.){
  // The orbit and corneal reflection stay put while the iris scans.
  // Short fixations are staggered between the two sides of the head.
  float scan=t*${young?'1.61':'1.09'}+.62*side+.54*sin(t*.71);
  float glance=smoothstep(-.21,.21,sin(scan));
  B.xy=vec2(.105*glance-.027+.048*stroke.z*side,
            .061*smoothstep(-.33,.33,cos(scan*.681))-.046);
 }
 if(part==10.||part==6.){
  float lift=flush*(part==6.?.72:v);
  p.z+=side*.0091*lift;
  p.x-=.0032*lift;
  p.y-=.0017*lift;
  norm.x-=.093*side*lift;
 }
 if(part==8.||part==0.){
  float jaw=smoothstep(.434,.494,L.x)*(1.-smoothstep(-.07,-.048,L.y));
  p.y-=.0056*jaw*draw;
  p.x+=.0036*draw*smoothstep(.454,.5,L.x);
  if(part==8.){
   float opening=draw*(1.-smoothstep(.38,.87,u));
   p.x-=.0013*opening*(1.-smoothstep(.015,.207,abs(2.*v-1.)));
   p.y+=.0024*opening*(2.*v-1.);
  }
 }
 if(part==4.){
  // Roll the fan around its insertion. The short trailing rays describe
  // shorter arcs than the outer ones, and the web lags the stiff spine.
  beat-=1.16*v+.48*u;
  float sweep=sin(beat-.27*cos(beat));
  float pad=smoothstep(.032,.836,v)*(1.-.56*smoothstep(.738,1.,u))*(1.-.31*power);
  float yaw=side*pad*(.141+.302*sweep+.077*side*stroke.z);
  float pitch=.213*pad*cos(beat);
  mat2 fan=mat2(cos(yaw),-sin(yaw),sin(yaw),cos(yaw));
  mat2 raise=mat2(cos(pitch),-sin(pitch),sin(pitch),cos(pitch));
  vec3 hinge=vec3(.17,-.025,.081*side);
  p-=hinge;
  p.xz=fan*p.xz;
  p.xy=raise*p.xy;
  p+=hinge;
  norm.xz=fan*norm.xz;
  norm.xy=raise*norm.xy;
 }
 if(part==1.||part==2.||part==5.){
  float pulse=phase+6.21*L.x-1.15*v;
  float edge=part==5.?1.:smoothstep(0.,.153,u)*(1.-smoothstep(.723,.947,u));
  p.z+=edge*v*v*(.009+.012*power)*sin(pulse+.33*part);
  p.y+=edge*v*v*(part==5.?.008:.003)*cos(pulse+(part==5.?side:.33*part));
 }
 float bend=max(0.,.177-p.x);
 float angle=phase-bend*6.13;
 float scaleZ=.018+.17*power;
 float arc=min(0.,p.x-.042);
 float waveZ=scaleZ*bend*bend*sin(angle)+stroke.z*arc*arc;
 float angleZ=scaleZ*bend*(2.*sin(angle)-6.13*bend*cos(angle))-2.*stroke.z*arc;
 p.x+=.61*waveZ*waveZ/max(.001,bend)+angleZ*p.z;
 p.z+=waveZ;
 norm.x+=angleZ*norm.z;
 `
}

// Use the resting coordinates on both the trunk and the fin membranes so
// the oblique stripes and concentric arcs continue across their seams.
const adultBands=`
 vec3 gold=mix(vec3(.827,.49,.076),vec3(.994,.887,.207),sat(.58+.68*wash.y+grain.x*.26));
 vec3 indigo=mix(vec3(.032,.102,.283),vec3(.175,.371,.674),
                  sat(.55+.67*wash.x+.14*sin(x*19.+y*24.)));
 // Oblique lines rise over the shoulder, flatten over the caudal
 // peduncle and flare out at the tips of the softer dorsal rays.
 float lane=(y+.326*x+.572*x*x-.275*x*y-.965*x*x*y)*32.7;
 lane+=.124*sin(13.*x+25.*y)+.105*sin(8.*x-33.*y)+.173*wash.x+.057*grain.y;
 float blur=clamp(.61*fwidth(lane),.052,.49);
 float band=abs(fract(lane+.5)-.5);
 float width=.175+.031*sin(16.*y+12.*x)+.077*wash.y+.042*grain.x;
 float goldInk=1.-smoothstep(width-blur,width+blur,band);
 goldInk=mix(goldInk,.37,smoothstep(.46,1.,fwidth(lane)));
 vec3 enamel=mix(indigo,vec3(.049,.368,.521),.362*smoothstep(.23,.49,band));
 skin=mix(enamel,gold,goldInk)+vec3(.031,.074,.064)*(1.-smoothstep(.03,.094,abs(width-band)));
 float rear=smoothstep(.247,.365,-x+.409*y+.02*wash.y);
 float lower=smoothstep(.194,.255,-y-.302*x+.547*x*x+.009*wash.x);
 skin=mix(skin,gold,rear*smoothstep(.038,.151,y));
 skin=mix(skin,mix(night,indigo,.167),lower);
 if(part==2.)skin=mix(skin,night,.94*smoothstep(.12,.67,v));
 vec3 tailGold=mix(vec3(.94,.53,.028),gold,.38);
 skin=mix(skin,tailGold,peduncle);
 if(part==3.)skin=mix(tailGold,gold,.72*v);
 if(part==5.)skin=mix(night,azure,.14+.41*smoothstep(.88,1.,v));
 // Pale jaw and greenish nape, separated by a black ribbon through
 // the eye. The dark saddle over the pectoral base has a blue keyline.
 float nape=smoothstep(.121,.191,x+.068*y+1.089*y*y+.036*wash.x);
 vec3 snout=mix(vec3(.672,.744,.761),vec3(.454,.616,.348),smoothstep(.041,.152,y));
 snout=mix(snout,vec3(.193,.377,.419),.66*smoothstep(.037,.152,-y));
 float chin=y+.104-.839*(x-.366);
 snout+=vec3(.073,.092,.096)*(1.-smoothstep(.003,.029,abs(chin)));
 snout+=vec3(.076,.095,.108)*wash.x+.023*grain.y;
 skin=mix(skin,snout,nape);
 float saddle=x-.172-.227*y-.821*y*y;
 float wedge=length(vec2(saddle,.389*(y+.021)))-.068+.002*grain.y+.008*wash.y;
 vec3 mask=mix(night,vec3(.07,.13,.139),sat(.18+wash.y*.31+1.51*y));
 skin=mix(skin,azure,.829*(1.-smoothstep(.007,.019,wedge)));
 skin=mix(skin,mask,1.-smoothstep(-.005,.004,wedge));
 float rail=x-.308-.707*y-.624*y*y-.009*sin(19.*y)+.003*grain.x+.008*wash.x;
 float cheek=abs(rail)-.046+.866*(y-.041)*(y-.041);
 skin=mix(skin,azure,.879*(1.-smoothstep(.005,.014,cheek)));
 skin=mix(skin,mask,1.-smoothstep(-.004,.003,cheek));
 if(part==4.){
  vec3 fin=mix(mask,vec3(.62,.572,.294),smoothstep(.12,.98,v));
  skin=mix(skin,fin,.68+.32*(1.-smoothstep(.19,.46,v)));
  skin=mix(skin,vec3(.137,.176,.158),.52*smoothstep(.81,1.,u));
 }
`
const juvenileBands=`
 vec2 delta=vec2(x+.154+.137*y-.641*y*y,y-.016-.071*x);
 delta+=.011*wash+.0027*grain;
 // The central white loop closes on the peduncle. Its neighbours
 // broaden upward and split into partial arcs on the soft fins.
 float radius=length(delta*vec2(1.,.771+.131*smoothstep(.13,.29,abs(y))));
 float shell=radius+.083*radius*radius+.499*delta.x*delta.y+.009*sin(28.*y+8.*x);
 float gap=smoothstep(.061,.204,-delta.x)*smoothstep(.119,.207,radius);
 float whiteDist=abs(fract((shell-.079)/.126+.5)-.5)*.126;
 float blueDist=abs(fract((shell-.079)/.126)-.5)*.126;
 float blur=clamp(pixel*.62,.0016,.022);
 float ice=1.-smoothstep(.006-blur,.009+blur,whiteDist+.0047*wash.x);
 float bolt=(1.-smoothstep(.003-blur,.008+blur,blueDist))*smoothstep(.019,.034,radius);
 vec3 electric=mix(vec3(.042,.181,.556),vec3(.132,.628,.98),.63+wash.y*.57);
 vec3 porcelain=vec3(.723,.861,.892)+.091*wash.y;
 skin=mix(night,vec3(.016,.054,.173),sat(.45+wash.x));
 skin=mix(skin,electric,.54*(1.-smoothstep(.009,.026,whiteDist)));
 skin=mix(skin,electric,bolt*(1.-.82*gap));
 skin=mix(skin,porcelain,ice*(1.-gap));
 float rear=smoothstep(.145,.211,-delta.x);
 float dashes=abs(fract((radius+.413*delta.y+.012*sin(86.*delta.y))/.044)-.5);
 skin=mix(skin,electric,rear*(1.-smoothstep(.052,.209,dashes))*detail);
 vec3 tailBlue=vec3(.068,.144,.284);
 skin=mix(skin,tailBlue,peduncle);
 if(part==3.){
  skin=mix(tailBlue,vec3(.274,.453,.604),.61*v);
  skin=mix(skin,electric,.67*(1.-smoothstep(.024,.053,abs(v-.361-.077*sin(u*6.28)))));
 }
 if(part==4.)skin=mix(skin,mix(night,vec3(.114,.193,.277),v),.96-.48*v);
 if(part==5.)skin=mix(night,electric,.23+.56*smoothstep(.81,.95,v));
 skin=mix(skin,night,.76*(1.-smoothstep(.95,1.53,orbit)));
`

export function emperorSkin(young=false){
 const [x,y,r]=eyeOf(young)
 return `
 const bool juvenile=${young?'true':'false'};
 float part=floor(U.x+.001),u=1.25*(U.x-part),v=U.y;
 float x=L.x,y=L.y;
 vec2 lens=(L.xy-vec2(${x},${y}))/${r};
 lens.y=(lens.y-.148*lens.x)/.894;
 float orbit=length(lens);
 float pixel=max(fwidth(x),fwidth(y));
 float detail=1.-smoothstep(.0018,.009,pixel);
 vec2 seed=vec2(.52,1.77)*smoothstep(-.057,.057,L.z);
 vec2 p=L.xy+vec2(.007*abs(L.z),.008*abs(L.z));
 vec2 wash=ns(16.*p+seed).xy-.5;
 vec2 grain=ns(101.*p+seed).xy-.5;
 vec3 salt=ns(563.*p+seed).rgb-.5;
 float peduncle=smoothstep(.288,.349,-x+.164*abs(y)+.019*wash.x)*(1.-smoothstep(.048,.089,abs(y)));
 vec3 night=vec3(.016,.025,.061);
 vec3 azure=vec3(.084,.515,.992);
 vec3 skin;
 ${young?juvenileBands:adultBands}
 float relief=0.,glassy=0.;
 if(part==0.||part==10.){
  // Stagger the scale pockets along the flank. Use a low relief on the
  // face and taper it away entirely where individual scales are subpixel.
  vec2 field=vec2(x-.52*y*y,y+.304*x*x)*vec2(86.,94.)+.235*wash+.047*grain;
  field.x+=.5*mod(floor(field.y),2.);
  vec2 cell=fract(field)-.5;
  vec3 scaleTone=ns(floor(field)+seed).rgb-.5;
  float crescent=cell.x+.248-1.014*cell.y*cell.y+.102*scaleTone.x;
  float inset=1.-smoothstep(.012,.153,abs(crescent));
  float shine=1.-smoothstep(.016,.231,abs(crescent-.146));
  float useScale=detail*(1.-.718*smoothstep(.126,.312,x))*smoothstep(.009,.053,abs(L.z));
  skin*=1.+useScale*(.237*scaleTone.y-.173*inset);
  skin+=useScale*(.119*shine+.063*scaleTone.z)*vec3(.582,.845,1.);
  relief=useScale*(.283*shine-.401*inset);
  float gill=x-.204-1.4*y*y+.0023*B.y;
  float arc=1.-smoothstep(.079,.146,abs(y+.012));
  skin*=1.-.628*arc*(1.-smoothstep(.001,.008+.007*B.y,abs(gill)));
  skin+=vec3(.078,.141,.161)*arc*(1.-smoothstep(.001,.011,abs(gill-.009-.003*B.y)));
  float contour=length(vec2(x-.311,(y+.027)*1.17));
  float bulge=(1.-smoothstep(.012,.098,contour))*smoothstep(-.117,.034,y);
  skin+=vec3(.037,.069,.079)*bulge;
  skin*=.49+.51*smoothstep(.86,2.12,orbit);
  float root=length(vec2(x-.16-.44*y,(y+.025)*.591));
  skin*=1.-.43*(1.-smoothstep(.021,.064,root));
  skin+=vec3(.064,.087,.096)*(1.-smoothstep(.004,.028,abs(root-.022)));
  // The fan casts a softer, shorter shadow as it pulls away from the flank.
  float folded=.5-.5*B.z;
  float shade=length(vec2((x-.078+.022*folded)*.57,y+.05-.115*x));
  skin*=1.-(.083+.163*folded)*(1.-smoothstep(.019,.091,shade));
 }else if(part==7.){
  vec2 gaze=lens-B.xy;
  float a=atan(gaze.y,gaze.x);
  float fleck=.094*cos(61.*a)+.11*sin(31.*a+6.*v)+.27*grain.x;
  vec3 iris=mix(vec3(.038,.061,.073),juvenile?vec3(.236,.423,.558):vec3(.616,.489,.211),
                sat(.348+fleck-.428*lens.y));
  vec3 pupil=vec3(.006,.013,.019)+vec3(.041,.061,.091)*smoothstep(.015,.57,lens.y);
  float disc=length(gaze*vec2(.962,1.032));
  vec3 glass=mix(pupil,iris,smoothstep(.548,.647,disc)*(1.-smoothstep(.721,.937,v)));
  glass+=vec3(.626,.803,.871)*(1.-smoothstep(.019,.174,length(lens-vec2(.208,.284))));
  float sheen=abs(length(lens-vec2(-.169,-.229))-.799);
  glass+=vec3(.144,.289,.384)*(1.-smoothstep(.019,.097,sheen))*smoothstep(.246,.763,lens.y);
  glassy=1.-smoothstep(.887,1.012,v+.158*smoothstep(.321,.86,lens.y));
  skin=mix(skin*(.67+.143*sin(31.*v)),glass,glassy);
 }else if(part==8.){
  float roll=abs(2.*v-1.);
  vec3 lip=juvenile?vec3(.179,.283,.477):vec3(.653,.626,.608);
  skin=mix(skin,lip,.68*(1.-smoothstep(.48,.93,roll)));
  skin*=.67+.318*sin(roll*3.14159)+.036*sin(146.*u);
  vec3 line=juvenile?night:vec3(.144,.126,.141);
  skin=mix(skin,line,(1.-smoothstep(.02+.052*B.x,.153+.201*B.x,roll))*(1.-smoothstep(.47,.914,u)));
 }else if(part==6.){
  vec3 tip=mix(vec3(.124,.244,.312),vec3(.218,.421,.527),.36+.22*sin(6.28*v));
  skin=mix(skin,tip,.724*smoothstep(.36,.919,u));
 }else{
  // Each visible rib splits toward the margin. Attenuate ribs as they
  // get narrower than a pixel to avoid flashing during a turn.
  float count=part==1.?33.:part==2.?23.:part==3.?17.:part==4.?19.:6.;
  float ray=u*count;
  float aa=clamp(.46*fwidth(ray),.008,.26);
  float fork=(.178+.024*wash.x)*smoothstep(.48,.91,v);
  float rib=abs(abs(fract(ray+.5)-.5)-fork);
  float web=(1.-smoothstep(.029-aa,.107+aa,rib))*(1.-smoothstep(.27,.78,fwidth(ray)));
  float fan=smoothstep(.317,.812,v);
  skin*=1.+fan*(-.128+.051*v+.196*web-.042*cos(6.283*ray)*detail);
  float joint=smoothstep(.18,.86,v)*(.5+.5*cos(118.*v+1.73*floor(ray+.5)));
  skin+=vec3(.106,.136,.148)*detail*web*fan*(1.16-.39*joint);
  relief=.198*detail*web*fan;
  if(part==1.||part==2.||part==5.){
   vec3 piping=juvenile&&part==1.?vec3(.886,.958,.972):azure;
   float border=part==5.?1.:1.-smoothstep(.808,.974,u);
   skin=mix(skin,night,.722*border*smoothstep(.827,.911,v));
   skin=mix(skin,piping,border*smoothstep(.91,.967,v));
  }
 }
 skin+=detail*salt*vec3(.085,.104,.099);
 vec3 dx=dFdx(P),dy=dFdy(P);
 vec3 rx=cross(dy,norm),ry=cross(norm,dx);
 float det=dot(dx,rx);
 vec3 slope=dFdx(relief)*rx+dFdy(relief)*ry;
 norm=normalize(norm-sign(det)*slope*min(1710.,${young?'.000088':'.000382'}/max(.000000001,abs(det))));
 vec3 wet=reflect(rd,norm);
 float spark=pow(sat(dot(wet,normalize(vec3(-.31,.92,.31)))),28.);
 float rim=pow(sat(1.+dot(rd,norm)),3.5);
 float skylight=smoothstep(.13,.85,wet.y);
 float beam=caustic(P,2.27);
 float flank=1.-smoothstep(.083,.256,abs(y-.047));
 float light=.437+.299*top+.309*facing+.186*beam+.112*flank;
 if(part>=1.&&part<=5.)light=mix(.637+.196*beam+.136*top,light,smoothstep(.31,.91,v));
 col=skin*light;
 col+=vec3(.573,.824,.992)*((.166+.334*glassy)*spark+.116*rim+.064*skylight+.027*detail*grain.x);
 col+=vec3(.071,.102,.127)*(1.-smoothstep(.008,.124,abs(y-.121)))*flank*(.79+.42*wash.x);
 // The two sides of the back meet a thin, backlit web. Use the same
 // scattered light on both surfaces at the join, then restore the ray
 // reflections on the rim and the flank's broad highlights below it.
 float seam=0.;
 if(part==0.)seam=(1.-smoothstep(.011,.055,abs(L.z)))*(1.-smoothstep(.184,.258,x))
                 *smoothstep(.024,.078,abs(y));
 if(part==1.||part==2.)seam=1.-smoothstep(.428,.902,v);
 vec3 scattered=skin*(.491+.314*smoothstep(-.107,.177,y)+.184*beam)+vec3(.023,.035,.042);
 col=mix(col,scattered,seam);
 col=mist(mix(col,bounceLight(col,norm,rd),.296),rd,max(0.,d-1.39));
 // The shared moonlight pass must not outline an internal fin attachment.
 // Only leave a grazing highlight along the exposed rim of the web.
 float covered=part==0.?max(seam,smoothstep(.238,.317,-x)):
               part==3.?1.-smoothstep(.16,.58,v):seam;
 norm=normalize(mix(norm,-rd,covered));
 `
}
