import {BufferGeometry,Float32BufferAttribute} from 'three'
import {section} from './anatomy.js'

const {sin,cos,PI,hypot,min,max,exp}=Math,tau=2*PI
const bell=x=>exp(-x*x)
function ease(a,b,v){
 const u=max(0,min(1,(v-a)/(b-a)))
 return u*u*(3-2*u)
}

// SquidPose rebuilds the normals after each visible jet stroke. Share
// the angular seam and poles in the actual index so the seam stays smooth
// even when an arm curls, with no need to weld it again in the frame loop.
function shell(){
 const xyz=[],uv=[],tint=[],indices=[]
 function loft(n,m,tag,point,{start=false,end=false,wrap=true}={}){
  const width=wrap?m:m+1
  let previous=0,lastPole=false
  for(let i=0;i<=n;i++){
   const pole=(!i&&start)||(i===n&&end),base=tint.length
   for(let j=0;j<(pole?1:width);j++){
    const [x,y,z,b=0,c=0,u=i/n,v=0]=point(i/n,j/m)
    xyz.push(x,y,z)
    uv.push(u,v)
    tint.push([tag,b,c])
   }
   if(i)for(let j=0;j<m;j++){
    const next=(j+1)%width
    if(!lastPole)indices.push(previous+j,previous+next,base+(pole?0:next))
    if(!pole)indices.push(previous+(lastPole?0:j),base+next,base+j)
   }
   previous=base
   lastPole=pole
  }
 }
 function finish(paint){
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(xyz,3))
  g.setAttribute('uv',new Float32BufferAttribute(uv,2))
  g.setIndex(indices)
  paint(g,(_x,_y,_z,i)=>tint[i])
  g.computeVertexNormals()
  // The deep gallery uses the rest shape even while the main animal is
  // turning. Its lighting must also start with the undeformed normals.
  g.setAttribute('restNormal',g.attributes.normal.clone())
  g.userData.species='squid'
  return g
 }
 return {loft,finish}
}

// [axial position, centre height, depth, breadth, lateral fin extension].
// The mantle leads. Blend the two fins directly into its side walls,
// rolling the anterior mantle margin back over the telescoping neck.
const stations=[
 [.5,.008,0,0,0],[.497,.0078,.0043,.0041,.0021],
 [.489,.006,.0092,.0095,.0079],[.472,.004,.0151,.0157,.017],
 [.451,.002,.0211,.0218,.031],[.431,.0006,.0264,.0265,.041],
 [.419,.0001,.0291,.0286,.043],[.409,0,.0312,.0302,.037],
 [.401,0,.0323,.0313,.021],[.392,0,.0334,.0321,.0049],
 [.379,0,.0344,.0331,0],[.352,0,.0361,.0353,0],
 [.328,.0005,.0379,.0366,0],[.31,.001,.0386,.0371,0],
 [.301,.001,.0389,.0376,0],[.297,.001,.0392,.0381,0],
 [.295,.0011,.0383,.0371,0],[.2937,.001,.0348,.0337,0],
 [.292,.001,.0292,.0289,0],[.288,.0005,.0266,.0261,0],
 [.28,0,.0259,.0257,0],[.271,-.0007,.0284,.0276,0],
 [.261,-.001,.0301,.0294,0],[.25,-.0018,.0313,.0302,0],
 [.24,-.0028,.0304,.0292,0],[.23,-.0034,.0269,.0264,0],
 [.221,-.004,.0241,.0223,0],[.212,-.004,.0213,.02,0],
 [.203,-.004,.0165,.0155,0],[.196,-.004,.012,.0114,0],
 [.193,-.004,.006,.0059,0],[.192,-.004,0,0,0]
]
const eyeX=.248,eyeY=-.002
function mantle(loft){
 const rings=3*(stations.length-1)
 const path=Array.from({length:rings+1},(_,i)=>section(stations,i/rings))
 loft(rings,44,0,(u,v)=>{
  const [x,centre,h,w,span]=path[Math.round(rings*u)]
  const a=tau*v,c=cos(a),s=sin(a),wing=bell(c/.257)*max(0,span)
  const rim=bell((x-.296)/.012)
  const X=x-rim*(.0028*c+.0021*cos(2*a)+.0006*cos(5*a))
  const fold=1+.016*sin(12*a+.7)*rim+.035*cos(8*a)*bell((x-.215)/.011)
  const y=centre+h*c*fold+wing*(.103*cos(43*x)-.368*c)
  let z=s*(w*fold+wing)
  // A fleshy hood and the rolled margin of the socket meet the wet
  // cornea tangentially, obscuring the outer edge of the lens.
  const rho=hypot(X-eyeX,(y-eyeY)*1.031)
  if(rho<.026){
   const feather=(1-ease(.0158,.026,rho))*ease(.001,.012,Math.abs(z))
   const lid=.0023*bell((rho-.0143)/.0026)*(1+.29*(y-eyeY)/.014)
   const socket=.0308-.003*(rho/.016)**2+lid
   z+=(Math.sign(z)*socket-z)*feather
  }
  return [X,y,z,wing/.043,c]
 },{start:true,end:true})
 for(const side of [-1,1]){
  loft(10,36,3,(u,v)=>{
   const a=tau*v,x=u*cos(a),y=u*sin(a)
   return [eyeX+.0163*x,eyeY+.0158*y,side*(.03735-.0107*u*u),x,y]
  },{start:true})
 }
 // The ventral funnel has a rolled, hollow opening and a shaded throat.
 const funnel=[
  [.311,-.026,.002,.004],[.293,-.028,.0089,.0117],[.283,-.03,.0093,.0113],
  [.27,-.034,.0071,.0092],[.26,-.036,.0059,.0084],[.258,-.0365,.005,.0074],
  [.259,-.0365,.0037,.0065],[.267,-.035,.0032,.0056],[.272,-.034,0,0]
 ]
 loft(16,14,2,(u,v)=>{
  const [x,y,h,w]=section(funnel,u)
  return [x-.237*h*cos(tau*v),y+h*cos(tau*v),w*sin(tau*v),u]
 },{end:true})
 // The horny beak is recessed within the ring of arm bases.
 for(const side of [-1,1])loft(7,9,4,(u,v)=>{
  const r=.0056*sin(PI*u)**.714
  return [.203-.021*u,-.004+side*(.0054-.006*u*u)+r*.794*cos(tau*v),r*sin(tau*v)]
 },{start:true,end:true})
}

