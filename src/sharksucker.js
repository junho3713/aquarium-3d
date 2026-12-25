import {BufferAttribute,BufferGeometry,Sphere,Triangle,Vector3,Vector4} from 'three'
import {section} from './anatomy.js'
import {gridNormals} from './mesh-build.js'

const {sin,cos,PI,max,min,sqrt,abs,exp,sign}=Math
const bell=x=>exp(-x*x)
const ease=(a,b,x)=>{const u=min(1,max(0,(x-a)/(b-a)));return u*u*(3-2*u)}

// Dorsal and ventral margin, half breadth and sweep at the corners.
// The lower jaw projects past the upper. The first ring turns into the
// lining of the mouth, while the top of the skull supports the disc.
const trunk=[
 [.466,.010,.488,.005,.033,.034],
 [.471,.012,.495,.003,.0345,.034],
 [.472,.015,.500,-.002,.036,.031],
 [.465,.021,.495,-.009,.037,.026],
 [.454,.029,.479,-.017,.038,.020],
 [.438,.036,.454,-.024,.039,.012],
 [.423,.040,.432,-.028,.040,.006],
 [.404,.042,.405,-.031,.041,.002],
 [.383,.044,.383,-.034,.042,0],
 [.360,.044,.360,-.036,.0425,0],
 [.339,.044,.339,-.037,.0425,0],
 [.318,.043,.318,-.038,.0424,0],
 [.301,.042,.301,-.039,.0424,0],
 [.284,.042,.284,-.040,.0426,0],
 [.265,.042,.265,-.041,.0431,0],
 [.239,.041,.239,-.042,.0431,0],
 [.202,.041,.202,-.044,.042,0],
 [.160,.041,.160,-.047,.0405,0],
 [.114,.037,.114,-.050,.0391,0],
 [.050,.031,.050,-.054,.0374,0],
 [-.019,.025,-.019,-.056,.0348,0],
 [-.100,.018,-.100,-.0545,.0298,0],
 [-.184,.011,-.184,-.0504,.024,0],
 [-.263,.002,-.263,-.044,.017,0],
 [-.331,-.006,-.331,-.037,.012,0],
 [-.367,-.007,-.367,-.033,.010,0],
 [-.392,-.005,-.392,-.035,.0094,0],
 [-.413,-.011,-.413,-.029,.006,0],
 [-.426,-.020,-.426,-.020,0,0]
]
function sectionPoint(row,c,s){
 const [dx,dy,vx,vy,w,sweep]=row,a=.5+.5*c
 const x=vx+a*(dx-vx)-sweep*s*s
 const y=vy+a*(dy-vy)-.149*sweep*s*s
 const broad=ease(.174,.419,x)
 const relief=c*c*broad*.122
 const g=x-.304-.019*c*c+.008*c
 const gill=bell(g/.0042)*(1-ease(.58,.88,abs(c)))
 const ridge=.0031*bell((g-.0081)/.0089)-.00216*gill
 const orbit=bell((x-.412)/.014)*(.00121*bell((y-.017)/.006)-.00155*bell((y-.009)/.0054))
 const z=s*(w*(1+relief)+ridge+orbit)
 return [x,y,z,c,gill]
}

const pectoral=[
 [.287,.237,.019,.005,.013],
 [.291,.219,.038,.008,.014],
 [.269,.204,.057,.0069,.012],
 [.223,.177,.079,.0048,.004],
 [.174,.149,.091,.0028,-.004],
 [.145,.134,.096,.0015,-.009],
 [.135,.135,.098,0,-.010]
]
const pelvic=[
 [.275,.225,.009,.003,-.031],
 [.255,.201,.025,.0051,-.043],
 [.205,.171,.038,.0042,-.053],
 [.158,.143,.046,.0019,-.057],
 [.145,.145,.048,0,-.057]
]
// Span, leading/trailing x, half thickness. Almost truncate, with
// projecting white-tipped lobes beyond the central rays.
const caudal=[
 [-.086,-.487,-.487,0],[-.080,-.470,-.500,.0024],
 [-.071,-.447,-.496,.0031],[-.056,-.417,-.487,.0039],
 [-.039,-.389,-.482,.0051],[-.021,-.372,-.481,.0067],
 [-.002,-.389,-.482,.0051],[.016,-.416,-.487,.0036],
 [.033,-.447,-.496,.0031],[.041,-.470,-.500,.0024],[.047,-.487,-.487,0]
]
// Upper and lower edges of the long dorsal and anal webs. Each is
// tall at the leading rays, then gradually falls toward the peduncle.
const web=[
 [.025,.013,.021,-.049,-.051,.0012],
 [.003,.013,.038,-.043,-.065,.0037],
 [-.025,.013,.056,-.044,-.084,.0042],
 [-.055,.012,.057,-.044,-.088,.0044],
 [-.091,.008,.049,-.044,-.083,.0038],
 [-.165,.002,.034,-.043,-.071,.0032],
 [-.240,-.006,.019,-.039,-.059,.0028],
 [-.303,-.013,.008,-.031,-.048,.0024],
 [-.344,-.014,.001,-.029,-.041,.0016],
 [-.364,-.016,-.010,-.028,-.032,.0011]
]

