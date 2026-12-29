import {eye,eyeLight,crease,ink,shade,channel} from './east-sculpt.js'
import {tuskLengths} from './walrus-rest.js'
import {trunk,paddle,bell,ramp} from './east-form.js'
const {sin,cos,sqrt,abs,PI}=Math
const hide=[.494,.323,.256],feet=[.317,.205,.167],muzzle=[.565,.375,.286]

// The lower outlines sit on the shelf at -.138. The high back and
// smaller cranium meet at the heavy, folded neck behind the zygoma.
const haul=[
 [-.466,-.059,.002,.002,.002],[-.445,-.054,.061,.072,.068],
 [-.386,-.03,.118,.128,.111],[-.29,-.008,.165,.162,.139],
 [-.193,.007,.213,.203,.156],[-.101,.006,.225,.217,.157],
 [-.015,.003,.226,.217,.154],[.059,.011,.218,.207,.163],
 [.112,.037,.202,.199,.186],[.163,.069,.187,.193,.208],
 [.203,.117,.163,.181,.231],[.239,.172,.145,.162,.236],
 [.258,.214,.125,.139,.201],[.28,.25,.114,.128,.174],
 [.305,.274,.096,.129,.142],[.337,.283,.089,.127,.124],
 [.37,.279,.082,.124,.11],[.396,.27,.079,.117,.098],
 [.419,.258,.073,.107,.089],[.449,.246,.053,.097,.079],
 [.47,.238,.034,.071,.066],[.48,.233,.001,.001,.001]
]

function blubber(x,y,h,w){
 const skin=x+.388*y+.016*sin(12*y+8*x)+.014*h*h
 const roll=(.011*sin(67*skin+4*h)+.0031*sin(122*skin+12*h))*bell((x-.11)/.173)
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
 const ridge=.018*bell((zz-.058)/.041)-.021*bell(z/.021)
 const edge=sqrt(Math.max(0,1-(zz/.147)**2))
 return .424+edge*(.088+ridge+.012*y)
}
function snout(k){
 k.surface(50,40,(u,a)=>{
  const z=.147*(2*u-1),edge=sqrt(Math.max(0,1-(z/.147)**2))
  const y=sin(a),width=pad(z,y)-.424
  return k.V(.424+cos(a)*width,.229-.011*bell(z/.017)+edge*y*(y>0?.068:.074),z)
 },muzzle,1)
 k.sweep([[.385,.287,0,.034,.054],[.429,.291,0,.036,.081],
  [.468,.286,0,.033,.075],[.495,.28,0,.026,.065],
  [.511,.278,0,.014,.043],[.517,.277,0,.001,.018]],
  shade(hide,.992),1,28,5)
 for(const s of [-1,1]){
  k.sweep([[.49,.303,s*.032,.0003],[.502,.297,s*.027,.0045,.007],
   [.514,.284,s*.018,.006,.008],[.518,.274,s*.013,.002],
   [.518,.27,s*.012,.0003]],ink,7,12,3)
  k.line([[.493,.302,s*.033,.11],[.505,.294,s*.035,1],
   [.514,.286,s*.028,.79],[.518,.274,s*.017,.19]],.0031,hide,1,7,3)
  for(let i=0;i<188;i++){
   const z=.003+.128*((i*.61803399+.051*s+1)%1)
   const r=sqrt(Math.max(0,1-(z/.147)**2))
   const h=-.89+1.61*(i+.5)/188
   const root=.424+(pad(z,h)-.424)*sqrt(1-h*h)
   const y=.229-.011*bell(z/.017)+r*h*(h>0?.068:.074)
   if(y>.266&&z<.051)continue
   const length=.054+.011*sin(i*1.455)+.009*cos(6.73*i)-.014*h-.011*bell(z/.026)
   const spread=.047*z/.147+.009*cos(i*1.12)+.006*s*sin(i*.43)-.008*bell(z/.032)
   const brush=[]
   for(let j=0;j<4;j++){
    const u=j/3
    brush.push([root-.003+length*(1.37*u-.916*u*u)*(1.1-.44*z/.147),
     y-length*u*(.37+.723*u),s*(z+spread*u),.00138*(1.16-.949*u)])
   }
   const hair=k.sweep(brush,shade([.827,.721,.552],.86+.149*cos(i*37)+.088*sin(i*6.19)),3,4,1)
   channel(hair,i=>(i%4)/3)
  }
  const l=tuskLengths[s>0?1:0]
  k.surface(43,18,(u,a)=>{
   const w=(.0271-.009*u-.0091*u*u)*(.72+.28*ramp(u*6))*sqrt(ramp((1-u)*15))
   return k.V(.446+.118*u-.103*u*u+w*sin(a),.218-l*u,
    s*(.091+.031*u-.027*u*u+.003*s*u+.89*w*cos(a)))
  },(x,y,z,i)=>{
   const u=(i%44)/43
   return shade([.979,.907,.741],(.571+.419*ramp(u*3.3))*(1+.034*sin(106*u+57*z)))
  },2)
 }
}

