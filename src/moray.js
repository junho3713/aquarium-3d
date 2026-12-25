import {Vector3} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {anatomy,section} from './anatomy.js'

const {sin,cos,PI,abs,max,sqrt,exp}=Math
const V=(x,y,z)=>new Vector3(x,y,z)
const spot=(u,v)=>exp(-u*u-v*v)

// Sections [station, lip height, depth, half breadth]. The two jaws
// share an entire ring with the trunk, down to the corners of the gape.
const trunk=[
 [-.5,-.069,.0001,.0001,.0001],[-.46,-.064,.012,.009,.012],
 [-.39,-.052,.024,.017,.024],[-.22,-.031,.042,.03,.042],
 [-.08,-.021,.051,.036,.051],[.04,-.008,.055,.043,.055],
 [.148,.006,.057,.046,.057],[.204,.005,.057,.047,.055],
 [.246,.002,.06,.049,.051],[.265,.001,.061,.049,.048],
 [.295,-.004,.064,.05,.043],[.318,-.009,.066,.051,.037],
 [.349,-.014,.071,.05,.032]
]
const maxilla=[
 [.349,-.014,.071,.05],[.365,-.009,.066,.049],[.388,-.003,.057,.046],
 [.411,.0005,.046,.042],[.426,.002,.038,.038],[.447,.004,.029,.032],
 [.468,.005,.023,.026],[.483,.004,.018,.021],[.494,.003,.012,.014],
 [.499,.002,.006,.007],[.5,.002,.0001,.0001]
]
const mandible=[
 [.349,-.014,.032,.05],[.365,-.014,.03,.046],[.395,-.011,.027,.04],
 [.424,-.008,.023,.032],[.456,-.006,.019,.024],[.477,-.006,.016,.019],
 [.489,-.006,.012,.013],[.495,-.006,.006,.007],[.496,-.006,.0001,.0001]
]

function relief(x,y){
 const socket=spot((x-.418)/.0095,(y-.021)/.008)
 const hood=spot((x-.417)/.014,(y-.03)/.006)
 const gill=spot((x-.256)/.009,(y-.003)/.013)
 return .0024*hood-.0035*socket-.0027*gill
}
// Sample the flank at a given height. The cornea, gill lips and sensory
// pits follow this curved surface, including the slope along the snout.
function flank(rows,x,y){
 let a=0,b=1
 for(let i=0;i<12;i++){
  const u=(a+b)*.5
  if(section(rows,u)[0]<x)a=u
  else b=u
 }
 const [,mid,h,w,belly=h]=section(rows,(a+b)*.5)
 const s=(y-mid)/(y>mid?h:belly)
 return sqrt(max(0,1-s*s))*(w+relief(x,y))
}

function body({surface,patch}){
 const neck=surface(60,48,(u,a)=>{
  const [x,mid,h,w,belly]=section(trunk,u)
  const y=mid+(sin(a)>0?h:belly)*sin(a)
  return V(x,y,cos(a)*(w+relief(x,y)))
 },0)
 // A low, enclosed ribbon blends into the back rather than standing
 // upright like a blade. Its free margin carries fine fin rays.
 surface(50,12,(u,a)=>{
  const [x,mid,h]=section(trunk,.035+.792*u)
  const lift=(.007+.015*sin(PI*u)**.71)*sin(PI*u)**.4
  const v=.5+.5*cos(a)
  return V(x,mid+h-.007+v*lift,sin(a)*(.005-.0037*v)+.002*v*sin(38*u))
 },1)
 for(const s of [-1,1]){
  // A short oblique opening behind the jaw. The dark centre folds inward
  // as the muscular rim opens, a little after the mouth starts to close.
  patch(9,22,(u,a)=>{
   const r=.0077*u
   const y=.003+r*1.43*sin(a),x=.256+r*cos(a)-.23*(y-.003)
   const z=flank(trunk,x,y)+.0011+.00194*spot((u-.748)/.16,0)
   return V(x,y,s*z)
  },5)
 }
 return neck
}

