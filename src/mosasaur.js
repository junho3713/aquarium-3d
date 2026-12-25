import {Vector3} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {anatomy,section} from './anatomy.js'

const {PI,sin,cos,abs,max,min,exp}=Math
const V=(x,y,z)=>new Vector3(x,y,z)
const bell=x=>exp(-x*x)
const ramp=x=>{const u=min(1,max(0,x));return u*u*(3-2*u)}

// A single continuous loft from the trailing edge of the fluke to the
// quadrate. The last two coordinates sweep the upper and lower margins
// back independently. The deeper lobe carries the bent vertebral column.
// [x, midline, rise, half breadth, drop, dorsal x, ventral x]
const spine=[
 [-.418,-.005,.089,0,.103,-.475,-.5],
 [-.414,-.005,.088,.0022,.102,-.467,-.492],
 [-.404,-.005,.078,.0054,.094,-.444,-.471],
 [-.385,-.003,.059,.0091,.079,-.411,-.444],
 [-.365,-.001,.036,.0122,.057,-.379,-.410],
 [-.351,.002,.024,.0144,.035,-.360,-.372],
 [-.333,.004,.022,.016,.025,-.335,-.34],
 [-.314,.005,.024,.018,.024],[-.286,.005,.029,.021,.028],
 [-.233,.004,.037,.028,.036],[-.17,.002,.045,.035,.042],
 [-.115,.001,.051,.043,.049],[-.059,.002,.058,.051,.055],
 [.006,.002,.065,.058,.066],[.069,.002,.068,.062,.072],
 [.128,.003,.066,.063,.072],[.175,.003,.062,.061,.066],
 [.221,.003,.056,.057,.059],[.25,.003,.052,.052,.053],
 [.281,.002,.048,.047,.048],[.305,.001,.048,.046,.045],
 [.324,-.002,.051,.047,.041],[.34,-.006,.055,.047,.036]
].map(([x,y,h,w,d,a=x,b=x])=>[x,y,h,w,d,a,b])

// Both jaw halves continue the very last section of the trunk.
// [x, lip, height, breadth]
const skull=[
 [.34,-.006,.055,.047],[.357,-.005,.053,.046],[.372,-.004,.05,.043],
 [.385,-.003,.047,.039],[.397,-.002,.043,.035],
 [.411,-.002,.038,.031],[.428,-.001,.032,.027],
 [.448,0,.026,.023],[.466,.0002,.021,.02],
 [.481,0,.018,.016],[.49,-.0004,.015,.0125],
 [.496,-.001,.012,.009],[.499,-.0014,.007,.005],[.5,-.0015,0,0]
]
const dentary=[
 [.34,-.006,.036,.047],[.357,-.007,.035,.044],
 [.378,-.008,.032,.039],[.4,-.007,.028,.033],
 [.428,-.005,.023,.027],[.45,-.004,.018,.022],
 [.472,-.004,.014,.017],[.486,-.004,.011,.013],
 [.493,-.004,.008,.008],[.496,-.004,.004,.004],[.497,-.004,0,0]
]

function contour(row,a){
 const [x,mid,h,w,d=h,above=x,below=x]=row
 const s=sin(a),c=cos(a),y=mid+(s>0?h:d)*s
 const X=x+((s>0?above:below)-x)*abs(s)**1.57
 const keel=.167*bell((x+.214)/.133)*bell(c/.35)
 const flank=bell((x-.085)/.176)
 let width=w*(1-keel+.074*flank*s-.044*flank*bell((s-.14)/.19))
 // Axial muscle, shoulders and the raised insertions of the paddles.
 for(const pivot of [-.094,.216]){
  width+=.0046*bell((x-pivot)/.041)*bell((y+.025)/.021)
 }
 width+=.0034*bell((x-.354)/.021)*bell((y-.004)/.024)
 width+=.0037*bell((x-.382)/.018)*bell((y-.029)/.0056)
 width-=.0031*bell((x-.386)/.011)*bell((y-.017)/.008)
 width-=.002*bell((x-.407)/.009)*bell((y-.014)/.009)
 // A slightly boxier section across the cranium, round at the tip.
 width+=.23*w*ramp((x-.24)*12)*s*s
 return V(X,y,w>0?c*width:0)
}

