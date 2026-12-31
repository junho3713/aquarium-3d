import {section} from './anatomy.js'
import {body,channel,crease,eye,eyeLight,shade} from './east-sculpt.js'
import {mealPeriod} from './pond-motion.js'

const {sin,cos,PI}=Math
const pearl=[.981,.944,.848],apricot=[.96,.472,.103]
// X, spine height, back, half breadth, belly. End in an *open* ring
// so the lips and pharynx can share the entire boundary with the snout.
const carp=[
 [-.333,.011,.006,.001,.006],[-.315,.011,.033,.012,.032],[-.294,.009,.039,.018,.037],[-.259,.008,.044,.027,.042],
 [-.192,.009,.057,.042,.058],[-.105,.011,.078,.061,.079],[.008,.012,.099,.083,.107],
 [.108,.012,.112,.096,.126],[.19,.012,.113,.099,.121],[.259,.01,.098,.093,.106],
 [.316,.007,.081,.085,.087],[.362,.003,.065,.075,.074],[.407,-.005,.048,.063,.057],
 [.442,-.017,.036,.051,.041],[.461,-.026,.026,.041,.03],[.473,-.029,.019,.029,.019]
]
const fantail=[
 [-.17,.022,.003,.002,.003],[-.147,.024,.037,.031,.042],[-.098,.033,.066,.053,.089],
 [-.048,.028,.103,.082,.132],[.017,.018,.141,.109,.163],[.108,.012,.17,.135,.19],
 [.182,.014,.169,.14,.191],[.247,.012,.15,.131,.169],[.295,.01,.126,.117,.134],
 [.337,.011,.105,.102,.113],[.384,.016,.079,.084,.088],[.414,.022,.051,.066,.061],
 [.434,.025,.032,.045,.036],[.445,.026,.019,.03,.019]
]

// Each ray springs from inside the body. The surface bows between the
// bones, with a shallow scallop only at the unsupported trailing edge.
// Tint carries the root-to-tip weight and spread through the instanced draw.
function fin(k,part,root,edge,rays,side=0,camber=.007,fold=0){
 // One ridge and one valley per ray. The fragment shader filters the
 // fine lines on distant fins from the same continuous ray coordinate.
 const n=2*rays,m=part===2?10:7
 const raysAt=Array.from({length:n+1},(_,i)=>[section(root,i/n),section(edge,i/n)])
 const g=k.grid(n,m,(u,v)=>{
  const [[x,y,z=0],[a,b,d=0]]=raysAt[Math.round(n*u)]
  const arch=sin(PI*u)*sin(PI*v)
  const rib=cos(2*PI*u*rays)
  const flutter=v*v*sin(PI*u)*sin(3*PI*u+v)
  const w=v-.0035*v**4*(1-rib)*sin(PI*u)
  const sweep=part===2&&!side?-.014*cos(PI*u)*sin(PI*v):0
  return [x+w*(a-x),y+w*(b-y)+arch*fold+.002*flutter+sweep,
    (side||1)*(z+w*(d-z)+camber*arch+.00039*rib*v+.0027*flutter)]
 })
 k.add(g,(x,y,z,i)=>[Math.floor(i/(n+1))/m,i%(n+1)/n,.5+.5*side],part,
  (x,y,z,i)=>rays*(i%(n+1))/n)
}

