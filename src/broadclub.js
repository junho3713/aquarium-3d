import {Float32BufferAttribute,Vector3} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {finishSurface} from './field-detail.js'

const {sin,cos,PI,round,max,min,floor}=Math,tau=2*PI
const V=(...p)=>new Vector3(...p)
const sat=x=>max(0,min(1,x))
const ease=x=>sat(x)**2*(3-2*sat(x))
const bell=x=>Math.exp(-x*x)

// Cross-sections in mm. The mantle runs from the posterior tip to the
// free edge of the collar, with a much lower arch on the ventral side.
const mantle=[
 [-230,3,.34,.6],[-229,3,4,9],[-226,3.4,9,18],[-220,4,15,28],
 [-210,5,23,40],[-193,6,31,51],[-169,7.6,38,61],[-141,8,42,67],
 [-108,8,44,70],[-77,7,44,70],[-49,5.5,43,69],[-24,4,41,66],
 [-4,3,39,62],[10,2,37,58],[20,1,36,55],[24,.5,36,54],[26,.5,35,53],
 [26,.5,34,52],[23,1,32,50],[12,1,31,49]
]
const head=[
 [-17,1,26,37],[4,1,30,46],[25,2,33,49],[37,2,36,51],[48,3,39,54],
 [59,4,41,55],[70,4,42,56],[82,3,41,55],[93,1,38,51],[102,-1,33,44],
 [109,-2,27,36],[114,-3,17,26],[116,-3,6,11],[116,-3,.3,.4]
]
// Dorsal, upper lateral, broad lower lateral, ventral, retracted club.
// The left and right sides drift apart towards the tips.
const arms=[
 [[83,19,13,11],[106,22,13,12],[126,25,11,10],[147,26,10,8.5],
  [164,32,10,6.5],[176,44,12,5],[179,55,13,3.6],[176,62,10,1.8],[171,64,9,.23]],
 [[86,10,31,13],[107,11,30,14],[130,10,25,12],[156,11,22,10],
  [179,14,20,7.7],[195,18,19,5.6],[209,19,20,3.8],[218,17,17,2.4],[223,21,14,.25]],
 [[85,-7,39,13],[109,-8,39,15],[133,-10,34,14.5],[158,-9,30,12.8],
  [183,-5,30,10],[204,-3,29,7.6],[219,-6,25,5],[227,-13,20,2.7],
  [228,-19,17,1.6],[224,-22,16,.21]],
 [[84,-22,16,10],[109,-24,17,12],[135,-26,16,11],[155,-29,13,9.3],
  [176,-29,10,7.1],[193,-26,8,5.4],[205,-21,7,4.1],[211,-20,6,2],[215,-23,6,.25]],
 // Keep the stalks in the corridor between the lower arms. The paired
 // pads turn inwards around the prey, 161 mm ahead of the collar.
 [[88,-13,21,5],[101,-12,16,4.5],[112,-11,11,3.8],[124,-11,9,3.9],
  [142,-11,9,4.4],[161,-11,10.5,6.5],[172,-11,10,5.2],[178,-11,6.5,.36]]
]
function sample(profile,u){
 const t=sat(u)*(profile.length-1),i=min(floor(t),profile.length-2),q=t-i
 const a=profile[max(0,i-1)],b=profile[i],c=profile[i+1],d=profile[min(i+2,profile.length-1)]
 return b.map((v,j)=>v+.5*q*(c[j]-a[j]+q*(2*a[j]-5*v+4*c[j]-d[j]+q*(3*(v-c[j])+d[j]-a[j]))))
}

