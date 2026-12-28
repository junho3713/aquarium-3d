import {pigment} from './cretaceous-pigment.js'
import {sculpt} from './brook-kit.js'
import {section} from './anatomy.js'
import {channel,eye,eyeLight,ink,shade,crease} from './east-sculpt.js'
import {paddle,scull,bell,ramp} from './east-form.js'

const {PI,sin,cos,abs,sqrt,max,min}=Math
const gray=[.172,.213,.204],enamel=[.822,.758,.597],gum=[.198,.103,.092]

// The crescent is asymmetrical. The lower lobe continues the bend
// of the spine while the skin pulls taut over a shorter upper blade.
const spine=[
 [-.461,-.034,.054,.0001,.104,-.511,-.516],
 [-.452,-.027,.06,.0034,.104,-.501,-.511],
 [-.432,-.018,.064,.007,.101,-.47,-.502],
 [-.406,-.008,.061,.012,.091,-.43,-.474],
 [-.379,.002,.046,.015,.072,-.38,-.417],
 [-.342,.005,.031,.018,.043,-.343,-.364],
 [-.307,.004,.026,.02,.031],[-.283,.002,.029,.021,.03],
 [-.248,.003,.034,.026,.034],[-.195,.004,.043,.035,.044],
 [-.147,.005,.051,.043,.05],[-.105,.006,.058,.049,.056],
 [-.044,.007,.067,.056,.064],[.025,.009,.074,.066,.077],
 [.091,.01,.067,.072,.075],[.15,.009,.069,.076,.077],
 [.206,.007,.069,.076,.076],[.247,.004,.068,.074,.066],
 [.286,.001,.067,.072,.058],[.309,-.002,.071,.071,.053],
 [.327,-.005,.074,.069,.052]
].map(([x,y,r,w,b,a=x,c=x])=>[x,y,r,w,b,a,c])
const upper=[
 [.327,-.005,.074,.069],[.342,-.003,.074,.068],
 [.359,.002,.069,.064],[.377,.003,.063,.059],
 [.391,.002,.059,.055],[.408,-.001,.053,.05],
 [.427,-.004,.049,.046],[.446,-.006,.045,.041],
 [.464,-.006,.04,.036],[.479,-.006,.035,.03],
 [.492,-.005,.029,.023],[.5,-.005,.021,.016],
 [.505,-.006,.012,.009],[.507,-.006,.0001,.0001]
]
const lower=[
 [.327,-.005,.052,.069],[.341,-.005,.052,.067],
 [.361,-.002,.053,.064],[.382,-.002,.048,.057],
 [.402,-.005,.04,.049],[.428,-.009,.031,.043],
 [.451,-.012,.025,.036],[.474,-.012,.022,.028],
 [.49,-.011,.017,.022],[.5,-.012,.011,.013],
 [.502,-.012,.007,.007],[.503,-.012,.0001,.0001]
]
const fore=[
 [.246,.158,.041,-.02,.026,.004],[.251,.167,.068,-.031,.025,.009],
 [.239,.162,.089,-.039,.018,.01],[.219,.141,.108,-.045,.015,.012],
 [.196,.117,.128,-.053,.013,.011],[.169,.096,.146,-.06,.01,.01],
 [.141,.082,.159,-.064,.008,.008],[.119,.076,.168,-.066,.005,.006],
 [.095,.078,.174,-.066,.003,.003],[.081,.08,.177,-.064,.0001,0]
]
const hind=[
 [-.062,-.151,.031,-.012,.021,0],[-.058,-.142,.047,-.025,.019,.006],
 [-.069,-.148,.065,-.03,.015,.007],[-.081,-.163,.08,-.035,.012,.009],
 [-.103,-.174,.099,-.043,.011,.01],[-.125,-.183,.118,-.048,.009,.01],
 [-.146,-.192,.133,-.049,.007,.008],[-.17,-.196,.142,-.05,.004,.004],
 [-.194,-.195,.146,-.051,.0001,0]
]
function breadth(x,y,h,w){
 const shoulder=bell((x-.204)/.047)+.69*bell((x+.14)/.04)
 const muscle=.0061*bell((x-.349)/.023)*bell((y-.004)/.034)
 const orbit=.0047*bell((x-.389)/.013)*bell((y-.019)/.009)
 const brow=.0043*bell((x-.385)/.02)*bell((y-.03)/.006)
 const ridge=.0026*bell((x-.432)/.037)*bell((y-.02)/.007)
 const keel=bell((x+.199)/.11)*bell((abs(h)-.84)/.27)
 return w*(1+.29*ramp((x-.242)*13)*h*h-.17*keel)
  +.014*shoulder*bell((y+.022)/.028)+muscle+1.64*brow-orbit+ridge
  +.0026*bell((x-.293)/.046)*cos(332*x+9*h+sin(h*4))*bell((h+.28)/.61)
}
function torso(k){
 const rings=156
 const stations=Array.from({length:rings+1},(_,j)=>section(spine,j/rings))
 const g=k.surface(rings,56,(u,a)=>{
  const [x,mid,r,w,b,hi,lo]=stations[Math.round(u*rings)],h=sin(a)
  const y=mid+(h>0?r:b)*h
  return k.V(x+((h>0?hi:lo)-x)*abs(h)**(h>0?1.46:1.21),y,cos(a)*breadth(x,y,h,w))
 },gray,0)
 channel(g,i=>sin(PI*Math.floor(i/(rings+1))/28))
 for(const s of [-1,1]){
  // The forelimb hangs below the ribcage. Smaller pelvic paddles
  // sweep further back and stay closer to the tail.
  paddle(k,s,fore.map(([a,b,z,y,h,r])=>[a-.52*(z-.04),b-.52*(z-.04),z,y+.071*(z-.04),h*(1+.43*bell((z-.071)/.031)),r]),gray,1,5)
  paddle(k,s,hind.map(([a,b,z,y,h,r])=>[a-.037-.44*(z-.03),b-.037-.44*(z-.03),z*.88,y+.06*(z-.03),h*1.124,r]),gray,2,5)
 }
 return g
}