function fins(k,koi){
 if(koi){
  fin(k,2,[[-.279,.038],[-.308,.011],[-.281,-.022]],
   [[-.429,.117],[-.48,.134],[-.493,.13],[-.483,.106],[-.441,.057],[-.416,.019],
    [-.418,-.004],[-.454,-.049],[-.495,-.104],[-.49,-.114],[-.462,-.109],[-.42,-.094]],19,0,.004)
  fin(k,1,[[.132,.108],[.01,.104],[-.109,.081],[-.213,.051]],
   [[.102,.192],[.086,.196],[.055,.186],[-.033,.15],[-.136,.114],[-.21,.095],[-.242,.075],[-.246,.064]],21)
  fin(k,3,[[-.107,-.056],[-.178,-.048]],[[-.177,-.129],[-.203,-.132],[-.233,-.111],[-.244,-.078]],8)
 }else{
  // High, rounded dorsal and the short lower rays under the tail joint.
  fin(k,1,[[.191,.163],[.087,.168],[-.011,.126],[-.101,.079]],
   [[.113,.284],[.091,.287],[.04,.272],[-.042,.223],[-.12,.163],[-.151,.116],[-.149,.093]],17)
  fin(k,3,[[-.027,-.105],[-.104,-.047]],[[-.148,-.181],[-.179,-.186],[-.199,-.168],[-.198,-.121]],7)
 }
 for(const s of [-1,1]){
  if(koi){
   // Fan the leading rays outwards and trail the softer ones along
   // the flank. A vertical fan collapses to a line over the pond.
   fin(k,4,[[.242,-.025,.078],[.233,-.044,.072],[.214,-.058,.062]],
    [[.176,-.036,.201],[.151,-.041,.211],[.12,-.054,.206],[.092,-.071,.19],
     [.076,-.089,.166],[.078,-.106,.136],[.104,-.116,.112],[.133,-.119,.092]],14,s,.008,-.008)
   fin(k,3,[[.026,-.078,.029],[-.025,-.075,.02]],
    [[-.074,-.151,.081],[-.105,-.154,.076],[-.127,-.143,.063],[-.128,-.116,.048]],8,s,.006)
  }else{
   // Each lobe has its own root under the peduncle and a long S-shaped
   // fold. The two sheets fan apart even in the overhead view.
   fin(k,2,[[-.124,.058,.009],[-.144,.033,.014],[-.135,-.007,.009]],
    [[-.461,.182,.086],[-.504,.184,.102],[-.522,.163,.123],[-.495,.127,.146],
     [-.444,.091,.16],[-.411,.054,.169],[-.418,.018,.176],[-.472,-.039,.175],
     [-.528,-.108,.161],[-.553,-.17,.143],[-.541,-.199,.127],
     [-.482,-.204,.115],[-.396,-.188,.1],[-.307,-.15,.078]],20,s,.033,.039)
   fin(k,4,[[.25,-.021,.108],[.229,-.067,.092]],
    [[.082,-.098,.2],[.062,-.133,.209],[.087,-.166,.194],[.146,-.192,.161],[.176,-.172,.131]],12,s,.017,-.012)
   fin(k,3,[[.111,-.128,.043],[.063,-.12,.038]],
    [[-.028,-.214,.102],[-.066,-.219,.097],[-.087,-.203,.072],[-.091,-.154,.049]],8,s)
  }
 }
}

// A soft, rolled lip with a recessed dark lining. The external seam has
// zero weight, the mouth opens inside it and both eyes stay fixed.
function mouth(k,profile,koi){
 const [x,y,h,w]=profile.at(-1)
 const rings=[
  [0,h,w,0,[.812,.664,.484]],[.006,.02,.03,.13,[.919,.711,.494]],
  [.013,.017,.028,.26,[.967,.815,.653]],[.017,.012,.025,.52,[.963,.771,.607]],
  [.016,.0064,.022,.85,[.663,.368,.247]],[.012,.0029,.02,1,[.273,.129,.099]],
  [.003,.003,.019,.89,[.158,.065,.043]],[-.014,.002,.011,.44,[.082,.042,.032]],
  [-.022,.0002,.0002,0,[.051,.031,.022]]
 ]
 const n=rings.length-1
 const lip=k.surface(n,36,(u,a)=>{
  const [dx,ry,rz]=rings[Math.round(u*n)],s=sin(a),c=cos(a)
  const depth=dx*(dx<0?1:koi?.87:.64)
  return k.V(x+depth*(1-.72*c*c+.12*s),y+s*ry+.001*c*c*Math.min(1,u*3),rz*c)
 },(x,y,z,i)=>{
  const tone=rings[i%(n+1)][4]
  return koi?tone:[tone[0],tone[1]*.78,tone[2]*.57]
 },9)
 channel(lip,i=>rings[i%(n+1)][3])
}

