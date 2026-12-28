import {Object3D,Matrix4} from 'three'
import {colony,portrait,wrap,pulse,ease} from './brook-kit.js'
import {form,socket} from './brook-form.js'
import {fisher as fisherForm,dipper as dipperForm} from './brook-forms.js'
import {eye,eyeLight} from './east-sculpt.js'
const {sin,PI}=Math
const dark=[.061,.047,.034]

// Time, x, y, z, pitch, yaw and wing extension. Each bird has its own
// clock so following a strike doesn't reset other animals or the rain.
const fisher=[
 [0,-1.62,2.711,-3,.13,-.19,0],[2.63,-1.62,2.711,-3,.12,-.19,0],
 [3.05,-1.6,2.702,-3,-.36,-.16,.1],[3.34,-1.316,2.55,-2.923,-.77,-.22,.68],
 [3.71,-.683,1.65,-2.78,-.96,-.17,.04],[3.91,-.492,1.419,-2.713,-.13,-.08,.04],
 [4.15,-.329,1.65,-2.697,.92,-.17,.84],[4.58,-.318,2.223,-2.801,.67,-1.9,1],
 [5.24,-1.233,2.746,-3,.24,-3.04,1],[5.68,-1.598,2.768,-3,.259,-1.6,.76],
 [6.02,-1.62,2.711,-3,.13,-.19,0],[23,-1.62,2.711,-3,.13,-.19,0]
]
const dipper=[
 [0,4.248,1.991,-4.59,.12,PI,0],[3.75,4.248,1.991,-4.59,.12,PI,0],
 [3.98,4.133,2.184,-4.442,.118,PI+.78,.56],[4.24,3.868,2.199,-4.112,-.113,PI+.79,1],
 [4.63,3.482,1.65,-3.837,-.885,PI+.53,.54],
 [5.44,3.232,.927,-3.677,-.63,PI+.24,.51],[6.44,2.932,.764,-3.573,-.19,PI+.68,.13],
 [7.1,2.903,.762,-3.471,-.42,PI*1.68,.19],[7.63,3.081,.813,-3.562,.23,PI*2+.67,.39],
 [8.89,3.37,1.65,-3.788,.769,PI*2+.45,.79],[9.29,3.687,2.166,-3.956,.23,2*PI+.41,1],
 [9.59,4.043,2.231,-4.212,.057,2*PI+.93,1],
 [9.98,4.293,2.201,-4.522,.17,PI*1.62,.77],[10.4,4.248,1.991,-4.59,.12,PI,0],
 [29,4.248,1.991,-4.59,.12,PI,0]
]
export function birdPose(t,o,isFisher){
 const keys=isFisher?fisher:dipper
 const a=wrap(t,keys.at(-1)[0])
 let i=0
 while(keys[i+1][0]<a)i++
 const left=keys[i],right=keys[i+1],before=keys[i-1]||left,after=keys[i+2]||right
 const span=right[0]-left[0],u=(a-left[0])/span
 function value(k){
  const d=right[k]-left[k]
  // Limit tangents at perches and changes of direction.
  const m=(left[k]-before[k])*d>0?span*(right[k]-before[k])/(right[0]-before[0]):0
  const n=(after[k]-right[k])*d>0?span*(after[k]-left[k])/(after[0]-left[0]):0
  const limit=v=>Math.sign(d)*Math.min(Math.abs(v),2*Math.abs(d))
  return left[k]+u*u*(3-2*u)*d+u*(1-u)*((1-u)*limit(m)-u*limit(n))
 }
 const seat=perched(a,isFisher)
 const yaw=value(5)+seat*(isFisher?1.09:.515)
 // Keep planted toes still. Scanning and the dipper's curtsey are
 // articulated above the hocks, not a translation of the whole bird.
 o.position.set(value(1),value(2)+seat*(isFisher?.0008:.043),value(3))
 o.rotation.set(.024*sin(t*3.2)*(1-seat),yaw,value(4)*(1-seat),'YZX')
 return value(6)
}
function perched(a,f){
 return 1-(f?pulse(2.65,3.41,5.63,6.02,a):pulse(3.75,4.134,9.816,10.4,a))
}

