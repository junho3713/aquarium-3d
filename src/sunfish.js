import {Float32BufferAttribute} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {section} from './anatomy.js'
import {finishSurface} from './field-detail.js'

const {PI,cos,sin,sqrt,exp,abs,min,max,round}=Math,tau=2*PI
const bell=x=>exp(-x*x)
const mix=(a,b,t)=>a+(b-a)*t
function ramp(a,b,x){
 const q=min(1,max(0,(x-a)/(b-a)))
 return q*q*(3-2*q)
}

// Longitudinal sections in mola.png. Work out from the mouth cavity,
// roll over the beak and the outer lip, then across the leathery flank.
// The last two controls curve the mouth corners and offset the two jaws.
const face=[
 [70,499.97,500.03,.04,0,0],[61,495,505,9,6,0],
 [49,490,506,14,10,.5],[36,488,506,16,13,1.8],
 [28,485,508,18,17,1.8],[24,480,516,21,19,2.2],
 [27,471,527,24,18,2.1],[34,455,547,30,14,1.1],
 [45,438,568,40,9,0],[62,420,597,52,3,0]
]
const body=face.concat([
 [79,406,623,64],[102,389,648,74],[133,368,676,85],
 [169,344,699,94],[212,323,723,102],[251,308,738,107],
 [286,298,747,110],[333,290,753,112],[388,281,752,111],
 [425,277,747,106],[471,282,739,96],[509,292,732,84],
 [537,299,727,74],[557,303,724,64]
].map(row=>[...row,0,0]))
const dorsal=[
 [369,584,325,41,-14],[405,590,284,35,-15],[436,596,248,28,-12],
 [460,597,214,23,-8],[487,600,160,18,-4],[516,601,105,14,-2],
 [547,599,52,9,-1],[566,595,26,6,0],[578,591,19,3,0],[585,585,17,0,0]
]
const anal=[
 [363,569,699,40,12],[388,572,735,35,13],[409,569,774,28,11],
 [427,564,828,24,8],[445,551,881,20,6],[462,541,936,15,4],
 [480,533,976,12,2],[494,527,997,6,0],[504,521,1004,3,0],[513,513,1006,0,0]
]
const pectoral=[
 [269,518,542,83,14],[279,507,547,104,15],[296,486,550,121,14],
 [316,463,552,138,11],[336,451,546,152,9],[349,456,539,164,7],
 [360,470,526,169,5],[367,487,510,172,3],[369,498,498,173,0]
]
function flank(row,c,s){
 const [x,top,bottom,r,corner,offset]=row
 const y=mix(top,bottom,.5-.5*c)
 let z=r
 const eye=bell((x-133)/29)*bell((y-461)/27)
 const brow=bell((x-137)/49)*bell((y-428+.083*(x-133))/12)
 const slit=bell((x-252)/20)*bell((y-500)/33)
 const cheek=bell((x-186)/76)*bell((y-567)/43)
 const crest=bell((x-128)/95)*bell((y-394+.56*(x-133))/8.2)
 const trough=y-588+.21*(x-255)
 const ridge=bell((x-321)/121)*(5*bell(trough/19)-4*bell((trough+16)/9))
 const wrinkle=x+7.8*sin(y*.021)+.071*(y-451)
 const fold=3.47*bell((wrinkle-497)/7.8)-2.67*bell((wrinkle-506)/6)
 z+=5.6*brow-7.16*eye-3.48*slit+4.47*cheek+4.4*crest+ridge+fold
 z+=2.8*bell((x-284)/25)*bell((y-522)/35)
 return [x+s*s*corner+c*offset,y,s*z]
}
function depthAt(x,y){
 let left=8/(body.length-1),right=.95
 for(let i=0;i<15;i++){
  const m=(left+right)*.5
  if(section(body,m)[0]<x)left=m
  else right=m
 }
 const row=section(body,(left+right)*.5)
 const c=1-2*(y-row[1])/(row[2]-row[1])
 return flank(row,c,sqrt(max(0,1-c*c)))[2]
}

