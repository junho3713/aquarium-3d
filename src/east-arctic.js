import {body,foil,eye,ink,eyeLight,stroke,shade,crease} from './east-sculpt.js'
const {sin,cos,abs,sqrt,exp,PI}=Math
const hide=[.492,.314,.233],feet=[.28,.177,.136],muzzle=[.615,.406,.302]

function haulOut(k){
 // The rump bears weight along the ice. Folds tighten towards the throat.
 const flank=body(k,[
  [-.471,-.061,.006,.006,.007],[-.441,-.05,.074,.091,.085],
  [-.372,-.028,.131,.131,.118],[-.268,-.003,.19,.164,.146],
  [-.142,.015,.222,.186,.165],[-.048,.019,.234,.192,.169],
  [.049,.031,.22,.187,.179],[.121,.055,.205,.176,.199],
  [.177,.095,.19,.171,.228],[.22,.143,.178,.16,.235],
  [.256,.205,.157,.145,.214],[.284,.248,.133,.133,.201],
  [.317,.266,.125,.131,.158],[.363,.277,.11,.126,.125],
  [.407,.273,.087,.115,.102],[.443,.254,.064,.104,.092],
  [.464,.248,.019,.041,.033],[.47,.248,.001,.001,.001]
 ],hide,0,9,52,(p,a)=>{
  const d=p.x+.41*p.y-.047*sin(4*a)+.008*sin(36*p.y)
  const strain=exp(-(((p.x-.077)/.202)**2))
  const furrow=(.005*sin(97*d)+.002*sin(163*d+.58))*strain
  p.z+=cos(a)*furrow
  p.y+=sin(a)*furrow*Math.max(0,sin(a))*.74
  return p
 })
 for(const s of [-1,1]){
  // Cheek folds, small deep-set eyes, upper brow.
  eye(k,s,.373,.311,flank,.0127,hide,[.263,.142,.074],.77)
  crease(k,s,flank,[[.313,.3,.04],[.346,.289,1],[.38,.292,.11]],.0043,shade(hide,.72))
  crease(k,s,flank,[[.331,.324,.05],[.37,.331,1],[.393,.321,.15]],.006,hide)
  k.oval(.441,.231,s*.054,.069,.069,.069,muzzle,1,.09,28,20)
  k.oval(.468,.279,s*.024,.038,.026,.038,shade(hide,.68),1,.15,18,12)
  k.sweep([[.5,.279,s*.024,.001],[.501,.293,s*.022,.006,.009],[.493,.3,s*.013,.001]],ink,7,10,4)
  // Tapered ivory, with an inward curve and worn tips.
  k.sweep([[.439,.211,s*.091,.02],[.456,.174,s*.094,.024],
   [.471,.117,s*.096,.021],[.48,.051,s*.094,.017],
   [.482,-.016,s*.089,.013],[.477,-.068,s*.084,.008],
   [.473,-.085,s*.081,.002]],(x,y)=>shade([.945,.84,.631],.96-.25*y),2,20,5)
  // Low-discrepancy distribution over the visible half of each whisker pad.
  for(let i=0;i<147;i++){
   const a=i*2.39996+s*.45+.083*sin(i*31.37),r=.983*sqrt((i+.41)/148)
   const z=r*cos(a),y=r*sin(a),x=sqrt(1-r*r)
   const start=.439+.069*x,h=.23+.069*y,w=.054+.069*z
   if(w<.002||h>.277)continue
   const l=.039+.011*cos(i*37)+.015*(1-y)
   const drop=l*(.98+.193*sin(45*i)),spread=.028*z+.011*sin(37.2*i)
   const reach=l*(.54+.166*cos(7.1*i)+.21*x)
   const bristle=[]
   for(let j=0;j<=5;j++){
    const t=j/5
    bristle.push([start-.004+reach*t*(1.62-.62*t),
     h-drop*t*(.52+.48*t),s*(w+t*spread),1.16-1.07*t])
   }
   k.line(bristle,.00151,shade([.868,.73,.523],.83+.164*cos(i*26)),3,4)
  }
  // Flattened webbing and five embedded digits on each flipper.
  foil(k,s,[[.177,-.044,.109,-.032,.081,0],[.19,.012,.17,-.067,.055,.006],
   [.225,.079,.203,-.102,.033,.011],[.257,.093,.266,-.13,.016,-.003],
   [.246,.109,.307,-.136,.009,.006],[.174,.155,.332,-.14,.003,.003]],feet,4)
  foil(k,s,[[-.34,-.45,.054,-.074,.044],[-.396,-.516,.112,-.111,.027],
   [-.416,-.563,.179,-.123,.012],[-.502,-.536,.217,-.134,.003]],feet,4)
  for(let i=0;i<5;i++){
   const x=.114+i*.031,z=.308+.024*sin(PI*i/4)
   k.line([[.117+i*.014,-.09,s*.202,.6],[x,-.119,s*.265],[x+.009,-.131,s*z,.67],
    [x+.011,-.138,s*(z+.009),.18]],.009,shade(feet,1.21),4,6,2)
   k.line([[-.409,-.104,s*.104,.36],[-.46-i*.017,-.115,s*(.18-.011*i)],
    [-.466-i*.026,-.132,s*(.229-.016*i),.18]],.011,feet,4,6,2)
  }
 }
}

