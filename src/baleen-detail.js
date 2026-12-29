import {BufferAttribute,Float32BufferAttribute,Vector3} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {section} from './anatomy.js'
import {setShadowIndex} from './mesh-lod.js'

const {abs,min,max,exp,sin,cos,PI}=Math
const bell=x=>exp(-x*x)
const lerp=(a,b,t)=>a+(b-a)*t
const ramp=(a,b,t)=>{const q=min(1,max(0,(t-a)/(b-a)));return q*q*(3-2*q)}
const V=(x,y,z)=>new Vector3(x,y,z)
const lidEdge=blue=>blue?.336:.389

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
 // Invert the longitudinal Catmull-Rom segment before sampling the
 // profile. Only one full interpolation per point on a small growth.
 let i=0,j=rows.length-1
 while(j-i>1){
  const k=(i+j)>>1
  if(rows[k][0]<x)i=k
  else j=k
 }
 const a=rows[max(0,i-1)][0],b=rows[i][0],c=rows[j][0],d=rows[min(j+1,rows.length-1)][0]
 const m=.5*(c-a),n=a-2.5*b+2*c-.5*d,p=1.5*(b-c)+.5*(d-a)
 let q=(x-b)/(c-b)
 for(let k=0;k<3;k++)q-=(b-x+q*(m+q*(n+q*p)))/(m+q*(2*n+3*p*q))
 return section(rows,(i+min(1,max(0,q)))/(rows.length-1))
}

