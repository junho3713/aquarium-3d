import {anatomy,section} from './anatomy.js'

const {sin,cos,PI,abs,max,min}=Math
const plate=[.746,.623,.552],lip=[.87,.766,.651],horn=[.706,.533,.415]
const crease=[.259,.187,.177],tendon=[.442,.306,.266],pearl=[.798,.711,.621]
const joins=[.231,.162,.103,.052,.002,-.045,-.089,-.128,-.15,-.171,-.191,-.21,-.228]
const cheeks=[
 [.169,.112,.043,.097],[.198,.118,.068,.121],[.222,.12,.068,.128],
 [.247,.117,.064,.124],[.266,.114,.059,.113],[.282,.111,.049,.096],
 [.297,.106,.037,.069],[.309,.103,.031,.039],[.314,.103,.021,.012],
 [.315,.104,.002,.001]
]

// Transported elliptical sections give a shared socket to both sides of
// each hinge. The second UV component is a local motion/finish coordinate.
function link(sweep,points,color,tag,sides,divisions=1,start=0,end=1){
 const g=sweep(points,color,tag,sides,divisions),uv=g.attributes.uv
 const n=(points.length-1)*divisions
 for(let i=0;i<uv.count;i++)uv.setY(i,start+(end-start)*(i%(n+1))/n)
}

// A dark, continuous cuticle underlies seven overlapping pereonites and
// five shorter pleonites. Roll the edge of each scute around the lip and
// back into the joint. This gives it thickness even from beneath the rim.
function shields(k,surface){
 const {grid,V,add}=k
 function profile(x){
  const dx=x-.026
  const nape=max(0,x-.114),rump=max(0,-x-.055)
  const w=.166-.624*dx*dx-1.18*nape*nape-.371*rump*rump
  const top=.211-.577*dx*dx-1.06*nape*nape-1.43*rump*rump
  const base=.075+.007*sin(10*x+.74)
  return [w,top,base]
 }
 surface(19,22,(u,a)=>{
  const x=.23-.484*u,[w,top,base]=profile(x),c=cos(a)
  return V(x,base+(c>0?top-base-.017:.037)*c,(w-.016)*sin(a))
 },tendon)
 const roll=[
  [-.106,-.015,crease],[.041,-.0067,tendon],[.142,-.0027,plate],
  [.355,.0018,plate],[.68,.0032,plate],[.864,.0028,plate],
  [.93,.0024,horn],[1.014,.0035,lip],[1.063,.0022,pearl],
  [1.067,-.0016,horn],[1.013,-.0055,crease],[.862,-.012,crease]
 ]
 for(let j=0;j<12;j++){
  const x=joins[j],span=x-joins[j+1],front=j<7,n=roll.length-1
  const g=grid(n,front?24:18,(u,v)=>{
   const [f,offset]=roll[Math.round(u*n)]
   const a=(v-.5)*3.31,s=sin(a),c=cos(a),side=s**4
   const station=x-f*span,[w,top,base]=profile(station)
   const flare=(front?.028:.018)*(.35+.92*f)*side
   const furrow=.0046*sin(3.28*a)**8+.0015*sin(7.2*a)**4
   const sculpt=offset-furrow+.002*sin(PI*f)*cos(5.3*a)
   const bow=(front?.013:.007)*sin(2*a)**2
   return V(station+bow-flare+.0015*sin(9*s+.23*j),
    base+(top-base+sculpt)*c-.013*side*f,
    (w+sculpt+side*(.006+.004*sin(PI*f)))*s)
  })
  const band=i=>roll[i%(n+1)]
  add(g,(x,y,z,i)=>band(i)[2],11+j,(x,y,z,i)=>band(i)[0])
 }
}

