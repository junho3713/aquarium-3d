import {Float32BufferAttribute,Vector3} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {section} from './anatomy.js'

const {abs,min,max,exp,sin,cos,PI}=Math
const bell=x=>exp(-x*x)
const lerp=(a,b,t)=>a+(b-a)*t
const ramp=(a,b,t)=>{const q=min(1,max(0,(t-a)/(b-a)));return q*q*(3-2*q)}
const V=(x,y,z)=>new Vector3(x,y,z)

// The lateral photographs supply longitudinal measurements in pixels.
// Each row records x, crown, underside, half breadth, and closed mouth.
// The final stations form the narrow, vertically keeled caudal peduncle.
const blueRows=[
 [4,300,303,1,301],[10,295,317,33,294],[19,285,327,55,293],
 [43,276,346,83,294],[94,265,375,115,295],[154,254,401,132,294],
 [233,241,428,144,291],[320,231,449,151,290],[372,226,459,153,292],
 [403,223,463,154,300],[433,221,468,154,321],[465,220,472,153,340],
 [489,219,476,152,345],[541,219,482,151,349],[611,218,485,149,351],
 [728,221,490,146,355],[876,224,493,137,358],[1080,224,484,127,354],
 [1304,224,460,106,342],[1480,225,421,81,323],[1576,228,393,62,310],
 [1686,241,379,45,310],[1810,275,367,30,321],[1890,307,361,19,334],
 [1953,322,351,14,337],[2019,334,343,2,339]
]
const humpRows=[
 [6,170,176,1,172],[14,156,204,27,158],[30,144,222,50,149],
 [61,129,242,79,139],[119,112,250,111,130],[198,97,253,135,122],
 [268,91,278,152,115],[342,81,311,169,111],[387,75,327,175,112],
 [418,71,333,178,119],[444,68,338,181,153],[464,66,342,183,176],
 [483,64,346,186,181],[506,62,350,188,182],[562,59,360,191,173],
 [657,51,373,191,152],[765,43,382,185,172],[946,35,366,169,200],
 [1141,41,345,143,193],[1292,49,320,115,185],[1420,59,294,101,177],
 [1580,100,266,78,183],[1756,140,247,54,194],[1881,178,232,35,205],
 [1963,193,221,20,207],[2030,203,211,2,207]
]

function at(rows,x){
 let a=0,b=1
 for(let i=0;i<13;i++){
  const u=(a+b)*.5
  if(section(rows,u)[0]<x)a=u
  else b=u
 }
 return section(rows,(a+b)*.5)
}

