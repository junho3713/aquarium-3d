import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {breathPeriod,ease} from './seal-time.js'
import {polarPrey} from './polar-prey.js'
import {stroke,headPoint} from './seal-contact.js'

const {PI,cos,sin,abs,min,max,sqrt,exp}=Math,tau=2*PI
const bell=x=>exp(-x*x)
const mix=(a,b,u)=>a+(b-a)*u
export const sealCatch=20.4
const hingeX=.418,hingeY=.031,opening=.738

// Rest pose in body lengths, looking along +X. The neck tapers just
// before the round skull, then steps down to the short, broad muzzle.
const sections=[
 // x, axis height, vertical and lateral radii
 [-.357,-.007,0,0],[-.343,-.007,.019,.031],[-.308,-.007,.034,.048],
 [-.266,-.005,.054,.066],[-.203,-.004,.081,.087],[-.131,-.003,.105,.108],
 [-.034,-.002,.122,.126],[.076,.001,.129,.129],[.164,.004,.122,.122],
 [.235,.009,.109,.106],[.291,.021,.091,.09],[.332,.031,.078,.08],
 [.357,.038,.076,.077],[.383,.044,.077,.079],[.406,.047,.073,.075],
 [.424,.049,.066,.068],[.437,.05,.057,.061],[.448,.048,.046,.053],
 [.456,.045,.040,.048],[.466,.043,.035,.043],[.478,.043,.029,.036],
 [.487,.044,.019,.025],[.49,.046,.008,.014],[.491,.045,0,0]
]
function row(u){
 const i=min(sections.length-2,Math.floor(u)),a=u-i
 const p=sections[max(0,i-1)],q=sections[i],r=sections[i+1],s=sections[min(sections.length-1,i+2)]
 return q.map((y,j)=>{
  const b=(r[j]-p[j])*.5,c=(s[j]-y)*.5
  return y+a*(b+a*(3*(r[j]-y)-2*b-c+a*(2*(y-r[j])+b+c)))
 })
}
const lipHeight=z=>.029+.003*bell(z/.011)-.003*bell((abs(z)-.023)/.012)
function hide(section,a){
 const [x,cy,h,w]=section
 const c=cos(a),s=sin(a),y=cy+h*c,z=w*s
 const orbit=bell((x-.432)/.016)*bell((y-.069)/.013)
 const brow=bell((x-.422)/.024)*bell((y-.083-.15*(x-.424))/.008)
 const pad=bell((x-.473)/.023)*bell((y-.044)/.016)
 const lip=lipHeight(z)
 const fold=bell((y-lip)/.0028)*bell((x-.472)/.026)
 const shoulder=.0048*bell((x-.219+.042*c)/.059)*s*s
 const neck=.0033*bell((x-.309+.024*c)/.022)*(1-.58*c)
 const contour=shoulder-neck
 return [x+.005*pad*bell((abs(z)-.019)/.013)-.0022*fold,y+c*contour,
  z+s*(.0048*brow-.004*orbit+.0047*pad-.0028*fold+contour),c,s,0]
}

// Reserve six edges on each cheek for the folded mouth lining. They
// follow the existing lip line and recede into the skull, so the opening
// between the pads has depth even in a head-on view. The two sides
// meet on the centreline underneath the nose.
function muzzle(section){
 const [x,cy,h,w]=section
 const blend=ease((x-.404)/.021)
 let lo=PI*.5,hi=PI
 for(let i=0;i<18;i++){
  const a=(lo+hi)*.5
  if(cy+h*cos(a)>lipHeight(w*sin(a)))lo=a
  else hi=a
 }
 const rim=cy-h>=lipHeight(0)?PI:(lo+hi)*.5
 return a=>{
  if(!blend)return hide(section,a)
  const side=a>PI?-1:1,k=Math.round(Math.min(a,tau-a)*64/tau)
  const angle=k<=18?rim*k/18:rim+(PI-rim)*max(0,k-24)/8
  const q=hide(section,mix(side<0?a-tau:a,side*angle,blend))
  if(k===32||rim===PI&&k===18)q[2]=0
  if(k<=18)return q
  // End the lower jaw at the last station below the lip. Beyond it the
  // remaining rings belong to the upper muzzle alone.
  if(rim===PI){
   q[0]=.486;q[1]=lipHeight(0);q[2]=0
  }
  const fold=[0,.025,.27,.68,.27,.025,0][min(k-18,6)]*blend
  q[0]=mix(q[0],hingeX,fold)
  q[1]+=fold*(21-k)*.008
  q[2]*=1-fold
  q[5]=min(1,(k-18)/6)
  return q
 }
}