function shape(k,koi){
 const color=koi?pearl:apricot,profile=koi?carp:fantail
 const side=body(k,profile,color,0,4,36)
 mouth(k,profile,koi)
 fins(k,koi)
 for(const s of [-1,1]){
  eye(k,s,koi?.381:.356,koi?.007:.037,side,koi?.0149:.022,shade(color,.93),
   koi?[.713,.536,.248]:[.882,.593,.181],.945)
  const cover=koi?[[.321,.072,.02],[.282,.04,.68],[.265,.003,1],[.274,-.042,.77],[.311,-.077,.04]]:
   [[.318,.087,.03],[.278,.047,.52],[.265,.006,1],[.286,-.065,.71],[.342,-.088,.03]]
  crease(k,s,side,cover,.00165,shade(color,.48),6)
  crease(k,s,side,cover.map(([x,y,w])=>[x+.0037,y,w]),.00233,color,7)
  // Lip corners follow the cheek and disappear beneath the upper roll.
  const corner=koi?[[.443,-.037,.03],[.455,-.034,.45],[.466,-.03,.83],[.474,-.028,.9]]:
   [[.429,.02,.04],[.438,.022,.47],[.443,.025,.81],[.446,.027,.94]]
  crease(k,s,side,corner,.00157,[.576,.315,.149],10)
  if(koi){
   // Two pairs of oral barbels. Their bases are buried in the lip fold.
   k.line([[.445,-.037,s*.042,.87],[.44,-.049,s*.051],[.416,-.073,s*.059,.76],
    [.389,-.084,s*.063,.39],[.368,-.082,s*.064,.045]],.0035,[.837,.662,.41],8,7,3)
   k.line([[.465,-.025,s*.034,.78],[.464,-.034,s*.04],[.454,-.05,s*.046,.56],
    [.437,-.059,s*.047,.06]],.00278,[.905,.738,.493],8,7,3)
  }
 }
}

// Use a shared projection across the back and cheeks. Three displaced
// saddles make broad pigment islands, while the signed Z offset lets the
// pattern continue down each flank differently. All positions are at rest.
const carpPattern=`
 vec3 white=vec3(1.05,.992,.906);
 vec3 vermilion=mix(vec3(1.096,.188,.033),vec3(1.11,.337,.075),.5+.5*sin(region));
 vec3 ink=vec3(.069,.078,.093)+.064*mottling;
 vec2 q=L.xy+L.z*vec2(.357,.591);
 float wash=fb(9.42*q+region)-.5;
 float fringe=.21*wash+.147*(mottling-.5)+.079*(tone-.57)*flank;
 vec3 skew=sin(region+vec3(.51,2.24,4.67));
 float head=length((L-vec3(.33+.026*skew.x,.046,.03*skew.y))*vec3(10.53,9.61,9.82));
 float shoulder=length((L-vec3(.126+.024*skew.z,.067,.054*skew.x))*vec3(8.22,7.78,7.21));
 float saddle=length((L-vec3(-.125+.029*skew.y,.061,.042*skew.z))*vec3(9.04,10.37,8.84));
 float islands=min(head,min(shoulder,saddle))+.27*skew.y*L.z;
 float red=1.-smoothstep(.932,1.012,islands-1.52*fringe);
 float soot=fb(14.*q+.8*L.x+region+71.)+.112*(mottling-.5);
 float black=smoothstep(.563,.619,soot+.051*skew.z);
 if(individual==3.){
  // A single red crown. Keep the eye and the bridge of the nose white.
  float spot=length((L-vec3(.334,.076,.002))*vec3(12.37,17.2,16.34));
  red=1.-smoothstep(.89,1.02,spot-.39*fringe);
 }else if(gold){
  vermilion=vec3(1.152,.731,.092);
  if(individual==2.)red=.92+.047*mottling;
 }else if(individual==4.){
  // White shoulders with smaller islands of ink below the red cap.
  red=1.-smoothstep(.826,.931,islands-1.31*fringe);
  black=smoothstep(.606,.677,soot+.067*crest)*(1.-smoothstep(.222,.279,L.x));
 }else if(individual==9.){
  red=1.-smoothstep(.28,.405,wash+.39*L.x);
  black=max(black,1.-red);
 }else if(individual==6.){
  red=1.-smoothstep(1.049,1.131,min(head,shoulder)-1.32*fringe);
 }else if(individual==8.)red=0.;
 if(!tricolor)black=0.;
 if(individual==5.)black*=1.-smoothstep(.201,.27,L.x);
 float belly=smoothstep(-.77,-.19,crest+.081*wash);
 float nose=1.-smoothstep(.397,.467,L.x+.026*wash);
 col=mix(white,vermilion,red*belly*nose);
 col=mix(col,ink,black*smoothstep(-.78,-.24,crest+.12*wash)*nose);
 // A short band of unmarked scales fades into the caudal rays.
 float root=1.-smoothstep(-.335,-.259,L.x+.009*wash);
 col=mix(col,gold?vec3(.978,.758,.332):vec3(.914,.839,.737),.86*root);
`