function skinSurface(blue,rows,add){
 const [eyeX,eyeY]=blue?[476,326]:[489,149]
 // Sections are sampled from the crown down to the lip then around
 // the mandible. A denser strip of vertices carves the labial sulcus.
 function point(row,angle){
  const [x,high,low,w,lip]=row
  const s=sin(angle),c=cos(angle)
  const mouth=1-ramp(468,blue?515:622,x)
  const rostrum=(1-ramp(322,634,x))*ramp(8,108,x)
  const chin=1-ramp(321,506,x)
  let y=lerp(high,low,.5-.5*c)
  const delta=y-lip
  const sulcus=mouth*bell(delta/5.12)
  const fold=mouth*(4*bell((delta-12)/10)+2.2*bell((delta+9)/8)-7.2*sulcus)
  const temple=bell((x-eyeX)/30)
  const socket=temple*(-6.4*bell((y-eyeY)/15)+3.9*bell((y-eyeY+19)/9))
  const shoulder=bell((x-(blue?694:663))/85)*bell((y-(blue?365:205))/58)
  const keel=ramp(1335,1888,x)*bell(s/.47)
  const breadth=w*(1+.21*c*c*chin-.085*chin*c-.46*keel)
  let z=s*(breadth+fold+socket+7.4*shoulder)
  // A very low median ridge runs along the broad, nearly flat rostrum.
  y-=(blue?7.7:3.6)*rostrum*bell(s/.195)*max(c,0)
  y+=mouth*2.1*bell(delta/5)*max(c,0)
  return [x,y,z,sulcus]
 }
 function ring(u,a){
  const row=section(rows,u),[x,high,low,,lip]=row
  const weight=1-ramp(448,663,x)
  const cut=Math.acos(min(.945,max(-.95,1-2*(lip-high)/(low-high))))
  const q=abs(2*a-1),b=q<.62?q/.62:(1-q)/.38
  const k=1.43-.43*b
  const side=a<.5?1:-1
  const theta=lerp((1-q)*PI,q<.62?PI-(PI-cut)*b*k:cut*b*k,weight)
  if(u===0)return [x,lip,0,0,.6,side*(PI-theta),x/2172,lip/724]
  const [px,y,z,sulcus]=point(row,theta)
  return [px,y,side*z,0,sulcus,side*(PI-theta),px/2172,y/724]
 }
 add(108,72,ring)

 for(const side of [-1,1]){
  // Fit a corneal dome, lids and folds to the existing cheek wall.
  add(15,28,(u,v)=>{
   const a=2*PI*v
   const x=eyeX+27*u*cos(a),y=eyeY+17*u*sin(a)*(1-.29*cos(a)**2)+.089*(x-eyeX)
   const row=at(rows,x)
   const angle=Math.acos(1-2*(y-row[1])/(row[2]-row[1]))
   const [,py,z]=point(row,angle)
   const lens=6.2*max(0,1-(u/.539)**2)**.68
   const lid=4.1*bell((u-.606)/.152)*(1-.53*sin(a))
   const fold=1.72*bell((u-.854)/.095)
   return [x,py,side*(z+lens+lid+fold+1.04-3.4*u**6),4,u,sin(a),x/2172,y/724]
  })
  // Paired blowholes with raised soft-tissue margins.
  add(9,18,(r,v)=>{
   const a=2*PI*v
   const x=(blue?508:539)+34*r*cos(a)
   const angle=.129+.066*r*sin(a)+.045*r*cos(a)
   const [,y,z]=point(at(rows,x),angle)
   return [x,y-1.11-4.67*bell((r-.658)/.162)+3.8*r**7,side*z,5,r,sin(a),x/2172,y/724]
  })
 }
 // Humpback sensory tubercles run in uneven rows down the median
 // ridge, the edges of the upper jaw and both sides of the chin.
 if(!blue){
  function bump(x,theta,r){
   add(5,9,(u,v)=>{
    const a=2*PI*v,dx=r*u*cos(a),row=at(rows,x+dx)
    const angle=theta+r*u*sin(a)/max(24,row[3])
    const [,y,z]=point(row,angle)
    const h=r*(.73*bell(u/.594)-.051*bell(u/.193)-.34*u**4)
    return [x+dx,y-cos(theta)*h,z+sin(theta)*h,6,u,sin(a),(x+dx)/2172,y/724]
   })
  }
  for(let i=0;i<8;i++)bump(44+40*i+.97*i*i,.019*sin(i*7.7),8.6+1.82*cos(3*i))
  for(const side of [-1,1]){
   for(let i=0;i<9;i++)bump(46+i*43+5*sin(i+side),side*(.484+.078*cos(i)),10+1.93*sin(i*2.8))
   for(let i=0;i<7;i++)bump(48+i*39+8*sin(3*i+side),side*(1.34+.15*sin(i*.86)),13.3+2.89*sin(i*5.2))
  }
 }
}