// U.x selects a part, while B stores its own continuous surface coordinates.
// A single indexed mesh contains the skin, eyelids, whiskers and all toes.
function sealGeometry({grid}){
 const parts=[]
 function loft(id,n,m,point){
  const tint=[],uv=[]
  const g=grid(n,m,(u,v)=>{
   const [x,y,z,a=0,b=0,c=0]=point(u,v*tau)
   tint.push(a,b,c);uv.push(id,u)
   return [x,y,z]
  })
  const N=g.attributes.normal
  for(let i=0;i<=n;i++){
   const j=i+m*(n+1)
   const x=N.getX(i)+N.getX(j),y=N.getY(i)+N.getY(j),z=N.getZ(i)+N.getZ(j)
   const length=Math.hypot(x,y,z)||1
   N.setXYZ(i,x/length,y/length,z/length);N.setXYZ(j,x/length,y/length,z/length)
  }
  g.setAttribute('tint',new T.Float32BufferAttribute(tint,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  parts.push(g)
 }
 const last=sections.length-1
 const stations=Array.from({length:last*6+1},(_,i)=>muzzle(row(i/6)))
 loft(1,last*6,64,(u,a)=>stations[Math.round(u*last*6)](a))

 // The two oblique nostrils are carved into a shared wet pad. At the
 // outer rim the surface turns back and disappears inside the muzzle.
 loft(20,19,60,(u,a)=>{
  const h=.0123*u*cos(a),z=.0197*u*sin(a)*(1+23*h)
  const gap=abs(z)-.0071-.54*h-12*h*h
  const slit=bell(gap/.00235)*bell(h/.0087)
  const rim=bell((gap-.0032)/.0024)*bell(h/.0094)
  const x=.5-.007*u*u-.019*u**6-.38*max(h,0)-.0041*slit+.0015*rim
  return [x,.059+h,z,slit,rim,u]
 })
 for(const side of [-1,1]){
  // A local tangent frame places the gaze forward and slightly up. The
  // moving edge of the lid and the cornea share the same boundary.
  function eye(x,y,z,weight){
   return [.432+.836*x-.119*y+.535*z,
    .069+.976*y+.217*z,side*(.058-.548*x-.181*y+.816*z),x,y,weight]
  }
  function aperture(u,a,rim=0){
   const c=cos(a),x=(.0141+.013*rim)*c*u
   return [x,(.0093+.012*rim)*u*sin(a)*(1-.32*c*c)+.125*x-.0015*c*c*u*u]
  }
  loft(2,10,32,(u,a)=>eye(...aperture(u,a),.0019+.0047*(1-u*u),1))
  loft(3,9,32,(u,a)=>{
   const h=.00275*bell((u-.23)/.188)*sin(PI*u)*(1+.57*sin(a))
   return eye(...aperture(1,a,u),.0019+h-.011*u*u,(1-u)*(1-u)*(1+2*u))
  })
  // Vibrissae start on the actual padded cheek. Each row sweeps back
  // differently and tapers from a dark follicle to a silver tip.
  for(let j=0;j<4;j++)for(let i=0;i<6;i++){
   const f=i/5,seed=3.67*i+8.3*j+side*.72
   const origin=hide(row(18.32+1.92*f+.114*cos(seed)),side*(1.244+.222*j+.043*sin(seed)))
   const reach=.057+.022*(1-f)+.014*cos(seed*1.7)
   loft(4,8,4,(u,a)=>{
    const r=(.00053+.00028*bell((u-.054)/.052))*(1-.85*u)
    const x=origin[0]+(.032+.017*f)*u-(.065-.025*f+.008*cos(seed))*u*u+r*cos(a)
    const y=origin[1]+(.013*(1.3-j)+.012*sin(seed))*u-(.023+.009*sin(seed*2.7))*u*u+r*sin(a)
    const z=origin[2]+side*(reach*u-.0035)
    return [x,y,z,u,cos(seed),0]
   })
  }
  // Each paddle is a continuous web. The five independent distal rays
  // produce scallops, with the outer toes longest on the hind flippers.
  for(const rear of [false,true]){
   function paddle(u,w,h){
    const fan=sin(PI*u)
    const ridge=.5+.5*cos(tau*w/.45)
    const edge=1-.065*u**5*(1-ridge)
    const thick=sqrt(min(1,u*17))*(1-.17*fan)*sqrt(max(0,1-u**6))*(1+.18*ridge*u)
    if(rear){
     const span=.026+.051*u+.006*fan
     const x=-.291-(.165+.039*w*w)*u*edge
     const y=-.009+w*span+.006*fan
     const z=.022+.061*u+.039*w*u+(.026-.018*u)*h*thick
     return [x,y,side*z,u,w,h]
    }
    const span=.036+.018*fan+.005*u
    const x=.244-(.185+.029*w+.019*(1-w*w))*u*edge
    const y=-.023-.054*u+w*span-.006*fan
    const z=.078+.074*u+.031*fan+w*.018*u+(.034-.024*u)*h*thick
    return [x,y,side*z,u,w,h]
   }
   loft(rear?6:5,28,44,(u,a)=>paddle(u,cos(a),sin(a)))
   for(let i=-2;i<=2;i++){
    const w=.45*i,point=paddle(1,w,0)
    const reach=rear?.012+.0011*(i+2):.014+.001*i
    loft(rear?8:7,6,6,(u,a)=>{
     const r=(rear?.0026:.0037)*sqrt(1-u*u)
     return [point[0]+.004-u*reach,point[1]+r*cos(a)-.003*u*u,
      point[2]+side*(r*sin(a)+.002*u),1,w,u]
    })
   }
  }
 }
 const geometry=mergeGeometries(parts)
 geometry.computeBoundingBox()
 geometry.boundingSphere=new T.Sphere(new T.Vector3(),.58)
 return geometry
}

// A short chain along the back drives the two hind feet in phase, with
// a delayed twist at the ankles. Counter-rotate the shoulders and allow
// short, independent head turns while coasting.
const joints=`
 uniform vec4 sealPose;
 uniform vec3 sealState;
 uniform vec3 sealBite;
 uniform vec4 sealDrive;
 varying float sealHeight;
 mat2 hinge(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
 void steer(inout vec3 p,inout vec3 norm,float joint,float a){
  mat2 turn=hinge(a);
  p.xz=turn*(p.xz-vec2(joint,0.))+vec2(joint,0.);
  norm.xz=turn*norm.xz;
 }
`
const swim=`
 float id=floor(U.x+.5);
 float bend=sealPose.x,power=sealPose.y,blink=sealPose.w;
 float time=sealState.x,side=sign(L.z);
 float phase=sealDrive.x;
 float push=.085+.915*power;
 if(id==1.){
  float jaw=B.z*smoothstep(.418,.45,L.x);
  mat2 lower=hinge(-${opening}*sealBite.x*jaw);
  vec2 pivot=vec2(${hingeX},${hingeY});
  p.xy=pivot+lower*(p.xy-pivot);
  norm.xy=lower*norm.xy;
  float throat=sealBite.y*(1.-smoothstep(.0,.068,abs(L.x-sealBite.z)));
  p.y-=.012*throat*(1.-smoothstep(-.97,-.23,B.x));
 }
 if(id==2.||id==3.){
  // Slide both lids across the globe and tuck it under the closed seam.
  float weight=blink*B.z;
  float shift=(-B.y-.0013+.083*B.x)*weight;
  p+=vec3(-.119,.976,-.181*side)*shift;
  if(id==2.)p-=vec3(.535,.217,.816*side)*weight*.0052*(1.-U.y*U.y);
 }
 if(id==20.){
  p.x-=.0035*B.x*sealDrive.w;
  p.z+=side*.0028*B.y*sealDrive.w;
 }
 if(id==4.){
  p.x+=(.022*sealBite.x-.013*power)*B.x*B.x;
  p.y+=.0018*B.x*sin(phase*1.6+3.*B.y);
 }
 if(id==5.||id==7.){
  float w=smoothstep(.0,.40,B.x);
  float flare=.13+.115*sin(time*1.63+side*.76)+.22*side*bend;
  mat2 openFin=hinge(-side*w*flare);
  vec2 base=vec2(.219,side*.091);
  p.xz=base+openFin*(p.xz-base);norm.xz=openFin*norm.xz;
  mat2 pitch=hinge(w*(.12*sin(.71*phase+side)+side*.29*bend));
  p.xy=vec2(.22,-.026)+pitch*(p.xy-vec2(.22,-.026));
  norm.xy=pitch*norm.xy;
 }
 if(id==6.||id==8.){
  float spread=.068+.16*power*(.5+.5*cos(phase-.98));
  float turn=.28*push*sin(phase-1.46)-side*spread;
  steer(p,norm,-.294,smoothstep(.0,.73,B.x)*turn);
  mat2 ankle=hinge(side*B.x*(.18+.34*push*cos(phase-1.23)));
  vec2 foot=vec2(-.009,.022*side);
  p.yz=foot+ankle*(p.yz-foot);
  norm.yz=ankle*norm.yz;
 }
 float aft=-L.x;
 steer(p,norm,-.252,-smoothstep(.175,.327,aft)*(.21*bend+.31*push*sin(phase-.96)));
 steer(p,norm,-.122,-smoothstep(.016,.235,aft)*(.22*bend+.191*push*sin(phase-.46)));
 steer(p,norm,.043,-smoothstep(-.091,.15,aft)*(.15*bend+.088*push*sin(phase)));
 float head=smoothstep(.184,.365,L.x);
 steer(p,norm,.290,head*sealDrive.y);
 mat2 nod=hinge(head*sealDrive.z);
 vec2 neck=vec2(.301,.021);
 p.xy=neck+nod*(p.xy-neck);norm.xy=nod*norm.xy;
 sealHeight=sealState.z+dot(vec3(modelMatrix[0].y,modelMatrix[1].y,modelMatrix[2].y),p)-2.42;
`

// A dark rosette lies within an irregular pale ring. Work in the
// undeformed cylindrical coordinates so the pattern turns over the
// shoulders and flanks and stays put through every stroke.
const pelage=`
 uniform sampler2D plumage;
 uniform vec4 sealDrive;
 uniform vec4 sealPose;
 uniform vec3 sealState;
 varying float sealHeight;
 vec2 rosettes(vec2 p,float grain){
  p+=.56*vec2(fb(1.64*p),fb(1.64*p+vec2(7.54,1.63)))-.28;
  vec2 cell=floor(p),q=fract(p),pattern=vec2(0.);
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
   vec2 offset=vec2(float(i),float(j));
   vec4 pick=ns(cell+offset);
   vec2 v=q-offset-.5+.68*(pick.rg-.5);
   v.y+=v.x*(pick.a-.5)*.77;
   v.x*=.67+.59*pick.b;
   float radius=.185+.308*pick.a;
   float dist=length(v)+.129*grain;
   float inside=1.-smoothstep(.54*radius,1.13*radius,dist);
   float edge=(1.-smoothstep(.023,.157,abs(dist-radius)))*(.41+.5*pick.b+.27*grain);
   pattern=max(pattern,vec2(inside,edge)*smoothstep(.01,.27,pick.g));
  }
  return pattern;
 }
`
const coat=`
 float id=floor(U.x+.5);
 float x=L.x,y=L.y,z=abs(L.z);
 float arc=id==1.?atan(B.y,B.x):id==3.?atan(L.z,L.y-.05):8.2*(L.y+.25*L.z);
 float seed=sealState.y;
 vec2 q=vec2(x,.109*arc);
 vec2 flow=vec2(q.y*6.1,.162-4.31*x)+seed;
 flow+=.073*vec2(sin(x*29.+arc),cos(2.1*arc+x*10.));
 vec2 mirrored=1.-abs(mod(flow,2.)-1.);
 vec3 textureRGB=texture(plumage,vec2(.512,.012)+.476*mirrored).rgb;
 float fibres=valueOf(textureRGB)-.833;
 float detail=1.-smoothstep(.001,.006,length(fwidth(L)));
 float fuzz=detail*(n(q*vec2(501.,1794.)+.75*flow)-.5);
 float cloud=fb(q*28.+seed);
 float grain=fb(q*157.)-.5;
 float fur=id==1.||id==3.||id==5.||id==6.?1.:0.;
 norm=microNormal(P,norm,fur*(.00108*fibres+.00043*grain+.000136*fuzz));
 vec3 slate=vec3(.268,.276,.274)+.148*(cloud-.5)+.034*sin(seed*4.7);
 vec3 silver=vec3(.782,.758,.678)+.109*(cloud-.5);
 float shine=.142;
 if(id==1.){
  float edge=B.x+.017*sin(45.*x)+.23*(cloud-.5)+.093*grain;
  float belly=1.-smoothstep(-.77,.18,edge);
  float field=smoothstep(-.78,-.09,edge)*(1.-smoothstep(.194,.371,x));
  col=mix(slate,silver,belly);
  if(field>0.){
   vec2 patches=rosettes(vec2(18.97*x,2.47*arc)+vec2(seed*7.1,3.9),grain);
   col*=1.-patches.x*(.42+.137*grain)*field;
   col=mix(col,silver,.576*field*patches.y);
  }
  // A paler hood with darker tear markings sweeping back from the eye.
  float hood=smoothstep(.266,.399,x);
  col=mix(col,mix(slate*1.12,silver,.102+.74*belly),hood);
  // Loose skin gathers under the chin, tapering towards the nape.
  float neck=x+.024*B.x+.005*grain;
  float crease=(1.-smoothstep(-.33,.91,B.x))*smoothstep(.17,.36,abs(B.y));
  col*=1.-crease*(.195*exp(-abs(neck-.309)*128.)+.105*exp(-abs(neck-.276)*158.));
  vec2 orbit=(L.xy-vec2(.432,.069))*vec2(29.,54.);
  orbit.y-=.32*orbit.x;
  float mask=exp(-dot(orbit,orbit))*smoothstep(.017,.048,z);
  float brow=exp(-2.1*(orbit.y-1.04)*(orbit.y-1.04)-.72*orbit.x*orbit.x);
  col*=1.-.57*mask+.235*brow;
  float ear=length((L.xy-vec2(.367,.052))*vec2(313.,249.));
  col*=1.-.7*exp(-ear*ear);
  col+=.062*exp(-8.*(ear-1.41)*(ear-1.41));
  // Whisker pads, curved lip and the short groove below the nostrils.
  if(x>.389){
   float mouth=smoothstep(.428,.467,x);
   float lip=y-(.029+.003*exp(-z*z/.000121)-.003*exp(-pow(abs(z-.023)/.012,2.)));
   float pad=1.-smoothstep(.024,.069,y+.009*grain);
   col=mix(col,silver*.96,mouth*pad);
   col*=1.-mouth*(.61*exp(-lip*lip/.0000016)+.173*exp(-abs(lip)*121.));
   float cleft=exp(-z*z/.0000032)*smoothstep(.031,.036,y)*(1.-smoothstep(.048,.056,y));
   float bridge=exp(-z*z/.00053-1359.*(y-.061)*(y-.061));
   col*=1.-.46*cleft-.47*bridge*mouth;
   float freckle=smoothstep(.712,.912,n(L.yz*674.+x*117.));
   col*=1.-.25*freckle*smoothstep(.439,.468,x);
   float lining=smoothstep(.64,.71,U.y)*smoothstep(.013,.143,B.z)*(1.-smoothstep(.857,.987,B.z));
   float tongue=smoothstep(.53,.81,B.z);
   vec3 tissue=mix(vec3(.102,.043,.047),vec3(.373,.178,.153),tongue);
   col=mix(col,tissue*(.38+.82*smoothstep(.447,.486,x)+.13*grain),lining);
   shine+=.12*lining;
  }
 }else if(id==2.){
  // Dark, wet cornea with a thin iris. Its reflections follow the view.
  float r=length(B.xy*vec2(76.,82.));
  float iris=smoothstep(.52,.72,r)*(1.-smoothstep(.82,1.03,r));
  col=vec3(.009,.013,.016)+vec3(.089,.064,.043)*iris;
  float gleam=reflect(rd,norm).y;
  col+=vec3(.076,.113,.128)*smoothstep(.41,.77,gleam)*(1.-smoothstep(.8,1.,U.y));
  shine=.59*(1.-sealPose.w);
 }else if(id==3.){
  float hood=smoothstep(.002,.017,B.y-.22*B.x);
  float crease=exp(-abs(U.y-.365)*28.)*(.14+.31*hood);
  col=mix(vec3(.069,.061,.056),slate*(.68+.65*hood),smoothstep(.008,.54,U.y));
  col*=.79+.31*smoothstep(.0,.54,U.y)-crease;
 }else if(id==4.){
  // The finest tips fall below a pixel at the back of the pool.
  float strand=(.94+.116*B.y)*(.98-.525*smoothstep(1.84,6.72,d));
  col=mix(vec3(.178,.161,.132),silver*strand,smoothstep(.029,.174,B.x));
  shine=.087;
 }else if(id==20.){
  float nostril=smoothstep(.38-.31*sealDrive.w,.91-.52*sealDrive.w,B.x);
  col=vec3(.147,.133,.114)*(.68+.56*cloud+.52*B.y+.32*grain+.26*fuzz);
  col=mix(col,vec3(.009,.007,.005),nostril);
  col=mix(col,slate,.64*smoothstep(.51,.862,U.y));
  shine=.218*(1.-nostril);
 }else if(id==7.||id==8.){
  col=mix(vec3(.112,.089,.069),vec3(.516,.442,.331),B.z);
 }else{
  float digit=.5+.5*cos(13.963*B.y);
  col=mix(slate*.86,slate*1.21,digit*(.24+.39*B.x));
  col*=1.-.27*smoothstep(.48,.99,B.x)*(1.-smoothstep(.0,.148,digit));
  col=mix(col,silver*.59,(1.-smoothstep(.0,.19,B.x))*.41);
  col*=1.-.28*B.x*B.x;
  col+=.034*sin(136.*L.x+6.*grain)*smoothstep(.3,.86,B.x);
 }
 col*=1.+fur*(.59*fibres+.235*grain+.225*fuzz);
 vec3 key=normalize(vec3(-.46,1.,.27));
 float light=sat(dot(norm,key));
 float sky=sat(.5+.5*norm.y);
 float rim=pow(sat(1.+dot(rd,norm)),3.);
 float gloss=pow(sat(dot(reflect(rd,norm),key)),id==2.?71.:26.);
 float water=1.-smoothstep(-.012,.015,sealHeight);
 // Cool reflected light skims the guard hairs of the wet back.
 shine+=fur*(.052+.094*water)*sky*sky*(.82+.59*fibres+.18*grain);
 col*=vec3(.58,.641,.69)+(.411*light+.203*sky);
 col+=vec3(.69,.841,.91)*(gloss*shine+rim*(.123+.158*shine)*(.46+.54*sky));
 col+=vec3(.12,.146,.172)*rim*fur*(1.+fuzz);
 float ca=caustic(P,1.91);
 vec3 deep=col*vec3(.734,.982,1.055)*(.921+.447*ca);
 deep=mix(deep,vec3(.013,.371,.486),.025+.215*smoothstep(2.7,9.4,d));
 col=mix(col,deep,water);
 // Snow and a moving ceiling of water bounce faint green light into
 // the pool. Keep the coat legible against the darker fjord wall.
 col+=mood.y*(col*vec3(.61,.47,.29)+vec3(.072,.17,.183)*rim*(.55+.41*sky));
 col+=mood.y*water*vec3(.087,.146,.114)*light*ca;
`

// Transform the moving lip midpoint into tank space.
function capture(o,feed,bite){
 const mouth=new T.Vector3(),forward=new T.Vector3()
 return (time,drive)=>{
  const delta=time-sealCatch
  const age=delta-breathPeriod*Math.floor(delta/breathPeriod+.5)
  const gape=ease((age+.51)/.26)*(1-ease((age-.07)/.215))
  const swallow=ease((age-.104)/.17)*(1-ease((age-.539)/.34))
  bite.set(gape,swallow,mix(.42,.228,ease((age-.114)/.785)))
  const yaw=drive.y,nod=drive.z
  const angle=opening*gape
  const reach=(.486-hingeX)*.5
  const jawX=hingeX+reach*(1+cos(angle)),jawY=hingeY-reach*sin(angle)
  headPoint(jawX,jawY,drive,mouth)
  mouth.multiply(o.scale).applyQuaternion(o.quaternion).add(o.position)
  forward.set(cos(yaw)*cos(nod),cos(yaw)*sin(nod),sin(yaw)).applyQuaternion(o.quaternion)
  feed(time,age,mouth,forward)
 }
}

export function buildRingedSeal({k,material,group,residents}){
 const geometry=sealGeometry(k)
 const feed=polarPrey({k,material,group,residents},'seal')
 let front=true
 return function spawn(length,variation=0,wake){
  const sealPose=new T.Vector4(0,0,0,0),sealState=new T.Vector3(0,variation,0)
  const sealBite=new T.Vector3(),drive=new T.Vector4()
  const skin=material(coat,swim,{},{
   sealPose:{value:sealPose},sealState:{value:sealState},sealBite:{value:sealBite},sealDrive:{value:drive}
  },pelage,joints)
  const o=new T.Mesh(geometry,skin)
  o.scale.setScalar(length)
  group.add(o)
  residents.push({o,model:'ringed-seal',length})
  const eat=front?capture(o,feed,sealBite):null
  front=false
  function pose(time,bend=0,effort=0,look=0,blink=0){
   stroke(time,variation,effort,look,drive)
   if(eat){
    wake?.update(time,o,drive)
    eat(time,drive)
    blink=max(blink,.44*sealBite.y)
   }
   sealPose.set(bend,effort,look,blink)
   sealState.set(time,variation,o.position.y)
  }
  return {o,pose}
 }
}