export const walrus={
 shape:haulOut,
 motion:`
  float neck=smoothstep(.032,.3,p.x+.29*p.y);
  p.z+=neck*.029*sin(.79*age);
  p.y+=neck*.009*sin(1.29*age)+.004*smoothstep(-.06,.2,p.y)*sin(1.93*age);
  if(part==3.)p.x+=.002*cos(7.*age+L.z*64.);
 `,
 skin:`
  wet=.16;
  if(part<=1.||part==4.){
   float w=L.x+.4*L.y+.013*sin(22.*L.y)+.006*mottling+.023*sin(13.*L.z);
   float ridges=fb(vec2(w*119.,L.y*19.));
   float pits=smoothstep(.68,.92,dust)*smoothstep(.46,.74,mottling);
   col*=.674+.25*mottling+.22*dust+.19*ridges-.23*pits;
   if(part==1.)col*=.88+.116*mottling;
   if(part==0.)col*=1.-.27*exp(-length((L.xy-vec2(.372,.313))*vec2(29.,46.)));
   col+=vec3(.117,.068,.037)*smoothstep(.51,.69,ridges);
   col*=.61+.39*smoothstep(-.138,.02,L.y);
  }
  if(part==2.)col*=.88+.17*n(vec2(L.y*3.,L.z*219.))-.24*smoothstep(.111,.18,L.y);
  if(part==3.)wet=.043;
  ${eyeLight}
 `
}