function trunk({surface}){
 return surface(110,56,(u,a)=>contour(section(spine,u),a),0)
}

function paddles({surface}){
 // [leading edge, trailing edge, span, camber, level, incidence].
 // The manus broadens past the elbow. Five subdued digital ridges
 // extend into the tapered outer blade under a common skin.
 const fore=[
  [.247,.177,.027,.019,-.02,.001],[.25,.171,.049,.021,-.028,.003],
  [.236,.161,.072,.017,-.037,.004],[.217,.151,.091,.013,-.044,.004],
  [.193,.125,.118,.011,-.049,.003],[.16,.096,.146,.008,-.053,.001],
  [.126,.08,.165,.005,-.055,-.001],[.103,.075,.176,.003,-.056,-.001],
  [.089,.077,.181,.0015,-.056,-.0005],[.081,.08,.182,.0002,-.056,0]
 ]
 for(const s of [-1,1])for(const rear of [false,true]){
  const blade=surface(36,24,(u,a)=>{
   const [lead,trail,reach,r,y,twist]=section(fore,u)
   const c=cos(a),v=sin(a)
   const fingers=.078*cos(15.7*c+1.6*u)*bell((u-.64)/.183)
   const camber=r*v*(1+.25*c+fingers)
   const x=(lead+trail+(lead-trail)*c)*.5
   return rear?V(-.092+.84*(x-.216),.81*(y+camber+twist*c),s*.818*reach):
    V(x,y+camber+twist*c,s*reach)
  },rear?8:7)
  // Ease the lighting across the fleshy shoulder instead of cutting
  // a hard line around the limb where it enters the torso.
  const {normal,position}=blade.attributes
  const n=V(),base=V()
  for(let i=0;i<normal.count;i++){
   const z=abs(position.getZ(i))
   const w=.77*(1-ramp((z/(rear?.818:1)-.039)/.039))
   base.set((position.getX(i)-(rear?-.092:.216))*3,-.49,s).normalize()
   n.fromBufferAttribute(normal,i)
   base.multiplyScalar(-s)
   normal.setXYZ(i,...n.lerp(base,w).normalize())
  }
 }
}

// Locate the surface of the head at an arbitrary longitudinal station.
function sectionAt(rows,x){
 let a=0,b=1
 for(let j=0;j<14;j++){
  const u=(a+b)/2
  if(section(rows,u)[0]<x)a=u
  else b=u
 }
 return section(rows,(a+b)/2)
}

function face({surface}){
 for(const s of [-1,1]){
  // A domed cornea sits between two raised, asymmetric lids. Each
  // ring follows the cheek so that the limbus is flush at either end.
  surface(18,32,(r,a)=>{
   const x=.386+.0115*r*cos(a)*(1+.076*cos(a))
   const y=.017+.0079*r*sin(a)*(1-.193*cos(a)**2)-.104*(x-.386)
   const row=sectionAt(skull,x)
   const p=contour(row,Math.asin((y-row[1])/row[2]))
   const lens=.0043*max(0,1-(r/.725)**2)**.76
   const lid=.0016*bell((r-.758)/.155)*(1+.63*sin(a))
   p.z=s*(p.z+.00034+lens+lid)
   return p
  },3)
  // Recessed, oblique nasal valves high on the rostrum.
  surface(11,24,(r,a)=>{
   const row=sectionAt(skull,.419+.0093*r*cos(a))
   const angle=.845+.156*r*sin(a)+.068*r*cos(a)
   const p=contour(row,angle)
   const roll=.00036+.00184*bell((r-.758)/.158)*(1-.43*sin(a))
   p.y+=.77*roll
   p.z=s*(p.z+.64*roll)
   return p
  },4)
  for(let i=0;i<9;i++){
   const x=.406+.0101*i+.001*sin(4*i)
   const r=.00086+.00025*cos(2*i)
   surface(4,8,(u,a)=>{
    const h=.0041+.00053*sin(2*i)+r*u*sin(a)
    const row=sectionAt(skull,x+1.39*r*u*cos(a))
    const p=contour(row,Math.asin(h/row[2]))
    p.z=s*(p.z+.00022+.00016*sin(PI*u))
    return p
   },5)
  }
 }
}