// On a sparse loft a large cheek or fin face can pull a shared normal
// through the tiny face next to it. Project just those grazing normals
// back into the visible hemisphere, then revisit their neighbours once.
function softenEdges(geo){
 const {position,normal}=geo.attributes,idx=geo.index.array
 const triangle=new Triangle(),face=new Vector3(),v=new Vector3()
 for(let pass=0;pass<2;pass++)for(let i=0;i<idx.length;i+=3){
  triangle.setFromAttributeAndIndices(position,idx[i],idx[i+1],idx[i+2]).getNormal(face)
  for(let j=i;j<i+3;j++){
   const d=v.fromBufferAttribute(normal,idx[j]).dot(face)
   if(d<.04)v.addScaledVector(face,.062-d).normalize().toArray(normal.array,3*idx[j])
  }
 }
}

export function sharksucker({material,coarse=false}){
 const xyz=[],tint=[],uv=[],index=[]
 // Shared poles avoid pinholes in the curved membranes and at the lips.
 function loft(tag,n,m,fn,capStart=false,capEnd=true){
  let previous
  for(let i=0;i<=n;i++){
   const row=xyz.length/3,cap=(!i&&capStart)||(i===n&&capEnd)
   for(let j=0;j<(cap?1:m);j++){
    const angle=2*PI*j/m,c=cos(angle),s=sin(angle)
    const [x,y,z,b=0,d=0,v=c]=fn(i/n,c,s,i)
    xyz.push(x,y,z);tint.push(tag,b,d);uv.push(i/n,v)
   }
   if(i)for(let j=0;j<m;j++){
    const next=(j+1)%m
    if(row-previous>1)index.push(previous+j,previous+next,cap?row:row+j)
    if(!cap)index.push(row-previous===1?previous:previous+next,row+next,row+j)
   }
   previous=row
  }
 }
 // Both meshes use the same stations, tags, deformation and material. At
 // distance keep the silhouette knots but omit intermediate loft samples.
 const n=(trunk.length-1)*(coarse?1:4),m=coarse?16:40
 const stations=Array.from({length:n+1},(_,i)=>section(trunk,i/n))
 loft(0,n,m,(_,c,s,i)=>sectionPoint(stations[i],c,s))
 loft(1,coarse?4:11,m,(u,c,s)=>{
  const [x,y,z]=sectionPoint(trunk[0],c,s)
  const scale=sqrt(1-u*u),turn=ease(.18,.93,u)
  const h=(y-.007)*(1-turn)+.0042*c*turn
  return [.387+(x-.387)*(1-u)**1.39,h*scale+.007-.010*ease(0,.82,u),z*scale,c,u]
 })

 // The oval lip and median septum share a common contact plane. The
 // inner floor is recessed below the tips of 22 transverse laminae.
 const rings=[
  [0,.003],[.797,.012],[.923,.026],[.986,.039],[1,.050],
  [.996,.056],[.976,.06],[.932,.06],[.906,.057],[.891,.049],
  [.822,.046],[0,.045]
 ]
 loft(2,rings.length-1,coarse?16:64,(u,c,s,i)=>{
  const [r,y]=rings[i]
  // At a distance a continuous field of the same average colour replaces
  // the subpixel plates. Keep both rings of the contact lip intact.
  return [.308+.138*r*c,y,.052*r*s,r,i,coarse?1:0]
 },true)
 if(!coarse)for(let j=0;j<22;j++){
  const x=.308+(j-10.5)*.01064
  const width=.0463*sqrt(1-((x-.308)/.124)**2)
  loft(3,12,8,(u,c,s)=>{
   const across=2*u-1,tip=sqrt(1-across*across)
   const arch=.0021*across*across+.00091*abs(across)
   const y=.0511+.00825*tip*s-.0037*across*across
   return [x+arch+tip*(.00342*c-.00142*s),y,width*across,s,j]
  },true)
 }
 if(!coarse)loft(4,16,10,(u,c,s)=>{
  const r=sin(PI*u)**.31
  return [.308+.122*(2*u-1),.050+.010*r*c,.0031*r*s,c,u]
 },true)

 // Interpolate a lateral section at the eye. Leave the cornea convex,
 // with the pigmented edge of the socket rolling back into the skin.
 function socket(x,y){
  function at(i){
   let a=i*m,b=a+m/2
   while(b-a>1){
    const j=(a+b)>>1
    if(xyz[3*j+1]>y)a=j
    else b=j
   }
   const p=a*3,u=(y-xyz[p+1])/(xyz[p+4]-xyz[p+1])
   return [xyz[p]+u*(xyz[p+3]-xyz[p]),xyz[p+2]+u*(xyz[p+5]-xyz[p+2])]
  }
  let lo=coarse?3:13,hi=coarse?10:40
  while(hi-lo>1){
   const i=(lo+hi)>>1
   if(at(i)[0]>x)lo=i
   else hi=i
  }
  const [a,b]=at(lo),[c,d]=at(hi)
  return b+(d-b)*(a-x)/(a-c)
 }
 for(const side of [-1,1]){
  loft(5,coarse?5:16,coarse?8:28,(u,c,s)=>{
   const r=1.93*u,x=.412+.0093*c*r,y=.009+.00825*s*r+.00065*c*r
   const z=socket(x,y)+.0037*max(0,1-r*r)+.0018*bell(r/1.44)
     +.00152*bell((r-1.097)/.154)-.00183*ease(1.54,1.93,r)
   return [x,y,side*z,r*c,r*s]
  },true,false)
  function blade(rows,id,count){
   if(coarse)count=rows.length-1
   const table=Array.from({length:count+1},(_,i)=>section(rows,i/count))
   loft(id,count,coarse?8:12,(u,c,s,i)=>{
    const [lead,back,span,h,heel]=table[i]
    const x=back+.5*(lead-back)*(1+c)
    return [x,heel+h*s*(.97+.235*c)+.045*c*(lead-back),side*span,s,u]
   })
  }
  blade(pectoral,6,18)
  blade(pelvic,7,12)
 }
 const steps=coarse?18:45
 const rays=Array.from({length:steps+1},(_,i)=>section(web,i/steps))
 for(const top of [true,false]){
  loft(top?8:9,steps,coarse?8:12,(u,c,s,i)=>{
   const [x,d1,d2,v1,v2,r]=rays[i]
   const root=top?d1:v1,tip=top?d2:v2,k=.5+.5*c
   const sweep=(top?1:-1)*(tip-root)*(.419+.23*sin(u*PI))*(1-ease(.81,1,u))
   return [x-sweep*k,root+(tip-root)*k,r*s*(1-.53*c),k,u]
  },false,false)
 }
 const tail=coarse?10:30
 const fan=Array.from({length:tail+1},(_,i)=>section(caudal,i/tail))
 loft(10,tail,coarse?8:14,(_u,c,s,i)=>{
  const [y,front,back,h]=fan[i]
  return [max(-.5,back+.5*(1+c)*(front-back)),y,h*s*(.88+.39*c),c,s]
 },true)
 const geo=new BufferGeometry().setIndex(index)
 geo.setAttribute('position',new BufferAttribute(new Float32Array(xyz),3))
 geo.setAttribute('tint',new BufferAttribute(new Float32Array(tint),3))
 geo.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2))
 gridNormals(geo)
 if(coarse)softenEdges(geo)
 geo.boundingSphere=new Sphere(new Vector3(),.54)
 geo.userData.species='sharksucker'
 const uniforms={hitch:{value:new Vector4(0,.3,0,1)}}
 return [geo,material(hide,swim,{defines:{OPEN_SEA:1}},uniforms,uniform,uniform)]
}
const uniform='uniform vec4 hitch;'

