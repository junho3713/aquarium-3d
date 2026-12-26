import {eye,eyeLight,crease,ink,shade} from './east-sculpt.js'
import {trunk,paddle,bell,ramp} from './east-form.js'
const {sin,cos,sqrt,abs,PI}=Math
const hide=[.494,.323,.256],feet=[.317,.205,.167],muzzle=[.565,.375,.286]

// The lower outlines sit on the shelf at -.138. The high back and
// smaller cranium meet at the heavy, folded neck behind the zygoma.
const haul=[
 [-.466,-.059,.002,.002,.002],[-.445,-.054,.061,.072,.068],
 [-.386,-.03,.118,.128,.111],[-.29,-.008,.165,.162,.139],
 [-.193,.008,.199,.19,.158],[-.101,.007,.213,.201,.159],
 [-.015,.003,.214,.204,.154],[.059,.011,.198,.194,.163],
 [.112,.037,.19,.187,.186],[.163,.069,.177,.18,.208],
 [.203,.117,.162,.169,.223],[.239,.172,.145,.154,.222],
 [.258,.214,.125,.139,.201],[.28,.25,.114,.128,.174],
 [.305,.274,.105,.124,.142],[.337,.283,.102,.122,.124],
 [.37,.279,.093,.12,.11],[.396,.27,.083,.112,.098],
 [.419,.258,.073,.107,.089],[.449,.246,.053,.097,.079],
 [.47,.238,.034,.071,.066],[.48,.233,.001,.001,.001]
]

function blubber(x,y,h,w){
 const skin=x+.388*y+.016*sin(12*y+8*x)+.014*h*h
 const roll=(.007*sin(89*skin)+.0024*sin(148*skin+12*h))*bell((x-.11)/.173)
 const fold=.011*bell((x+.289*y-.326)/.017)*bell((y-.176)/.114)
 const crease=.006*bell((x+.53*y-.223)/.012)*bell((y-.129)/.11)
 const orbit=.012*bell((x-.379)/.025)*bell((y-.309)/.019)
 const brow=.006*bell((x-.364)/.034)*bell((y-.328)/.009)
 const cheek=.007*bell((x-.381)/.038)*bell((y-.27)/.026)
 return (w+roll-fold-crease-orbit+brow+cheek)*(1+.32*h*h*ramp((.259-x)*9))
}

// One broad saddle-shaped upper lip spans the two whisker pads.
// Evaluate it again for every follicle so the roots follow the skin.
function pad(z,y){
 const zz=abs(z)
 const ridge=.014*bell((zz-.067)/.036)-.012*bell(z/.012)
 const edge=sqrt(Math.max(0,1-(zz/.137)**2))
 return .424+edge*(.092+ridge+.007*y)
}
function snout(k){
 k.surface(50,40,(u,a)=>{
  const z=.137*(2*u-1),edge=sqrt(Math.max(0,1-(z/.137)**2))
  const y=sin(a),width=pad(z,y)-.424
  return k.V(.424+cos(a)*width,.229-.011*bell(z/.017)+edge*y*(y>0?.068:.074),z)
 },muzzle,1)
 k.sweep([[.385,.287,0,.034,.054],[.429,.291,0,.039,.081],
  [.468,.286,0,.034,.075],[.495,.28,0,.026,.065],
  [.511,.278,0,.014,.043],[.517,.277,0,.001,.018]],
  shade(hide,.87),1,36,6)
 for(const s of [-1,1]){
  k.sweep([[.49,.303,s*.032,.0003],[.502,.297,s*.027,.0045,.007],
   [.514,.284,s*.018,.006,.008],[.518,.274,s*.013,.002],
   [.518,.27,s*.012,.0003]],ink,7,12,3)
  k.line([[.493,.302,s*.033,.11],[.505,.294,s*.035,1],
   [.514,.286,s*.028,.79],[.518,.274,s*.017,.19]],.0031,hide,1,7,3)
  for(let i=0;i<188;i++){
   const z=.003+.128*((i*.61803399+.051*s+1)%1)
   const r=sqrt(Math.max(0,1-(z/.137)**2))
   const h=-.89+1.61*(i+.5)/188
   const root=.424+(pad(z,h)-.424)*sqrt(1-h*h)
   const y=.229-.011*bell(z/.017)+r*h*(h>0?.068:.074)
   if(y>.266&&z<.051)continue
   const length=.057+.008*sin(i*1.455)+.006*cos(6.73*i)-.014*h
   const spread=.039*z/.137+.006*cos(i*1.12)+.006*s*sin(i*.43)
   const brush=[]
   for(let j=0;j<5;j++){
    const u=j/4
    brush.push([root-.004+length*(1.37*u-.76*u*u)*(1.1-.44*z/.137),
     y-length*u*(.41+.66*u),s*(z+spread*u),1.15-.996*u])
   }
   k.line(brush,.00142,shade([.882,.738,.555],.826+.124*cos(i*37)+.075*sin(i*6.19)),3,4)
  }
  const l=s>0?.302:.284
  k.surface(43,18,(u,a)=>{
   const w=(.0262-.013*u-.002*u*u)*(.72+.28*ramp(u*6))*sqrt(ramp((1-u)*15))
   return k.V(.446+.113*u-.079*u*u+w*sin(a),.218-l*u,
    s*(.091+.02*u-.026*u*u+.003*s*u+w*cos(a)))
  },(x,y,z,i)=>{
   const u=(i%44)/43
   return shade([.921,.814,.63],(.571+.419*ramp(u*3.3))*(1+.034*sin(106*u+57*z)))
  },2)
 }
}