function sculpt(grid){
 const parts=[],grids=[]
 function surface(part,n,m,fn,cap=false){
  const data=new Float32Array(3*(n+1)*(m+1))
  const g=grid(n,m,(u,v)=>{
   const [x,y,z,b=0,c=0]=fn(u,tau*v)
   const i=3*(round(u*n)+(n+1)*round(v*m))
   data[i]=part;data[i+1]=b;data[i+2]=c
   return [x*.001,y*.001,z*.001]
  })
  if(cap){
   const ids=Array.from(g.index.array)
   for(let j=1;j<m-1;j++){
    const a=j*(n+1),b=a+n+1
    ids.push(0,a,b,n,b+n,a+n)
   }
   g.setIndex(ids)
  }
  g.setAttribute('tint',new Float32BufferAttribute(data,3))
  grids.push([n,m])
  parts.push(g)
 }

 // Rows of muscular papillae also break up the reflected silhouette.
 // Their bases are part of the skin, with a few longer branched tips.
 function skin(profile,u,a){
  const [pos,mid,h,w]=sample(profile,u),up=cos(a),side=sin(a),dorsal=max(0,up)
  const shell=profile===mantle
  const collar=shell?ease((pos+9)/28):0
  const z=w*side
  const x=pos+collar*(10*dorsal**6-6.5*side**2-4*max(0,-up))
  const fleck=sin(31*a+pos*.23)*sin(pos*.34-side*6)+.64*sin(15*a-pos*.43)*sin(13*a+pos*.13)
  const nodes=sin(.116*pos+2.6*cos(5*a)+.7*side)**6*cos(10*a+sin(.05*pos))**4
  const bumps=(.46*fleck+2.2*nodes)*ease(w/28)*(.12+.88*dorsal)*(1-.84*collar)
  const cheek=shell?0:bell((pos-70)/19)*4.2*side**2
  return [x,mid+(h*(up>0?1:shell?.94:1)+bumps)*up,z+(bumps+cheek)*side,up,side]
 }
 surface(0,88,60,(u,a)=>skin(mantle,u,a),true)
 surface(1,44,44,(u,a)=>skin(head,u,a),true)

 // Rimmed hyponome tucked into the ventral groove under the chin.
 const funnel=[[2,-26,11],[22,-30,15],[38,-34,13],[55,-37,10],[65,-39,8],
  [70,-39,7.7],[71,-39,6.4],[70,-39,5],[62,-38,4.4],[44,-34,3]]
 surface(8,22,16,(u,a)=>{
  const [x,y,r]=sample(funnel,u)
  return [x+r*.12*cos(a),y+r*cos(a),r*sin(a)*1.18,u]
 },true)

 function papilla(base,axis,rise,width,seed){
  const along=axis.clone().normalize()
  const side=V(1,0,0).cross(along).normalize(),front=along.clone().cross(side)
  surface(6,5,7,(u,a)=>{
   const span=width*((1.01-u)**.58+.19*sin(PI*u))*(1+.19*sin(a*3+seed+3*u))
   const center=base.clone().addScaledVector(along,-width*.91+u*(rise+width*.91))
   center.addScaledVector(front,span*cos(a)-rise*(.25+.13*sin(seed))*u*u)
   center.addScaledVector(side,span*sin(a)+rise*.16*u*sin(seed))
   return [...center,u,seed]
  },true)
 }
 for(const side of [-1,1]){
  for(let i=0;i<18;i++){
   const u=.265+.355*((i+.2)/18),a=side*(.48+.48*sin(2.43*i+.7*side)+.18*sin(5.3*i))
   const [x,y,z]=skin(mantle,u,a)
   const h=1.87+1.3*sin(i*2.2)+1.6*(i%4===1)
   papilla(V(x,y,z),V(-.28,1,sin(a)*.73),h,2.7+.86*cos(3.56*i),i+.5*side)
  }
  // The cornea and lid follow the same oblique orbital plane. The lens
  // extends under the lid so the W pupil has no gaps at grazing angles.
  const center=V(73,15,side*58.5)
  const normal=V(.267,.172,side).normalize()
  const across=V(1,0,-side*.267).normalize()
  const vertical=normal.clone().cross(across).multiplyScalar(side)
  const lid=[[1.64,-17],[1.57,-7.2],[1.46,-1],[1.37,1.8],[1.28,2.6],[1.22,3.8],
   [1.18,5.8],[1.09,7.5],[1,7.6],[.966,6.9],[.94,5.2],[.92,3.8]]
  function orbital(a,r,h){
   return center.clone().addScaledVector(across,19.4*r*cos(a))
    .addScaledVector(vertical,14.1*r*sin(a)+r*r*(1.05*cos(a)-1.1*cos(2*a)))
    .addScaledVector(normal,h)
  }
  surface(4,lid.length-1,52,(u,a)=>{
   const [r,h]=lid[round(u*(lid.length-1))]
   const fold=sin(a*13+.73*sin(a*3))+sin(a*7+.9)
   const b=orbital(a,r+.023*(1-u)*fold,h+1.31*(1-u)*fold)
   b.y+=max(0,sin(a))**3*(1-u)*(5.1+2.9*sin(a*5))
   const tuck=1-ease(u/.31)
   b.x-=3*cos(a)*tuck
   b.y-=14*max(0,sin(a))*tuck
   b.z-=4*side*tuck
   return [...b,u,sin(a)]
  })
  surface(5,12,52,(u,a)=>{
   const r=1.057-.056*u-u*u
   const p=orbital(a,r,5.72+5.5*(1-r*r))
   return [...p,r*cos(a),r*sin(a)]
  },true)
  for(let i=0;i<5;i++){
   const p=V(59+6.4*i,34+3*sin(i*.86),side*(34+1.8*sin(i)))
   const axis=V(.028*(i-2),1,side*.38)
   papilla(p,axis,11.8+5.5*sin(.82*i),5.4,i+side*.27)
   if(i===2)papilla(p.clone().addScaledVector(axis,8).add(V(-1.6,0,0)),V(.48,1,.34*side),8.6,2.4,side)
  }

  // Sweep a separate local frame around each arm. The oral face points
  // inward, the outer pair spreads into a thin, scalloped swimming keel.
  for(let i=0;i<arms.length;i++){
   const profile=arms[i],club=i===4,tag=side*(i+1)
   const centerline=u=>{
    let [x,y,z]=sample(profile,u)
    const spread=ease((u-.22)/.78)
    if(side<0&&!club){
     y+=spread*[-20,10,-12,5][i]
     x+=spread*[14,-12,-9,-7][i]
     z+=spread*[3,2,7,1][i]
    }
    return V(x,y,z*side)
   }
   const count=club?35:36
   const frames=Array.from({length:count+1},(_,j)=>{
    const u=j/count,p=centerline(u),radius=sample(profile,u)[3]
    const axis=centerline(u+.0001).sub(centerline(u-.0001)).normalize()
    const lateral=V(0,[.64,.37,-.19,-.52,-.38][i],side)
    const along=axis.clone().cross(lateral).multiplyScalar(-side).normalize()
    const outer=axis.clone().cross(along).multiplyScalar(side)
    return {p,outer,along,radius}
   })
   surface(club?3:2,count,club?10:14,(u,a)=>{
    const {p,outer,along,radius}=frames[round(u*count)]
    const s=sin(a),c=cos(a),b=p.clone()
    const lip=1+.09*max(0,-c)*cos(4*a)
    b.addScaledVector(outer,radius*c*lip*(club?.82:.91))
    b.addScaledVector(along,radius*s*lip*(i===2?1.08:.96))
    return [...b,c,tag]
   },true)
   if(i===2||i===3)surface(7,count,5,(u,a)=>{
    const {p,outer,along,radius}=frames[round(u*count)],r=a/tau
    const q=p.clone().addScaledVector(outer,radius*(.72+r*(i===2?.96:.58)*(.89+.11*sin(u*31))))
    q.addScaledVector(along,radius*((i===2?.23:-.42)+r*.13*sin(14*u)))
    return [...q,r,tag]
   })
  }
 }

 // The membranes are drawn after the entire opaque animal, so the far
 // fin disappears behind the mantle even in a single transparent pass.
 for(const side of [-1,1]){
  surface(9,96,10,(u,a)=>{
   const q=a/tau
   const t=.095+.62*(u+.032*sin(tau*u))
   const [x,y,z]=skin(mantle,t,side*PI*.5)
   const spread=sin(PI*u)**.66
   const w=.72+spread*(30+1.6*sin(6.5*u)+.46*sin(67*u))
   const sweep=(11.4-16.7*u)*spread
   return [x-q*sweep,y-2.6-2.8*q+q*q*(.94*sin(23*u)+.56*sin(42*u)),z+side*(q*w-3.1),q,side]
  })
 }
 const geometry=finishSurface(mergeGeometries(parts),grids)
 geometry.computeBoundingSphere()
 // Include the extended clubs in frustum tests, keeping the static
 // bounding box at the resting length of the animal.
 geometry.boundingSphere.center.set(.09,0,0)
 geometry.boundingSphere.radius=.36
 geometry.userData.species='broadclub'
 return geometry
}