function trunk(add){
 const length=3*(body.length-1),n=length+19
 const groups=Array.from({length:length+1},(_,i)=>section(body,i/length))
 // The broad clavus is the continuation of the skin. Each of its seven
 // rounded scallops folds into a shared thin trailing border. Neither
 // the animated crease nor the space behind it needs an alpha cutout.
 add(n,84,(u,v)=>{
  const i=round(n*u),a=tau*v,c=cos(a),s=sin(a)
  const angle=Math.acos(c)/PI
  const [x,y,z]=flank(groups[min(length,i)],c,s)
  if(i<=length)return [x,y,z,0,min(0,i/21-1),angle]
  const w=(i-length)/(n-length),r=abs(s)
  const notch=(1-abs(sin(7*a+.031*sin(11*a))))**1.27
  const end=605+134*r**.90+2.9*r*sin(9*a)*s-13.4*r*notch
  const height=520-209*c+9.25*c*notch
  const fold=1-.089*bell((w-.287)/.074)+.052*bell((w-.36)/.065)
  const ridge=1-.26*notch*w+.051*cos(34*a)*sin(w*PI)
  const span=z*(1-w)**.554*fold*ridge
  return [mix(x,end,w),mix(y,height,w),span,0,w,angle]
 })
}

// No pole in the pupil. The camera sees a continuous cornea that turns
// under two wrinkled lids. The short opercular opening is also inset,
// so the flap can move over a shaded slit while the fish ventilates.
function head(add){
 for(const side of [-1,1]){
  add(28,28,(u,v)=>{
   const a=2*u-1,b=2*v-1
   const i=1.93*a*sqrt(1-.5*b*b),j=1.93*b*sqrt(1-.5*a*a)
   const r=Math.hypot(i,j),x=133+20.6*i,y=461+19.2*j-.94*i
   const cap=11.37-5.84*r*r
   const lid=3.08+3.72*bell((r-1.047)/.159)+1.36*bell((r-1.436)/.135)
   const h=mix(cap,lid,ramp(.84,1.02,r))-1.08*j*ramp(.67,1.1,r)-10*ramp(1.38,1.89,r)
   return [x,y,side*(depthAt(x,y)+h),4,i,j]
  })
  add(20,24,(u,v)=>{
   const a=2*u-1,b=2*v-1
   const x=252+24*a+4.8*b-4*b*b,y=500+38*b
   // Continuous cheek on the leading side. Only the short, trailing
   // margin rises above the skin as water passes under the operculum.
   const r=Math.hypot(a,.87*b)
   const arc=a-.338+1.03*b*b-.074*b
   const flap=2.68*bell((a+.094)/.49)*bell(b/.607)
   const edge=bell(b/.458)*(1.67*bell((arc+.111)/.136)-1.16*bell((arc-.054)/.105))
   const h=1.72+flap+edge-7.73*ramp(.54,.869,r)
   return [x,y,side*(depthAt(x,y)+h),5,a,b]
  })
 }
}

function fins(add){
 for(const upper of [true,false]){
  add(36,24,(u,v)=>{
   const [lead,back,h,r,tilt]=section(upper?dorsal:anal,u)
   const c=cos(tau*v),s=sin(tau*v),chord=.5-.5*c
   const ray=sin(68*chord+2.7*u+1.19*sin(11*chord))
   const x=mix(lead,back,chord)+sin(PI*u)**2*chord**2*(1.2*sin(33*u)+.7*sin(46*u))
   const z=r*s*(1+.382*c+.073*ray)+1.31*sin(PI*u)*sin(8*u)
   return [x,h+tilt*c,z,upper?1:2,u,chord]
  })
 }
 for(const side of [-1,1]){
  add(26,22,(u,v)=>{
   const [x,top,bottom,span,r]=section(pectoral,u)
   const c=cos(tau*v),s=sin(tau*v),chord=.5-.5*c
   const rib=sin(chord*49+u*3.1)
   const thickness=r*s*(1+.179*c+.085*rib)
   const y=mix(top,bottom,chord)+1.47*sin(PI*u)*rib
   return [x+.47*thickness,y,side*(span-.79*thickness),6,side*u,chord,x,y]
  })
 }
}