function haulOut(k){
 const side=trunk(k,haul,hide,blubber,{steps:8,sides:68})
 snout(k)
 for(const s of [-1,1]){
  eye(k,s,.379,.309,side,.0131,hide,[.227,.154,.092],.612)
  for(let i=0;i<3;i++){
   const y=.297-i*.009
   crease(k,s,side,[[.298,y+.019,.06],[.335,y+.005,.66],
    [.367,y,1],[.387,y+.001,.79],[.405,y+.01,.07]],.0028,shade(hide,.782+.084*i),1)
  }
  crease(k,s,side,[[.34,.319,.03],[.368,.325,.93],[.384,.323,1],[.399,.317,.08]],
   .0055,shade(hide,1.04),1)
  // Uneven arrays of keratinous knobs on the shoulders.
  for(let i=0;i<53;i++){
   const x=.116+.18*((i*.618+s*.26+1)%1),y=.095+.151*((i*.358+.47)%1)
   const r=.003+.005*(.5+.5*sin(37*i))
   const z=side(x,y)
   if(z>.095)k.oval(x,y,s*(z-.002),r*1.41,r,r*.617,hide,1,.49,7,4)
  }
  // The wrist turns outwards into a broad glove pressed on the ice.
  const offset=s>0?.036:.012
  paddle(k,s,[[.179,-.017,.097,.021,.076,.004],[.19,.017,.158,-.017,.069,.002],
   [.209,.051,.185,-.053,.049,.009],[.22,.074,.208,-.088,.041,.011],
   [.236,.094,.242,-.116,.023,.004],[.254,.101,.279,-.128,.014,0],
   [.259,.113,.311,-.132,.009,0],[.232,.145,.338,-.136,.004,0],
   [.208,.206,.35,-.137,.001,0]].map(([x,b,z,...v])=>[x+offset,b+offset,z*1.073,...v]),feet,4,5)
  paddle(k,s,[[-.333,-.446,.053,-.068,.053,0],[-.392,-.519,.103,-.101,.033,.007],
   [-.414,-.558,.154,-.12,.019,.009],[-.44,-.554,.199,-.132,.011,.004],
   [-.475,-.518,.22,-.136,.006,0],[-.495,-.496,.23,-.137,.001,0]],feet,4,5)
  for(let i=0;i<5;i++){
   const x=.114+.033*i+offset,z=.348+.038*sin(.18+PI*i/4)
   k.line([[.129+i*.014+offset,-.072,s*.22,.51],[x,-.104,s*.271,1],
    [x+.007,-.126,s*(z-.012),.778],[x+.009,-.135,s*z,.31]],.011,shade(feet,1.08),4,7,4)
   k.line([[-.427,-.091,s*.106,.57],[-.461-.018*i,-.112,s*(.174-.008*i),1],
    [-.472-.027*i,-.131,s*(.245-.024*i),.32]],.013,feet,4,7,3)
  }
 }
}

export const walrus={
 shape:haulOut,
 motion:`
  float alive=.5+.5*sin(1.691*age+.25*sin(age*.62));
  float neck=part==4.?0.:smoothstep(.177,.386,p.x+.22*p.y);
  float scan=.146*sin(.573*age+.54*cos(.478*age))+.096;
  float yaw=neck*scan;
  float nod=neck*(.086*sin(.791*age)+.04*cos(1.235*age)-.025);
  mat2 swivel=mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw));
  mat2 tilt=mat2(cos(nod),sin(nod),-sin(nod),cos(nod));
  vec3 base=vec3(.239,.204,0.);
  if(part==3.)p.x+=.0019*sin(8.3*age+L.z*32.)*smoothstep(.28,.6,alive);
  if(part==0.)p.y+=.009*alive*smoothstep(-.123,.177,L.y)*(1.-neck);
  if(part==21.){
   float blink=smoothstep(.966,.998,cos(age*1.417+.71*sin(.819*age)));
   p.y-=blink*max(0.,p.y-.301)*.627;
  }
  p-=base;
  p.xy=tilt*p.xy;
  norm.xy=tilt*norm.xy;
  p.xz=swivel*p.xz;
  norm.xz=swivel*norm.xz;
  p+=base;
 `,
 skin:`
  wet=.138;
  if(part<=1.||part==4.){
   float band=L.x+.43*L.y+.017*sin(12.*L.y+8.*L.x);
   float folds=n(vec2(47.*band,12.*L.y));
   col=mix(col,dermis*vec3(1.04,.964,.911),part==4.?.369:.641);
   col*=.761+.233*folds+.139*mottling+.119*dust;
   col*=.523+.477*smoothstep(-.142,-.034,L.y);
   if(part==0.){
    float crease=abs(L.x+.29*L.y-.326);
    float neck=abs(L.x+.53*L.y-.223);
    vec2 socket=(L.xy-vec2(.379,.309))*vec2(32.,43.);
    col*=1.-.462*exp(-dot(socket,socket))-.235*exp(-79.*crease)-.244*exp(-89.*neck);
    col+=vec3(.096,.054,.028)*smoothstep(.173,.377,L.y);
   }
   if(part==1.)col*=.784+.179*mottling;
   if(part==4.)col*=.796;
  }
  if(part==2.){
   col*=.862+.178*n(vec2(.94*L.y,L.z*421.+L.x*90.))+.081*dust;
   wet=.244;
  }
  if(part==3.){wet=.062;col*=.692+.39*smoothstep(.419,.557,L.x);}
  if(part==7.)wet=.053;
  ${eyeLight}
 `
}