function jaw({grid,add,surface,sweep},neck,lower){
 const rows=lower?dentary:skull,sign=lower?-1:1,tag=lower?13:10
 const g=add(grid(65,28,(u,v)=>contour(section(rows,u),sign*PI*v)),tag)
 // Match the normal on both sides of the shared hinge.
 const a=neck.attributes.normal,b=g.attributes.normal
 for(let i=0;i<=28;i++){
  const k=110+111*(lower?56-i:i),j=66*i
  b.setXYZ(j+65,sign,0,0)
  const n=V().fromBufferAttribute(a,k).addScaledVector(V().fromBufferAttribute(b,j),sign).normalize()
  a.setXYZ(k,...n)
  b.setXYZ(j,...n.multiplyScalar(sign))
 }
 function palate(row,v){
  const [x,mid,h]=row,w=contour(row,0).z
  const vault=(lower?.39:.49)*(1-v*v)-.083*bell((abs(v)-.789)/.113)
  return V(x,mid+sign*h*vault*ramp((x-.34)*31),v*w)
 }
 const gum=add(grid(52,24,(u,v)=>palate(section(rows,u),2*v-1)),tag+1)
 for(let j=0;j<=24;j++)gum.attributes.normal.setXYZ(j*53+52,0,-sign,0)
 for(const s of [-1,1]){
  // Rolled edges of the closed lips follow the tooth-bearing bones.
  const rim=Array.from({length:28},(_,i)=>{
   const u=i/27,row=section(rows,.018+.915*u)
   const {x,y,z}=contour(row,0)
   const r=.00021+.00147*sin(PI*u)**.58
   return [x,y+.25*sign*r,s*(z-.18*r),r,.72*r]
  })
  sweep(rim,lower?18:9,0,7,2)

  // Stout recurved crowns. Stagger the two tooth rows horizontally
  // and offset the lower row towards the tongue for occlusion.
  function crown(x,v,len,i){
   const root=palate(sectionAt(rows,x),s*v)
   surface(7,8,(u,a)=>{
    const r=len*(.246+.024*cos(i*2.23))*(1.018-u)**.69
    const hook=len*(.027*u+.254*u*u)
    return V(root.x-hook+r*cos(a),root.y-sign*len*(u-.19),
     root.z+s*(.82*r*sin(a)-.145*len*u*u))
   },tag+2)
  }
  for(let i=0;i<15;i++){
   const q=i/14,x=.362+.129*q+(lower?-.0042:.0008*sin(3*i))
   const length=(.006+.0069*sin(q*2.62))*(lower?.79:1)
   crown(x,(lower?.753:.838)-.177*ramp((q-.73)*4),length*(.932+.088*sin(4.42*i+.82*s)),i)
  }
  if(!lower){
   for(let i=0;i<6;i++)crown(.369+.0079*i,.46,.0068+.001*sin(1.78*i),i)
   // Soft commissure between the jaws. It follows the hinge at the
   // upper edge and takes the full mandibular rotation at the bottom.
   add(grid(14,8,(u,v)=>{
    const x=.3401+.026*u+.005*u*sin(PI*v)
    const a=contour(sectionAt(skull,x),0),b=contour(sectionAt(dentary,x),0)
    const p=a.lerp(b,v)
    p.z*=s*(.955-.143*u*sin(PI*v))
    return p
   }),16)
  }
 }
 if(lower){
  sweep([[.349,-.012,0,.006,.018],[.377,-.017,0,.009,.024],
   [.408,-.016,0,.006,.018],[.449,-.012,0,.004,.011],
   [.471,-.011,0,.002,.004],[.474,-.011,0,.0001,.0002]],17,0,20,4)
 }
}