function skinSurface(blue,rows,add){
 const [eyeX,eyeY]=blue?[476,326]:[489,149]
 // Sections are sampled from the crown down to the lip then around
 // the mandible. A denser strip of vertices carves the labial sulcus.
 function point(row,angle){
  const [x,high,low,w,lip]=row
  const s=sin(angle),c=cos(angle)
  // Ease the join around the tip. A pixel there spans most of the
  // rostrum, so a constant-width groove darkens the entire nose.
  const mouth=(1-ramp(468,blue?515:602,x))*ramp(7,18,x)*ramp(9,43,w)*ramp(.045,.31,abs(s))
  const rostrum=(1-ramp(322,634,x))*ramp(8,108,x)
  const chin=1-ramp(321,506,x)
  let y=lerp(high,low,.5-.5*c)
  const delta=y-lip
  const sulcus=mouth*bell(delta/4.36)
  const fold=mouth*(2.64*bell((delta-10)/9)+1.75*bell((delta+9)/8)-(blue?4.35:5.67)*bell(delta/5.21))
  const temple=bell((x-eyeX)/30)
  const socket=temple*(-4.83*bell((y-eyeY)/16)+2.38*bell((y-eyeY+17)/10))
  const shoulder=bell((x-(blue?694:663))/85)*bell((y-(blue?365:205))/58)
  const keel=ramp(1335,1888,x)*bell(s/.47)
  const breadth=w*(1+.21*c*c*chin-.085*chin*c-.46*keel)
  let z=s*(breadth+fold+socket+7.4*shoulder)
  // A very low median ridge runs along the broad, nearly flat rostrum.
  y-=(blue?7.7:3.6)*rostrum*bell(s/.195)*max(c,0)
  y+=mouth*.79*bell(delta/6)*max(c,0)
  return [x,y,z,sulcus]
 }
 function ring(u,a){
  const row=section(rows,u),[x,high,low,,lip]=row
  const weight=1-ramp(448,663,x)
  const cut=Math.acos(min(.945,max(-.95,1-2*(lip-high)/(low-high))))
  const join=.621,q=abs(2*a-1),b=q<join?q/join:(1-q)/(1-join)
  const k=1.43-.43*b
  const side=a<.5?1:-1
  const theta=lerp((1-q)*PI,q<join?PI-(PI-cut)*b*k:cut*b*k,weight)
  if(u===0)return [x,lip,0,0,0,side*(PI-theta),x/2172,lip/724]
  const [px,y,z,sulcus]=point(row,theta)
  return [px,y,side*z,0,sulcus,side*(PI-theta),px/2172,y/724]
 }
 add(108,72,ring)

 for(const side of [-1,1]){
  // Fit a corneal dome, lids and folds to the existing cheek wall.
  add(15,28,(u,v)=>{
   const a=2*PI*v
   const x=eyeX+28*u*cos(a),y=eyeY+17.8*u*sin(a)*(1-.4*cos(a)**2)+.106*(x-eyeX)
   const row=at(rows,x)
   const angle=Math.acos(1-2*(y-row[1])/(row[2]-row[1]))
   const [,py,z]=point(row,angle)
   // The narrow exposed cornea sits partly under the upper lid. Keep
   // the outer skirt tucked into the cheek on either side of the jaw.
   const opening=u*(1+.246*sin(a)**2-.067*sin(a))
   const edge=lidEdge(blue)
   const lens=3.46*max(0,1-(opening/(edge+.056))**2)**.84
   const lid=2.21*bell((opening-edge-.101+.016*sin(2*a))/.143)*(1-.31*sin(a))
   const fold=.49*bell((u-.69-.054*cos(3*a))/.105)
   return [x,py,side*(z+lens+lid+fold+.91-4.4*u**5),4,u,sin(a),x/2172,y/724]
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
    const a=2*PI*v,seed=x*.164+theta*3
    const t=r*u*(1+.102*sin(3*a+seed)-.045*cos(2*a-seed))
    const dx=t*cos(a)*1.084,row=at(rows,x+dx)
    const width=Math.hypot(.5*(row[2]-row[1])*sin(theta),row[3]*cos(theta))
    const angle=theta+t*sin(a)/max(25,width)
    const [,y,z]=point(row,angle)
    const h=r*((.706+.11*cos(seed))*bell(u/.633)-.078*bell(u/.152)-.50*u**4)
    return [x+dx,y-cos(theta)*h,z+sin(theta)*h,6,u,sin(a),(x+dx)/2172,y/724]
   })
  }
  for(let i=0;i<8;i++)bump(46+40*i+.97*i*i+6*sin(i*2.8),.044*sin(i*7.7),10+2.17*cos(3*i))
  for(const side of [-1,1]){
   for(let i=0;i<9;i++)bump(46+i*43+7*sin(2*i+side),side*(.48+.093*cos(i+.6*side)),11.5+2.5*sin(i*2.8+side))
   for(let i=0;i<7;i++)bump(48+i*39+8*sin(3*i+side),side*(1.34+.14*sin(i*.86+.37*side)),13.5+3.14*sin(i*5.2+side))
  }
  // Low, fluted crowns embedded in small colonies under the jaw. Their
  // broad bases follow the chin itself, even on the curve at the tip.
  function colony(x,theta,size,count,seed){
   const w=at(rows,x),span=Math.hypot(.5*(w[2]-w[1])*sin(theta),w[3]*cos(theta))
   for(let i=0;i<count;i++){
    const t=seed+2.38*i,r=size*(i===0?1:.63+.19*sin(5.23*t))
    const offset=i?1.78*size*(1+.096*i):0
    const cx=x+offset*cos(t),arc=theta+offset*sin(t)/span
    add(4,8,(u,v)=>{
     const a=2*PI*v+t
     const reach=r*[0,.32,.62,.916,1.16][4*u]*(1+.086*cos(5*a)+.081*sin(3*a+t))
     const px=cx+reach*cos(a),row=at(rows,px)
     const [,y,z]=point(row,arc+reach*sin(a)/span)
     const h=r*([.41,.64,.89,.498,-.69][4*u]+.053*u*sin(3*a))
     return [px,y-h*cos(arc),z+h*sin(arc),7,u,arc,v,seed+.35*i]
    })
   }
  }
  colony(30,2.08,5.28,5,.46)
  colony(44,-2.21,5.81,4,3.64)
  colony(101,1.86,5.14,4,1.72)
  colony(136,-1.79,4.83,4,2.13)
  colony(219,1.841,4.27,3,5.73)
  colony(257,-1.70,4.6,3,.84)
  colony(187,.316,4.3,3,3.93)
  colony(281,-.334,3.9,3,1.26)
 }
}