function haulOut(k){
 const side=trunk(k,haul,hide,blubber,{steps:8,sides:68})
 snout(k)
 for(const s of [-1,1]){
  eye(k,s,.379,.309,side,.0131,hide,[.251,.167,.095],.69)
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
  // A smooth neck blend below a rigid skull keeps the whisker roots,
  // irises and tusks aligned even when looking straight at the glass.
  float neck=part==4.?0.:smoothstep(.156,.396,p.x+.26*p.y)*smoothstep(-.082,.139,p.y);
  if(part==2.||part==3.||part==7.||part==21.)neck=1.;
  mat2 swivel=mat2(restPose[0],restPose[1],-restPose[1],restPose[0]);
  mat2 tilt=mat2(restPose[2],restPose[3],-restPose[3],restPose[2]);
  vec3 base=vec3(.239,.204,0.);
  if(part==3.){
   float fan=U.y*(.012*restPose[5]+.002*restPose[7]);
   p+=vec3(.64*fan,fan,clamp(L.z*13.,-1.,1.)*fan);
  }
  if(part==7.)p.z+=sign(L.z)*.0038*restPose[5]*smoothstep(.27,.29,L.y);
  if(part==0.){
   float rib=restPose[4]*smoothstep(-.112,.104,L.y)*(1.-neck)*smoothstep(-.363,-.119,L.x);
   p.y+=.009*rib;
   p.z*=1.+.021*rib;
  }
  if(part==21.){
   float close=restPose[6]*(1.-smoothstep(1.08,1.92,U.y));
   p.y=mix(p.y,.306+.065*(p.x-.379),close*.956);
   p.z-=sign(p.z)*close*.0026;
  }
  vec3 still=p,axis=norm;
  p-=base;
  p.xy=tilt*p.xy;
  norm.xy=tilt*norm.xy;
  p.xz=swivel*p.xz;
  norm.xz=swivel*norm.xz;
  p=mix(still,p+base,neck);
  norm=mix(axis,norm,neck);
 `,
 skin:`
  wet=.138;
  if(part<=1.||part==4.){
   float band=L.x+.388*L.y+.016*sin(12.*L.y+8.*L.x)+.014*U.y*U.y;
   float folds=n(vec2(47.*band,12.*L.y));
   col=mix(col,dermis*vec3(.984,1.014,.982),part==4.?.38:.416);
   float valley=.5-.5*sin(67.*band+4.*U.y+.24*(mottling-.5));
   float shoulder=smoothstep(.012,.15,L.x)*(1.-smoothstep(.236,.342,L.x));
   col*=.785+.172*folds+.159*mottling+.124*dust;
   if(part==0.)col*=1.-.227*valley*valley*shoulder;
   col+=vec3(.097,.089,.067)*smoothstep(.59,.81,mottling);
   col*=.497+.503*smoothstep(-.142,-.073,L.y);
   if(part==0.){
    float crease=abs(L.x+.29*L.y-.326);
    float neck=abs(L.x+.53*L.y-.223);
    vec2 socket=(L.xy-vec2(.379,.309))*vec2(32.,43.);
    col*=1.-.462*exp(-dot(socket,socket))-.235*exp(-79.*crease)-.244*exp(-89.*neck);
    col+=vec3(.083,.063,.043)*smoothstep(.173,.377,L.y);
   }
   if(part==1.){
    col*=.811+.231*mottling;
    col*=1.-.251*smoothstep(.435,.482,L.x)*(1.-smoothstep(.26,.286,L.y));
   }
   if(part==4.)col*=.915+.117*folds;
  }
  if(part==2.){
   col*=.91+.108*n(vec2(.94*L.y,L.z*421.+L.x*90.))+.056*dust;
   col*=mix(vec3(1.),vec3(.726,.579,.421),smoothstep(.078,.177,L.y+.016*mottling));
   wet=.244;
  }
  if(part==3.){wet=.082;col*=.527+.683*U.y;}
  if(part==7.)wet=.053;
  ${eyeLight}
 `
}