function jaw(k,trunk,ventral){
 const sign=ventral?-1:1,rows=ventral?lower:upper
 const n=65,m=28
 const slices=Array.from({length:n+1},(_,i)=>section(rows,i/n))
 const slice=x=>{
  let j=1
  while(j<n&&slices[j][0]<x)j++
  const a=slices[j-1],b=slices[j]
  const t=min(1,max(0,(x-a[0])/(b[0]-a[0])))
  return a.map((v,i)=>v+(b[i]-v)*t)
 }
 const cheek=(x,y)=>{
  const [,mid,r,w]=slice(x),h=(y-mid)/r
  return sqrt(max(0,1-h*h))*breadth(x,y,h,w)
 }
 const outer=k.add(k.grid(n,m,(u,v)=>{
  const [x,mid,r,w]=slices[Math.round(u*n)],h=sign*sin(PI*v)
  const y=mid+r*h
  return [x,y,cos(PI*v)*breadth(x,y,h,w)]
 }),gray,ventral?5:4)
 channel(outer,i=>sign*sin(PI*Math.floor(i/(n+1))/m))
 // Align the two split arcs of the jaw with the last unsplit ring.
 const a=trunk.attributes.normal,b=outer.attributes.normal
 for(let j=0;j<=m;j++){
  const rings=a.count/(2*m+1)-1
  const root=rings+(rings+1)*(ventral?2*m-j:j),idx=(n+1)*j
  const blend=k.V().fromBufferAttribute(a,root).addScaledVector(k.V().fromBufferAttribute(b,idx),sign).normalize()
  a.setXYZ(root,...blend)
  b.setXYZ(idx,...blend.multiplyScalar(sign))
  b.setXYZ(idx+n,-sign,0,0)
 }
 k.add(k.grid(n,22,(u,v)=>{
  const [x,y,r,w]=slices[Math.round(u*n)],z=2*v-1
  const arch=(.29*(1-z*z)-.079*bell((abs(z)-.84)/.125))*ramp((x-.327)*35)
  return [x,y+sign*r*arch,z*breadth(x,y,0,w)]
 }),gum,ventral?9:8)
 for(const s of [-1,1]){
  const edge=slices.map(([x,y],i)=>{
   const w=.00018+.00248*abs(sin(PI*i/n))**.582
   return [x,y+sign*w*.29,s*(cheek(x,y)-.39*w),w,.71*w]
  })
  k.sweep(edge,shade(gray,.76),ventral?7:6,7,1)
  // Recurved crowns are buried in the gum and staggered on occlusion.
  for(let i=0;i<(ventral?15:21);i++){
   const inner=i>=15,t=inner?(i-15)/5:i/14
   const x=inner?.366+.044*t:.352+.142*t+(ventral?-.0045:0)
   const [,y]=slice(x),w=cheek(x,y)
   const h=(.0061+.0081*sin(t*2.69)+.0031*cos(1.78*i))*(inner?.57:ventral?.734:1)*(.906+.119*cos(4.19*i+s))
   const z=w*(inner?.451:ventral?.749:.849)
   k.surface(7,9,(u,a)=>{
    const r=h*(.273+.052*sin(i*3.83+s))*(1.008-u)**.68
    return k.V(x+r*cos(a)-h*(.039*u+.278*u*u),y-sign*h*(u-(inner?.44:.235)),
     s*(z+r*sin(a)-.171*h*u*u))
   },enamel,ventral?11:10)
  }
  if(!ventral){
   eye(k,s,.389,.019,cheek,.00635,gray,[.734,.429,.122],.789)
   // A heavy orbital shelf and folds running into the jaw hinge.
   crease(k,s,cheek,[[.349,.023,.04],[.369,.033,.82],[.383,.034,1],
    [.395,.03,.93],[.412,.025,.22]],.00367,shade(gray,1.37),4)
   for(let j=0;j<3;j++){
    const x=.333+j*.0092
    crease(k,s,cheek,[[x+.022,.039-.004*j,.02],[x+.007,.026-.003*j,.61],
     [x,.014,.68],[x+.009,.004,.07]],.00079,shade(gray,1.16),6)
   }
   // Angled nostrils and sensory pits embedded in the rostrum.
   k.surface(8,20,(u,a)=>{
    const x=.441+.0064*cos(a)*u,y=.022+.00251*sin(a)*u-.27*(x-.441)
    return k.V(x,y,s*(cheek(x,y)+.00033+.0011*bell((u-.8)/.14)))
   },(x,y,z,i)=>shade(ink,.417+4.26*ramp((i%9-4)/3)),12)
   for(let j=0;j<10;j++){
    const x=.404+.0097*j,y=.004+.0009*sin(2.71*j)
    k.oval(x,y,s*cheek(x,y),.0011,.00062,.00078,shade(gray,.54),12,0,7,4)
   }
   const hinge=k.add(k.grid(11,8,(u,v)=>{
    const x=.327+.027*u+.005*u*sin(PI*v)
    const [,y]=slice(x),[,low]=section(lower,.172*u)
    return [x,y+(low-y)*v,s*(cheek(x,y)-u*(.003*v+.007*sin(PI*v)))]
   }),gum,13)
   channel(hinge,i=>Math.floor(i/12)/8)
   // Recess the dark oral lining behind the interlocking crowns.
   // Both margins meet the jaw plates, the middle follows the gape.
   const lining=k.add(k.grid(46,12,(u,v)=>{
    const x=.337+.156*u-.012*sin(PI*v)*u**5
    const [,roof,r,w]=slice(x)
    const floor=roof-.005-.003*bell((x-.461)/.026)
    const z=.838-.63*ramp(u*1.81)-.13*sin(PI*v)
    return [x,roof+(floor-roof)*v+(.5-v)*r*.69,s*w*z]
   }),[.081,.039,.032],13)
   channel(lining,i=>Math.floor(i/47)/12)
  }
 }
}