export function buildMosasaur({grid,paint,material,atlas}){
 const pieces=[]
 function add(g,tag){
  const {uv,normal}=g.attributes
  // Save signed height around each section for countershading.
  paint(g,(_,y,z,i)=>{
   const v=uv.getY(i)
   const height=tag===0||tag===7||tag===8?sin(2*PI*v):
    tag===10||tag===13?(tag===10?1:-1)*sin(PI*v):0
   return [tag,height,0]
  })
  // At the poles of the eyes and nostrils many UVs share one point.
  if(tag>=3&&tag<=5){
   const n=V(),p=V()
   for(let i=0;i<uv.count;i++)if(uv.getX(i)===0)n.add(p.fromBufferAttribute(normal,i+1))
   n.normalize()
   for(let i=0;i<uv.count;i++)if(uv.getX(i)===0)normal.setXYZ(i,...n)
  }
  pieces.push(g)
  return g
 }
 const tools={grid,add,...anatomy({grid,add,V})}
 const neck=trunk(tools)
 paddles(tools)
 jaw(tools,neck,false)
 jaw(tools,neck,true)
 face(tools)
 const geo=mergeGeometries(pieces)
 geo.userData.species='mosasaur'
 return [geo,material(skin,swim,{},{dermis:{value:atlas}},'uniform sampler2D dermis;')]
}

const swim=`
 // The contact volumes in swim-space.js use the same phase, gain and
 // station offset. The gliding phase is supplied by the route when used.
 vec2 drive=stroke.xy;
 float steer=stroke.z;
 #ifdef COURSE_POSE
  drive=swimMotion.xy;
  steer=p.z<0.?swimMotion.z:swimMotion.w;
 #endif
 float beat=1.42*t-.16*sin(.57*t)+drive.x;
 if(B.x==7.||B.x==8.){
  float rear=step(7.5,B.x),side=sign(p.z);
  float flex=.76*smoothstep(.078,.744,uv.x);
  float phase=.724*beat+.216*sin(.32*t)-1.473*rear+.21*side-.823*uv.x;
  vec3 base=mix(vec3(.215,-.028,.049*side),vec3(-.093,-.023,.04*side),rear);
  float dip=side*flex*(.083*sin(phase)+.055*sin(.43*phase+.6*side)+.29*steer);
  float sweep=side*flex*(.054*cos(phase-.14)+.029*sin(.527*t+side));
  mat2 bend=mat2(cos(dip),-sin(dip),sin(dip),cos(dip));
  mat2 fan=mat2(cos(sweep),sin(sweep),-sin(sweep),cos(sweep));
  p-=base;
  p.yz=bend*p.yz;norm.yz=bend*norm.yz;
  p.xz=fan*p.xz;norm.xz=fan*norm.xz;
  p+=base;
 }
 // Occasional gentle gape. Mandible, tongue and dentition are rigid
 // forward of the hinge, while the commissure stretches with the lip.
 if(B.x>=13.){
  float cycle=.397*t+.27*sin(.346*t)+.264;
  float gape=smoothstep(.53,.989,sin(cycle));
  float angle=(.009+.136*gape+.005*cos(.79*t))*smoothstep(.34,.359,p.x);
  if(B.x==16.)angle*=uv.y;
  mat2 hinge=mat2(cos(angle),-sin(angle),sin(angle),cos(angle));
  vec2 socket=vec2(.34,-.006);
  p.xy=socket+hinge*(p.xy-socket);
  norm.xy=hinge*norm.xy;
 }
 float u=max(0.,.33-p.x);
 float a=beat-6.*u;
 float wave=.151*drive.y*u*u*sin(a);
 p.z+=wave;
 p.x+=.23*u*wave*wave;
 norm.x+=norm.z*.151*drive.y*u*(2.*sin(a)-6.*u*cos(a));
`