function features({patch}){
 for(const s of [-1,1]){
  // The limbus and the dome of the cornea are a continuous surface.
  // Keep the eye much smaller than the gape and under a heavy brow.
  patch(14,28,(u,a)=>{
   const x=.418+.0099*u*cos(a)
   const y=.021+.0084*u*sin(a)+.092*(x-.418)
   const lens=.0049*max(0,1-(u/.79)**2)**.63
   const lid=.00231*spot((u-.814)/.117,0)*(1+.59*sin(a))
   return V(x,y,s*(flank(maxilla,x,y)+.00051+lens+lid))
  },3)
  // The tubular anterior naris flares beyond the snout silhouette.
  // Return down the bore to retain a dark aperture even when viewed end-on.
  const rings=[[0,.0046],[.004,.0043],[.009,.0033],[.014,.0029],
   [.018,.0041],[.019,.0037],[.0194,.0031],[.0189,.00242],
   [.016,.00192],[.012,.00171],[.01,.00005]]
  patch(20,16,(u,a)=>{
   const [h,r]=section(rings,u),w=r*(1+.046*sin(a*3+.5))
   return V(.472+(.26+23*h)*h+.79*w*cos(a),.0138+h-.61*w*cos(a),
    s*(.013+.31*h+w*sin(a)))
  },6)
  // Posterior naris and small cephalic sensory pores below the orbit.
  for(const [x,y,r] of [[.401,.032,.00242],[.411,.009,.00112],[.429,.01,.00116],
   [.447,.011,.00109],[.463,.011,.00102]]){
   patch(4,9,(u,a)=>{
    const px=x+r*u*cos(a),py=y+.83*r*u*sin(a)
    const z=flank(maxilla,px,py)+.00034+.21*r*sin(u*PI)
    return V(px,py,s*z)
   },7)
  }
 }
}

function jaws({add,grid,sweep,patch},neck,lower){
 const rows=lower?mandible:maxilla,sign=lower?-1:1,tag=lower?13:10
 const gum=(u,v)=>{
  const [x,y,h,w]=section(rows,u)
  const fold=.012*spot((abs(v)-.753)/.128,0)
  const roof=h*(.38*(1-v*v)-fold)*Math.min(1,u*14)
  return V(x,y+sign*roof,w*v)
 }
 const jaw=add(grid(48,24,(u,v)=>{
  const [x,mid,h,w]=section(rows,u),a=PI*v
  const y=mid+sign*h*sin(a)
  return V(x,y,cos(a)*(w+relief(x,y)))
 }),tag)
 // Smooth the shared hinge, accounting for the opposite winding of
 // the ventral half. Keep the two triangles of each lip independent.
 const a=neck.attributes.normal,b=jaw.attributes.normal
 for(let j=0;j<=24;j++){
  const n=60+61*(lower?48-j:j),m=49*j
  const normal=V().fromBufferAttribute(a,n).addScaledVector(V().fromBufferAttribute(b,m),sign).normalize()
  a.setXYZ(n,...normal)
  b.setXYZ(m,...normal.multiplyScalar(sign))
 }
 add(grid(36,20,(u,v)=>gum(u,2*v-1)),tag+1)
 for(const side of [-1,1]){
  const rowsRim=Array.from({length:18},(_,i)=>{
   const u=i/17*.923,[x,y,,w]=section(rows,u)
   const r=.00031+.00153*sin(PI*i/17)**.51
   return [x,y+sign*.00064,side*(w+relief(x,y)-.00055),r,r*.79]
  })
  sweep(rowsRim,tag,0,6,2)
 }
 // Interdigitating upper and lower rows, with recurve towards the
 // oesophagus. The four median fangs arise from the vault of the palate.
 function tooth(u,v,length,i){
  const root=gum(u,v)
  patch(7,7,(q,a)=>{
   const back=length*(.094*q+.321*q*q)
   const r=length*(.176+.031*cos(i*1.57))*(1.017-q)**.826
   return V(root.x-back+r*cos(a),root.y-sign*length*(q-.108),
    root.z+.71*r*sin(a)-v*.14*length*q*q)
  },tag+2)
 }
 for(const side of [-1,1]){
  const count=lower?10:12
  for(let j=0;j<count;j++){
   const v=(j+.5)/count
   const u=.162+.654*v+(lower?.018:0)
   const r=(.0076+.0078*v)*(.92+.12*sin(3.6*j+side))*(lower?.76:1)
   tooth(u,side*(lower?.64:.809),r,j)
  }
 }
 if(!lower){
  for(let j=0;j<4;j++)tooth(.545+.064*j,.084*sin(3*j),.016-.001*j,j)
  // A triangular fold bridges the corners of the mouth. Its ventral
  // edge travels with the mandible while the dorsal edge holds still.
  for(const side of [-1,1])add(grid(10,7,(u,v)=>{
   u=.004+.996*u
   const [x,y,,w]=section(maxilla,u*.198)
   const [a,b,,r]=section(mandible,u*.192)
   const z=.918*(w+(r-w)*v)-.0054*sin(PI*v)*u
   return V(x+(a-x)*v,y+(b-y)*v,side*z)
  }),16)
 }
}