// [leading, trailing, span, level, thickness, twist]. The blue whale's
// blades are short and pointed. The humpback has a long scalloped manus.
const blueArm=[
 [635,750,90,362,28,12],[654,752,131,371,25,13],
 [709,798,170,402,20,10],[762,852,210,432,16,11],
 [831,904,247,465,13,8],[898,957,280,496,9,6],
 [953,992,297,513,5,3],[986,1007,302,523,2.4,1],[1008,1012,306,528,.38,0]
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
     const center=.178+.091*i-.00118*i*i+.008*sin(2.31*i+.4*side)
     knob+=bell((u-center)/(.024-.00071*i))*(1+.22*sin(i*1.36+side))
    }
    knob*=ramp(.23,1,c)*(1-ramp(.9,.958,u))
   }
   const nick=(blue?1.18:3.86)*ramp(.68,1,-c)*sin(PI*u)*(sin(69*u+side)+.55*sin(123*u+side))
   // Widen the root where the blade meets the pectoral muscle. The
   // smaller blue whale flipper emerges farther along its own span.
   const cuff=blue?1-ramp(.128,.291,u):1-ramp(.077,.217,u)
   const x=lerp(lead,trail,.5-.5*c)-knob*16.73+nick+cuff*c*(blue?10:14)
   const h=y-twist*c-(r+cuff*(blue?6:9))*s*(1+.249*c+.34*knob)-1.23*knob*cos(39*u+side)
   return [x,h,reach*side,2,side*u,s,c,knob]
  })
  // A swept span with a notch at the midline and canted tips.
  add(34,16,(u,v)=>{
   const a=2*PI*v,s=sin(a),c=cos(a)
   const lead=1883+(blue?54:102)*u+(blue?231:183)*u**2
   let trail=2059+75*(1-exp(-10*u))+34*u*u
   if(!blue)trail+=(4.8*sin(68*u+.61*side)+2.8*sin(43*u+side))*sin(PI*u)
   if(u===1)trail=lead
   const y=(blue?337:207)-(blue?18:34)*u*u+8*u*(1-u)*side
   const z=(blue?311:413)*u
   const r=(blue?15:19)*(1-u)**.59
   return [lerp(lead,trail,.5-.5*c),y-r*s*(1+.29*c),side*z,3,u,s,c,side]
  })
 }
 const dorsal=blue?
  [[1498,1701,245,17],[1539,1676,229,13],[1579,1640,217,9],[1621,1647,209,4],[1651,1654,205,.34]]:
  [[1239,1497,94,23],[1306,1442,43,17],[1346,1417,23,13],[1387,1419,9,7],[1418,1419,5,.39]]
 add(20,14,(u,v)=>{
  const [x1,x2,y,r]=section(dorsal,u)
  const a=2*PI*v
  return [lerp(x1,x2,.5-.5*cos(a)),y,r*sin(a)*(1+.22*cos(a)),1,u,cos(a),x1/2172,y/724]
 })
}

// Sample existing rings for distant views and the skylight mask. Retain
// the jaw groove, both sides of each fin and the single triangle per
// sector at the nose, eye, barnacle and fluke tips.
function distantPatch(index,first,n,m,part,pole){
 // Retain the full circumference of thin fins, the nostrils and shells.
 const rows=part===2||part===3||part===5||part===7?m:Math.ceil(m/2)
 // The outer scallops of the humpback arm taper rapidly at the tip.
 const step=part===5||part===7?1:2
 const taper=part===2?Math.floor(.8*n):n
 let row=first
 for(let j=1;j<=rows;j++){
  const next=first+Math.round(j*m/rows)*(n+1)
  for(let left=0;left<n;){
   const right=min(n,left+(left<taper?step:1))
   const a=row+left,b=row+right,c=next+right,d=next+left
   if(right!==pole)index.push(a,b,c)
   if(left!==pole)index.push(a,c,d)
   left=right
  }
  row=next
 }
}