function plumes(k,f,s,shape){
 form(k,shape.shoulder,8,s)
 form(k,shape.quills,4,s)
 // Rectrices overlap around the pygostyle. Each blade has its own
 // ridge and rounded tip, and a short insertion inside the rump.
 for(let j=0;j<5;j++){
  const a=(j+.5)/5
  k.surface(8,4,(u,b)=>{
   const spread=Math.pow(Math.max(.003,sin(PI*u)),.22)
   const t=(u+.54*u**6*(1-u))*(1-(f?.101:.061)*a*a)
   const h=(f?.006:.011)*spread*sin(b)-(f?.021:.028)*a*a
   const z=s*(a*(.046+.032*u)+(f?.015:.019)*spread*Math.cos(b))
   return f?k.V(-.127-.082*t-h,-.132-.259*t+.2*h,z)
    :k.V(-.206-.271*t,.061+.158*t+h+.014*t*t,z)
  },f?[.023,.472-.176*a,.742-.209*a]:[.127,.107,.114],7)
 }
}

// The hind toe opposes the forward toes on the branch. The rock
// instead supports the whole foot, including the end of each claw.
function feet(k,f,s){
 const skin=f?[.754,.239,.081]:[.119,.135,.164]
 const ink=f?[.251,.115,.066]:[.063,.059,.058]
 const z=s*(f?.057:.093)
 const ankle=f?[-.035,-.198,z]:[-.04,-.224,z]
 const sole=f?[.012,-.215,z]:[.043+.022*s,-.367,z]
 k.line([[-.044,-.12,z*.91,1.35],ankle,[...sole,.78]],f?.0102:.0107,skin,5,8,4)
 k.oval(...sole,.016,.009,.011,skin,5,0,8,5)
 for(let j=-1;j<=2;j++){
  const hind=j===2,spread=hind?-.011*s:.043*j
  const reach=hind?-.097:j===0?.123:.098
  const toe=(u,r)=>{
   const x=sole[0]+u*reach*(f?.771:1)
   const y=f?-.213-.126+Math.sqrt(Math.max(0,.126**2-x*x)):
    -.366-.006*u+.009*sin(u*PI*1.19)
   return [x,y,z+spread*u,r]
  }
  k.line([toe(0,1.21),toe(.38,.93),toe(.69,1.03),toe(1,.69)],.0068,skin,5,6,2)
  const [x,y,w]=toe(1)
  const dir=hind?-1:1
  k.line([toe(.94,.98),[x+.014*dir,y+(f?-.008:.002),w,.81],
   [x+(f?.017:.028)*dir,y-(f?.036:.006),w,.05]],.0044,ink,5,5,2)
 }
}