const swim=`
 float part=floor(B.x+.5);
 float phase=hitch.x,effort=hitch.y,free=1.-hitch.w;
 if(L.x<.12){
  float h=(.12-L.x)/.62;
  float theta=phase-4.23*h;
  float strength=(.030+.055*effort)*(.2+.8*free);
  float bend=strength*h*h*sin(theta);
  float slope=strength*h*(2.*sin(theta)-4.23*h*cos(theta))/.62;
  if(part==8.||part==9.)p.z+=.0029*B.y*B.y*(.26+.74*effort)*cos(theta-.9);
  if(part==10.)p.z-=.0058*(1.-B.y)*(.23+.77*effort)*cos(theta);
  // Clearance under the host increases progressively behind the rim.
  p.y-=.008*h*h*hitch.w;
  p.z+=bend;
  p.x+=1.05*bend*bend;
  norm.x+=slope*norm.z;
 }else if(part==6.||part==7.){
  float side=sign(p.z);
  float distal=smoothstep(.18,.96,U.x);
  float beat=phase+.72*side+hitch.z*1.31;
  float a=side*distal*free*(.114+.162*sin(beat));
  mat2 turn=mat2(cos(a),sin(a),-sin(a),cos(a));
  vec2 hinge=part==6.?vec2(.014,.036*side):vec2(-.035,.017*side);
  p.yz=hinge+turn*(p.yz-hinge);
  norm.yz=turn*norm.yz;
 }else if(part<1.5){
  float jaw=smoothstep(.433,.479,p.x)*(1.-smoothstep(-.3,.08,B.y));
  p.y-=free*jaw*.0027*(.57+.43*sin(phase));
 }
`
const hide=`
 float part=floor(B.x+.5),x=L.x,y=L.y,z=abs(L.z);
 float upper=0.,shade=1.,wet=.128;
 vec2 skinPoint=L.xy+L.z*vec2(.378,.846);
 float mottle=fb(skinPoint*31.+hitch.z*6.71)-.495;
 float grain=fb(skinPoint*222.)-.492;
 float nearSkin=1.-smoothstep(.00049,.0022,max(length(dFdx(L)),length(dFdy(L))));
 float scale=(n(skinPoint*vec2(684.,951.))-.5)*nearSkin;
 float relief=.000167*grain+.000063*scale;
 vec3 cream=vec3(.862,.841,.751)+.135*mottle+.052*grain;
 vec3 ribbon=vec3(.056,.061,.062)+.056*mottle+.035*grain;
 if(part==0.){
  float c=B.y;
  upper=smoothstep(.18,.94,c);
  float girth=smoothstep(-.402,-.209,x);
  float centre=.046+.087*smoothstep(.215,.407,x)-.154*smoothstep(.426,.477,x);
  float w=c-centre+.016*sin(26.*x+.54*hitch.z)+.017*grain;
  float distanceToLine=abs(w);
  float border=.351+.032*mottle+.023*hitch.z+.039*(1.-girth);
  float band=1.-smoothstep(border-.031,border+.033,distanceToLine);
  float highlight=1.-smoothstep(border+.122,border+.221,distanceToLine);
  float tail=smoothstep(-.414,-.362,x);
  float ventral=1.-smoothstep(-.97,-.43,c);
  vec3 grey=mix(vec3(.423,.397,.348),vec3(.272,.278,.268),upper);
  grey+=vec3(.083,.082,.080)*ventral+.174*mottle+.066*grain;
  col=mix(grey,cream,highlight*tail*(.912-.069*hitch.z));
  col+=vec3(.032,.041,.043)*highlight*tail*(.55*hitch.w+.67*mood.y);
  col=mix(col,ribbon,band*tail);
  float lip=(1.-smoothstep(.016,.059,U.x));
  col=mix(col,vec3(.294,.248,.217)+.104*grain,lip);
  float crease=B.z;
  shade*=1.-.621*crease-.343*exp(-70.*U.x);
  relief-=.00061*crease;
  vec2 socket=(L.xy-vec2(.412,.009))*vec2(63.,73.);
  float eye=exp(-dot(socket,socket))*smoothstep(.021,.038,z);
  col=mix(col,vec3(.097,.102,.092),.72*eye);
  vec2 shoulder=(L.xy-vec2(.244,.008))*vec2(20.,64.);
  shade*=1.-.45*exp(-dot(shoulder,shoulder))*smoothstep(.021,.041,z);
  // Dorsal contact shadow and pores at the short end of the snout.
  shade*=1.-.42*smoothstep(.018,.047,y)*smoothstep(.138,.191,x)*(1.-smoothstep(.417,.472,x));
  float pore=length((L.xy-vec2(.442,.015))*vec2(216.,465.));
  shade*=1.-.734*exp(-pore*pore);
  col+=vec3(.058,.072,.076)*smoothstep(-.44,-.28,x)*(1.-abs(c))*(.68+grain);
 }else if(part==1.){
  col=mix(vec3(.213,.132,.108),vec3(.032,.023,.026),smoothstep(0.,.38,U.x));
  shade=.77+.072*grain;
  wet=.034;
 }else if(part==2.){
  float flange=smoothstep(.16,.49,U.x)*(1.-smoothstep(.66,.821,U.x));
  float rings=.016*sin(1448.*x+256.*z+2.7*grain);
  col=mix(vec3(.121,.109,.103),vec3(.412,.356,.294),flange);
  col+=.133*mottle+.086*grain+rings;
  col+=vec3(.171,.162,.118)*smoothstep(.057,.060,y);
  shade=.67+.33*flange;
  float field=U.y*smoothstep(.804,.907,U.x);
  col+=vec3(.273,.221,.176)*field;
  shade+=.23*field;
  relief+=rings*.003;
 }else if(part==3.){
  float blade=smoothstep(-.36,.97,B.y);
  float teeth=.49+.51*cos(1971.*L.z+2.06*B.z);
  col=mix(vec3(.139,.116,.094),vec3(.518,.424,.337),blade);
  col+=.074*grain+.067*mottle+.036*sin(B.z*2.13);
  col+=vec3(.252,.223,.182)*teeth*smoothstep(.722,.979,B.y)*nearSkin;
  shade=.741+.259*blade;
  relief+=.000074*teeth;
 }else if(part==4.){
  col=vec3(.495,.433,.361)+.152*mottle+.073*grain;
  shade=.595+.405*smoothstep(.047,.058,y);
 }else if(part==5.){
  float r=length(B.yz);
  float crest=exp(-abs(r-1.112)*7.4);
  col=mix(vec3(.057,.051,.042),vec3(.352,.314,.251),crest);
  col+=.061*grain;
  relief*=smoothstep(.94,1.22,r);
 }else{
  float ribs,margin,stripe,brightness;
  if(part==10.){
   // Dark tail interrupted by ivory corners at both longer lobes.
   float dy=(y+.020)*14.56;
   ribs=atan(y+.020,-.373-x)*25.;
   margin=smoothstep(.69,.86,abs(dy)+.038*grain)*(1.-smoothstep(-.478,-.425,x));
   stripe=1.-smoothstep(-.972,-.733,B.y);
   brightness=.17;
  }else if(part==8.||part==9.){
   ribs=U.x*253.+2.4*B.y;
   margin=smoothstep(.788,.965,B.y+.042*mottle);
   stripe=1.-smoothstep(.013,.177,B.y);
   brightness=.16;
   shade=.538+.462*smoothstep(.15,.63,B.y);
  }else{
   ribs=(U.y+.11*U.x)*32.;
   margin=smoothstep(.72,.981,U.x)*(.62+.16*hitch.z);
   stripe=1.-smoothstep(-1.,-.632,U.y);
   brightness=.098;
   shade=.647+.353*smoothstep(.07,.384,U.x);
  }
  float fibre=sin(ribs+.37*grain);
  col=mix(vec3(brightness,brightness*.998,brightness*.93)+.027*fibre+.071*grain,cream*.96,margin);
  col+=.044*stripe;
  relief+=.000141*fibre;
  wet=.088;
 }
 norm=microNormal(P,norm,relief);
 facing=sat(dot(norm,sun));
 top=sat(norm.y);
 float rim=pow(1.-sat(dot(-rd,norm)),3.);
 float glint=pow(sat(dot(reflect(rd,norm),sun)),29.);
 float blocked=hitch.w*smoothstep(-.34,.265,x);
 float pool=caustic(P,1.74)*(1.-.73*blocked);
 vec3 fill=vec3(.589,.678,.704)+vec3(.552,.562,.562)*(.71*facing+.243*top);
 fill+=pool*(.142+.65*facing);
 col*=shade*fill*(.975+.086*grain+.081*scale);
 col+=vec3(.526,.773,.829)*wet*(.733*rim+.442*top+glint);
 col*=1.-blocked*(.104+.159*top);
 if(part==5.){
  float r=length(B.yz);
  float iris=smoothstep(.43,.577,r)*(1.-smoothstep(.77,.948,r));
  vec3 dome=vec3(.009,.015,.017)+vec3(.407,.291,.147)*iris*(.742+.457*grain+.22*B.z);
  vec3 sky=reflect(rd,norm);
  float window=.214*smoothstep(.092,.87,sky.y)+.232*exp(-37.*abs(sky.y-.524));
  window+=.039*(blocked+mood.y)*smoothstep(-.09,.67,sky.y);
  dome+=vec3(.628,.804,.878)*(window+.708*pow(sat(dot(sky,sun)),62.)+.08*rim);
  col=mix(dome,col,smoothstep(.852,.963,r));
 }
 col=mist(bounceLight(col,norm,rd),rd,d)+rays(rd,d)*.59;
`