const fantailPattern=`
 vec3 tangerine=mix(vec3(1.054,.232,.026),vec3(1.162,.627,.067),.51+.376*cos(region)+.19*(mottling-.5));
 float splashColor=fb(L.xy*7.6+L.z*vec2(4.53,3.76)+region)+.099*(mottling-.5);
 vec3 cream=vec3(1.045,.927,.81);
 col=tangerine;
 if(pied)col=mix(tangerine,cream,smoothstep(.432,.503,splashColor));
 if(individual==3.||individual==8.){
  float cap=length((L-vec3(.336,.091,.012))*vec3(8.86,10.2,9.32));
  col=mix(vec3(1.122,.229,.045),cream,smoothstep(.89,1.05,cap-.54*(splashColor-.5)));
 }
 if(individual==4.||individual==7.){
  // Turn the mottling around the cheek before the snout curves away.
  float cheek=smoothstep(.272,.391,L.x);
  float wash=mix(splashColor,fb(9.3*L.yz+region+.92*L.x),cheek);
  float soot=smoothstep(.522,.626,wash+mix(.125*crest,.047,cheek)+.106*(dust-.5));
  col=mix(col,vec3(.136,.098,.079),soot);
 }
 col=mix(col,vec3(1.08,.838,.552),.75*smoothstep(.22,.93,-crest));
`