// The collision grid calls the same rotations on its coarse body probes.
// Both tall fins push laterally together. Their trailing portions lag,
// and a small change of incidence turns the blades on the return stroke.
function pivot(p,a,b,cx,cy,angle){
 const x=p[a]-cx,y=p[b]-cy,c=cos(angle),s=sin(angle)
 p[a]=cx+c*x-s*y
 p[b]=cy+s*x+c*y
}
export function poseSunfish(p,scale,time){
 const seed=scale*13.7
 const phase=time*(1.84+.13*sin(2.9*scale))+seed+.24*sin(time*.836+seed*.43)
 const effort=.812+.176*cos(.462*time+seed+.429*sin(.59*time))
 if(abs(p.y)>.279&&p.x<.068){
  const side=Math.sign(p.y),u=min(1,(abs(p.y)-.279)/.413)
  const w=effort*ramp(.012,.47,u)*(.784+.216*u)*ramp(.068,.014,p.x)
  const a=phase-.69*u+.104*side
  const axis=side>0?-.167-.127*u:-.126-.060*u
  pivot(p,'x','z',axis,0,.227*w*cos(a-.22))
  pivot(p,'y','z',.279*side,0,.392*side*w*sin(a))
 }
 if(p.x<-.283){
  const fin=ramp(-.283,-.494,p.x)*(1-ramp(.226,.359,abs(p.y)))
  pivot(p,'x','z',-.283,0,fin*(.131*sin(.741*time+seed)+.068*sin(phase-1.73)))
 }
 pivot(p,'x','y',0,0,.026*sin(.578*time+seed)+.018*cos(2*phase-.478))
 pivot(p,'x','z',0,0,.032*effort*sin(phase+1.286))
 pivot(p,'y','z',0,0,.049*sin(.64*time+seed)+.031*effort*cos(phase-.61))
 return p
}
const motion=`
 float scale=length(modelMatrix[0].xyz);
 float seed=scale*13.7;
 float phase=t*(1.84+.13*sin(2.9*scale))+seed+.24*sin(t*.836+seed*.43);
 float effort=.812+.176*cos(.462*t+seed+.429*sin(.59*t));
 float breath=.5+.5*sin(phase*.723+.16*sin(phase*1.316));
 if(abs(p.y)>.279&&p.x<.068){
  float side=sign(p.y),u=min(1.,(abs(p.y)-.279)/.413);
  float w=effort*smoothstep(.012,.47,u)*(.784+.216*u)*(1.-smoothstep(.014,.068,p.x));
  float a=phase-.69*u+.104*side;
  float axis=side>0.?-.167-.127*u:-.126-.060*u;
  float twist=.227*w*cos(a-.22);
  mat2 pitch=mat2(cos(twist),sin(twist),-sin(twist),cos(twist));
  p.xz=pitch*(p.xz-vec2(axis,0.))+vec2(axis,0.);
  norm.xz=pitch*norm.xz;
  float sweep=.392*side*w*sin(a);
  mat2 row=mat2(cos(sweep),sin(sweep),-sin(sweep),cos(sweep));
  p.yz=row*(p.yz-vec2(.279*side,0.))+vec2(.279*side,0.);
  norm.yz=row*norm.yz;
 }
 if(p.x<-.283){
  float fin=smoothstep(.283,.494,-p.x)*(1.-smoothstep(.226,.359,abs(p.y)));
  float a=fin*(.131*sin(.741*t+seed)+.068*sin(phase-1.73));
  mat2 steer=mat2(cos(a),sin(a),-sin(a),cos(a));
  p.xz=steer*(p.xz+vec2(.283,0.))-vec2(.283,0.);
  norm.xz=steer*norm.xz;
 }
 if(B.x>5.5){
  float side=sign(B.y);
  float fan=smoothstep(.18,.96,abs(B.y))*(.237+.153*sin(phase*1.28-.44*side-.56*abs(B.y)));
  float a=side*fan;
  mat2 feather=mat2(cos(a),sin(a),-sin(a),cos(a));
  vec2 root=vec2(.141,.14*side);
  p.xz=feather*(p.xz-root)+root;
  norm.xz=feather*norm.xz;
 }else if(B.x>4.5){
  float lift=smoothstep(.313,.982,breath);
  float lip=B.y-.225+1.03*B.z*B.z-.074*B.z;
  float flap=exp(-17.*lip*lip-6.7*B.z*B.z);
  p.z+=sign(p.z)*.0038*flap*lift;
  p.x+=.00114*flap*lift;
  B.x+=.25*lift;
 }else if(B.x<.5&&B.y<0.){
  float flex=-B.y;
  p.y+=flex*(p.y-.0155)*.38*(breath-.61);
  p.x+=.003*flex*(.48-breath);
 }
 float nod=.026*sin(.578*t+seed)+.018*cos(2.*phase-.478);
 float yaw=.032*effort*sin(phase+1.286);
 float bank=.049*sin(.64*t+seed)+.031*effort*cos(phase-.61);
 mat2 r=mat2(cos(nod),sin(nod),-sin(nod),cos(nod));
 p.xy=r*p.xy; norm.xy=r*norm.xy;
 r=mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw));
 p.xz=r*p.xz; norm.xz=r*norm.xz;
 r=mat2(cos(bank),sin(bank),-sin(bank),cos(bank));
 p.yz=r*p.yz; norm.yz=r*norm.yz;
`