// The head is much broader than it is long. Put the raised, crescent
// compound eyes directly on its parameterization, nest them into a groove
// and carry the same brow crest across the leading edge of the head.
function cephalon(k,surface,sweep){
 const {V}=k
 const face=(u,a,h=0)=>{
  const [x,y,depth,width]=section(cheeks,u),s=sin(a),c=cos(a)
  return V(x+.0034*c+.44*h,y+depth*c+.0034*cos(4*a)+h*c,(width+h)*s)
 }
 surface(19,30,face,plate,24)
 for(const side of [-1,1]){
  const p=(x,y,z,h,w=h)=>[x,y,side*z,h,w]
  function orbit(r,a,h){
   const q=r*cos(a),v=r*sin(a)
   return face(.339+.205*q,side*(1.681+.31*v-.122*q*q-.032*q),h)
  }
  const socket=[[.8,.002],[1.018,.0038],[1.066,.0026],[1.139,.0066],[1.23,.006],[1.338,-.002]]
  surface(5,22,(u,a)=>{
   const [r,h]=socket[Math.round(5*u)]
   return orbit(r,a,h)
  },(x,y,z,i)=>i%6<3?crease:pearl,24)
  surface(6,24,(u,a)=>{
   const r=.003+1.011*u
   return orbit(r,a,.0032+.0102*(1-r*r))
  },[.039,.026,.033],1)
  sweep([p(.188,.136,.106,.004),p(.213,.146,.122,.009),
   p(.244,.146,.115,.0098),p(.265,.143,.105,.008),p(.293,.133,.069,.0075),
   p(.305,.13,.038,.005),p(.308,.131,.002,.004)],lip,24,7,2)
  // Ribbed inner mouthparts fold inward. Two broader maxillipeds
  // shelter the mandibles from the sides, leaving a slit at the chin.
  for(let j=0;j<3;j++){
   const z=.009+.015*j
   link(sweep,[p(.254,.082,z,.012),p(.289,.077,z+.009,.012,.009),
    p(.301,.063,z,.007),p(.29,.047,z*.77,.004),p(.276,.043,z*.51,.0004)],
    j===1?horn:pearl,10,6,2)
  }
  link(sweep,[p(.246,.084,.065,.009),p(.275,.074,.069,.012,.014),
   p(.297,.056,.059,.009,.014),p(.291,.037,.038,.007,.012),
   p(.278,.041,.023,.002)],plate,10,7,2)
  link(sweep,[p(.273,.073,.065,.006),p(.31,.068,.079,.004),
   p(.319,.055,.062,.004),p(.328,.044,.051,.001)],horn,10,6,2)
  for(const outer of [true,false]){
   const root=outer?p(.287,.1,.058,.011):p(.304,.101,.021,.009)
   const joints=outer?[root,p(.317,.106,.077,.01),p(.333,.11,.102,.0093),
    p(.359,.123,.126,.007),p(.383,.128,.153,.0052),p(.407,.123,.176,.0038)]:
    [root,p(.325,.105,.025,.007),p(.337,.112,.034,.005),p(.347,.114,.041,.004)]
   const sign=outer?1:-1,n=joints.length-1
   for(let j=0;j<n;j++){
    const a=joints[j],b=joints[j+1]
    const at=(f,r)=>[...a.slice(0,3).map((x,i)=>x+f*(b[i]-x)),r]
    link(sweep,[at(-.09,a[3]*.56),at(.012,a[3]),at(.77,b[3]*.94),
     at(.909,b[3]*1.06),at(1.04,b[3]*.67)],(x,y,z,i)=>i%5===4?tendon:pearl,
     2,7,1,sign*j*.39/n,sign*(j+1)*.39/n)
   }
   const end=joints.at(-1)
   const flag=outer?[end,p(.445,.112,.206,.003),p(.481,.082,.231,.0022),
    p(.505,.055,.245,.0013),p(.519,.038,.251,.00025)]:
    [end,p(.368,.104,.052,.0032),p(.388,.092,.058,.002),p(.405,.077,.055,.00025)]
   link(sweep,flag,pearl,2,6,outer?6:4,sign*.39,sign)
  }
 }
}