export function buildMoray({grid,paint,material,atlas}){
 const pieces=[]
 const add=(g,tag)=>{
  pieces.push(paint(g,[tag,0,0]))
  return g
 }
 const {surface,sweep}=anatomy({grid,V,add})
 // Keep the two anatomical coordinates in the spare tint channels.
 // The second UV channel is reserved for the individual den phase.
 function patch(n,m,fn,tag){
  const g=surface(n,m,fn,tag),b=g.attributes.tint
  for(let i=0;i<b.count;i++)b.setXYZ(i,tag,i%(n+1)/n,Math.floor(i/(n+1))/m)
  // Radial patches meet at a single pole. Use one smooth normal there
  // even on the seam, where the last grid cell has no area.
  if(tag===3||tag===5||tag===7){
   const norm=g.attributes.normal,axis=V()
   for(let i=0;i<m;i++)axis.add(V().fromBufferAttribute(norm,i*(n+1)+1))
   axis.normalize()
   for(let i=0;i<=m;i++)norm.setXYZ(i*(n+1),...axis)
  }
 }
 const parts={grid,add,surface,sweep,patch}
 const neck=body(parts)
 jaws(parts,neck,false)
 jaws(parts,neck,true)
 features(parts)
 const geo=mergeGeometries(pieces)
 geo.userData.species='moray'
 return [geo,material(skin,breathe,{},{dermis:{value:atlas}},'uniform sampler2D dermis;')]
}

const breathe=`
 float breath=t+stroke.z;
 U.y=stroke.z;
 float cycle=breath*2.83+.32*sin(breath*1.21);
 float pull=.5-.5*cos(cycle);
 float opening=mix(pull,1.18,stroke.x);
 if(B.x>12.5){
  // Only the flexible tissue behind the corner stretches. The teeth
  // and bone turn as one, around the same hinge during cleaning.
  float angle=(.045+.266*opening)*smoothstep(.349,.377,L.x);
  if(B.x==16.)angle*=uv.y;
  vec2 pivot=vec2(.349,-.014);
  mat2 jaw=mat2(cos(angle),-sin(angle),sin(angle),cos(angle));
  p.xy=jaw*(p.xy-pivot)+pivot;
  norm.xy=jaw*norm.xy;
 }
 // Water is expelled through the branchial pores on the return stroke.
 // Keep pumping at lower amplitude while holding the gape for the shrimp.
 float exhale=(.5-.5*cos(cycle-1.72))*(1.-.38*stroke.x);
 float cheek=smoothstep(.174,.249,L.x)*(1.-smoothstep(.289,.377,L.x));
 p.z*=1.+.062*cheek*(exhale-.28);
 p.y-=.005*cheek*(.19+.81*pull)*(1.-smoothstep(-.038,.012,p.y));
 if(B.x==5.){
  float rim=1.-smoothstep(.51,1.,B.y);
  p.x-=(L.x-.256)*rim*(.36-.61*exhale);
  p.z+=sign(p.z)*.00156*exhale*rim;
 }
 if(B.x==6.)p.x+=.00091*smoothstep(.014,.032,L.y)*sin(3.84*breath+sign(p.z));
 if(B.x==1.)p.z+=.0026*sin(3.2*breath+L.x*36.)*smoothstep(.022,.067,L.y);
 // The cleaner tracks these exact displacements in reef-life.js.
 p.y+=.032*sin(breath*.71)*smoothstep(-.09,.48,L.x)+.049*smoothstep(-.018,.41,L.x);
 p.z-=.151*(1.-smoothstep(-.32,.13,L.x))+.028*sin(breath*.53+L.x*4.)*smoothstep(-.1,.48,L.x);
 p.x+=.034*sin(breath*.61)*smoothstep(-.21,.34,L.x);
 norm.x+=norm.z*.112*cos(breath*.53+L.x*4.)*smoothstep(-.1,.48,L.x);
 if(abs(stroke.z)>.01){
  float bend=-sign(stroke.z)*(.61+.19*sin(.57*breath));
  float reach=max(0.,L.x);
  p.z+=bend*reach*reach;
  norm.x-=norm.z*2.*bend*reach;
 }
`

