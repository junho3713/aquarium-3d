import {flow,drift as eddy} from './habitat-motion.js'
const {sin,cos,abs,PI,sqrt}=Math
const tau=2*PI
// A lobate ctenophore (Bolinopsis form), in units of one body length.
// The aboral pole is up. Four long rows continue down the paired oral
// lobes and four shorter rows follow the much narrower auricles.
function anatomy(k,close){
 const {V,grid,add}=k
 const around=close?48:32,high=close?19:11
 const wing=close?12:7,ear=close?14:8
 function sheet(n,m,point,type,id=0){
  const g=grid(n,m,point)
  add(g,(_x,_y,_z,i)=>[i%(n+1)/n,Math.floor(i/(n+1))/m,id],type)
  return g
 }
 function skin(a,v){
  const q=.011+1.96*v,r=sin(q)*(1-.024*cos(8*a)*sin(PI*v))
  return V(.275*r*(.77+.255*v)*cos(a),
   .495-.62*(1-cos(q))/(1-cos(1.971))+.043*sin(a)**4*v**4,
   .196*r*(1.02-.19*v)*sin(a))
 }
 const dome=sheet(around,high,(u,v)=>skin(u*tau,v),1)
 // Match normals at the seam and around the apical organ.
 const normal=dome.attributes.normal
 for(let i=0;i<=around;i++)normal.setXYZ(i,0,1,0)
 for(let i=1;i<=high;i++){
  const j=i*(around+1)
  const mean=V().fromBufferAttribute(normal,j).add(V().fromBufferAttribute(normal,j+around)).normalize()
  normal.setXYZ(j,...mean);normal.setXYZ(j+around,...mean)
 }
 sheet(around,4,(u,v)=>{
  const a=u*tau,p=skin(a,1)
  p.x*=1-.65*v
  p.z*=1-.93*v
  p.y-=.075*v+.026*sin(PI*v)
  return p
 },2)
 function lobe(a,s,v){
  const p=skin(a,1),edge=sqrt(Math.max(0,1-s*s))
  const curl=sin(PI*v)
  p.x*=1+.288*curl-.366*v*v+.043*v*sin(8*s-4*v)
  p.z*=1+.196*curl-.253*v*v
  p.y-=(.047+.328*edge)*v
  return p
 }
 for(const axis of [0,PI]){
  sheet(around*3/8,wing,(u,v)=>{
   const s=2*u-1
   return lobe(axis+s*3*PI/8,s,v)
  },3)
 }
 function auricle(a,v,w){
  const p=skin(a,1),q=7.8*v+a*2.3
  const radius=w*(.021-.012*v)*(.79+.21*sin(18*v))
  p.x+=radius*sin(q)-.59*p.x*v+.024*v*sin(q)
  p.y-=.222*v+.009*sin(PI*v)
  p.z+=radius*cos(q)-.43*p.z*v+.031*v*cos(q)
  return p
 }
 for(let j=0;j<8;j++){
  const a=(j+.5)*PI/4
  if(abs(sin(a))>.5)sheet(4,ear,(u,v)=>auricle(a,v,u*2-1),4)
 }
 // A flattened, fluted pharynx leading to the narrow stomach. The
 // canals branch in pairs to meet the eight meridional vessels.
 sheet(close?18:12,close?18:11,(u,v)=>{
  const a=u*tau+.152*sin(6*v)
  const r=.009+.068*v**2+.035*sin(1.69*PI*v)**2
  return V(cos(a)*r,.368-.579*v,sin(a)*r*(.45+.11*sin(6*a+11*v)))
 },5)
 for(let j=0;j<4;j++){
  const a=(j+.5)*PI/2
  const base=V(.008*cos(a),.32,.008*sin(a))
  const joint=V(.089*cos(a),.261,.068*sin(a))
  function branch(from,to){
   sheet(1,5,(u,v)=>{
    const p=V().lerpVectors(from,to,v)
    p.y+=.012*sin(PI*v)+(u-.5)*.008
    return p
   },6)
  }
  branch(base,joint)
  for(const side of [-1,1])branch(joint,skin(a+side*PI/8,.521))
 }
 sheet(10,5,(u,v)=>{
  const q=.021+v*(PI-.042)
  return V(.021*cos(tau*u)*sin(q),.486+.014*cos(q),.021*sin(tau*u)*sin(q))
 },7)

 // Each comb is a raised ribbon fitted to the same skin vertices as
 // the surrounding membrane. Arc length sets the spacing of the plates
 // across the curved shoulders and the two different kinds of endings.
 for(let j=0;j<8;j++){
  const a=(j+.5)*PI/4,long=abs(cos(a))>.5
  const rail=[],arc=[0]
  for(let i=2;i<=high;i++)rail.push(skin(a,i/high))
  if(long){
   const s=Math.sign(sin(a)*cos(a))/3
   for(let i=1;i<wing;i++)rail.push(lobe(a,s,i/wing))
  }else{
   for(let i=1;i<=ear*.43;i++)rail.push(auricle(a,i/ear,0))
  }
  for(let i=1;i<rail.length;i++)arc.push(arc[i-1]+rail[i].distanceTo(rail[i-1]))
  const length=arc.at(-1),rows=rail.length-1,n=close?4:2
  const web=grid(n,rows,(u,v)=>{
   const i=Math.round(v*rows),p=rail[i].clone(),f=arc[i]/length
   const w=(u*2-1)*(.0074+.0092*sqrt(sin(f*PI)))
   const ridge=.0017+.0035*sin(u*PI)
   p.x+=ridge*cos(a)-w*sin(a)
   p.z+=ridge*sin(a)+w*cos(a)
   return p
  })
  add(web,(_x,_y,_z,i)=>[i%(n+1)/n,arc[Math.floor(i/(n+1))]/length,j],8,Math.round(length/.0138))
 }
}