const white=[.951,.935,.891],slate=[.219,.263,.297]
const beluga=[
 [-.471,0,.002,.002],[-.451,.002,.013,.024],[-.404,.005,.028,.021],
 [-.323,.011,.054,.037],[-.202,.018,.084,.066],[-.104,.019,.106,.097],
 [.024,.018,.116,.116],[.121,.011,.118,.117],[.214,.009,.099,.102],
 [.288,.011,.08,.085],[.338,.012,.076,.079],[.383,.016,.084,.079],
 [.412,.014,.081,.073],[.439,.013,.064,.06],[.453,.006,.045,.049],
 [.461,-.009,.026,.041],[.484,-.013,.019,.034],[.498,-.014,.013,.019],[.503,-.011,.001,.001]
]
const narwhal=[
 [-.47,.002,.001,.001],[-.448,.004,.016,.034],[-.406,.004,.026,.019],
 [-.316,.005,.051,.039],[-.206,.011,.079,.066],[-.064,.016,.103,.096],
 [.079,.013,.121,.117],[.213,.01,.124,.119],[.298,.012,.106,.101],
 [.369,.009,.093,.089],[.418,.012,.081,.076],[.461,.006,.059,.058],
 [.48,-.001,.039,.044],[.493,-.006,.025,.03],[.498,-.004,.001,.001]
]
function monodontid(k,tusk){
 const c=tusk?slate:white
 const side=body(k,tusk?narwhal:beluga,c,0,5,40,(p,a)=>{
  const d=(p.x+.085)/.145
  p.y+=.009*exp(-d*d)*Math.pow(Math.max(0,sin(a)),104)
  return p
 })
 const top=tusk?.109:.093
 k.line([[.34,top-.006,-.014,.1],[.351,top-.003,-.009],[.354,top-.003,0],[.351,top-.003,.009],[.34,top-.006,.014,.1]],.0025,shade(c,.42),7)
 for(const s of [-1,1]){
  const x=tusk?.376:.368
  eye(k,s,x,-.003,side,.00697,shade(c,.741),[.212,.168,.1],.82)
  crease(k,s,side,[[x-.024,.003,.08],[x-.006,.008,.95],[x+.013,.006,.15]],.00193,shade(c,.91))
  const mouth=tusk?[[.393,-.024,.1],[.438,-.032,.93],[.479,-.021,1],[.496,-.011,.56],[.498,-.004,.1]]:
   [[.393,-.026,.1],[.423,-.03,.85],[.455,-.024,1],[.487,-.015,1],[.501,-.012,.73],[.503,-.011,.2]]
  crease(k,s,side,mouth,.00138,tusk?[.085,.069,.062]:[.435,.387,.353])
  crease(k,s,side,mouth.map(([x,y,w])=>[x,y-.004*w,w]),.003,shade(c,.89))
  // Both lobes meet behind the peduncle, with a free notch between them.
  foil(k,s,[[-.405,-.457,0,.001,.008,0],[-.39,-.484,.024,.001,.012,.001],
   [-.391,-.475,.056,0,.012,.003],[-.411,-.469,.087,.001,.009,.004],
   [-.442,-.476,.122,.006,.006,.001],[-.477,-.495,.146,.014,.004,0],
   [-.504,-.505,.156,.02,.0004,0]],c,2)
  foil(k,s,tusk?[[.292,.233,.071,-.043,.016,0],[.296,.21,.107,-.055,.014,.004],
   [.259,.164,.145,-.076,.012,.008],[.215,.148,.17,-.09,.007,.006],
   [.166,.16,.181,-.091,.001,0]]:
   [[.279,.222,.064,-.043,.018,0],[.276,.203,.097,-.063,.017,.012],
    [.243,.143,.134,-.088,.013,.014],[.21,.127,.16,-.102,.009,.009],
    [.173,.126,.178,-.11,.006,.004],[.144,.14,.183,-.11,.001,0]],c,1)
 }
 if(tusk){
  k.surface(156,20,(u,a)=>{
   const w=.0119*Math.pow(1-u,.675)*(1+.079*cos(a*3+u*38*PI))
   return k.V(.469+.442*u,-.002+.006*u,-.018+w*cos(a)).add(k.V(0,w*sin(a),0))
  },(x,y,z)=>shade([.899,.788,.577],.89+.095*cos(3*Math.atan2(y+.002-.0136*(x-.469),z+.018)+270*(x-.469))),5)
 }
}
export function whale(tusk){
 return {
  shape:k=>monodontid(k,tusk),
  motion:`
   float a=age*2.27+p.x*5.17;
   float reach=max(.0,.167-p.x);
   float wave=sin(a),amplitude=.286*reach*reach;
   p.y+=amplitude*wave;
   norm.x-=norm.y*(5.17*amplitude*cos(a)-.572*reach*wave);
   p.x+=reach*reach*.053*wave*wave;
   if(part==1.){
    float rootZ=.084,rootY=-.051,rate=.28*sin(1.841*age+sign(p.z)*.39);
    ${stroke}
   }
  `,
  skin:`
   if(part<3.){
    wet=.39;
    ${tusk?`
     float salt=fb(vec2(1.,1.25)*L.xy*51.+L.z*34.+mottling*.91);
     float dapple=.56*mottling+.44*salt+.065*(dust-.5);
     float mantle=smoothstep(-.08,.091,L.y+.093*(mottling-.51));
     float pale=smoothstep(.32,.57,dapple-.28*mantle+.12);
     col=mix(vec3(.139,.168,.202),vec3(.851,.823,.746),.83*pale+.17*(1.-mantle));
     if(part>0.)col*=.63;
    `:`
     col=mix(B,vec3(.479,.553,.602),individual);
     col*=.943+.035*mottling+.022*U.y;
     dust=mix(.49,dust,.108);
     if(part==0.){
      vec2 orbit=(L.xy-vec2(.368,-.003))*vec2(29.,53.);
      vec2 shoulder=(L.xy-vec2(.246,-.051))*vec2(14.,35.);
      col*=1.-.264*exp(-dot(orbit,orbit))-.136*exp(-dot(shoulder,shoulder));
      col+=vec3(.03,.024,.016)*smoothstep(.26,.489,L.x);
     }else col*=.915;
     col*=1.-.06*exp(-pow(abs(61.*(L.x-.314-.28*L.y)),2.));
    `}
   }
   ${eyeLight}
  `
 }
}