// [leading, trailing, span, level, thickness, twist]. The blue whale's
// blades are short and pointed. The humpback has a long scalloped manus.
const blueArm=[
 [635,750,90,362,28,12],[654,752,131,371,25,13],
 [709,798,170,402,20,10],[762,852,210,432,16,11],
 [831,904,247,465,13,8],[898,957,280,496,9,6],
 [953,992,300,515,5,3],[990,1008,305,525,2,1],[1010,1011,306,528,.3,0]
]
const humpArm=[
 [579,749,111,198,46,9],[606,760,171,211,41,14],
 [645,781,229,241,32,9],[696,842,311,277,25,11],
 [763,914,398,312,21,14],[830,966,462,342,18,11],
 [896,1017,525,367,14,7],[973,1065,582,387,11,2],
 [1046,1104,627,398,8,-2],[1093,1118,651,401,4,-1],[1118,1119,658,400,.3,0]
]
function fins(blue,add){
 const arm=blue?blueArm:humpArm
 for(const side of [-1,1]){
  add(blue?32:69,18,(u,v)=>{
   const [lead,trail,reach,y,r,twist]=section(arm,u)
   const angle=2*PI*v,s=sin(angle),c=cos(angle)
   let knob=0
   if(!blue){
    for(let i=0;i<10;i++){
     const center=.178+.091*i-.00118*i*i
     knob+=bell((u-center)/(.022-.00065*i))*(1+.16*sin(i*1.36+side))
    }
    knob*=ramp(.24,1,c)
   }
   const x=lerp(lead,trail,.5-.5*c)-knob*15
   const h=y-twist*c-r*s*(1+.249*c+.29*knob)
   return [x,h,reach*side,2,side*u,s,c,knob]
  })
  // A swept span with a notch at the midline and canted tips.
  add(34,16,(u,v)=>{
   const a=2*PI*v,s=sin(a),c=cos(a)
   const lead=1883+(blue?54:102)*u+(blue?231:183)*u**2
   let trail=2059+75*(1-exp(-10*u))+34*u*u
   if(!blue)trail+=4.2*sin(68*u)*sin(PI*u)
   const y=(blue?337:207)-(blue?18:34)*u*u+8*u*(1-u)*side
   const z=(blue?311:413)*u
   const r=(blue?15:19)*(1-u)**.59
   return [lerp(lead,trail,.5-.5*c),y-r*s*(1+.29*c),side*z,3,u,s,c,side]
  })
 }
 const dorsal=blue?
  [[1498,1701,245,17],[1539,1676,229,13],[1579,1640,216,9],[1621,1647,206,4],[1651,1652,205,.24]]:
  [[1239,1497,74,23],[1306,1442,43,17],[1346,1417,23,13],[1387,1419,9,7],[1418,1419,5,.39]]
 add(20,14,(u,v)=>{
  const [x1,x2,y,r]=section(dorsal,u)
  const a=2*PI*v
  return [lerp(x1,x2,.5-.5*cos(a)),y,r*sin(a)*(1+.22*cos(a)),1,u,cos(a),x1/2172,y/724]
 })
}

export function buildBaleen({grid,material,map,kind}){
 const blue=kind==='blue',parts=[]
 const [ox,oy,length]=blue?[1086,341,2172]:[1081,197,2160]
 function add(n,m,sample){
  const uv=[],tag=[]
  const g=grid(n,m,(u,v)=>{
   const [x,y,z,id,t,w,a,b]=sample(u,v)
   uv.push(a,b)
   tag.push(id,t,w)
   return V((ox-x)/length,(oy-y)/length,z/length)
  })
  const normal=g.attributes.normal,p=V(),q=V()
  for(let i=0;i<=n;i++){
   const j=i+(n+1)*m
   p.fromBufferAttribute(normal,i).add(q.fromBufferAttribute(normal,j)).normalize()
   normal.setXYZ(i,...p)
   normal.setXYZ(j,...p)
  }
  if(tag[0]>=4){
   p.setScalar(0)
   for(let i=0;i<m;i++)p.add(q.fromBufferAttribute(normal,1+i*(n+1)))
   p.normalize()
   for(let i=0;i<=m;i++)normal.setXYZ(i*(n+1),...p)
  }
  if(tag[0]===0)for(let i=0;i<=m;i++)normal.setXYZ(i*(n+1),1,0,0)
  g.setAttribute('uv',new Float32BufferAttribute(uv,2))
  g.setAttribute('tint',new Float32BufferAttribute(tag,3))
  parts.push(g)
 }
 skinSurface(blue,blue?blueRows:humpRows,add)
 fins(blue,add)
 const geo=mergeGeometries(parts)
 geo.userData.species=kind
 return [geo,material(coat(blue),motion(blue),{},{pattern:{value:map.tex}},'uniform sampler2D pattern;')]
}