// The lobes flex in the current. The body itself has no pumping bell.
// Size, a constant per animal, shifts its ciliary rhythm independently.
const drift=`
 float size=length(modelMatrix[0].xyz);
 float clock=t*(.69+.87*size)+760.*size;
 float trail=smoothstep(-.076,.52,-p.y);
 float bend=clock*1.26+p.y*4.7;
 p.x+=trail*.017*sin(bend);
 p.z+=trail*.024*cos(bend*.91+4.*p.x);
 p.x*=1.+.087*trail*sin(bend+.6);
 if(U.x>7.5){
  float beat=37.*B.y-9.7*clock+B.z*.67;
  float lift=(.0023+.0021*sin(beat))*(1.-abs(B.x*2.-1.));
  p.xz+=lift*normalize(p.xz);
  p.y+=.0018*cos(beat)*sin(3.141593*B.y);
  norm.y+=.092*cos(beat);
 }
 combTime=vec2(size,clock);
`
const tissue=`
 float size=combTime.x,clock=combTime.y;
 float grazing=1.-abs(dot(norm,rd));
 float rim=grazing*grazing;
 float face=1.-smoothstep(-.23,.34,dot(rd,N));
 float farView=smoothstep(.32,2.7,d*.15/(size*projectionMatrix[1][1]));
 vec3 frost=vec3(.49,.902,1.);
 vec3 pearl=vec3(1.,.778,.767);
 float film=.5+.5*sin(8.*L.y+6.*L.x+clock*.39);
 float crosswise=abs(B.x*2.-1.);
 if(U.x>7.5){
  // Beating plates form a metachronal wave. A comb only throws a
  // spectral highlight towards the viewer at favourable angles.
  float beat=37.*B.y-9.7*clock+B.z*.67;
  float cell=B.y*U.y-.196*sin(beat)+.058*crosswise*crosswise;
  float blur=fwidth(cell);
  float sliver=abs(fract(cell+.5)-.5);
  float aa=clamp(.56*blur,.026,.32);
  float tooth=1.-smoothstep(.327-aa,.327+aa,sliver);
  tooth=mix(tooth,.654,smoothstep(.4,1.22,blur));
  float flow=2.29*B.y-.432*clock+.097*B.z+.046*sin(beat);
  float flash=.5+.5*cos(6.283185*flow+.76*dot(rd,N));
  float shine=smoothstep(.069,.77,flash)*(.81+.19*cos(beat));
  float band=6.283185*(.971*flow+.088*crosswise+.18*dot(norm,rd));
  vec3 spectrum=.5+.5*cos(band+vec3(1.86,-.24,-2.32));
  spectrum=.066+1.19*spectrum*spectrum;
  float edge=smoothstep(.71,1.,crosswise);
  float glassy=.5+.5*cos(beat+.64);
  col=mix(frost*.83,spectrum,.41+.56*shine);
  col+=vec3(.33,.409,.46)*(.27*edge+glassy*tooth*.74);
  col*=.86+.54*shine+.22*farView;
  float intensity=(.19+.68*tooth+.088*edge)*(.54+.58*shine);
  alpha=(intensity+.19*farView)*(.35+.65*face);
 }else{
  float grain=n((L.xy+.628*L.z)*283.);
  float web=n((L.xy-.793*L.z)*46.);
  vec3 reflected=reflect(rd,norm);
  float gleam=pow(sat(dot(reflected,normalize(vec3(-.31,.8,.51)))),14.);
  float points=smoothstep(.79,.97,grain)*smoothstep(.4,.8,web);
  col=mix(frost,vec3(.888,.789,1.),film)*(.78+.27*web+.17*grain);
  col+=.24*rim+.26*gleam;
  if(U.x<2.5){
   // Transparent mesoglea with fine, paired meridional canals.
   float meridian=abs(fract(B.x*8.)-.5);
   float canals=1.-smoothstep(.018,.043+min(.09,4.*fwidth(B.x)),abs(meridian-.093));
   float apical=smoothstep(.105,.327,B.y);
   alpha=.037+.024*web+.065*points+.203*gleam+.426*rim;
   alpha+=apical*(.101*canals+.048*exp(-8.*meridian));
   if(U.x>1.5)alpha*=.68;
  }else if(U.x<3.5){
   // Folding oral flaps carry a looping vessel just inside each rim.
   float lip=1.-smoothstep(.009,.054,min(1.-B.y,1.-crosswise));
   float loop=length(vec2(crosswise*1.23,(B.y-.12)*1.24));
   float seam=abs(loop-.947-.058*sin(14.*B.y+3.*B.x));
   float vein=1.-smoothstep(.007,.022+fwidth(loop),seam);
   col=mix(col,pearl,.46*vein+.34*lip);
   alpha=.073+.336*rim+.134*gleam+.224*lip+.217*vein+.055*points;
  }else if(U.x<4.5){
   col=mix(col,pearl,.387);
   alpha=.186+.229*rim+.173*crosswise+.126*web;
  }else if(U.x<5.5){
   float furrow=.5+.5*cos(37.6991*B.x+1.26*sin(8.*B.y));
   float fleck=smoothstep(.63,.93,grain)*smoothstep(.42,.87,web);
   col=mix(frost,pearl,.43+.42*furrow)+.37*fleck;
   alpha=.083+.189*rim+.131*furrow+.266*fleck+.194*smoothstep(.89,1.,B.y);
  }else if(U.x<6.5){
   alpha=.249+.21*web;
  }else{
   col=mix(pearl,frost,.24)+.43*rim;
   alpha=.416+.33*web;
  }
  alpha*=.79+.21*face+.184*farView;
 }
 col*=1.+mood.y*vec3(1.42,.987,.34);
 alpha=min(.96,alpha);
 if(picking>.5)alpha=1.;
`