// Lateral coxal plates overlap like shingles, widening where the walking
// legs diverge. Stout anterior pereopods curl forwards; the last four
// reach back, ending in narrow curved dactyls planted on the rock.
function walkers(sweep){
 const feet=[.278,.235,.175,.064,-.036,-.144,-.228]
 for(const side of [-1,1])for(let j=0;j<7;j++){
  const p=(x,y,z,r,w=r)=>[x,y,side*z,r,w]
  const tag=3+j,x=joins[j]-.031,s=.146+.021*sin(.538*j)
  const span=feet[j]-x,reach=s+(j===0?.028:.05+.012*sin(.56*j))
  const front=j<3,b=front?1:-1,r=front?.013:.0104
  link(sweep,[p(x+.018,.104,s-.037,.013,.009),p(x-.012,.091,s-.008,.023,.013),
   p(x-.035,.076,s+.008,.02,.014),p(x-.055,.062,s+.014,.012,.008),
   p(x-.074,.055,s+.01,.00045)],(x,y,z,i)=>i%9>5?lip:plate,11+j,8,2,.24,.97)
  const base=p(x,.071,.09,r),elbow=p(x+.27*span,.057,s-.009,r)
  const knee=p(x+.42*span,.081,s+.029,r)
  const ankle=p(x+.84*span,.043,reach+.003,.009)
  const toe=p(feet[j]+.006*b,.015,reach,.006)
  function bone(a,b,w,start,end,color){
   function at(f,r){
    const q=a.slice(0,3).map((x,i)=>x+f*(b[i]-x))
    return [...q,w*r,w*r*.819]
   }
   link(sweep,[at(-.15,.39),at(.025,.91),at(.31,1),at(.798,.82),at(.96,.92),
    at(1.095,.42)],(x,y,z,i)=>i%6===5?tendon:i%6===4?lip:color,tag,7,1,start,end)
  }
  bone(base,elbow,r*1.13,0,.17,tendon)
  bone(elbow,knee,r*1.05,.17,.398,horn)
  bone(knee,ankle,r,.398,.728,plate)
  bone(ankle,toe,.008,.728,1,pearl)
  link(sweep,[toe,p(feet[j]+.005*b,.009,reach-.002,.0047),
   p(feet[j],.004,reach-.006,.0032),p(feet[j]-.012*b,.0006,reach-.013,.00023)],
   (x,y,z,i)=>i%7>3?crease:horn,tag,6,2,1,1)
  // Fine spines at the flexor margin of the distal walking segments.
  for(let i=0;i<2;i++){
   const f=.36+.323*i
   const a=ankle.slice(0,3).map((v,i)=>v+f*(toe[i]-v))
   link(sweep,[[...a,.0024],[a[0]-.009*b,a[1]-.0064,a[2]-.009*side,.00016]],
    lip,tag,4,1,.728+.272*f,.728+.272*f)
  }
 }
}

function tail(k,surface,sweep){
 const telson=[
  [-.202,.083,.034,.092],[-.23,.086,.044,.121],[-.267,.075,.039,.132],
  [-.301,.063,.028,.116],[-.327,.06,.014,.09],[-.34,.057,.002,.033]
 ]
 surface(12,24,(u,a)=>{
  const [x,y,h,w]=section(telson,u)
  const s=sin(a),c=cos(a),keel=.008*cos(a)**23*sin(PI*u)
  return k.V(x+.026*s*s,y+h*c-.012*s*s+keel,w*s)
 },(x,y,z,i)=>i%13>9?pearl:plate,23)
 for(let i=-5;i<=5;i++){
  const q=i*.2,x=-.324+.024*q*q,z=q*.095,y=.06-.014*q*q
  sweep([[x+.014,y,z,.008,.011],[x-.005,y,z*1.023,.007,.008],
   [x-.017,y-.002,z*1.052,.004,.004],[x-.03,y-.007,z*1.065,.00032,.00032]],lip,23,6,1)
 }
 for(const side of [-1,1])for(let j=0;j<2;j++){
  const base=.091+j*.033
  // Paired flattened uropod blades flank the toothed terminal shield.
  surface(9,10,(u,a)=>{
   const fan=.005+.026*sin(PI*u)**.65
   return k.V(-.206-(j?.125:.151)*u+.01*sin(a)*u,
    .058-.025*u+(.0004+.0076*sin(PI*u))*cos(a)-.002*sin(a),
    side*(base+.047*sin(u*2.194)+fan*sin(a)))
  },(x,y,z,i)=>i%10>7?lip:j?plate:horn,23)
 }
}