const reference={kingfisher:[.162,.342,.0164],dipper:[.316,.275,.0115]}
function bird(k,f){
 const {sweep,oval}=k
 const [ex,ey,r]=reference[f?'kingfisher':'dipper']
 const shape=f?fisherForm:dipperForm
 const flank=socket(shape.eye,ex,ey)
 // Keep the tomia in contact along the full bill when closed.
 sweep(f?[[.198,.326,0,.022,.055],[.251,.318,0,.021,.044],[.299,.308,0,.018,.033],
  [.459,.268,0,.012,.016],[.553,.241,0,.005,.007],[.581,.231,0,.0006,.0008]]:
  [[.352,.27,0,.015,.036],[.402,.268,0,.013,.023],[.439,.269,0,.011,.018],
   [.474,.269,0,.005,.009],[.499,.266,0,.0006,.0008]],dark,2,12,3)
 sweep(f?[[.196,.297,0,.013,.052],[.251,.29,0,.012,.044],[.299,.281,0,.012,.032],
  [.459,.248,0,.009,.016],[.553,.233,0,.004,.006],[.58,.23,0,.0004,.0006]]:
  [[.352,.248,0,.009,.034],[.402,.251,0,.009,.023],[.439,.255,0,.007,.017],
   [.474,.263,0,.003,.009],[.497,.266,0,.0004,.0006]],dark,9,10,3)
 for(const s of [-1,1]){
  eye(k,s,ex,ey,flank,r,f?[.032,.054,.075]:[.161,.119,.101],[.141,.079,.046],.87)
  if(f)oval(.277,.322,.035*s,.012,.0032,.0026,[.018,.012,.018],3,-.21,8,4)
  else oval(.418,.27,.021*s,.008,.002,.0022,[.023,.021,.019],3,.12,8,4)
  form(k,shape.shell,0,s)
  plumes(k,f,s,shape)
  feet(k,f,s)
 }
 if(f){
  sweep([[.416,.278,-.177,.003],[.41,.267,-.127,.022,.017],[.407,.263,-.047,.028,.022],
   [.413,.265,.08,.013],[.41,.264,.109,.008],[.412,.259,.16,.025,.006]],[.781,.837,.749],6,10,2)
  oval(.427,.274,-.128,.005,.005,.006,dark,6,0,8,5)
 }else{
  // Nymph held crossways, with segmented abdomen and trailing legs.
  const shell=[.372,.259,.121]
  k.line([[.455,.254,-.046,.4],[.452,.263,-.026,1.16],[.454,.262,.006],
   [.459,.253,.026,.91],[.465,.226,.034,.27]],.0087,shell,6,7,2)
  for(let j=0;j<3;j++)for(const s of [-1,1]){
   const z=-.029+.011*j
   k.line([[.454,.261,z],[.454+.013*s,.254,z-.003],
    [.46+.016*s,.239-.004*j,z-.011,.1]],.0019,[.55,.383,.186],6,4,1)
  }
 }
}
const feathers=`
 wet=.023;
 float x=L.x,y=L.y,z=abs(L.z);
 float daylight=sat(dot(norm,normalize(vec3(-.26,.839,.57))));
 float rim=pow(sat(dot(shineDir,normalize(vec3(.31,.801,.53)))),9.);
 // Fine directional barbs over softer clouds of overlying feathers.
 float head=fisher?smoothstep(.228,.29,y):smoothstep(.179,.245,y);
 vec2 axis=fisher?vec2(.472,.882):vec2(.985,.173);
 vec2 lay=normalize(mix(axis,vec2(1.,.065),head));
 vec2 fibre=vec2(dot(lay,L.xy)+z*.26,dot(lay.yx*vec2(-1.,1.),L.xy)+z*.73);
 float fluff=n(fibre*vec2(57.,548.)+vec2(6.1,4.6)*mottling);
 float tufts=fb(fibre*vec2(18.,139.)+1.54*mottling);
 float grain=.55+.281*tufts+.241*fluff+.21*dust+.178*mottling;
 float fuzz=.014*(mottling-.5)+.011*(fluff-.5)+.018*(tufts-.5);
 if(part==0.){
  if(fisher){
   float spine=x-.32*y+fuzz;
   float back=1.-smoothstep(-.059,-.022,spine+.46*z);
   vec3 chest=mix(vec3(.64,.247,.056),vec3(.982,.553,.198),.58*tufts+.45*daylight);
   col=mix(chest,vec3(.018,.237,.339),back);
   float mantle=(1.-smoothstep(.042,.084,z+fuzz))*back;
   col=mix(col,vec3(.021,.581,.828)*(.84+.29*tufts),mantle);
   float cheek=y+.108*x+fuzz;
   float mask=smoothstep(.24,.263,cheek);
   vec3 hood=mix(vec3(.019,.133,.177),vec3(.039,.29,.328),smoothstep(.296,.44,y));
   // The spots follow the crown. Stagger and break up each row.
   vec2 bars=vec2(x*64.-z*19.,(y+.29*x+.54*z)*53.)+.36*mottling+.16*fluff;
   bars.x+=.47*floor(bars.y);
   vec2 key=floor(bars);
   float spots=length((fract(bars)-.5+.36*(ns(key).xy-.5))*vec2(1.12,.84));
   hood+=vec3(.209,.492,.556)*(1.-smoothstep(.082,.364,spots))*
    smoothstep(.357,.407,cheek)*(.31+.69*n(key+.5));
   float liner=1.-smoothstep(.008,.036,abs(cheek-.356));
   hood=mix(hood,vec3(.018,.035,.05),liner*.84*smoothstep(.015,.087,x));
   float auricular=length(vec2((x-.064)/.109,(cheek-.315)/.027));
   float side=smoothstep(.061,.112,z);
   vec3 blaze=mix(vec3(.948,.94,.867),vec3(.863,.348,.063),smoothstep(.012,.029,x+(y-.316)*.82+fuzz));
   hood=mix(hood,blaze,side*(1.-smoothstep(.82,1.116,auricular+fuzz*14.)));
   col=mix(col,hood,mask);
   float bib=smoothstep(.115,.144,x-.89*z+.038+fuzz);
   col=mix(col,vec3(.927,.91,.841),bib*smoothstep(.18,.25,y+fuzz)*(1.-smoothstep(.289,.308,y+.019*x+fuzz)));
   col=mix(col,vec3(.092,.038,.021),smoothstep(.168,.211,x)*(1.-smoothstep(.001,.008,abs(y-.323+.275*(x-.16)+fuzz*.4))));
  }else{
   float back=smoothstep(-.033,.143,y-x*.56);
   float chest=smoothstep(.084,.347,x)*smoothstep(-.098,.158,y);
   col=mix(vec3(.168,.123,.104),vec3(.297,.223,.179),.88*back+.73*chest);
   col=mix(col,vec3(.173,.147,.148),.41*back*(1.-head));
   // Malar feathers radiate back from the bill; the wet breast
   // breaks the reflected sky into small, overlapping dark locks.
   float cheek=y-.056*x+.49*fuzz;
   vec2 down=vec2(52.*x-21.*y,72.*(y-.236*x+.43*z)+1.72*mottling);
   float tuft=n(down+.36*tufts);
   float silk=n(vec2(101.*(x+.262*z),373.*(y-.193*x+.473*z))+tuft*1.98);
   col*=.642+.19*tuft+.216*silk+.266*dust;
   // Broken scallops under the throat follow the fall of the breast.
   vec2 covert=vec2(46.*(x+.34*z),51.*(y-.34*x-.16*z))+.45*tuft;
   covert.x+=.51*floor(covert.y);
   float hem=fract(covert.y+.81*pow(abs(fract(covert.x)-.5),2.));
   col*=1.+(.114*exp(-hem*9.)-.135*exp((hem-1.)*8.))*(1.-head);
   col+=vec3(.024,.021,.019)*smoothstep(.39,.95,tuft);
   col+=vec3(.034,.042,.061)*back*silk;
   vec2 pearl=vec2(x*86.+z*47.,y*88.+z*51.);
   float dew=smoothstep(.87,.997,n(floor(pearl)))*(1.-smoothstep(.026,.132,length(fract(pearl)-.5)));
   col+=vec3(.55,.62,.65)*dew*smoothstep(.085,.22,y)*top;
   col+=vec3(.046,.027,.011)*chest*tuft;
   col*=.971-.24*head-.518*(1.-smoothstep(.003,.015,abs(cheek-.256)))*smoothstep(.203,.307,x);
   col*=.739+.23*smoothstep(-.199,.021,y)+.148*tufts;
   col+=vec3(.014,.024,.039)*smoothstep(.183,.301,x)*(1.-smoothstep(.011,.032,abs(cheek-.266)));
  }
  col*=grain*(.83+.24*daylight)*(.23+.77*B.x);
  col+=vec3(.118,.149,.167)*edgeLight*(.25+.84*fluff);
 }else if(part==4.||part==7.||part==8.){
  vec2 wp=fisher?vec2(.475,.88):vec2(.99,.145);
  vec2 d=L.xy-(fisher?vec2(.039,.172):vec2(.127,.069));
  float u=dot(wp,d),v=dot(wp.yx*vec2(-1.,1.),d);
  if(part!=7.){
   float cover=smoothstep(-.402,-.06,u+.36*v+fuzz);
   vec3 mantle=fisher?mix(vec3(.009,.137,.253),vec3(.043,.229,.259),cover)
     :mix(vec3(.105,.092,.104),vec3(.217,.164,.138),cover);
   col=mantle*(.55+.54*B.x);
   col=mix(col,fisher?vec3(.052,.165,.205):vec3(.196,.144,.126),.47*smoothstep(-.125,.044,u));
   if(fisher)col+=vec3(.014,.122,.218)*smoothstep(-.032,.102,v);
  }
  if(part==4.){
   float shaft=1.-smoothstep(.016,.107,abs(U.y));
   float barb=sin(612.*u-16.*abs(U.y)+mottling*3.22+dust);
   col*=1.-.133*smoothstep(.67,.964,abs(U.y))+.205*shaft+.108*barb;
   col+=fisher?vec3(.013,.107,.166)*sat(top+.32*edgeLight):vec3(.037,.048,.081)*top;
   if(fisher){
    vec2 flecks=vec2(44.*u+8.*v,47.*v-4.*u)+.22*mottling;
    float fleck=length(fract(flecks)-.5+.36*(ns(floor(flecks)).xy-.5));
    col+=vec3(.139,.387,.456)*(1.-smoothstep(.058,.216,fleck))*
        smoothstep(-.31,-.16,u)*(1.-smoothstep(-.157,.03,u-.44*v))*smoothstep(.07,.79,n(floor(flecks)));
   }
  }
  col*=grain+.087*edgeLight+.156*top;
  col+=vec3(.065,.091,.146)*(.58*daylight+.462*rim);
  if(!fisher){
   float covert=smoothstep(-.27,-.065,u-.27*v);
   float silk=n(vec2(68.*u,602.*(v+.401*z))+.74*fluff+.71*mottling);
   vec3 darkWing=mix(vec3(.094,.084,.09),vec3(.221,.172,.145),covert);
   darkWing+=vec3(.042,.051,.077)*top;
   col=mix(col,darkWing,.298+.39*covert);
   col*=.39+.299*tufts+.323*silk+.327*fluff+.121*grain;
   col+=vec3(.061,.068,.097)*rim;
   col+=flap*vec3(.06,.073,.114)*(.4+.6*top);
   if(part==4.)col+=flap*vec3(.078,.087,.106)*smoothstep(.62,.97,abs(U.y));
  }
 }else if(part==2.||part==9.){
  wet=.061;
  col=part==2.?vec3(.059,.048,.055):fisher?vec3(.817,.255,.054):vec3(.122,.12,.127);
  col*=.68+.12*dust+.27*top;
  if(fisher)col=mix(col,vec3(.671,.444,.368),.44*(1.-smoothstep(.267,.321,x)));
  col+=vec3(.167,.203,.261)*smoothstep(.38,1.,top);
  if(!fisher)col+=vec3(.04,.066,.092)*(.24+.41*daylight);
 }else if(part==5.){
  col*=.866+.293*dust+.087*sin(573.*(x-y)+7.*mottling);
  col+=vec3(.145,.185,.235)*top;
 }else if(part==6.&&fisher){
  float back=smoothstep(.258,.28,y+.005*mottling);
  col=mix(vec3(.853,.839,.703),vec3(.124,.239,.243),back);
  col*=.746+.356*dust+.088*sin(145.*z+9.*mottling);
  col+=vec3(.19,.271,.293)*rim;
  if(B.r<.1)col=vec3(.023,.016,.013);
  wet=.84;
 }
 col*=.94+.205*daylight;
 col+=vec3(.09,.099,.121)*rim*(.29+.42*dust);
 ${eyeLight}
 if(part==21.){
  vec2 uv=(L.xy-(fisher?vec2(.162,.342):vec2(.316,.275)))/(fisher?.0164:.0115);
  float reflection=length((uv-vec2(.181,.291))*vec2(1.,1.143));
  col+=vec3(.78,.718,.67)*(1.-smoothstep(.046,.144,reflection));
  col+=vec3(.068,.127,.151)*smoothstep(.035,.61,uv.y)*(1.-smoothstep(.461,.787,U.y));
  float blink=1.-smoothstep(.011,.073,abs(mod(age,5.67)-2.29));
  float closure=smoothstep(.75,.987,abs(uv.y)+blink);
  col=mix(col,fisher?vec3(.033,.081,.112):vec3(.19,.142,.119),closure*(1.-smoothstep(.84,1.29,U.y)));
 }
`
const flight=`
 float launch=1.-seat;
 if(part==2.||part==9.||part==3.){
  float hinge=fisher?smoothstep(.246,.406,p.x):smoothstep(.39,.45,p.x);
  p.y+=(part==9.?-1.:.81)*(fisher?.029:.009)*caught*catchSize*hinge;
 }else if(part==7.){
  float tip=fisher?1.-smoothstep(-.392,-.157,p.y):1.-smoothstep(-.476,-.235,p.x);
  p.z*=1.+flap*(fisher?.56:.34);
  if(!fisher)p.x-=tip*.048*launch;
  p.y+=tip*(fisher?.012*sin(6.*age):.023*sin(5.*age)-.224*launch);
 }else if(part==5.){
  float tuck=launch*(1.-smoothstep(fisher?-.207:-.35,-.137,p.y));
  p.y+=(fisher?.069:.236)*tuck;
  p.x-=(fisher?.106:.246)*tuck;
 }else if(part==6.){
  vec3 throat=fisher?vec3(.182,.31,0.):vec3(.337,.256,0.);
  vec3 swimming=vec3(p.z,p.y-.263,.41-p.x);
  swimming.z+=.05*smoothstep(.02,.18,p.z)*sin(47.*brookTime);
  p=mix((preyFrame*vec4(swimming,1.)).xyz,mix(throat,p,catchSize),caught);
  norm=mix(mat3(preyFrame)*vec3(norm.z,norm.y,-norm.x),norm,caught);
 }
 float joined=part==6.?caught:1.;
 float neck=part==0.?(fisher?smoothstep(.182,.296,p.y):smoothstep(.147,.257,p.y+.083*(p.x-.264))):
   (part==4.||part==5.||part==7.||part==8.?0.:joined);
 vec3 hinge=fisher?vec3(.044,.245,0.):vec3(.242,.207,0.);
 float turn=glance*neck;
 mat2 yaw=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
 p.xz=hinge.xz+yaw*(p.xz-hinge.xz);
 norm.xz=yaw*norm.xz;
 // Open the angle between head and sternum during take-off. Maintain
 // the line of the bill as the folded wing moves to its flight axis.
 float nod=neck*((fisher?.694:.262)*launch+bow);
 mat2 tip=mat2(cos(nod),sin(nod),-sin(nod),cos(nod));
 p.xy=hinge.xy+tip*(p.xy-hinge.xy);
 norm.xy=tip*norm.xy;
 float bend=-(fisher?.733:.276)*launch*joined;
 mat2 lean=mat2(cos(bend),sin(bend),-sin(bend),cos(bend));
 p.xy=lean*p.xy;
 norm.xy=lean*norm.xy;
 if(part==4.||part==8.){
  vec3 joint=fisher?vec3(.039,.172,.104*sign(p.z)):vec3(.127,.069,.121*sign(p.z));
  joint.xy=lean*joint.xy;
  p-=joint;
  float side=sign(joint.z);
  float reach=smoothstep(.135,.868,B.z);
  float beat=brookTime*(fisher?41.:38.)-.697*reach+.46*sin(brookTime*4.);
  float lift=flap*(1.082*sin(beat)+.158);
  if(part==4.){
   // Sweep the wrist forward on the power stroke. Leading primaries
   // separate and soften at the tips while the short feathers overlap.
   float code=floor(.5*B.x);
   B.x-=2.*code;
   float vaneSide=sin(code*1.04719755);
   float camber=.049*sin(4.17*B.z)+.051*B.y+.009*step(5.5,code)+.006*vaneSide+.005*(1.-abs(U.y));
   vec3 open=vec3(B.y,camber,side*B.z)-joint;
   open.x+=reach*.089*cos(beat);
   open.y+=.061*reach*cos(beat+.7);
   p=mix(p,open,flap);
   norm=mix(norm,vec3(.24*U.y-.04,vaneSide,side*(.21*reach-.126+.083*U.y)),flap);
  }else{
   // The folded mantle flattens against the leading edge, from the
   // shoulder to the carpal joint.
   float extension=clamp(-p.x*2.26,0.,1.);
   vec3 leading=vec3(-.034+.041*extension+.67*p.y,
     .022+.23*side*p.z+.022*sin(extension*2.37),side*(.078+.289*extension))-joint;
   p=mix(p,leading,flap);
   norm=mix(norm,vec3(norm.y,side*norm.z,-side*norm.x),flap);
  }
  mat2 roll=mat2(cos(lift),side*sin(lift),-side*sin(lift),cos(lift));
  p.zy=roll*p.zy;
  norm.zy=roll*norm.zy;
  p+=joint;
 }
 if(part==0.||part==4.||part==8.){
  p.y-=(.0036*sin(5.19*age)+.0017*sin(8.17*age))*(1.-flap)*(1.-smoothstep(-.106,.069,p.y));
 }
 // Flex the legs above the toes, preserving contact with stone or wood.
 float crouch=seat*(part==5.?smoothstep(-.352,-.156,p.y):joined);
 if(!fisher){
  p.y-=crouch*.044*pulseDown;
  if(part==0.)p.y+=launch*.049*(1.-smoothstep(-.163,.074,p.y));
 }
`
export function brookBirds(context,targets){
 const clocks=[]
 for(const f of [true,false]){
  const id=f?'kingfisher':'dipper'
  const clock={offset:0,period:f?23:29,peak:f?4.24:7.69}
  const seat={value:1},bow={value:0},pulseDown={value:0}
  const glance={value:0},flap={value:0},catchSize={value:0},caught={value:1},preyFrame={value:new Matrix4()}
  const prey=new Object3D()
  const birdContext={...context,skinDecl:(context.skinDecl??"")+"uniform float flap;"}
  const info=colony(birdContext,id,[f?.258:.267],k=>bird(k,f),(t,o)=>{
   flap.value=birdPose(t,o,f)
   const a=wrap(t,clock.period)
   seat.value=perched(a,f)
   const down=pulse(1.1,1.37,1.47,1.86,wrap(t,f?5.73:3.864))
   pulseDown.value=down
   bow.value=seat.value*(.046*sin(2.8*t)-.209*down-.057*sin(1.633*t))
   glance.value=seat.value*((f?.718:.037)+.174*sin(1.013*t)+.111*Math.tanh(3*sin(t*1.75)+sin(3.11*t)))
   catchSize.value=f?1-ease(8.6,9,a):1-ease(12.4,12.67,a)
   // Join the world-space approach to the moving bill just at contact.
   // Fade in the next visitor to the pool before the clock loops.
   const time=a>clock.period-3?a-clock.period:a
   const hit=f?3.91:7.08
   caught.value=ease(hit-.104,hit,time)
   if(caught.value<1){
    catchSize.value=1
    prey.scale.setScalar(o.scale.x*ease(-3,-1.6,time))
    if(f)prey.position.set(-.38+.174*(hit-time),1.443+.021*sin(time*3.3),-2.708+.04*sin(time))
    else prey.position.set(2.929+.018*sin(3.2*time),.749+.022*sin(2.76*time),-3.393)
    prey.updateMatrix()
    o.updateMatrix()
    preyFrame.value.copy(o.matrix).invert().multiply(prey.matrix)
   }
  },'bool fisher='+f+';'+feathers,'bool fisher='+f+';'+flight,clock,{seat,bow,pulseDown,glance,flap,catchSize,caught,preyFrame})
  info.o.frustumCulled=false
  clocks.push(clock)
  const view=new Object3D()
  portrait(context,targets,info,f?[3.79,.376,.547]:[5.021,.298,.424],f?[-.982,2.109,-2.89]:[3.592,1.392,-4.11],{
   clock,still:f?[3.75,1.944,2.1]:[4.24,1.89,2.18],
   track(t,out){
    birdPose(t,view,f)
    return out.copy(view.position)
   }
  })
 }
 return clocks
}
