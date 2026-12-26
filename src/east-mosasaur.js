import {sculpt} from './brook-kit.js'
import {section} from './anatomy.js'
import {channel,eye,eyeLight,ink,shade} from './east-sculpt.js'
import {paddle,scull,bell,ramp} from './east-form.js'

const {PI,sin,cos,abs,sqrt,max,min}=Math
const gray=[.172,.213,.204],enamel=[.822,.758,.597],gum=[.198,.103,.092]

// A second reconstruction for the short viewing distance in the
// Cretaceous gallery. Keep the tunnel's attack rig and mesh separate.
// Each section includes two additional longitudinal coordinates in
// the tail, for the shorter upper fin and the bent lower lobe.
const spine=[
 [-.412,-.025,.079,.0001,.097,-.427,-.526],
 [-.404,-.023,.079,.0033,.101,-.418,-.519],
 [-.396,-.021,.075,.0063,.101,-.399,-.501],
 [-.384,-.018,.061,.01,.096,-.369,-.469],
 [-.365,-.013,.044,.0133,.084,-.343,-.426],
 [-.341,-.005,.031,.016,.051,-.329,-.372],
 [-.307,.001,.029,.018,.031,-.307,-.323],[-.283,.002,.029,.021,.03],
 [-.248,.003,.034,.026,.034],[-.195,.004,.043,.035,.044],
 [-.147,.005,.051,.043,.05],[-.105,.006,.058,.049,.056],
 [-.044,.007,.067,.056,.064],[.025,.009,.074,.066,.077],
 [.091,.01,.072,.073,.082],[.15,.009,.073,.075,.085],
 [.206,.007,.07,.074,.081],[.247,.004,.064,.068,.072],
 [.286,-.001,.06,.06,.061],[.309,-.005,.061,.057,.054],
 [.327,-.009,.063,.057,.047]
].map(([x,y,r,w,b,a=x,c=x])=>[x,y,r,w,b,a,c])
// A low, long premaxilla, high temporal region and deep lower ramus.
const upper=[
 [.327,-.009,.063,.057],[.342,-.007,.064,.057],
 [.359,-.005,.063,.054],[.377,-.004,.058,.05],
 [.391,-.003,.052,.045],[.408,-.001,.046,.041],
 [.427,.0005,.039,.037],[.446,.001,.033,.032],
 [.464,.001,.026,.025],[.479,0,.023,.022],
 [.492,-.001,.019,.018],[.5,-.002,.014,.012],
 [.505,-.003,.009,.007],[.507,-.004,.0001,.0001]
]
const lower=[
 [.327,-.009,.047,.057],[.341,-.011,.047,.056],
 [.361,-.012,.043,.052],[.382,-.012,.037,.046],
 [.402,-.009,.032,.04],[.428,-.006,.027,.033],
 [.451,-.005,.023,.028],[.474,-.006,.019,.023],
 [.49,-.007,.016,.018],[.5,-.008,.012,.011],
 [.503,-.009,.007,.007],[.504,-.009,.0001,.0001]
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
  +.009*shoulder*bell((y+.027)/.024)+muscle+brow-orbit+ridge
}
function torso(k){
 const rings=120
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
  paddle(k,s,fore.map(([a,b,z,y,h,r])=>[a+.16*(z-.04),b+.16*(z-.04),z,y-.46*(z-.04),h,r]),gray,1,5)
  paddle(k,s,hind.map(([a,b,z,y,h,r])=>[a-.038,b-.038,z*.854,y-.281*(z-.03),h,r]),gray,2,5)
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
  const root=120+121*(ventral?2*m-j:j),idx=(n+1)*j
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
   const h=(.0078+.0091*sin(t*2.69))*(inner?.57:ventral?.734:1)*(.906+.119*cos(4.19*i+s))
   const z=w*(inner?.451:ventral?.714:.837)
   k.surface(7,9,(u,a)=>{
    const r=h*(.233+.027*sin(i*3.83+s))*(1.008-u)**.68
    return k.V(x+r*cos(a)-h*(.039*u+.278*u*u),y-sign*h*(u-(inner?.44:.235)),
     s*(z+r*sin(a)-.171*h*u*u))
   },enamel,ventral?11:10)
  }
  if(!ventral){
   eye(k,s,.389,.019,cheek,.00779,gray,[.662,.463,.238],.789)
   // Angled nostrils and sensory pits embedded in the rostrum.
   k.surface(8,20,(u,a)=>{
    const x=.428+.0084*cos(a)*u,y=.022+.00293*sin(a)*u-.21*(x-.428)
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
  float rate=.173*sin(phase)+.082*sin(.51*t);
  float sweep=.169*cos(phase-.35);
  ${scull}
 }else if(part==5.||part==7.||part==9.||part==11.||part==13.){
  float cycle=.427*t+1.07+.231*sin(.317*t);
  float angle=(-.007+.291*smoothstep(.369,.978,sin(cycle))+.005*sin(.917*t))*smoothstep(.327,.348,L.x);
  if(part==13.)angle*=U.y;
  mat2 jaw=mat2(cos(angle),-sin(angle),sin(angle),cos(angle));
  vec2 hinge=vec2(.327,-.009);
  p.xy=hinge+jaw*(p.xy-hinge);
  norm.xy=jaw*norm.xy;
 }
 float u=max(.0,.287-p.x),phase=beat-6.43*u;
 float flex=.182+.038*cos(.623*t);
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
 float relief=.0038*tone+.0013*speck+.00076*dust;
 vec3 scales=microNormal(P,norm,relief);
 if(part<=5.){
  norm=normalize(mix(norm,scales,.81));
  float band=46.*L.x+9.*L.z+14.*L.y+sin(37.*L.x)+1.46*smudge;
  float bars=smoothstep(.25,.94,cos(band))*(1.-smoothstep(.221,.347,L.x))*(1.-fluke);
  float lip=smoothstep(.319,.451,L.x);
  float edge=h+.32-.18*lip+.158*(smudge-.5)+.17*(tone-.5);
  float belly=(1.-smoothstep(-.191,.074,edge))*(1.-.86*fluke);
  float contrast=.342*tone+.172*speck+.291*smudge+.17*sat(.48+h);
  vec3 color=mix(vec3(.093,.121,.174),vec3(.415,.477,.511),contrast);
  color*=1.-.234*bars*smoothstep(-.53,.87,h);
  float salt=smoothstep(.56,.73,.32*tone+.46*speck+.22*smudge);
  color+=vec3(.353,.31,.251)*salt*exp(-abs(edge-.11)*4.9);
  float scar=L.y-.029+.28*(L.x-.155)+.0027*smudge;
  color+=.134*exp(-abs(scar)*529.)*exp(-pow(abs(L.x-.151)*51.,2.));
  vec3 chin=vec3(.738,.691,.582)*(.861+.143*tone+.112*smudge);
  col=mix(color,chin,belly*(1.-.623*blade));
  col*=.817+.179*dust+.114*speck;
  vec2 orbit=(L.xy-vec2(.389,.019))*vec2(48.,82.);
  col*=1.-.307*exp(-dot(orbit,orbit));
  float joint=exp(-pow(abs(L.x-.205)*19.,2.))+exp(-pow(abs(L.x+.14)*23.,2.));
  col*=1.-.26*joint*exp(-pow(abs(h+.446)*4.,2.));
  if(blade>.5)col*=.72+.36*smoothstep(.038,.511,U.y);
 }else if(part==10.||part==11.){
  float light=smoothstep(.07,.953,sin(.427*t+1.07+.231*sin(.317*t)));
  col*=mix(.427,.861,light)*(.684+.232*speck+.19*dust);
  wet=.123;
 }else if(part==8.||part==9.||part==13.){
  col*=.452+.761*smoothstep(.341,.468,L.x)+.24*speck;
  wet=.081;
 }else if(part==12.)wet=.069;
 vec3 shineDir=reflect(rd,norm);
 ${eyeLight}
 float edge=pow(sat(1.+dot(rd,norm)),3.);
 float caustics=caustic(P,1.79);
 float down=sat(-norm.y);
 col*=vec3(.641,.687,.739)+(.631+.339*caustics)*sat(dot(sun,norm))+.112*down;
 col+=vec3(.612,.799,.887)*wet*(.472*edge+.217*smoothstep(.32,.94,shineDir.y)
     +.59*pow(sat(dot(shineDir,sun)),32.));
 col=mix(col*vec3(.899,1.,1.038),vec3(.072,.299,.392),.242*smoothstep(1.,8.,d));
`

export function galleryMosasaur({k,material},atlas){
 const tools=sculpt(k)
 const neck=torso(tools)
 jaw(tools,neck,false)
 jaw(tools,neck,true)
 const axis='varying float paddleAxis;'
 const shader=material(paint,'paddleAxis=norm.y;'+motion,{},{marineHide:atlas},
  'uniform sampler2D marineHide;'+axis,axis)
 const model=k.flush(null,false,shader)
 model.removeFromParent()
 model.geometry.userData.species='cretaceous-mosasaur'
 return [model.geometry,shader]
}