export function buildBaleen({grid,material,map,kind}){
 const blue=kind==='blue',parts=[]
 const distant=[]
 let first=0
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
  const pole=tag[0]===3?n:tag[0]===0||tag[0]>=4?0:-1
  distantPatch(distant,first,n,m,tag[0],pole)
  first+=(n+1)*(m+1)
  if(pole!==-1){
   // Each fan has one useful triangle per cell. Keep the separate
   // polar UVs but drop its collapsed neighbour from the draw.
   const idx=g.index.array
   let write=0
   for(let i=0;i<idx.length;i+=3){
    const a=idx[i],b=idx[i+1],c=idx[i+2]
    if((a%(n+1)===pole)+(b%(n+1)===pole)+(c%(n+1)===pole)>=2)continue
    idx[write++]=a;idx[write++]=b;idx[write++]=c
   }
   g.setIndex(new BufferAttribute(idx.subarray(0,write),1))
  }
  if(tag[0]>=4||tag[0]===3){
   p.setScalar(0)
   for(let i=0;i<m;i++)p.add(q.fromBufferAttribute(normal,(pole?n-1:1)+i*(n+1)))
   p.normalize()
   for(let i=0;i<=m;i++)normal.setXYZ(pole+i*(n+1),...p)
  }
  if(tag[0]===0)for(let i=0;i<=m;i++)normal.setXYZ(i*(n+1),1,0,0)
  if(tag[0]===2){
   // Ease lighting from the flank onto the blade. The winding mirrors
   // across the body, so both sets of normals bend toward local -Z.
   for(let i=0;i<normal.count;i++){
    const span=abs(tag[3*i+1])
    const blend=blue?1-ramp(.185,.29,span):1-ramp(.132,.223,span)
    if(!blend)continue
    p.fromBufferAttribute(normal,i)
    p.z-=.67*blend
    normal.setXYZ(i,...p.normalize())
   }
  }
  g.setAttribute('uv',new Float32BufferAttribute(uv,2))
  g.setAttribute('tint',new Float32BufferAttribute(tag,3))
  parts.push(g)
 }
 skinSurface(blue,blue?blueRows:humpRows,add)
 fins(blue,add)
 const geo=mergeGeometries(parts)
 setShadowIndex(geo,new BufferAttribute(new Uint16Array(distant),1))
 geo.userData.species=kind
 const age='flat varying vec2 whaleAge;'
 const uniforms={pattern:{value:map.tex},valve:{value:0}}
 return [geo,material(coat(blue),motion(blue),{},uniforms,'uniform sampler2D pattern; uniform float valve;'+age,age)]
}