const skin=`
 float part=floor(B.x+.5);
 float side=abs(L.z);
 // A single projection onto the flank pinches and mirrors at the belly.
 // Use a second, continuous map across the underside and feather it out
 // around the jaw line. Preserve the sign of z through the centre.
 float belly=smoothstep(.008,.039,-L.y+.012-.31*side);
 vec2 site=L.xy+side*vec2(.088,-.414);
 vec2 bellySite=L.xz+L.y*vec2(.17,-.12);
 vec2 coatPoint=mix(site,bellySite,belly);
 float pits=n(coatPoint*196.+vec2(.17,1.34));
 float grain=n(coatPoint*782.+pits*1.27);
 float freckle=n(coatPoint*73.+.47*pits);
 vec2 q=vec2(.5-L.x*.97,.621-L.y*1.37+.33*side);
 q+=vec2(.0038,.0046)*(vec2(pits,freckle)-.5);
 vec3 pigment=texture(dermis,vec2(q.x,clamp(q.y,.511,.741))).rgb;
 vec2 under=vec2(.5,.624)+mat2(-.918,.043,.089,-1.23)*bellySite;
 vec3 mottles=texture(dermis,vec2(under.x,clamp(under.y,.514,.736))).rgb;
 pigment=mix(pigment,mottles,belly);
 vec3 grainMap=habitatTex(vec2(0.),coatPoint*vec2(5.73,7.3)+side*2.71*(1.-belly));
 float pore=valueOf(grainMap);
 float freckles=smoothstep(.66,.92,freckle+.18*pits);
 float honey=smoothstep(.129,.647,valueOf(pigment)+.108*(pits-.5));
 float ridge=.000255*pore+.000119*grain+.00015*pits+.00008*honey;
 vec3 Nw=microNormal(P,norm,(part==3.||part==12.||part==15.)?.0:ridge);
 vec3 leather=mix(vec3(.134,.091,.061),vec3(.704,.573,.323),honey);
 vec3 base=mix(pigment,leather,.69)*vec3(.936,1.019,.991);
 float chin=1.-smoothstep(-.045,-.012,L.y+.009*pits);
 float jawShade=smoothstep(.275,.416,L.x);
 float underside=chin*(.37+.39*jawShade);
 vec3 throat=mix(vec3(.473,.369,.266),vec3(.718,.602,.453),jawShade);
 col=mix(base,throat,underside)*(.689+.448*pore+.246*grain);
 col*=1.-(.26+.184*jawShade)*freckles;
 vec2 socket=(L.xy-vec2(.418,.021))*vec2(74.,94.);
 col*=1.-.51*exp(-dot(socket,socket));
 // Reduce the contrast on the skin of the fin and the raised lip.
 if(part==1.)col*=.63+.21*honey+.093*sin(611.*L.x+4.7*pits);
 if(part==10.||part==13.){
  float margin=1.-smoothstep(.0,.0043,abs(L.y+.012-.11*(L.x-.349)));
  col=mix(col,vec3(.526,.357,.236),.43*margin);
 }
 if(part==5.){
  float slit=1.-smoothstep(.502,.682,B.y);
  float lip=smoothstep(.451,.728,B.y)*(1.-smoothstep(.754,.992,B.y));
  col=mix(col,vec3(.794,.608,.387),lip*.86);
  col=mix(col,vec3(.025,.014,.012),slit);
 }else if(part==6.){
  float vent=1.-smoothstep(.64,.766,B.y);
  col=mix(vec3(.032,.023,.015),mix(col,vec3(.702,.549,.324),.38),vent);
 }else if(part==7.)col*=.12+.91*smoothstep(.21,.69,B.y);
 else if(part==11.||part==14.){
  float fold=cos(242.*L.x+113.*side+pits*.62);
  float gum=smoothstep(.36,.49,L.x);
  col=mix(vec3(.059,.023,.026),vec3(.441,.233,.186),gum);
  col*=.69+.32*pore+.17*grain+.09*fold;
 }else if(part==16.){
  col=vec3(.264,.119,.109)*(.37+.37*grain+.67*U.x);
 }else if(part==12.||part==15.){
  col=mix(vec3(.416,.241,.166),vec3(.827,.751,.557),smoothstep(.0,.417,B.y));
  col*=.72+.21*grain+.19*B.y;
 }
 float glint=sat(dot(reflect(rd,Nw),sun));
 float rim=pow(sat(1.+dot(rd,Nw)),2.72);
 float beam=sat(dot(Nw,sun));
 float soft=sat(dot(Nw,normalize(vec3(.211,.863,.482))));
 float k=caustic(P,1.63);
 float depth=smoothstep(-.14,.29,L.x);
 vec3 light=vec3(.429,.545,.587)+vec3(.62,.719,.717)*(.71*beam+.21*soft+.21*top);
 col*=light+k*(.15+.48*beam);
 float oral=step(10.5,part)*(1.-step(12.5,part))+step(13.5,part);
 float gleam=(.18*pow(glint,12.)+.18*pow(glint,54.)+.17*rim)*(.59+.59*grain);
 col+=vec3(.56,.79,.817)*gleam*(1.-.77*oral)*(part==5.?.15:1.);
 if(part==3.){
  // Radial iris fibres, dark limbal ring, clear wet dome. The reflection
  // moves with the observer instead of a white dot fixed to the pupil.
  float iris=B.y;
  float raysInIris=sin(B.z*364.42+1.3*pits+3.42*iris);
  vec3 amber=mix(vec3(.211,.173,.081),vec3(.656,.546,.267),.5+.5*pits);
  amber*=.96+.141*raysInIris;
  vec3 eye=mix(vec3(.014,.018,.013),amber,smoothstep(.356,.401,iris));
  eye*=1.-.82*smoothstep(.557,.648,iris);
  eye*=1.-.42*smoothstep(.22,.71,sin(B.z*6.283)*iris);
  float reflectSky=sat(dot(reflect(rd,norm),normalize(vec3(.16,1.,.36))));
  eye=eye*(.69+.39*beam+.17*soft)+vec3(.473,.722,.829)*(.24*rim+.22*pow(reflectSky,9.)+.76*pow(reflectSky,76.));
  col=mix(eye,col,smoothstep(.661,.772,iris));
 }
 col*=.21+.81*depth;
 col=mist(bounceLight(col,Nw,rd),rd,d)+rays(rd,d)*.59;
 // Keep the distant wreck resident readable without lighting the tail
 // buried inside the timbers. Negative phases denote the basalt dens.
 if(abs(U.y)>1.){
  if(U.y>1.)col*=vec3(1.29,1.168,1.083)+wideView(d)*vec3(.679,.517,.262);
  col*=1.-.23*belly;
  col=mix(vec3(.009,.046,.067),col,smoothstep(-.009,.258,L.x));
 }
`