const movement=`
 float breath=.74*sin(2.74*t+.13*sin(.92*t))+.26*sin(5.48*t-.83);
 float pump=1.-smoothstep(-.12,.032,L.x);
 p.y+=pump*breath*(.031*L.y-.0011);
 p.z+=pump*breath*.016*L.z;
 if(B.x>8.5){
  // A travelling wave lifts the fringe. Its roots follow the mantle.
  float fringe=B.y;
  float f=10.7*t+79.*L.x+.49*sin(.86*t)-fringe*.62+.34*B.z;
  float amp=(.0092+.0023*sin(1.13*t))*(.26+.74*sin(3.14159*U.x));
  float lift=fringe*fringe*amp*(sin(f)+.18*sin(2.*f+.51));
  p.y+=lift;
  p.z-=B.z*fringe*fringe*amp*.18*(1.-cos(2.*f));
  norm.x-=norm.y*(fringe*fringe*amp*79.)*(cos(f)+.36*cos(2.*f+.51));
  norm.z-=norm.y*B.z*(58.*lift);
 }else if(B.x==3.){
  // Extend the stalk, not the terminal pad. Its contact surface travels
  // with the captured shrimp all the way back to the arm crown. Apply
  // the inverse transpose of the extension to the shaft normals.
  float u=clamp((L.x-.103)/.05,0.,1.);
  float slope=120.*u*(1.-u)*reach;
  float slide=reach*u*u*(3.-2.*u);
  // Muscular stalks narrow as they uncoil. A diminishing bow leaves
  // the suckers parallel to the shrimp during the return stroke.
  float bow=4.*slide*(1.-smoothstep(.103,.153,L.x));
  float side=sign(B.z);
  float radius=1.-.394*bow;
  vec2 shaft=vec2(-.011,side*.009);
  p.yz=shaft+(p.yz-shaft)*radius+bow*vec2(-.0043-.0039*side,.0033*side);
  p.xy+=vec2(.246,-.019)*slide;
  norm.yz/=radius;
  norm.x=(norm.x+.019*slope*norm.y)/(1.+.246*slope);
 }else if(B.x==2.||B.x==7.){
  float arm=abs(B.z);
  float bend=smoothstep(.045,1.,U.x);
  float waveA=1.56*t+1.61*arm+.48*B.z-3.03*U.x;
  float waveB=.88*t+.73*B.z-2.28*U.x;
  float loose=arm<1.5?1.1:.64;
  p.y+=bend*(.0036*sin(1.12*t-1.6*U.x)+.0055*loose*sin(waveA));
  p.z+=bend*(.0033*cos(.8*t-1.84*U.x)+.0051*loose*cos(waveB));
  p.x+=bend*(.0039*cos(waveA)+.0021*sin(waveB))*loose;
  norm.x+=.083*bend*(norm.y*cos(waveA)-norm.z*sin(waveB));
  // Fan the arms apart in opposing arcs before the strike. Keep the
  // roots seated and carry the thin swimming keels with their arms.
  if(gather>0.){
   float side=sign(B.z);
   float openArm=gather*smoothstep(.091,.157,L.x);
   vec2 angles=arm<1.5?vec2(.14,.43):arm<2.5?vec2(.34,.26):
               arm<3.5?vec2(.58,-.07):vec2(.24,-.44);
   angles*=vec2(side,1.)*openArm;
   vec2 c=cos(angles),s=sin(angles);
   mat2 flare=mat2(c.x,s.x,-s.x,c.x);
   mat2 lift=mat2(c.y,s.y,-s.y,c.y);
   vec3 base=vec3(.103,arm<2.5?.014:-.014,side*.019);
   p-=base;
   p.xz=flare*p.xz;
   p.xy=lift*p.xy;
   p+=base;
   norm.xz=flare*norm.xz;
   norm.xy=lift*norm.xy;
  }
 }else if(B.x>7.5){
  p.y+=.0015*breath*U.x;
 }else if(B.x>5.5){
  p.y+=B.y*(.00048*sin(.93*t+B.z)+.00065*display);
 }
`