function pigment(koi){
 return `
 float region=individual*3.754;
 ${koi?`
 bool gold=individual==2.||individual==7.;
 bool tricolor=individual==0.||individual==4.||individual==5.||individual>=8.;
 `:`bool pied=individual==2.||individual==5.||individual==7.;`}
 if(part==0.||part==6.||part==7.||part==9.||part==21.){
  float crest=part==0.?U.y:clamp(L.y*${koi?'10.9':'7.4'},-1.,1.);
  float flank=part==0.?1.-smoothstep(.207,.267,L.x+.013*mottling-.18*L.y):0.;
  ${koi?carpPattern:fantailPattern}
  // Keep the coarse scales off the forehead. A faint lateral line runs
  // under the shoulder and follows the taper to the caudal peduncle.
  col*=.968+.084*(mottling-.5)+.059*(dust-.5)-.047*smoothstep(.34,1.,crest);
  col*=1.+flank*(tone-${koi?'.604':'.508'})*${koi?'.492':'.618'};
  col+=flank*vec3(.071,.098,.116)*smoothstep(.704,.925,tone);
  float lateral=crest-.035+.076*cos(9.5*L.x);
  float sideLine=abs(lateral);
  col*=1.-.085*flank*(1.-smoothstep(.008,.049,sideLine))*detail;
  if(part==0.){
   // Scales overlap toward the tail. Stagger alternate rows and let
   // the silver edges fade before individual arcs become subpixel.
   vec2 scalesAt=vec2(-L.x+.093*L.y,lateral)*${koi?'vec2(36.8,5.07)':'vec2(32.2,5.61)'};
   scalesAt+=vec2(.081,.076)*(mottling-.5);
   float footprint=length(fwidth(scalesAt));
   float row=floor(scalesAt.y+.5);
   float arc=scalesAt.y-row;
   float lip=fract(scalesAt.x+.5*row+1.43*arc*arc)-.5;
   float relief=flank*detail*(1.-smoothstep(.13,.49,footprint))*(1.-smoothstep(.67,.96,abs(crest)));
   float seam=1.-smoothstep(.011,.092+.22*footprint,abs(lip));
   float rim=1.-smoothstep(.013,.126+.26*footprint,abs(lip+.105));
   col*=1.-relief*(.137*seam+.041*lip);
   col+=vec3(.127,.141,.139)*rim*relief*(.26+.83*top+.44*tone);
   // Paired nasal openings sit forward of the orbit, above the lips.
   vec2 pore=(L.xy-${koi?'vec2(.425,.008)':'vec2(.402,.048)'})*${koi?'201.':'159.'};
   float pit=length(vec2(.91*pore.x-.25*pore.y,1.16*pore.y));
   float skin=1.-smoothstep(.34,1.29,fwidth(pit));
   col*=1.-.73*skin*(1.-smoothstep(.16,.91,pit));
   col+=vec3(.157,.119,.07)*skin*(1.-smoothstep(.11,.6,abs(pit-1.01)))*sat(pore.y+.43);
  }
  float fold=abs(L.x-.266-.054*crest*crest);
  col*=1.-.17*exp(-88.*fold);
  if(part==6.)col*=.628;
  if(part==7.)col*=1.035;
  if(part==21.)col=mix(B,col,smoothstep(.866,1.36,U.y));
  wet=.397+.14*flank;
  if(part==9.){
   // Keep the lip the colour of the adjoining cheek, gradually revealing
   // the warmer lining as the mouth opens.
   col=mix(col,B,.142+.858*(1.-smoothstep(.41,.932,B.r)));
   wet=.153;
  }
 }else if(part>=1.&&part<=4.){
  // Ray relief softens as the membrane thins. Blend a little of the
  // pond's green into the web without transparent sorting per instance.
  float tip=B.x,across=B.y;
  float fade=1.-smoothstep(.17,.72,fwidth(U.y));
  float ray=pow(.5+.5*cos(6.283*U.y),5.)*fade;
  float fringe=smoothstep(.78,1.,tip);
  float leading=1.-smoothstep(0.,.106,across);
  ${koi?`
  vec3 bone=gold?vec3(1.03,.756,.298):vec3(.987,.895,.724);
  float fanMark=tricolor&&part==4.?1.-smoothstep(.21,.59,tip+.16*(mottling-.5)):0.;
  if(individual==9.)bone=mix(bone,vec3(1.02,.433,.184),1.-smoothstep(.11,.66,tip));
  col=mix(bone,vec3(.551,.689,.638),.39+.238*tip-.274*leading);
  col=mix(col,vec3(.119,.111,.119),.81*fanMark);
  `:`
  vec3 amber=mix(vec3(1.102,.284,.043),vec3(1.137,.612,.081),.51+.38*cos(region));
  vec3 silk=mix(vec3(.826,.852,.713),vec3(1.068,.934,.721),.42+.37*across);
  float tailWash=smoothstep(.37,1.,tip+.16*(mottling-.5)+.151*sin(7.36*across+region));
  if(pied||individual==3.||individual==8.)tailWash=.55+.45*tailWash;
  if(individual==4.)silk=vec3(.203,.147,.115);
  col=mix(amber,silk,tailWash);
  `}
  col*=.873+.132*mottling+.066*dust+.126*leading;
  float fork=pow(.5+.5*cos(12.566*U.y),4.)*smoothstep(.33,.88,tip)*(1.-smoothstep(.08,.36,fwidth(U.y)));
  col+=vec3(.183,.168,.141)*(ray*(.88-.54*fringe)+.44*fork)+.052*fringe;
  wet=.194+.069*ray;
 }
 ${eyeLight}
 if(part==21.){
  vec2 iris=(L.xy-${koi?'vec2(.381,.007)':'vec2(.356,.037)'})/${koi?'.0149':'.022'};
  float glimmer=length(iris-vec2(.197,.247));
  float feather=min(.53,fwidth(glimmer));
  col+=vec3(.733,.828,.871)*(1.-smoothstep(.026,.119+feather,glimmer))*(1.-1.8*feather);
 }
 `
}