// Match swim-space's pitched stroke. CoursePose supplies the bank and
// steers each flipper via part 2's signed root-to-tip coordinate.
function motion(blue){
 return `
 float len=length(modelMatrix[0].xyz);
 // Shared geometry for the family. The youngest animal has only a few
 // small attached shells. Sink the other crowns into the underlying jaw.
 whaleAge=vec2(1.-smoothstep(7.6,10.6,len),1.-smoothstep(13.3,16.1,len));
 if(B.x==7.)p.yz-=.0047*whaleAge.x*step(.83,U.y)*vec2(cos(B.z),sin(B.z));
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
 float calf=${blue?'0.':'whaleAge.x'};
 float individual=whaleAge.y+.41*calf;
 float h=abs(B.z);
 float outer=smoothstep(.008,.056,abs(L.z));
 float footprint=max(length(dFdx(L)),length(dFdy(L)));
 float nearSkin=1.-smoothstep(.00037,.00169,footprint);
 // Sample a clear swatch of the dorsal skin under projected fins,
 // around the belly and across both sides of the head. The signed
 // offset in z keeps the mottling asymmetrical around the animal.
 vec2 site=L.xy+L.z*vec2(.311,-.636)+individual*vec2(.117,.098);
 vec2 arch=L.xz+L.y*vec2(.076,.38)+individual*vec2(.081,.233);
 float crown=part==0.?smoothstep(.64,1.,abs(cos(h))):part==4.?0.:1.;
 if(part==2.)crown=smoothstep(.18,.32,abs(B.y));
 vec2 chip=${blue?'vec2(.431,.328)':'vec2(.374,.094)'};
 vec2 size=${blue?'vec2(.222,.149)':'vec2(.183,.161)'};
 vec2 a=chip+size*(1.-abs(mod(site*vec2(4.92,14.5),2.)-1.));
 vec2 b=chip+size*(1.-abs(mod(arch*vec2(5.17,13.7)+.61,2.)-1.));
 vec3 swatch=mix(texture(pattern,a).rgb,texture(pattern,b).rgb,crown);
 float bloom=mix(n(site*32.),n(arch*32.),crown);
 float fleck=mix(n(site*162.),n(arch*162.),crown);
 float grain=mix(n(site*711.+fleck),n(arch*711.+fleck),crown);
 grain=.5+(grain-.5)*nearSkin;
 vec2 hidePoint=mix(site,arch,crown);
 vec4 marbling=ns(hidePoint*vec2(57.,81.)+.69*bloom);
 float stipple=(n(hidePoint*vec2(899.,1354.)+1.18*fleck)-.5)*nearSkin;
 vec4 photograph=texture(pattern,U);
 float pigment=valueOf(swatch);
 float scars=smoothstep(.38,.69,pigment+.24*fleck-.063);
 vec3 ink=${blue?'vec3(.169,.249,.324)':'vec3(.086,.107,.129)'};
 vec3 pearl=${blue?'vec3(.636,.708,.746)':'vec3(.441,.462,.482)'};
 float islands=smoothstep(.47,.787,.491*marbling.x+.338*bloom+.154*fleck+.057*grain);
 vec3 grey=mix(ink,pearl,.32*scars+.24*bloom+.141*fleck+${blue?'.343':'.137'}*islands);
 vec3 coatColor=mix(grey,swatch,.338)+.036*stipple;
 coatColor=mix(coatColor,vec3(.237,.258,.283)+.103*(bloom-.5),.39*calf);
 vec3 ivory=vec3(.742,.751,.715)+.137*(fleck-.5)+.192*(bloom-.5);
 float relief=.00253*pigment+.00153*grain+.0013*fleck+.00053*stipple;
 float gloss=1.;
 float opening=part==4.?B.y*(1.+.246*B.z*B.z-.067*B.z):0.;
 float lidEdge=${lidEdge(blue)};
 col=coatColor;
 if(part==0.){
  // Restore the lateral atlas detail away from the hidden image of the
  // projecting arm. Use individual grooves for the expandable throat.
  float shoulder=smoothstep(.249,.318,station)*(1.-smoothstep(.44,.501,station));
  float sideView=(1.-crown)*smoothstep(1.37,1.73,h)*outer;
  sideView*=1.-shoulder*(1.-smoothstep(1.61,1.96,h));
  float atlas=sideView*smoothstep(.7,.99,photograph.a)*(.696-.478*calf);
  // The atlas already includes the dark seam. Reduce its contribution
  // precisely where the actual lip curves into shadow.
  atlas*=1.-.61*smoothstep(.12,.77,B.y);
  // The humpback photograph already has two dark folds below the eye.
  // Blend their shadows back into the surrounding skin on the jaw hinge.
  ${blue?'':`
   float hinge=smoothstep(.157,.225,station)*(1.-smoothstep(.276,.353,station));
   atlas*=1.-.68*hinge*(1.-smoothstep(.022,.047,abs(L.y-.006)));
  `}
  col=mix(col,max(photograph.rgb*1.061-.024,ink*.62),atlas);
  col*=.939+.137*marbling.b;
  ${blue?`
   float mottled=(islands-.252)*(.52+.48*marbling.y);
   col+=vec3(.235,.244,.222)*mottled*(.381+.619*smoothstep(.12,.33,station));
  `:`
   // Faint residual transverse folds on the flanks of a young calf.
   float crease=station+.23*L.y+.55*L.y*L.y+.0024*(marbling.y-.5);
   float folds=abs(crease-.365);
   folds=min(folds,abs(crease-.433-.0051*sin(26.*L.y)));
   folds=min(folds,abs(crease-.528+.0026*cos(32.*L.y)));
   float faded=calf*outer*(1.-smoothstep(.019,.078,abs(L.y+.01)));
   float trace=exp(-folds*283.);
   col+=vec3(.109,.116,.114)*faded*trace;
   relief-=.0023*faded*trace;
  `}
  float chin=smoothstep(.014,.082,station);
  float fan=exp(-pow(abs(station-.195)*7.4,2.));
  float end=smoothstep(${blue?'.505,.685':'.415,.594'},station);
  float border=1.37+.164*fan-.134*sin(station*13.)-.502*end;
  float broken=(bloom-.5)*.28+(fleck-.5)*.22+(grain-.5)*.13;
  // Interrupted pigmentation wraps around the folded throat. A few
  // long dark streaks extend under the jaw and into the white belly.
  float stain=.47*bloom+.29*marbling.g+.16*fleck+.08*grain;
  float uneven=broken+${blue?'.18':'.41'}*(stain-.5);
  float pale=1.-smoothstep(border-.33,border+.035,h+uneven);
  pale*=chin*(1.-smoothstep(.605,.864,station));
  float streak=smoothstep(.47,.74,stain+.11*sin(B.z*14.+8.*station));
  pale*=1.-${blue?'.36':'.84'}*streak*smoothstep(.41,1.35,h)*(1.-.53*calf);
  vec3 throat=${blue?'mix(ivory,vec3(.329,.412,.485),.52)':'ivory'};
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
  col*=1.+weight*(clean*(.069*crest-(.173+.116*stain)*cleft)-.042);
  relief+=weight*clean*(.0032*crest-${blue?'.013':'.016'}*cleft);
  // The flipper emerges from a shallow fold behind the jaw.
  vec2 socket=(vec2(station,L.y)-${blue?'vec2(.326,-.014)':'vec2(.314,-.009)'})*vec2(24.,44.);
  socket.y+=.29*socket.x;
  float hollow=outer*(1.-smoothstep(.67,1.59,length(socket)+.14*broken));
  col*=1.-.197*hollow;
  relief-=.0032*hollow;
  // Faint curved scratches of uneven length, individual to each flank.
  float flank=sign(L.z);
  float along=station-.303-.059*flank-.082*individual;
  float jag=.00054*(grain-.5)+.00087*(fleck-.5);
  float scratch=L.y-.027+.012*flank+along*(.208+2.73*along)+jag;
  float hair=max(.00071,footprint);
  float tracks=exp(-abs(scratch)/hair)*(1.-smoothstep(.022,.077,abs(along)));
  tracks+=.64*exp(-abs(scratch+.0036-.041*along)/hair)*(1.-smoothstep(.007,.05,abs(along-.019)));
  float nick=L.y+.009-.028*flank+sin(station*39.+individual)*.009+jag;
  tracks+=.7*exp(-abs(nick)/hair)*(1.-smoothstep(.016,.064,abs(station-.677+.1*flank)));
  tracks*=outer*(1.-calf)*(.43+.57*fleck)*(1.-smoothstep(.0012,.0038,footprint));
  col=mix(col,ivory,.359*tracks);
  relief-=.0014*tracks;
  // Creases taper back along the cheek from the outer corner.
  vec2 orbit=L.xy-${blue?'vec2(.280847,.006906)':'vec2(.274074,.022222)'};
  float orbitY=orbit.y-.107*orbit.x+.00022*(grain-.5);
  float fade=outer*smoothstep(.005,.013,-orbit.x)*(1.-smoothstep(.015,.042,-orbit.x));
  float creaseY=orbitY-.052*orbit.x-.0012*sin(127.*orbit.x);
  float wrinkle=fade*exp(-abs(creaseY)*338.)*(.44+.56*nearSkin);
  col*=1.-.157*wrinkle;
  relief-=.00093*wrinkle;
  float seam=B.y*(.18+.82*B.y)${blue?'':'*(1.-.4*hinge)'};
  col*=1.-(.421+.063*fleck)*seam;
  relief-=.00164*seam;
  gloss-=.442*seam;
 }else if(part==1.){
  col*=1.-.227*B.y;
 }else if(part==2.){
  float reach=abs(B.y);
  float underside=1.-smoothstep(-.43,.38,B.z);
  float border=smoothstep(.74,.977,abs(U.x)+.142*(marbling.g-.5)+.085*(fleck-.5));
  ${blue?`
   col=mix(col,ivory*.85,underside*.47*smoothstep(.17,.51,reach));
   col*=.911+.22*islands-.205*border;
  `:`
   float curb=.33*U.x+.48*U.y+.51*(bloom-.5)+.45*(fleck-.5)+.344*(grain-.5);
   float white=smoothstep(.261,.531,reach+.29*underside+curb-.148+.084*sign(B.y));
   white*=1.-.684*smoothstep(.58,.93,marbling.r+.138*fleck)*smoothstep(.54,.95,reach);
   float shoulder=reach+.09*(bloom-.5)+.073*(fleck-.5)+.045*U.x;
   col=mix(col,ivory,white*smoothstep(.151,.363,shoulder));
   // Fragmented pale shell encrustation near the raised leading scallops.
   float wear=U.y*border*(1.-calf)*smoothstep(.376,.84,.51*grain+.45*fleck+.24*marbling.y);
   col*=1.-.23*border*(1.-underside);
   col=mix(col,vec3(.451,.384,.307)+.214*stipple,sat(wear));
   relief+=.0027*U.y*fleck+.0039*wear;
  `}
  col*=.836+.164*smoothstep(.153,.327,reach);
 }else if(part==3.){
  float underside=1.-smoothstep(-.56,.071,B.z);
  float edge=abs(U.x)+.068*(marbling.g-.5)+.046*(fleck-.5);
  float margin=smoothstep(.68,1.,max(edge,B.y));
  float dapple=.49*marbling.g+.29*bloom+.22*fleck;
  ${blue?`
   col=mix(col,ivory*.8,underside*(.21+.53*dapple)*smoothstep(.015,.27,B.y));
   col+=vec3(.169,.177,.149)*(islands-.26);
  `:`
   float fleckMask=.54*bloom+.26*fleck+.18*grain+.517*B.y-.28*abs(U.x)+.158*(marbling.g-.5);
   col=mix(col,ivory,underside*smoothstep(.338,.768,fleckMask));
  `}
  col*=1.-margin*(.23+.21*dapple);
  float fray=smoothstep(.945,.999,edge)*smoothstep(.49,.77,dapple+.093*grain);
  col=mix(col,ivory,.54*fray);
  relief+=.0017*fray-.0026*margin;
 }else if(part==4.){
  float lid=exp(-abs(opening-lidEdge-.073)*16.);
  float tuck=exp(-abs(opening-lidEdge-.193+.06*B.z)*11.);
  col=mix(col,photograph.rgb,${blue?'.69':'.43'}*smoothstep(.53,.89,B.y));
  col*=.785+.215*smoothstep(.3,.86,B.y)-.133*tuck;
  col+=vec3(.049,.04,.032)*lid*(.76+.24*B.z);
  relief=.00047*lid-.00031*tuck;
 }else if(part==5.){
  // Paired slits at rest, widening only while this animal exhales.
  float across=abs(B.y*B.z+.115*B.y*B.y);
  float radius=length(vec2(.9*B.y,across/(.173+.92*valve)));
  float vent=1.-smoothstep(.236,.608,radius);
  float lip=exp(-abs(radius-.624)*8.)*(1.-smoothstep(.51,.85,B.y));
  col*=1.-(.58+.324*valve)*vent+.107*lip;
  relief+=.0011*lip-.0036*vent;
 }else if(part==6.){
  // Natural tubercles are part of the skin, with a small apical pore.
  float pore=1.-smoothstep(.016,.169,B.y);
  float cuff=exp(-abs(B.y-.75)*10.);
  float growth=smoothstep(.681,.884,.51*grain+.443*fleck+.268*marbling.b);
  growth*=(1.-calf)*(1.-smoothstep(.32,.91,B.y));
  col=mix(col,vec3(.549,.474,.337),growth*.638);
  col*=1.-.494*pore-.237*cuff;
  relief+=.0021*growth-.00083*pore;
 }else if(part==7.){
  float valves=smoothstep(.161,.376,B.y+.058*stipple);
  float ridges=cos(U.x*37.699+U.y*6.1+.26*grain);
  float shell=.72+.182*ridges+.091*sin(7.86*U.y)+.19*stipple;
  col=mix(vec3(.072,.057,.042),vec3(.714,.641,.506)*shell,valves);
  col*=1.-.624*smoothstep(.58,.919,B.y);
  relief=.00053*ridges+.0004*grain;
  gloss=.35;
 }
 col*=.913+.121*grain+.059*fleck;
 vec3 Nw=microNormal(P,norm,relief*(1.-.56*calf));
 float sky=sat(dot(Nw,sun)),up=sat(Nw.y);
 float pool=smoothstep(-.23,1.,-Nw.y);
 float rim=pow(sat(1.+dot(rd,Nw)),3.1);
 float shine=sat(dot(reflect(rd,Nw),sun));
 float k=caustic(P,1.68);
 vec3 fill=vec3(.536,.648,.712)+vec3(.239,.292,.311)*pool;
 col*=fill+vec3(.736,.757,.814)*(.709*sky+.235*up)+k*(.161+.513*sky);
 float wet=.114*pow(shine,19.)+.159*pow(shine,74.)+.127*rim;
 col+=vec3(.511,.731,.818)*wet*(.58+.71*grain)*gloss;
 if(part==4.){
  // Most of the iris is covered by the lids. Let a faint warm crescent
  // show below the pupil, with only a diffuse reflection of the surface.
  vec2 lens=vec2((U.x*2172.-${blue?'476.':'489.'})/28.,-B.y*B.z)/lidEdge;
  float iris=smoothstep(.41,.69,length(lens))*(1.-smoothstep(.81,1.,opening/lidEdge));
  vec3 eye=vec3(.021,.024,.029)+vec3(.139,.097,.061)*iris*(.56+.362*grain+.312*B.z);
  vec3 window=reflect(rd,norm);
  float reflected=sat(dot(window,sun));
  // A curved reflection of the light above the water, shaded by the
  // upper lid. Keep the pupil visible as the viewing angle changes.
  float band=lens.y+.25*lens.x*lens.x-.36+.12*window.y+.04*(fleck-.5);
  float gleam=.074*smoothstep(.06,.57,lens.y+.17*window.y);
  gleam+=.214*exp(-abs(band)*8.4)*(1.-smoothstep(.12,.72,abs(lens.x-.22*window.x)));
  float film=exp(-abs(opening/lidEdge-.92)*16.)*smoothstep(.19,.71,B.z);
  eye+=vec3(.489,.731,.86)*(.051*rim+gleam+.103*film+.116*pow(reflected,37.));
  col=mix(eye,col,smoothstep(lidEdge-.058,lidEdge+.058,opening));
 }
 float waterPath=d*mix(.756,${blue?'.538':'.591'},smoothstep(4.5,23.,d));
 col=mist(bounceLight(col,Nw,rd),rd,waterPath)+rays(rd,d)*.467;
 `
}