// Individual eddies, arranged around a clear corridor to the front
// swimmer. Local x, height, depth behind glass, total length and lean.
const colony=[
 [0,1.49,.43,.17,-.19],
 [-.537,1.899,.468,.153,.42],
 [.615,1.311,.612,.132,-.57],
 [-.592,1.045,.708,.121,.92],
 [.46,1.98,.511,.159,.26],
 [-.077,2.352,.462,.128,-1.123],
 [.33,2.782,1.33,.144,-.545],
 [-.265,2.972,1.084,.161,.13],
 [.019,.884,.346,.143,1.78],
 [-1.035,2.277,1.27,.169,2.24],
 [-.798,2.756,.539,.13,.36],
 [-1.295,1.033,1.441,.148,-.34],
 [-1.068,1.512,.393,.156,1.35],
 [-1.537,1.904,.355,.136,-.72],
 [-1.419,2.811,.744,.122,2.83],
 [-1.816,1.097,.973,.167,-.518],
 [-1.939,2.338,1.343,.139,.251],
 [-2.224,2.938,.53,.157,1.36],
 [-2.181,1.672,.691,.12,2.76],
 [1.141,.986,.448,.165,.677],
 [.974,1.773,1.419,.141,1.78],
 [1.166,2.492,.382,.15,-.722],
 [.853,2.999,.967,.101,2.61],
 [1.596,1.398,1.175,.129,.067],
 [1.582,1.943,.42,.159,-1.421],
 [1.91,2.867,1.011,.156,.589],
 [2.19,2.239,.508,.113,-.326],
 [2.174,1.546,1.461,.168,2.89],
 [1.964,.948,.424,.147,-1.168]
]