// The pair of tentacles passes through the ventrolateral gaps. Their
// narrow stalks expand again into flattened, sucker-bearing clubs.
function arm(index){
 const long=index>=8,side=index===8?1:-1
 const angle=long?(side===1?-.25*PI:-.75*PI):(index+.5)*tau/8
 const length=long?.724:.224+.036*cos(2.74*index)+.012*sin(3.71*index)
 const seed=index*2.39
 function frame(u){
  const club=long?bell((u-.925)/.047):0
  const a=angle+(long?(side===1?.868:-.132):0)*u+.169*sin(6.31*u+seed)*u
  const reach=long?.014+.031*u+.008*sin(7.4*u+seed)*u:
   .0126+.0034*ease(0,.201,u)+.026*sin(2.14*u)+.017*u+.009*u*sin(7.17*u+seed)
  const radialY=sin(a),radialZ=cos(a)
  const y=-.004+radialY*reach+u*(.007+.011*sin(8.38*u+seed))
  const z=radialZ*reach+.007*u*sin(6.31*u+2*seed)
  const r=long?(.0051-.0028*u+.0068*club)*Math.sqrt(min(1,31*(1-u))):
   .00876*(1-u)**.685*(1+.081*sin(13.6*u+seed))
  const w=r*(1+.208*club)
  const h=r*(1-.217*club)
  function at(radial,across,axial=0){
   return [.224-u*length+axial,y+radial*radialY+across*radialZ,z+radial*radialZ-across*radialY]
  }
  return {at,h,w,club}
 }
 return {length,frame,long}
}