// Match swim-space's pitched stroke. CoursePose supplies the bank and
// steers each flipper via part 2's signed root-to-tip coordinate.
function motion(blue){
 return `
 float len=length(modelMatrix[0].xyz);
 float phase=t*${blue?'.66':'.89'}*(.92+.12*sin(44.*len))+len*188.+.37*sin(t*.99+len*22.);
 float u=.5-p.x,amp=${blue?'.071':'.099'};
 #ifdef COURSE_POSE
  phase+=swimMotion.x;
  amp*=swimMotion.y;
 #endif
 float a=phase-5.5*u;
 float v=max(0.,u-.125);
 float gain=v*v+.035;
 p.y+=amp*gain*sin(a);
 norm.x+=norm.y*amp*(2.*v*sin(a)-5.5*gain*cos(a));
 `
}

function coat(blue){
 return `
 float part=floor(B.x+.5);
 float station=.5-L.x;
 float h=abs(B.z);
 float outer=smoothstep(.008,.056,abs(L.z));
 // Sample a clear swatch of the dorsal skin under projected fins,
 // around the belly and across both sides of the head. The signed
 // offset in z keeps the mottling asymmetrical around the animal.
 vec2 site=L.xy+L.z*vec2(.311,-.636);
 vec2 arch=L.xz+L.y*vec2(.076,.38);
 float crown=part==0.?smoothstep(.64,1.,abs(cos(h))):1.;
 vec2 chip=${blue?'vec2(.431,.328)':'vec2(.374,.094)'};
 vec2 size=${blue?'vec2(.222,.149)':'vec2(.183,.161)'};
 vec2 a=chip+size*(1.-abs(mod(site*vec2(4.92,14.5),2.)-1.));
 vec2 b=chip+size*(1.-abs(mod(arch*vec2(5.17,13.7)+.61,2.)-1.));
 vec3 swatch=mix(texture(pattern,a).rgb,texture(pattern,b).rgb,crown);
 float bloom=mix(n(site*32.),n(arch*32.),crown);
 float fleck=mix(n(site*162.),n(arch*162.),crown);
 float grain=mix(n(site*711.+fleck),n(arch*711.+fleck),crown);
 vec4 photograph=texture(pattern,U);
 float pigment=valueOf(swatch);
 float scars=smoothstep(.38,.69,pigment+.24*fleck-.063);
 vec3 ink=${blue?'vec3(.198,.278,.352)':'vec3(.103,.123,.147)'};
 vec3 pearl=${blue?'vec3(.631,.706,.752)':'vec3(.478,.495,.513)'};
 vec3 grey=mix(ink,pearl,.41*scars+.247*bloom+.167*fleck);
 vec3 coatColor=mix(grey,swatch,.34);
 vec3 ivory=vec3(.774,.778,.745)+.16*(fleck-.5)+.163*(bloom-.5);
 float relief=.0038*pigment+.0019*grain+.0019*fleck;
 float gloss=1.;
 col=coatColor;
 if(part==0.){
  // Restore the lateral atlas detail away from the hidden image of the
  // projecting arm. Use individual grooves for the expandable throat.
  float shoulder=smoothstep(.249,.318,station)*(1.-smoothstep(.44,.501,station));
  float sideView=(1.-crown)*smoothstep(1.37,1.73,h)*outer;
  sideView*=1.-shoulder*(1.-smoothstep(1.61,1.96,h));
  col=mix(col,photograph.rgb,sideView*smoothstep(.7,.99,photograph.a)*.74);
  float chin=smoothstep(.014,.082,station);
  float fan=exp(-pow(abs(station-.195)*7.4,2.));
  float end=smoothstep(${blue?'.505,.685':'.415,.594'},station);
  float border=1.37+.164*fan-.134*sin(station*13.)-.502*end;
  float broken=(bloom-.5)*.28+(fleck-.5)*.22+(grain-.5)*.13;
  float pale=1.-smoothstep(border-.33,border+.035,h+broken);
  pale*=chin*(1.-smoothstep(.605,.864,station));
  vec3 throat=${blue?'mix(ivory,vec3(.378,.497,.589),.43)':'ivory'};
  col=mix(col,throat,pale*.939);
  // Signed arcs converge at the chin and fan around the jaw hinge.
  // Carve the narrow clefts into rounded folds, then filter before
  // the spacing becomes smaller than a pixel at the far end of the bay.
  float theta=B.z;
  float fold=theta*${blue?'119.':'54.'}*(1.+.048*sin(13.*station)-.095*fan);
  fold+=1.07*sin(theta*8.4+.46*station)+1.17*(bloom-.5)+.61*(fleck-.5);
  float clean=1.-smoothstep(1.,3.41,fwidth(fold));
  float weight=chin*(1.-end)*(1.-smoothstep(border-.123,border+.047,h+.32*broken));
  float cleft=pow(.5+.5*cos(fold),3.4);
  float crest=sin(fold+.47);
  col*=1.+weight*(clean*(.069*crest-.236*cleft)-.042);
  relief+=weight*clean*(.0032*crest-${blue?'.013':'.016'}*cleft);
  // Closed, recessed lip. Preserve the bevel in the mesh.
  col*=1.-.84*B.y;
  relief-=.006*B.y;
  gloss-=.71*B.y;
 }else if(part==1.){
  col*=1.-.227*B.y;
 }else if(part==2.){
  float reach=abs(B.y);
  float underside=1.-smoothstep(-.43,.38,B.z);
  ${blue?`
   col=mix(col,ivory*.85,underside*.47*smoothstep(.01,.39,reach));
   col*=.97+.12*scars;
  `:`
   float curb=.33*U.x+.48*U.y+.51*(bloom-.5)+.45*(fleck-.5)+.344*(grain-.5);
   float white=smoothstep(.219,.629,reach+.29*underside+curb-.112);
   col=mix(col,ivory,white*smoothstep(.048,.239,reach));
   col=mix(col,vec3(.466,.394,.302),.36*U.y*fleck);
   relief+=.0047*U.y*grain;
  `}
 }else if(part==3.){
  float underside=1.-smoothstep(-.56,.071,B.z);
  ${blue?`
   col=mix(col,ivory*.77,.55*underside);
  `:`
   float fleckMask=.54*bloom+.26*fleck+.18*grain+.517*B.y-.28*abs(U.x);
   col=mix(col,ivory,underside*smoothstep(.338,.768,fleckMask));
   col*=1.-.305*smoothstep(.719,1.,abs(U.x));
  `}
 }else if(part==4.){
  col=mix(col,photograph.rgb,.293*smoothstep(.6,.85,B.y));
  col*=.69+.31*smoothstep(.55,.94,B.y);
 }else if(part==5.){
  col*=.11+.89*smoothstep(.32,.62,B.y);
 }else if(part==6.){
  float growth=smoothstep(.456,.862,grain+.43*fleck)*(1.-smoothstep(.25,.94,B.y));
  col=mix(col,vec3(.606,.537,.398),growth*.869);
  relief+=growth*.0061;
 }
 col*=.913+.121*grain+.059*fleck;
 vec3 Nw=microNormal(P,norm,part==4.?0.:relief);
 float sky=sat(dot(Nw,sun)),up=sat(Nw.y);
 float pool=smoothstep(-.23,1.,-Nw.y);
 float rim=pow(sat(1.+dot(rd,Nw)),3.1);
 float shine=sat(dot(reflect(rd,Nw),sun));
 float k=caustic(P,1.68);
 vec3 fill=vec3(.549,.656,.719)+vec3(.261,.318,.337)*pool;
 col*=fill+vec3(.778,.792,.831)*(.771*sky+.268*up)+k*(.196+.59*sky);
 float wet=.143*pow(shine,19.)+.181*pow(shine,74.)+.157*rim;
 col+=vec3(.511,.731,.818)*wet*(.58+.71*grain)*gloss;
 if(part==4.){
  // A small dark limbus under the upper lid with a moving reflection.
  float ring=smoothstep(.26,.38,B.y)*(1.-smoothstep(.4,.495,B.y));
  vec3 eye=vec3(.009,.012,.015)+vec3(.173,.122,.082)*ring*(.58+.53*fleck);
  float reflected=sat(dot(reflect(rd,norm),normalize(vec3(.22,1.,-.34))));
  eye+=vec3(.51,.76,.87)*(.173*rim+.136*pow(reflected,8.)+.74*pow(reflected,68.));
  col=mix(eye,col,smoothstep(.458,.543,B.y));
 }
 col=mist(bounceLight(col,Nw,rd),rd,d*.787)+rays(rd,d)*.578;
 `
}