export function isopod(k){
 const {surface,sweep}=anatomy(k)
 shields(k,surface)
 tail(k,surface,sweep)
 walkers(sweep)
 cephalon(k,surface,sweep)
}

// Mirrors the object transform in deep-sea.js. The basalt shader uses
// these same functions to rotate the animal's pooled contact shadow.
export const isopodPath=`
 vec3 crawl(float time){
  float a=time*.31;
  return vec3(.723+.155*sin(.64*a),-1.463,-2.96+.049*cos(a));
 }
 float angleAt(float time){return -.54+.184*sin(.31*time);}
 mat2 crawlTurn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
`

export const steps=`
 float tag=U.x;
 float side=sign(p.z);
 float hip=1.;
 if(tag>2.5&&tag<9.5){
  // Lock the whole claw in world space during support, including yaw.
  // During transfer the ankle follows the toe while the hip stays put.
  float shift=.338*(tag-3.)+.5*step(0.,p.z);
  float cycle=.78*t+shift;
  float start=(floor(cycle)+.326-shift)/.78;
  float endAt=start+1./.78;
  float swing=smoothstep(.652,1.,fract(cycle));
  vec2 here=crawl(start).xz+crawlTurn(-angleAt(start))*p.xz;
  vec2 next=crawl(endAt).xz+crawlTurn(-angleAt(endAt))*p.xz;
  vec2 anchor=crawlTurn(angleAt(t))*(mix(here,next,swing)-crawl(t).xz);
  float stepUp=sin(3.14159265*swing);
  float stride=smoothstep(.002,.042,length(next-here));
  float ankle=smoothstep(.095,.974,U.y);
  float knee=sin(3.14159265*U.y);
  p.xz=mix(p.xz,anchor,ankle);
  p.y+=stepUp*(.007+.009*stride)*(.58*knee+ankle);
  p.z+=side*.0064*knee*stepUp;
  hip=1.-ankle;
 }else if(tag>1.5&&tag<2.5){
  float tip=abs(U.y);
  float scan=1.23*t+2.07*side-1.24*tip;
  float bend=smoothstep(.03,.99,tip);
  float longPair=step(0.,U.y);
  float reach=.48+.52*longPair;
  p.xz=vec2(.296,.05*side)+crawlTurn(reach*bend*(.143*sin(scan)+.042*sin(2.31*scan)))*(p.xz-vec2(.296,.05*side));
  p.y+=bend*reach*(.017*cos(.81*scan)+.0036*sin(2.23*t-tip*4.));
 }else if(tag>9.5&&tag<10.5){
  p.z+=side*.0043*U.y*cos(5.2*t+.83*side);
  p.x+=.003*U.y*sin(4.3*t+side);
 }else if(tag>10.5&&tag<22.5){
  // Sequential small slides in the overlaps of adjoining hard plates.
  float roll=sin(2.45*t-.61*(tag-11.));
  float hinge=smoothstep(.06,.96,U.y);
  p.x+=.00145*roll*hinge;
  p.y+=.00115*roll*hinge;
  norm.x+=.026*roll*norm.y;
 }else if(tag>22.5&&tag<23.5){
  float fan=smoothstep(.21,.348,-p.x)*smoothstep(.095,.146,abs(p.z));
  p.z+=side*.0068*fan*cos(1.073*t);
  p.y+=.0028*fan*sin(1.173*t+side);
 }
 float rear=smoothstep(-.2,.32,-p.x);
 float gait=2.45044*t-1.43*rear;
 float list=.0124*hip*cos(gait);
 p.y+=hip*.00162*sin(2.*gait)+list*p.z;
 p.z-=list*(p.y-.11);
 p.z+=hip*rear*rear*.006*sin(.89*t);
 norm.yz=crawlTurn(-list)*norm.yz;
`