function arms(loft){
 const limbs=Array.from({length:10},(_,i)=>arm(i))
 for(const [i,{long,frame,length}] of limbs.entries()){
  const steps=long?74:33
  const sections=Array.from({length:steps+1},(_,j)=>frame(j/steps))
  loft(steps,10,long?8:7,(u,v)=>{
   const {at,h,w,club}=sections[Math.round(u*steps)]
   const d=cos(tau*v),e=sin(tau*v)
   const face=ease(.33,.94,-d)*(long?club:1)
   const p=at(h*d*(1-.241*face),w*e*(1+.079*face))
   return [...p,d,club,u,i]
  },{end:true})
  if(!long){
   // Each bridge ends inside both adjacent arms and sweeps back into
   // a shallow scallop where the muscle bundles separate.
   const next=limbs[(i+1)%8]
   loft(5,5,6,(u,v)=>{
    const arch=sin(PI*u),reach=.008+(.049+.004*sin(i)-.031*arch)*v
    const a=frame(reach/length).at(0,0),b=next.frame(reach/next.length).at(0,0)
    const p=a.map((q,j)=>q+u*(b[j]-q))
    return [...p,arch,v]
   },{wrap:false})
  }
  // Short arms have paired rows. Four staggered files on the manus
  // carry the broad central cups and smaller cups along the margins.
  const count=long?10:14,columns=long?4:2
  for(let j=0;j<count;j++)for(let k=0;k<columns;k++){
   const u=long?.867+.0112*(j+.35*(k%2)):.179+.039*(j+.31*k)
   const {at,h,w,club}=frame(u)
   const lateral=long?(k-1.5)*.394:(k-.5)*.768
   const r=w*(long?(Math.abs(lateral)>.5?.137:.208):.332)
   // Compensate for the club becoming round again at its two ends.
   const depth=long?h*(.847-.246*Math.abs(lateral))+.748*r*(1-club)**2:h*.829
   // A slightly raised rim turns inward to the dark recessed centre.
   loft(3,6,9,(a,b)=>{
    const ring=Math.round(3*a),radius=[.789,1,.693,0][ring]*r
    const offset=depth+r*[-.692,.827,.753,.207][ring]
    const p=at(-offset,w*lateral+radius*sin(tau*b),radius*cos(tau*b))
    return [...p,[.472,1,.879,.033][ring],long?1:0,u,i]
   },{end:true})
  }
 }
}

// Carry whole rows of cups with their host arm. The short free-end
// motion fades to zero before the shared web or any of the head tissues.
const flex=`
 if(B.x>6.5){
  float flexion=smoothstep(.072,.216,.221-L.x);
  float phase=t*1.351-9.72*U.x+U.y*2.317;
  p.yz+=.0024*flexion*vec2(sin(phase),cos(.807*phase));
 }else if(B.x==2.){
  float cycle=1.821*t+.23*sin(.46*t)-1.48;
  float gate=smoothstep(.267,.623,B.y)*.117*cos(cycle-.31);
  p.z*=1.+gate;
  p.y+=gate*(L.y+.036);
 }
`
export const deepJet=`
 p=rest;L=rest;norm=restNormal;
 float beat=t*1.95;
 float squeeze=pow(.5+.5*sin(beat),3.);
 float sac=smoothstep(.288,.318,p.x)*(1.-smoothstep(.379,.476,p.x));
 p.yz*=1.+(.031-.14*squeeze)*sac;
 float wing=smoothstep(.026,.066,abs(p.z))*smoothstep(.38,.423,p.x);
 p.y+=.014*wing*sin(62.*p.x+beat*1.17+sign(p.z)*.41);
 float lag=max(0.,.221-p.x);
 float a=beat+10.*p.x+smoothstep(.19,.4,lag)*1.5;
 float b=43.*p.z+6.*p.x+t*1.09;
 float c=.7*a+20.*p.y;
 p.y+=lag*(.081*sin(a)+.045*sin(b));
 p.z+=.089*lag*cos(c);
 if(lag>0.){
  norm.x+=norm.y*(.081*sin(a)+.045*sin(b)-lag*(.81*cos(a)+.27*cos(b)));
  norm.x+=norm.z*.089*(cos(c)+7.*lag*sin(c));
 }
`+flex