const skin=`
 float part=floor(B.x+.5);
 bool paddle=part==7.||part==8.;
 float height=B.y;
 float reach=abs(L.z);
 if(paddle)height=mix(clamp(14.*L.y,-1.,1.),B.y,smoothstep(.035,.094,reach));
 float head=smoothstep(.267,.385,L.x);
 float fluke=1.-smoothstep(-.379,-.304,L.x);
 float offshore=smoothstep(11.,29.,d);
 // Two overlapping projections preserve the signed coordinates across
 // the back and the belly. The pattern stays attached through the stroke.
 float arch=smoothstep(.574,.926,abs(height))*(1.-fluke);
 if(paddle)arch=smoothstep(.036,.069,reach);
 vec2 sideSite=L.xy+L.z*vec2(.218,-.381);
 vec2 topSite=L.xz+L.y*vec2(.134,.33);
 float wash=mix(n(sideSite*36.),n(topSite*36.),arch);
 float specks=mix(n(sideSite*173.),n(topSite*173.),arch);
 vec2 warp=.0032*(vec2(wash,specks)-.5);
 vec2 sideUV=vec2(.498,.375)-sideSite*vec2(.932,.93)+warp;
 vec2 topUV=vec2(.488,.373)-topSite*vec2(.948,.594)+warp;
 vec3 flankMap=texture(dermis,vec2(sideUV.x,clamp(sideUV.y,.261,.488))).rgb;
 vec3 backMap=texture(dermis,vec2(topUV.x,clamp(topUV.y,.261,.488))).rgb;
 vec3 hide=mix(flankMap,backMap,arch);
 float pigment=valueOf(hide);
 float grain=mix(n(sideSite*683.+specks),n(topSite*683.+specks),arch);
 // Small keeled scales. Fade the relief before a cell becomes subpixel.
 vec2 tile=mix(sideSite,topSite,arch);
 vec2 cell=(tile+warp*.399)*vec2(451.,586.);
 float detail=1.-smoothstep(.14,.54,max(fwidth(cell.x),fwidth(cell.y)));
 vec2 facets=fract(mat2(.831,.548,.62,-.683)*cell)-.5;
 float edge=max(abs(facets.x),abs(facets.y));
 float scale=detail*(1.-smoothstep(.219,.49,edge));
 float relief=.0034*pigment+.0013*grain+.0017*scale+.0017*specks;
 vec3 Nw=microNormal(P,norm,(part==3.||part==12.||part==15.)?0.:relief);
 // Soft, broken saddles, slate-olive flanks and a warmer pale underside.
 float arc=68.*L.x+1.66*sin(34.*L.y+12.*L.z)+2.6*wash+.64*specks;
 float bar=smoothstep(.063,.93,cos(arc))*(1.-.71*head)*(1.-.76*fluke);
 float patches=smoothstep(.274,.803,pigment+.48*wash+.23*specks-.186);
 patches=sat(patches+offshore*.36*(patches-.35));
 float ventral=smoothstep(.23,.77,-height+.347*(wash-.5)+.157*(specks-.5));
 ventral*=(1.-.784*fluke)*(paddle?.62:1.);
 vec3 dark=vec3(.102,.136,.145);
 vec3 light=vec3(.434,.438,.354);
 vec3 hideColor=mix(dark,light,patches)*(.96+.24*pigment-.236*bar);
 hideColor*=1.-.249*smoothstep(.27,1.,height);
 vec3 belly=mix(vec3(.484,.504,.471),vec3(.733,.704,.595),.64*wash+.36*pigment);
 belly*=1.+offshore*(.27*(wash-.45)-.083*bar);
 col=mix(hideColor,belly,ventral);
 col*=.794+.15*grain+.107*scale+.123*specks+.106*pigment;
 // Temporal shadow behind the eye and a fold at the jaw articulation.
 vec2 orbit=(L.xy-vec2(.384,.017))*vec2(41.,84.);
 float hood=exp(-dot(orbit,orbit));
 col*=1.-.494*hood;
 vec2 hingeFold=vec2((L.x-.339-.41*L.y)*264.,(L.y+.011)*53.);
 col*=1.-.271*exp(-dot(hingeFold,hingeFold));
 if(paddle){
  float edgeShade=1.-smoothstep(.17,.66,abs(height));
  col*=1.-.21*edgeShade-.08*U.x;
 }else if(part==4.){
  col=mix(vec3(.013,.017,.014),col,smoothstep(.48,.762,U.x));
 }else if(part==5.)col*=.16+.84*smoothstep(.23,.79,U.x);
 else if(part==9.||part==18.)col=mix(col,vec3(.131,.118,.092),.52);
 else if(part==11.||part==14.||part==16.||part==17.){
  float vestibule=smoothstep(.355,.455,L.x);
  float fold=cos(L.x*309.+reach*92.+2.1*grain);
  col=mix(vec3(.063,.022,.023),vec3(.381,.198,.151),vestibule);
  col*=.731+.32*specks+.19*grain+.104*fold;
 }else if(part==12.||part==15.){
  float enamel=smoothstep(.121,.637,U.x);
  col=mix(vec3(.427,.302,.204),vec3(.827,.785,.657),enamel);
  col*=.78+.138*grain+.17*specks;
 }
 float sheen=sat(dot(reflect(rd,Nw),sun));
 float sunbeam=sat(dot(Nw,sun));
 float rim=pow(sat(1.+dot(rd,Nw)),3.2);
 float sky=sat(dot(Nw,normalize(vec3(-.34,1.,.24))));
 float k=caustic(P,1.84);
 // Broad reflected light from the gallery floor reaches the belly and
 // undersides of the paddles, especially on the high far-side pass.
 float upward=smoothstep(-.47,.93,-Nw.y);
 float pool=(.096+.326*offshore)*(.24+.76*upward)*(.71+.29*ventral);
 vec3 fill=vec3(.918,1.,.963)*(pool+.119*offshore)*(1.-.46*mood.y);
 col*=vec3(.441,.524,.566)+fill+vec3(.68,.711,.741)*(.84*sunbeam+.28*sky)+k*(.18+.64*sunbeam);
 float gloss=(.161*pow(sheen,18.)+.113*pow(sheen,67.)+.167*rim)*(.376+.77*grain);
 float mouth=step(10.5,part)*(1.-step(12.5,part))+step(13.5,part)*(1.-step(17.5,part));
 col+=vec3(.609,.778,.839)*gloss*(1.-.76*mouth);
 if(part==3.){
  // The eyelid is almond-shaped. Project a circular pupil onto the
  // curved lens, with a thin brass iris and a reflected sky highlight.
  vec2 pupil=(L.xy-vec2(.3865,.0168))*vec2(144.,175.);
  float radius=length(pupil);
  float fibres=.78+.12*sin(339.29*U.y+1.3*specks)+.24*grain;
  vec3 iris=mix(vec3(.24,.194,.094),vec3(.594,.424,.199),specks)*fibres;
  vec3 eye=mix(vec3(.009,.012,.013),iris,smoothstep(.499,.566,radius));
  eye*=1.-.92*smoothstep(.732,.93,radius);
  eye*=.83+.37*sunbeam-.362*smoothstep(.23,.79,pupil.y);
  float glint=sat(dot(reflect(rd,norm),normalize(vec3(.189,1.,.29))));
  eye+=vec3(.632,.781,.832)*(.159*rim+.204*pow(glint,7.)+.721*pow(glint,81.));
  col=mix(eye,col,smoothstep(.58,.743,U.x));
 }
 // Keep the broad bands readable beyond the opposite side of the loop.
 col=mist(bounceLight(col,Nw,rd),rd,d*(1.-.31*offshore))+rays(rd,d)*.56;
`