export function combFocus(t,out){
 t=flow(t*.78,0,.31)
 return out.set(.087*sin(.231*t)+.021*sin(.43*t),
  1.49+.085*sin(.206*t)+.018*sin(.381*t),
  -.43+.051*sin(.187*t)+.014*sin(.361*t))
}

export function buildCombJellies({k,group,material,residents,motion}){
 const varying='varying vec2 combTime;'
 const skin=material(tissue,drift,{transparent:true,depthWrite:false,forceSinglePass:true},{},varying,varying)
 // Two geometries share a shader. Keep one sortable object per individual
 // for transparency as well as the existing per-animal picking pass.
 function specimen(close){
  anatomy(k,close)
  const o=k.flush(null,false,skin)
  o.geometry.computeBoundingSphere()
  o.geometry.boundingSphere.center.set(0,0,0)
  o.geometry.boundingSphere.radius=.58
  o.renderOrder=2
  return o
 }
 const featured=specimen(true),others=specimen(false)
 colony.forEach(([x,y,z,size,lean],i)=>{
  const o=i===0?featured:i===1?others:others.clone()
  if(i>1)group.add(o)
  o.scale.setScalar(size)
  residents.push({o,model:'comb-jelly',length:size,featuredBloom:i===0})
  const seed=i*2.399963,speed=.199+.049*cos(seed)
  const update=t=>{
   const a=flow(t*.78,seed,.31)*speed+seed,b=.674*a+seed
   const current=z>.86?(z-.556)*(.5-.5*cos(.057*t+.111*a+seed+.4*eddy(.021*t,seed))):0
   if(i===0)combFocus(t,o.position)
   else o.position.set(x+.124*sin(a)+.031*sin(1.91*b),
    y+.109*cos(1.165*a)+.026*sin(1.77*b),
    -z+current+.094*sin(b)+.024*cos(1.74*a))
   const pitch=.252*cos(b)+.142*sin(1.33*a)
   const tilt=lean+.323*sin(a*.762)+.144*cos(1.061*b)
   const yaw=(i?.068:.038)*t+.227*sin(.824*a)+seed+.273
   o.rotation.set(pitch,yaw,tilt,'ZXY')
  }
  update(0)
  motion.push(update)
 })
}