const dermis=`
 vec2 pixel=U*vec2(1536.,1024.);
 float x=pixel.x,y=pixel.y;
 vec2 q=L.xy+vec2(.293,.782)*L.z;
 float fine=n(q*791.);
 float hetero=fb(q*84.);
 float misting=fb(q*17.);
 float aa=length(fwidth(L));
 float closeUp=1.-smoothstep(.0016,.0087,aa);
 float iris=length(B.yz);
 float glow=.078;
 float occlusion=1.;
 float height=.00173*(fine-.5)+.00305*(hetero-.5);
 float pale=smoothstep(552.,753.,y+.12*(x-275.)+61.*(misting-.5));
 // The full-resolution image contains the near flipper and its shadow.
 // Recover clean flank from the same plate on both sides of the joint.
 vec4 plate=texture(pattern,U);
 vec2 patchUV=vec2(443.+68.*sin(8.73*q.x),487.+134.*sin(7.91*q.y))/vec2(1536.,1024.);
 vec3 leather=texture(pattern,patchUV).rgb;
 vec3 base=mix(leather,plate.rgb,smoothstep(.73,.976,plate.a));
 // Replace the dark photographed gill on both adjoining surfaces with
 // a continuous swatch of skin before drawing the moving posterior lip.
 vec2 operculum=(pixel-vec2(252.,500.))/vec2(24.,35.);
 vec3 flank=texture(pattern,(pixel+vec2(151.,-32.))/vec2(1536.,1024.)).rgb;
 base=mix(base,flank,1.-smoothstep(.94,1.49,length(operculum)));
 if(B.x<.5){
  vec2 shoulder=(pixel-vec2(321.,505.))/vec2(55.,56.);
  shoulder.x+=.249*shoulder.y;
  float anchor=1.-smoothstep(.883,1.266,length(shoulder));
  base=mix(base,leather,.984*anchor);
  base=mix(base,vec3(.629,.595,.532),.19*pale);
  // Parallel ridges bunch at the insertions of the two propulsive fins.
  float creaseX=x+5.7*sin(y*.031)+4.11*(hetero-.5);
  float joint=smoothstep(330.,430.,x)*(1.-smoothstep(585.,645.,x));
  float start=y-273.-.218*(x-411.)+6.*(hetero-.5);
  float end=y-752.+.21*(x-402.)+7.*(hetero-.5);
  float collar=joint*(exp(-abs(start)*.252)+.58*exp(-abs(start-12.)*.32)+
   exp(-abs(end)*.281)+.67*exp(-abs(end+12.)*.25));
  float fold=abs(creaseX-618.+.00126*(y-519.)*(y-519.));
  float hinge=exp(-fold*.172)+.62*exp(-abs(fold-12.)*.359);
  float arch=y-585.+.216*(x-252.)+7.*sin(.043*x)+6.11*(hetero-.5);
  float furrow=exp(-abs(arch)*.152)*smoothstep(206.,335.,x)*(1.-smoothstep(422.,543.,x));
  float cheek=y-562.+.164*(x-155.)+.00193*(x-182.)*(x-182.)+8.*(hetero-.5)+5.7*sign(L.z);
  float gather=exp(-abs(cheek)*.261)+.61*exp(-abs(cheek-14.-6.*misting)*.214);
  gather*=smoothstep(72.,156.,x)*(1.-smoothstep(193.,289.,x));
  float belly=y-655.+.0018*(x-303.)*(x-303.)+14.*misting+11.*sign(L.z);
  float pleat=exp(-abs(belly)*.162)*(1.-smoothstep(41.,166.,abs(x-311.)));
  float creases=.56*collar+.47*hinge+.46*furrow+.216*gather+.167*pleat;
  base*=1.-.541*creases;
  height-=.00674*creases;
  float pores=smoothstep(.61,.926,n(q*286.+.379*hetero));
  base*=1.-.101*pores*closeUp;
  height-=.000664*pores;
  vec2 nostril=(pixel-vec2(79.,452.))/vec2(3.73,4.61);
  float nares=length(nostril);
  base=mix(base,vec3(.077,.068,.052),1.-smoothstep(.64,.98,nares));
  base+=vec3(.111,.093,.071)*exp(-abs(nares-1.17)*6.4);
  height-=.00246*(1.-smoothstep(.33,1.02,nares));
  // Continue the leather onto the seven pads of the clavus.
  if(B.y>0.){
   float notch=abs(sin(21.991*B.z));
   float raysInFin=.5+.5*sin(106.81*B.z+3.52*B.y+2.1*hetero);
   float edge=smoothstep(.489,.98,B.y);
   base*=.935+.094*notch+.062*raysInFin*edge;
   base+=vec3(.153,.132,.098)*edge*notch*notch*smoothstep(.39,.754,misting);
   occlusion*=1.-.168*exp(-23.*abs(B.y-.29));
   height+=.0013*raysInFin*edge;
  }else if(B.y<0.){
   // Rounded, unbroken beak plate behind the loose, weathered lip.
   float a=-B.y+.037*(hetero-.5);
   float ridges=.5+.5*cos(58.*B.z+6.*hetero);
   vec3 lip=vec3(.577,.436,.354)*(.786+.159*ridges+.193*hetero);
   float inner=smoothstep(.413,.584,a);
   float plateLine=exp(-abs(a-.555)*29.)*(1.-smoothstep(.281,.43,abs(B.z-.48)));
   vec3 tissue=mix(lip,vec3(.074,.046,.043),inner);
   tissue+=vec3(.319,.266,.178)*plateLine;
   base=mix(base,tissue,smoothstep(.018,.259,a));
   height+=.00181*ridges;
   occlusion*=1.-.67*inner;
   glow=.044;
  }
  float socket=length((pixel-vec2(133.,461.))/vec2(32.,31.));
  occlusion*=.655+.345*smoothstep(.55,1.37,socket);
  float axilla=length((pixel-vec2(290.,528.))/vec2(35.,26.));
  occlusion*=.613+.387*smoothstep(.46,1.231,axilla);
 }else if(B.x<2.5){
  float u=B.y;
  float groove=sin(68.*B.z+2.7*u+1.19*sin(11.*B.z)+1.61*(hetero-.5));
  float margin=1.-smoothstep(.034,.291,min(B.z,1.-B.z));
  float wear=smoothstep(.34,.67,hetero*.59+misting*.41)*margin;
  base=mix(base,vec3(.193,.181,.179),.23);
  base*=.714+.114*hetero+.165*misting+.052*groove;
  base+=vec3(.096,.088,.066)*wear;
  height+=.0023*groove*smoothstep(.16,.68,u);
  occlusion=.682+.318*smoothstep(.019,.32,u);
  glow=.048;
 }else if(B.x>5.5){
  float rayAngle=83.*B.z+2.36*abs(B.y)+1.3*(hetero-.51);
  float ray=.5+.5*cos(rayAngle);
  float fold=.5+.5*cos(rayAngle+1.6);
  float lengthwise=smoothstep(.03,.852,abs(B.y));
  vec3 ochre=mix(vec3(.516,.381,.213),vec3(.804,.626,.323),.34*hetero+.63*ray);
  float view=sat(abs(dot(norm,rd)));
  base=mix(leather,ochre,.36+.35*lengthwise+.18*ray);
  base=mix(base,vec3(.556,.648,.621),.33*lengthwise*(1.-ray)*view);
  base*=.856+.096*fold+.137*ray+.094*hetero;
  height=.00131*(ray-.4)*lengthwise;
  occlusion=.67+.33*lengthwise;
  glow=.061;
 }else if(B.x>4.5){
  float lift=sat(4.*(B.x-5.));
  float arc=B.y-.338+1.03*B.z*B.z-.074*B.z+.028*(hetero-.5);
  float taper=1.-smoothstep(.243,.536,abs(B.z));
  float width=.021+.047*lift*taper;
  float line=(1.-smoothstep(width,width+.049,abs(arc)))*taper;
  float edge=exp(-abs(arc+.124)*11.)*taper;
  float oval=length(vec2((B.y+.117)*1.21,B.z));
  base*=1.+.107*(1.-smoothstep(.135,.581,oval))+.116*edge;
  base*=1.-(.485+.249*lift)*line;
  height+=.00054*edge-.00097*line;
  glow=.056;
 }else{
  float lid=exp(-abs(iris-1.29)*9.3);
  base=mix(vec3(.127,.108,.089),base,smoothstep(.89,1.49,iris));
  base*=1.-.28*lid;
  height*=smoothstep(.83,1.39,iris);
  height-=.00156*lid;
 }
 float value=dot(base,vec3(.297,.587,.116));
 norm=microNormal(P,norm,(height+.0036*(value-.37))*closeUp);
 top=sat(norm.y);
 facing=sat(dot(norm,sun));
 float light=caustic(P,1.74);
 vec3 sky=reflect(rd,norm);
 float sheen=pow(sat(dot(sky,normalize(vec3(-.39,1.,-.12)))),18.);
 float rim=pow(sat(1.+dot(norm,rd)),3.);
 float diffuse=.608+.339*top+.409*facing+(.159+.851*top)*light;
 col=base*vec3(.866,.969,1.064)*diffuse*occlusion*(.826+.219*hetero+.078*fine);
 col+=vec3(.459,.699,.829)*glow*(1.13*rim+1.26*sheen+top*top)*(.39+.61*top);
 col+=vec3(.048,.063,.076)*sat(-norm.y);
 if(B.x>3.5&&B.x<4.5){
  vec3 dome=normalize(N);
  if(dot(dome,rd)>0.)dome=-dome;
  vec3 halfRay=(sun-rd)/max(.001,length(sun-rd));
  float gleam=pow(sat(dot(dome,halfRay)),118.);
  vec3 mirror=reflect(rd,dome);
  float window=pow(sat(mirror.y),4.);
  float band=exp(-54.*(mirror.y-.48)*(mirror.y-.48));
  float fibre=.826+.13*sin(74.*B.y)*cos(77.*B.z+3.*hetero)+.221*hetero;
  float disc=smoothstep(.595,.655,iris)*(1.-smoothstep(.702,.774,iris));
  vec3 lens=vec3(.013,.021,.027)+vec3(.092,.219,.293)*fibre*disc*(.85+.22*B.z);
  lens+=vec3(.526,.728,.855)*(.238*gleam+.117*window+.046*band+.036*rim);
  col=mix(lens,col,smoothstep(.797,.935,iris));
  norm=dome;
 }
 vec3 att=exp(-vec3(.081,.056,.042)*max(.0,d-3.));
 col=mix(water(rd),bounceLight(col,norm,rd),att)+rays(rd,d)*.54;
`

export function buildSunfish({grid,material,map}){
 const parts=[],grids=[]
 function add(n,m,fn){
  const uv=[],tint=[]
  const g=grid(n,m,(u,v)=>{
   const [x,y,z,id,h,k,tx=x,ty=y]=fn(u,v)
   uv.push(tx/map.w,ty/map.h)
   tint.push(id,h,k)
   return [(381-x)/711,(511-y)/711,z/711]
  })
  g.setAttribute('uv',new Float32BufferAttribute(uv,2))
  g.setAttribute('tint',new Float32BufferAttribute(tint,3))
  grids.push([n,m])
  parts.push(g)
 }
 trunk(add)
 head(add)
 fins(add)
 const geometry=finishSurface(mergeGeometries(parts),grids)
 geometry.userData.species='mola'
 geometry.computeBoundingBox()
 geometry.computeBoundingSphere()
 geometry.boundingSphere.radius+=.024
 const mat=material(dermis,motion,{},{pattern:{value:map.tex}},'uniform sampler2D pattern;')
 return [geometry,mat]
}