const motion=`
 float part=floor(U.x+.5);
 float beat=1.29*t+.291*sin(.51*t);
 if(part==1.||part==2.){
  float rear=part-1.;
  float phase=.683*beat+.233*sign(p.z)-rear*1.367-.816*U.y;
  float rootX=mix(.204,-.144,rear),rootY=-.027,rootZ=mix(.061,.044,rear);
  float rate=.118*sin(phase)+.052*sin(.51*t);
  float sweep=.102*cos(phase-.35);
  ${scull}
 }else if(part==5.||part==7.||part==9.||part==11.||part==13.){
  float cycle=.427*t+1.07+.231*sin(.317*t);
  float angle=(.017+.052*smoothstep(.348,.98,sin(cycle))+.009*sin(.917*t))*smoothstep(.327,.348,L.x);
  if(part==13.)angle*=U.y;
  mat2 jaw=mat2(cos(angle),-sin(angle),sin(angle),cos(angle));
  vec2 hinge=vec2(.327,-.005);
  p.xy=hinge+jaw*(p.xy-hinge);
  norm.xy=jaw*norm.xy;
 }
 float u=max(.0,.287-p.x),phase=beat-6.43*u;
 float flex=.174+.046*cos(.623*t);
 float drift=flex*u*u*sin(phase);
 p.z+=drift;
 p.x+=drift*drift*.913;
 norm.x+=norm.z*flex*u*(2.*sin(phase)-6.43*u*cos(phase));
`
const paint=`
 float part=floor(U.x+.5);
 float wet=.343;
 float blade=part==1.||part==2.?1.:0.;
 float fluke=1.-smoothstep(-.376,-.336,L.x);
 vec2 flank=L.xy+vec2(.17,-.316)*L.z;
 vec2 deck=L.xz+vec2(.066,.234)*L.y;
 float h=mix(U.y,-sign(L.z)*paddleAxis,blade);
 float dorsal=mix(smoothstep(.632,.952,abs(h))*(1.-fluke),1.,blade);
 vec2 warp=.009*vec2(n(flank*37.)-.5,n(deck*42.)-.5);
 vec2 st=vec2(.5,.372)-flank*vec2(.904,.91)+warp;
 vec2 up=vec2(.5,.372)-deck*vec2(.899,.517)+warp;
 vec3 hide=mix(texture(marineHide,st).rgb,texture(marineHide,up).rgb,dorsal);
 float tone=valueOf(hide);
 float dust=mix(n(415.*flank),n(427.*deck),dorsal);
 float smudge=mix(n(34.*flank),n(44.*deck),dorsal);
 float speck=mix(n(166.*flank),n(172.*deck),dorsal);
 vec2 grainUV=mix(flank,deck,dorsal*.72);
 if(blade>.5)grainUV=vec2(1.79*(L.x+.38*abs(L.z)),1.49*(abs(L.z)-.54*L.y));
 vec2 swatchUV=grainUV*vec2(5.02,-13.2)+.47+warp*21.;
 vec3 inkPatch=swatch(vec4(690.,77.,277.,106.),swatchUV);
 float fleck=smoothstep(.33,.62,inkPatch.g*.89+.11*smudge);
 float relief=.0057*tone+.002*speck+.001*dust+.0021*inkPatch.g;
 vec3 scales=microNormal(P,norm,relief);
 if(part<=5.){
  norm=normalize(mix(norm,scales,.81));
  float band=115.*L.x+12.*L.z-19.*L.y+2.27*sin(46.*L.x)+4.46*smudge+2.1*speck;
  float bars=smoothstep(.06,.84,cos(band))*(1.-smoothstep(.244,.369,L.x))*(1.-fluke);
  float lip=smoothstep(.28,.361,L.x);
  float edge=h+.19-.22*lip+.5*(smudge-.5)+.34*(tone-.5)+.62*(speck-.5)-.34*fleck;
  float belly=(1.-smoothstep(-.251,.102,edge))*(1.-.871*fluke);
  float contrast=.352*tone+.241*speck+.291*smudge+.2*sat(.48+h);
  vec3 color=mix(vec3(.037,.081,.103),vec3(.325,.439,.489),contrast*.927);
  color*=1.-.463*bars*smoothstep(-.49,.617,h);
  color=mix(color,inkPatch,.41);
  color+=vec3(.469,.397,.285)*fleck*(.2+.84*blade+.75*lip+.32*exp(-abs(edge-.11)*4.9));
  float scar=L.y-.029+.28*(L.x-.155)+.0027*smudge;
  color+=.134*exp(-abs(scar)*529.)*exp(-pow(abs(L.x-.151)*51.,2.));
  vec3 chin=vec3(.79,.769,.68)*(.607+.26*tone+.247*smudge+.168*speck);
  col=mix(color,chin,belly*(1.-.623*blade));
  col*=.62+.31*dust+.227*speck+.137*smudge;
  vec2 orbit=(L.xy-vec2(.389,.019))*vec2(48.,82.);
  col*=1.-.597*exp(-dot(orbit,orbit));
  // Soft rings of compressed skin where the paddles leave the girdle.
  vec2 girdle=(L.xy-vec2(L.x>0.?.204:-.151,-.023))*vec2(14.5,22.);
  float g=length(girdle);
  float wrinkles=cos(39.*g+2.4*smudge+3.1*speck);
  col*=1.+(.083*wrinkles-.17)*exp(-pow(abs(g-.921)*2.94,2.))*(1.-blade);
  float joint=exp(-pow(abs(L.x-.205)*19.,2.))+exp(-pow(abs(L.x+.14)*23.,2.));
  col*=1.-.26*joint*exp(-pow(abs(h+.446)*4.,2.));
  if(blade>.5){
   float shoulder=1.-smoothstep(.13,.42,U.y);
   vec3 mottled=mix(vec3(.099,.147,.193),vec3(.662,.731,.716),smoothstep(.14,.648,inkPatch.g));
   col=mix(col,mottled,.46)*(1.-.155*shoulder);
   col+=vec3(.107,.121,.11)*shoulder*(.41+.52*speck);
  }
 }else if(part==10.||part==11.){
  float light=smoothstep(.07,.953,sin(.427*t+1.07+.231*sin(.317*t)));
  col*=mix(.76,.98,light)*(.611+.264*speck+.18*dust);
  wet=.057;
 }else if(part==8.||part==9.||part==13.){
  col*=.18+.56*smoothstep(.341,.468,L.x)+.18*speck;
  if(part==13.)col+=vec3(.119,.064,.058)*(.46+.61*speck)*smoothstep(.26,.52,abs(U.y-.5));
  wet=.081;
 }else if(part==12.)wet=.069;
 vec3 shineDir=reflect(rd,norm);
 ${eyeLight}
 float edge=pow(sat(1.+dot(rd,norm)),3.);
 float caustics=caustic(P,1.79);
 float down=sat(-norm.y);
 col*=vec3(.62,.694,.76)+(.73+.665*caustics)*sat(dot(sun,norm))+.112*down;
 col+=vec3(.612,.799,.887)*wet*(.472*edge+.217*smoothstep(.32,.94,shineDir.y)
     +.59*pow(sat(dot(shineDir,sun)),32.));
 col+=canopy(norm,rd,caustics)*(.29+wet*1.09);
 col=mix(col*vec3(.958,1.,1.038),vec3(.072,.299,.392),.242*smoothstep(1.,8.,d));
`

export function galleryMosasaur({k,material},atlas){
 const tools=sculpt(k)
 const neck=torso(tools)
 jaw(tools,neck,false)
 jaw(tools,neck,true)
 const axis='varying float paddleAxis;'
 const shader=material(paint,'paddleAxis=norm.y;'+motion,{},{marineHide:atlas},
  pigment+'uniform sampler2D marineHide;'+axis,axis)
 const model=k.flush(null,false,shader)
 model.removeFromParent()
 model.geometry.userData.species='cretaceous-mosasaur'
 return [model.geometry,shader]
}
