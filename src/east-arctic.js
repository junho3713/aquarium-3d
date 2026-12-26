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
  k.sweep([[.5,.279,s*.025,.001],[.5,.291,s*.021,.005,.008],[.494,.297,s*.012,.001]],ink,7,10,4)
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
   float folds=fb(vec2(49.*(L.x+.56*L.y+.043*L.z),18.*L.y));
   col=mix(col,dermis*.953,part==4.?.42:.708);
   col*=.707+.202*folds+.181*mottling+.161*dust;
   col*=.553+.447*smoothstep(-.141,-.008,L.y);
   if(part==0.){
    vec2 eyeDist=(L.xy-vec2(.372,.313))*vec2(33.,37.);
    col*=1.-.37*exp(-dot(eyeDist,eyeDist));
    col*=1.-.174*exp(-pow(abs(L.x+.42*L.y-.384)*43.,2.));
    col+=vec3(.069,.037,.024)*smoothstep(.207,.368,L.y);
   }
   if(part==1.)col*=.86+.113*mottling;
   if(part==4.)col*=.779;
  }
  if(part==2.)col*=.88+.17*n(vec2(L.y*3.,L.z*219.))-.24*smoothstep(.111,.18,L.y);
  if(part==3.)wet=.043;
  if(part==7.)wet=.077;
  ${eyeLight}
 `
}

const white=[.951,.935,.891],slate=[.219,.263,.297]
const beluga=[
 [-.471,0,.002,.002,.002],[-.451,.002,.013,.024,.013],[-.404,.005,.028,.021,.026],
 [-.323,.006,.045,.038,.047],[-.202,.01,.068,.064,.077],[-.104,.01,.091,.092,.097],
 [.023,.01,.104,.114,.122],[.124,.013,.106,.116,.126],[.211,.014,.101,.103,.113],
 [.283,.014,.081,.086,.094],[.327,.012,.075,.082,.082],[.358,.01,.084,.084,.075],
 [.393,.011,.093,.082,.072],[.426,.01,.088,.074,.069],[.452,.006,.069,.065,.064],
 [.463,-.002,.042,.055,.051],[.475,-.014,.031,.048,.035],
 [.492,-.016,.021,.036,.026],[.501,-.017,.015,.023,.017],[.505,-.017,.001,.001,.001]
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
 const top=tusk?.109:.092
 k.line([[.336,top-.009,-.012,.05],[.346,top,-.009],[.352,top+.001,0],
  [.346,top,.009],[.336,top-.009,.012,.05]],.00191,shade(c,.59),7)
 for(const s of [-1,1]){
  const x=tusk?.376:.369
  eye(k,s,x,-.006,side,tusk?.0068:.0061,shade(c,.68),[.194,.159,.117],.774)
  const mouth=tusk?[[.398,-.021,.05],[.425,-.025,.81],[.464,-.022,1],[.49,-.012,.75],[.498,-.004,.1]]:
   [[.399,-.027,.06],[.418,-.03,.53],[.441,-.028,.84],[.459,-.026,1],
    [.48,-.021,.91],[.497,-.019,.94],[.505,-.017,.27]]
  crease(k,s,side,mouth,.00121,tusk?[.132,.121,.109]:[.524,.471,.432])
  crease(k,s,side,mouth.map(([x,y,w])=>[x,y-.0039*w,w]),.00293,shade(c,.85))
  // Both lobes meet behind the peduncle, with a free notch between them.
  foil(k,s,[[-.405,-.457,0,.001,.008,0],[-.39,-.484,.024,.001,.012,.001],
   [-.391,-.475,.056,0,.012,.003],[-.411,-.469,.087,.001,.009,.004],
   [-.442,-.476,.122,.006,.006,.001],[-.477,-.495,.146,.014,.004,0],
   [-.504,-.505,.156,.02,.0004,0]],c,2)
  foil(k,s,tusk?[[.292,.233,.071,-.043,.016,0],[.296,.21,.107,-.055,.014,.004],
   [.259,.164,.145,-.076,.012,.008],[.215,.148,.17,-.09,.007,.006],
   [.166,.16,.181,-.091,.001,0]]:
   [[.291,.207,.054,-.03,.023,.001],[.28,.191,.087,-.048,.021,.005],
    [.258,.153,.118,-.067,.018,.012],[.228,.124,.153,-.093,.014,.013],
    [.191,.117,.174,-.104,.009,.007],[.154,.122,.184,-.11,.007,.004],
    [.128,.126,.187,-.111,.001,0]],c,1)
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
   float head=smoothstep(.199,.471,p.x);
   p.z+=head*.019*sin(.754*age);
   p.y+=head*.008*sin(1.03*age);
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
     float mantle=smoothstep(-.097,.10,L.y+.104*(mottling-.51));
     float mottled=smoothstep(.115,.836,tone-.174*mantle+.086);
     col=mix(vec3(.114,.165,.196),vec3(.866,.849,.788),mottled);
     col=mix(col,vec3(.856,.809,.703),.82*(1.-mantle));
     col*=.915+.095*dust+.095*mottling;
     if(part>0.)col*=.672;
    `:`
     col=mix(B,dermis*vec3(1.026,1.053,1.067),.69);
     col=mix(col,col*vec3(.491,.579,.676),individual);
     col*=.977+.039*mottling+.028*U.y;
     wet=.582;
     dust=mix(.49,dust,.13);
     if(part==0.){
      vec2 orbit=(L.xy-vec2(.369,-.006))*vec2(29.,53.);
      vec2 shoulder=(L.xy-vec2(.246,-.051))*vec2(14.,35.);
      col*=1.-.181*exp(-dot(orbit,orbit))-.136*exp(-dot(shoulder,shoulder));
      col+=vec3(.03,.024,.016)*smoothstep(.26,.489,L.x);
      float fold=L.x-.324-.29*L.y+.004*mottling;
      col*=1.-.05*exp(-pow(abs(110.*fold),2.));
      float corner=length((L.xy-vec2(.421,-.029))*vec2(23.,117.));
      col*=1.-.122*exp(-corner*corner);
     }else if(part==1.)col*=.802+.19*smoothstep(.13,.72,U.y);
     else col*=.886;
     col*=1.-.058*smoothstep(.7,1.,U.y);
    `}
   }
   ${eyeLight}
  `
 }
}