const skin=`
 // Pigment stays in the undeformed animal's coordinates. Vary the scale
 // of a colour field from broad clouds to individual chromatophores.
 vec3 mm=1000.*L;
 float dark=sat(display);
 float front=sat(pulse);
 vec2 tissue=vec2(mm.x+.31*mm.z,mm.y+.64*mm.z+.13*mm.x);
 float cloud=fb(tissue*.046);
 float mottling=n(.19*tissue+1.62*cloud);
 float fleck=n(.576*tissue+2.17*mottling);
 float pepper=n(tissue*1.94);
 float detail=1.-smoothstep(.31,1.36,length(fwidth(mm)));
 vec2 distort=vec2(cloud-.5,mottling-.5);
 float stain=.63*cloud+.22*mottling+.15*fleck;
 float grain=(pepper-.5)*detail;
 vec3 chalk=vec3(.944,.876,.708);
 vec3 ochre=vec3(.731,.557,.32);
 vec3 umber=vec3(.288,.151,.087);
 vec3 soot=vec3(.094,.061,.058);
 vec3 deep=mix(umber,soot,.32+.52*dark);
 vec3 ground=mix(vec3(.755,.634,.449),vec3(.356,.175,.107),dark);
 float patchy=smoothstep(.235,.406,stain)+.51*smoothstep(.559,.73,stain);
 vec3 tintBase=mix(deep,ground,sat(.11+.85*patchy));
 tintBase=mix(tintBase,chalk,sat((patchy-.96)*1.42)*(.87-.31*dark));
 float shade=1.,wet=.115,scatter=.085,glint=0.;
 float relief=.000158*(fleck-.5)+.000074*grain+.00026*(mottling-.5);
 if(B.x<1.5){
  bool mantle=B.x<.5;
  float back=smoothstep(-.49,.018,B.y+.12*distort.x+.05*distort.y);
  float radial=abs(mm.z);
  // Disrupted transverse bars wrap from the cuttlebone down each side.
  float lane=mm.x+.0018*radial*radial+.14*mm.y;
  float shift=10.8*distort.x+3.*distort.y+1.1*(fleck-.5);
  float phase=.222*(lane+shift)+.59*sin(.068*mm.x+.43)+.61*sin(.053*mm.z);
  float strip=sin(phase);
  float line=smoothstep(-.29,.36,strip+.88*distort.x+.27*distort.y);
  float bar=mantle?line:.44*smoothstep(.17,.66,sin(phase*1.13));
  float lace=(1.-smoothstep(.13,.51,abs(strip-.15)))*smoothstep(.34,.66,mottling);
  float pearl=smoothstep(.61,.79,fleck+.22*distort.x-.16*distort.y);
  float dots=smoothstep(.62,.832,pepper)*detail;
  vec3 field=mix(tintBase,deep,bar*(.27+.55*dark));
  field=mix(field,chalk,(.2+.54*dark)*(1.-bar)*smoothstep(.353,.727,stain));
  field=mix(field,chalk,.46*lace+.24*pearl);
  // A few restrained, broken white rosettes along the dorsal shoulder.
  vec2 islands=vec2(mm.x*.042,(mm.y+.42*radial)*.063)+.36*distort;
  vec2 seed=ns(floor(islands)).gb;
  float r=length(fract(islands)-.5-.46*(seed-.5));
  float pearls=(1.-smoothstep(.061,.151,r+.047*distort.x))*smoothstep(.28,.74,seed.x);
  float shoulder=smoothstep(.08,.53,B.y)*(1.-smoothstep(.81,.99,B.y));
  field=mix(field,chalk,pearls*shoulder*.83);
  // Slowly travelling dark ribbons pass over the mottled static pattern.
  // Modulate pigment density only; there is no additive light or flash.
  float sweep=.106*(lane+shift*.48)-2.15*t+.42*sin(phase);
  float ribbon=smoothstep(.07,.79,sin(sweep));
  field=mix(field,soot,.77*front*ribbon*(mantle?1.:.52));
  vec3 underside=mix(vec3(.65,.584,.479),chalk,.26+.44*stain);
  col=mix(underside,field,back);
  col*=1.-.22*dots*back;
  relief+=.00045*(cloud-.5)+.00031*pearl+.00043*pearls*shoulder-.000092*dots;
  if(mantle){
   float rim=smoothstep(.63,.824,U.x);
   shade*=1.-.55*smoothstep(.821,.938,U.x);
   col=mix(col,chalk,.35*rim);
   float seam=1.-smoothstep(.07,.182,abs(B.y+.11));
   shade*=1.-.25*seam*smoothstep(.61,.96,abs(B.z));
   float lip=1.-smoothstep(.014,.055,abs(B.y-.071+.032*distort.x));
   float enamel=smoothstep(.31,.66,mottling+.34*distort.y+.24*strip);
   col=mix(col,mix(chalk,vec3(.37,.655,.602),dark),.74*lip*enamel);
   relief+=lip*.00036;
  }else{
   float socket=length((mm.xy-vec2(73.,16.))/vec2(29.,23.));
   shade*=.62+.38*smoothstep(.87,1.39,socket);
   shade*=.6+.4*smoothstep(17.,44.,mm.x);
   shade*=1.-.33*smoothstep(88.,113.,mm.x);
   float eyeLine=1.-smoothstep(2.7,6.1,abs(mm.y-13.+.14*(mm.x-73.)+shift*.55));
   col=mix(col,deep,.75*eyeLine*smoothstep(22.,41.,radial));
  }
 }else if(B.x<3.5){
  float oral=1.-smoothstep(-.64,-.23,B.y);
  float x=mm.x+1.7*distort.y+4.4*distort.x;
  float band=smoothstep(.2,.72,sin(x*.344+.045*mm.y+abs(B.z)));
  float fade=.46+.38*smoothstep(.21,.88,U.x);
  col=mix(tintBase,deep,band*(.31+.5*dark));
  col=mix(col,chalk,.33*smoothstep(.65,.94,B.y)*fade);
  // Paired rows of tiny pale suckers around the inward face of each arm.
  vec2 q=vec2(U.x*(B.x>2.5?19.:22.),(U.y-.5)*13.);
  vec2 sd=fract(q+vec2(.46*floor(q.y),0.))-.5;
  float disc=length(sd);
  float cup=(1.-smoothstep(.31,.401,disc))*oral;
  if(B.x>2.5){
   // Only the broad end bears suckers, the shaft is smooth and pale.
   float pad=smoothstep(.144,.157,L.x);
   cup*=pad;
   col=mix(mix(ochre,chalk,.71+.15*stain),col,pad);
   col*=.83+.21*fleck+.083*sin(83.*U.y);
  }
  float ring=cup*smoothstep(.13,.26,disc);
  col=mix(col,vec3(.742,.51,.363),oral*.76);
  col=mix(col,deep,cup*.65);
  col=mix(col,chalk,ring*.88);
  relief+=.00067*ring-.00041*cup;
  shade=(.66+.34*smoothstep(.04,.41,U.x))*(1.-.22*oral);
  scatter=.18;
 }else if(B.x<4.5){
  float wrinkle=.5+.5*sin(30.*U.x+1.4*sin(59.*U.y));
  float k=smoothstep(.15,.68,U.x);
  col=mix(tintBase,deep,.15+.59*k);
  col=mix(col,chalk,.43*wrinkle*k);
  shade=.8+.2*B.z-.48*smoothstep(.74,.98,U.x);
  relief+=.0006*wrinkle;
 }else if(B.x<5.5){
  // The folded central iris descends on both sides of the pupil.
  // Trace the W as a broad aperture with tapering upturned ends.
  vec2 eye=B.yz;
  float x=abs(eye.x),radius=length(eye);
  float spine=-.159+.223*exp(-eye.x*eye.x*14.)+.514*smoothstep(.403,.947,x);
  float width=(.117+.097*exp(-16.*(x-.391)*(x-.391)))*(1.-smoothstep(.684,.94,x));
  float aperture=max(abs(eye.y-spine)-width,x-.918);
  float blur=clamp(.68*fwidth(aperture),.016,.119);
  float pupil=1.-smoothstep(-blur,blur,aperture);
  float iris=.52+.26*sin(radius*46.+2.8*cloud)+.21*mottling;
  float fiber=n(48.*eye/max(.08,radius)+2.8*eye);
  col=mix(vec3(.392,.241,.104),vec3(.94,.795,.433),sat(.5*iris+.69*fiber));
  col=mix(col,vec3(.445,.615,.58),.72*(1.-smoothstep(.39,.87,radius)));
  col=mix(col,vec3(.081,.061,.044),smoothstep(.75,.984,radius+.11*distort.x));
  col=mix(col,chalk,.44*(1.-smoothstep(.015,.063,abs(aperture-.056))));
  col=mix(col,vec3(.008,.015,.021),pupil);
  shade=.89+.11*smoothstep(-.2,.2,eye.y)-.47*smoothstep(.61,.972,eye.y);
  relief=.000016*grain;
  wet=.394;
  glint=.41;
  scatter=.012;
 }else if(B.x<6.5){
  col=mix(tintBase,chalk,.19+.52*B.y);
  shade=.65+.33*B.y;
  scatter=.19;
 }else if(B.x<7.5){
  col=mix(ground,chalk,.36+.57*B.y);
  col*=.85+.15*sin(132.*U.x);
  shade=.88;
  scatter=.39;
 }else if(B.x<8.5){
  col=mix(chalk,umber,.44+.17*distort.x);
  shade=.72-.54*smoothstep(.52,.726,U.x);
 }else{
  float fringe=B.y;
  float edge=smoothstep(.87,.988,fringe+.026*distort.x);
  float rib=.5+.5*sin(257.*U.x+.64*sin(43.*U.x)+.87*fringe);
  float raylet=.5+.5*cos(552.*U.x+1.1*fringe);
  float freckle=smoothstep(.6,.91,fleck+.32*distort.y);
  col=mix(ground,vec3(.702,.686,.571),.44*fringe+.29*raylet);
  col=mix(col,deep,.39*freckle+.31*(1.-fringe));
  col=mix(col,chalk,.46*edge);
  shade=(.71+.24*fringe)*(.87+.17*rib);
  alpha=clamp(.89-.49*fringe+.112*raylet+.17*edge+.12*freckle,.42,.99);
  scatter=.55;
  wet=.162;
  relief=.0001*(rib-.5);
 }
 norm=microNormal(P,norm,relief);
 vec3 key=normalize(vec3(-.43,.84,.62));
 vec3 halfDir=normalize(key-rd);
 float fresnel=pow(1.-sat(dot(norm,-rd)),3.);
 float diffuse=sat(.26+.74*dot(norm,key));
 float shine=pow(sat(dot(norm,halfDir)),58.);
 float reflectSky=sat(reflect(rd,norm).y);
 vec3 fill=vec3(.351,.446,.497)+vec3(.084,.09,.12)*norm.y;
 col*=shade*(.91+.115*cloud+.055*mottling+.133*grain);
 col*=fill+vec3(.84,.753,.622)*diffuse+vec3(.91,.644,.462)*scatter*sat(dot(norm,-key));
 col+=vec3(.949,.944,.871)*wet*shine;
 col+=vec3(.066,.136,.168)*fresnel*shade;
 col+=vec3(.177,.236,.278)*(.16+glint)*pow(reflectSky,8.);
 col+=vec3(.19,.44,.51)*glint*pow(sat(dot(norm,halfDir)),184.);
`

export function broadclub({grid,material}){
 const geometry=sculpt(grid)
 const declare='uniform float display,pulse;'
 const controls={display:{value:0},pulse:{value:0},reach:{value:0},gather:{value:0}}
 const mat=material(skin,movement,{transparent:true,depthWrite:true,forceSinglePass:true},controls,declare,
  declare+'uniform float reach,gather;')
 return [geometry,mat]
}