export const carapace=`
 // Mottling and pores stay in rest space as the shields articulate.
 vec2 q=vec2(L.x+.17*L.z,L.y-.677*abs(L.z));
 vec3 shell=habitatTex(vec2(1.,0.),vec2(.42,.513)+q*vec2(1.7,-1.93));
 float volume=valueOf(shell);
 float wash=n(27.*q+.427*volume);
 float grit=n(q*264.+wash*.8);
 float pore=smoothstep(.689,.946,grit);
 float shield=step(10.5,U.x)*(1.-step(22.5,U.x));
 float ridge=shield*(1.-smoothstep(.009,.034,abs(U.y-.92)));
 float wear=shield*smoothstep(.725,.96,U.y);
 float joint=shield*(1.-smoothstep(.033,.25,U.y));
 float relief=.00143*volume+.00026*wash-.00017*pore-.00024*ridge;
 vec3 Nw=microNormal(P,norm,relief);
 vec3 key=normalize(vec3(-.54,.76,.39));
 float sky=sat(dot(key,Nw));
 float rim=pow(sat(1.+dot(rd,Nw)),3.);
 float spec=sat(dot(reflect(rd,Nw),key));
 float occ=smoothstep(.002,.107,L.y);
 float reach=smoothstep(.148,.22,abs(L.z));
 float chin=smoothstep(.221,.314,L.x);
 float cover=sat(.71*reach+.68*chin);
 float shade=mix(.46,.923,occ)+.165*cover;
 vec3 ivory=mix(vec3(.871,.831,.79),vec3(1.086,1.018,.984),wash);
 vec3 finish=mix(vec3(.68+.45*volume),shell,.29);
 vec3 pigment=B*ivory*finish*(.92+.2*grit-.195*pore);
 float stain=fb(q*vec2(19.,8.)+.134*wash);
 pigment*=mix(vec3(.67,.742,.758),vec3(.94,.976,1.),smoothstep(.18,.96,stain));
 pigment*=1.-.419*joint-.271*ridge;
 pigment+=wear*vec3(.079,.081,.071)*(.39+grit);
 vec3 fill=vec3(.307,.406,.51)+vec3(.78,.87,1.)*sky;
 fill+=vec3(.32,.29,.272)*sat(dot(Nw,vec3(.825,.22,.491)));
 col=pigment*fill*shade;
 col+=vec3(.354,.523,.573)*(.238*rim+.156*pow(spec,21.)+.264*pow(spec,71.))*(.37+.67*volume);
 if(abs(U.x-1.)<.5){
  // Faceted, dark cuticular lenses. The lattice blends down to a single
  // polished reflection once adjacent facets become subpixel.
  vec2 h=vec2(L.x-.42*abs(L.z),L.y+.09*L.x)*389.;
  vec2 cell=vec2(1.,1.73205);
  vec2 a=mod(h,cell)-.5*cell;
  vec2 b=mod(h+.5*cell,cell)-.5*cell;
  vec2 xy=dot(a,a)<dot(b,b)?a:b;
  float detail=1.-smoothstep(.32,1.5,length(fwidth(h)));
  vec3 cornea=normalize(norm+.136*detail*vec3(xy,0.));
  float reflex=sat(dot(reflect(rd,cornea),normalize(vec3(-.14,.74,.62))));
  float lens=detail*(.5-dot(xy,xy)*1.96);
  col=B+vec3(.169,.229,.248)*(.089+.576*lens);
  col+=vec3(.353,.554,.611)*(.47*pow(reflex,13.)+.32*pow(reflex,74.)+.17*rim);
 }else if(abs(U.x-2.)<.5){
  float ring=abs(U.y)*(U.y<0.?24.:47.);
  float filterWidth=1.-smoothstep(.28,1.,fwidth(ring));
  col*=1.-.36*filterWidth*smoothstep(.38,.48,abs(U.y))*smoothstep(.38,.49,abs(fract(ring)-.5));
 }else if(U.x>2.5&&U.x<9.5){
  col*=.49+.51*smoothstep(.0005,.015,L.y);
 }
 col=mix(col,vec3(.002,.071,.101),smoothstep(2.4,9.,d));
 col*=vec3(1.)+vec3(1.35,.82,.28)*mood.y;
`