// Fin drive already follows the actual path velocity, including rests.
// Phase runs on the same stable clock as the feeding animation, so a
// change in speed never resets a tail beat or causes an abrupt kick.
function motion(koi){
 return `
 float drive=finDrive[int(individual)];
 float breath=sin(4.31*age+.31*sin(1.59*age));
 float pace=.5+.5*sin(.91*age+.72*sin(1.27*age+individual));
 ${koi?`
 float meal=mod(brookTime,${mealPeriod}.);
 float gather=smoothstep(2.47,4.49,meal)-smoothstep(10.11,13.1,meal);
 pace*=1.-.86*gather;
 float gulp=biteDrive[int(individual)];
 `:`float gulp=.09*(1.+breath);`}
 float flex=drive*(.5+.5*pace);
 float side=sign(L.z);
 // A different shoulder and cheek profile per individual, preserving
 // the roots of the fins, gill cover, barbels and eye placement.
 float build=sin(2.38*individual+.72);
 float shoulder=1.-smoothstep(.054,.332,abs(p.x-.11));
 p.y*=1.+.076*build*shoulder;
 p.z*=1.+.102*build*shoulder;
 p.z*=1.+(.018*breath+.022*gulp)*exp(-pow(abs(25.*(p.x-.269)),2.));
 if(part==9.){
  float gape=(.5+.5*breath)*.0028+gulp*.012;
  p.x+=U.y*gape*.85;
  p.y+=U.y*gape*(clamp((p.y${koi?'+.029':'-.026'})*208.,-1.,1.)-.45);
  p.z*=1.-U.y*.11*gulp;
 }
 if(part==8.){
  float endWeight=1.-smoothstep(-.087,-.043,p.y);
  p.y+=endWeight*(.006*breath-.004*gulp);
  p.z+=side*endWeight*.008*sin(4.24*age+side);
 }
 if(part==4.){
  // Sweep, cup and recover on offset beats. The inner rays stay buried.
  float beat=${koi?'4.72':'6.19'}*age+.57*side+.61*sin(.76*age+individual)-1.28*B.x;
  float sweep=sin(beat)*(.269-.083*drive)*B.x;
  float tilt=side*sweep;
  mat2 flap=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt));
  vec2 anchor=vec2(${koi?'-.036,side*.074':'-.044,side*.092'});
  p.yz=anchor+flap*(p.yz-anchor);
  norm.yz=flap*norm.yz;
  p.z+=side*.026*B.x*cos(beat+.75*B.y);
  p.x+=.019*B.x*sin(beat+.42);
 }
 if(part==3.)p.z+=side*.009*B.x*sin(4.84*age+side-1.61*B.x);
 if(part==1.)p.z+=.009*B.x*sin(3.44*age+6.75*L.x);
 if(part==2.){
  float tip=B.x*B.x;
  float wave=age*${koi?'4.46':'5.77'}+6.42*L.x+4.57*L.y;
  ${koi?`
  p.z+=.012*tip*sin(wave-.9)*(.31+drive);
  // The two lobes twist slightly out of phase as the tail recovers.
  p.z+=.019*tip*(2.*B.y-1.)*cos(wave-.42);
  p.y+=.005*tip*cos(wave+.45);
  `:`
  float delay=1.47*B.x+side*.37;
  p.z+=tip*(.022+.028*drive)*sin(wave-delay);
  p.y+=tip*(.016+.019*drive)*cos(wave-delay+5.13*L.y);
  p.x+=tip*.015*sin(wave+.68*side);
  `}
 }
 // Carry the cross sections around the tangent of the spine, preserving
 // body volume in a turn. The wave travels towards negative X.
 float run=max(.0,.169-L.x);
 float beat=age*${koi?'4.46':'5.77'}-.68*cos(.91*age)-7.34*run;
 float gain=${koi?'.302':'.297'}*flex;
 float slip=gain*run*run*sin(beat);
 float slope=gain*run*(7.34*run*cos(beat)-2.*sin(beat));
 float cs=inversesqrt(1.+slope*slope),sn=cs*slope;
 mat2 bank=mat2(cs,sn,-sn,cs);
 p.x-=sn*p.z;
 p.z=cs*p.z+slip;
 norm.xz=bank*norm.xz;
 `
}

export function pondFish(id){
 const koi=id==='koi'
 return {shape:k=>shape(k,koi),skin:pigment(koi),motion:motion(koi)}
}