// Macro mottling, clustered chromatophores and scattered pale scars use
// fixed local coordinates so the markings travel with the moving skin.
const pigment=`
 float kind=floor(B.x+.5);
 vec2 q=L.xy+L.z*vec2(.413,-.724);
 vec2 w=L.xz+L.y*vec2(-.61,.356);
 float patchiness=fb(61.*w+.69*fb(114.*q));
 float skinGrain=n(q*1541.+patchiness);
 float pore=n(w*534.+vec2(1.33*patchiness,.651*skinGrain));
 float speck=smoothstep(.532,.772,.74*pore+.26*skinGrain);
 float dust=smoothstep(.622,.751,.662*patchiness+.338*n(274.*q));
 float belly=smoothstep(.001,.033,-L.y);
 vec3 base=mix(vec3(.284,.073,.049),vec3(.737,.269,.149),smoothstep(.219,.703,patchiness));
 base=mix(base,vec3(.804,.559,.407),.688*belly);
 if(kind==0.){
  float crease=abs(L.x+.0028*B.z+.0021*(2.*B.z*B.z-1.)-.293);
  float collar=1.-smoothstep(.0004,.0033,crease);
  float eye=length((L.xy-vec2(.248,-.002))*vec2(1.,1.031));
  float fold=1.-smoothstep(.0007,.0031,abs(eye-.014));
  base=mix(base,vec3(.712,.367,.282),.447*B.y);
  base*=1.-.369*collar-.417*fold;
 }else if(kind==2.){
  base=mix(vec3(.721,.502,.382),vec3(.055,.016,.019),smoothstep(.591,.794,B.y));
 }else if(kind==4.){
  base=vec3(.101,.047,.022);
 }else if(kind==6.){
  base=mix(base,vec3(.743,.348,.246),B.y*.712)*(.62+.33*B.z);
 }else if(kind==7.||kind==8.){
  float face=smoothstep(.29,.884,-B.y)*(kind==7.?1.:B.z);
  base=mix(base,vec3(.842,.617,.479),.726*face);
  base*=.754+.257*smoothstep(.012,.089,.221-L.x);
 }else if(kind==9.){
  base=mix(vec3(.136,.052,.037),vec3(.94,.748,.573),smoothstep(.216,.815,B.y));
 }
 if(kind<9.)base=mix(base,vec3(.927,.687,.533),dust*.41);
 base*=(.803+.277*skinGrain+.122*pore-.22*speck);
 vec3 cuticle=microNormal(P,norm,.0012*skinGrain+.0017*pore+.0026*patchiness);
 float rim=pow(sat(1.+dot(norm,rd)),3.);
`
const eye=`
 if(kind==3.){
  // One convex cornea across pupil and iris. A small overhead reflection
  // stays on the lens, keeping the pupil dark even at grazing angles.
  vec2 disk=B.yz;
  float r=length(disk);
  float aa=clamp(fwidth(r)*.58,.009,.098);
  float raysInIris=n(81.*disk/max(r,.01)+disk*4.6);
  float pupil=1.-smoothstep(.517-aa,.517+aa,r);
  float sclera=smoothstep(.714,.851,r);
  vec3 iris=mix(vec3(.141,.089,.049),vec3(.591,.472,.296),raysInIris);
  iris*=.721+.279*smoothstep(.509,.636,r);
  iris=mix(iris,vec3(.097,.037,.026),sclera);
  vec3 retina=mix(iris,vec3(.007,.006,.006),pupil);
  float wet=pow(sat(dot(reflect(rd,norm),lamp)),81.);
  float sky=smoothstep(.47,.974,reflect(rd,norm).y);
  col=retina*(.621+.47*top)+vec3(.537,.616,.631)*(.59*wet+.052*sky+.073*rim);
 }
`
const mainSkin=pigment+`
 vec3 lamp=normalize(vec3(.32,.94,.116));
 float highlight=pow(sat(dot(reflect(rd,cuticle),sun)),33.);
 float key=sat(dot(cuticle,sun));
 // Broad fill from the canyon window reveals the russet underside
 // even in the long, oblique view along the trench.
 float fill=sat(dot(cuticle,normalize(vec3(-.38,-.42,.65)-rd)));
 vec3 diffuse=vec3(.53,.548,.582)+vec3(.529,.633,.71)*(key+.21*top);
 diffuse+=vec3(.338,.27,.249)*fill;
 col=base*(diffuse+caustic(P,1.71)*(.201+.46*key));
 col+=vec3(.511,.624,.691)*(.193*rim+.427*highlight);
 col=bounceLight(col,norm,rd);
`+eye+`
 vec3 clarity=exp(-vec3(.068,.042,.035)*max(0.,d-3.6));
 col=mix(water(rd),col,clarity)+rays(rd,d)*.53;
`
export const deepSquidSkin=pigment+`
 vec3 lamp=normalize(vec3(.173,-.71,.65));
 float light=sat(dot(lamp,cuticle));
 float sheen=pow(sat(dot(reflect(rd,cuticle),lamp)),23.);
 col=base*(vec3(.192,.236,.312)+vec3(.713,.758,.857)*light);
 col+=vec3(.31,.512,.608)*(.334*rim+.374*sheen+.129*top);
`+eye+`
 col=mix(col*vec3(.74,.79,.836),vec3(.004,.071,.116),smoothstep(3.65,14.4,d)*.89);
 col*=vec3(1.)+vec3(1.12,.73,.25)*mood.y;
`

export function buildGiantSquid({paint,material}){
 const {loft,finish}=shell()
 mantle(loft)
 arms(loft)
 const geometry=finish(paint)
 const shader=material(mainSkin,'L=rest;'+flex,{},{},'','attribute vec3 rest;')
 return [geometry,shader]
}
