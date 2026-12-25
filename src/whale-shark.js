import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Each row describes a full circumference from the mouth to the caudal
// peduncle [x, centre y, height radius, half width]. The first ring is
// shared with the oral lining. The forehead and chin turn over its edges.
const profile=[
 [.499,-.005,.012,.077],[.501,-.004,.015,.08],[.498,-.003,.018,.084],
 [.49,-.002,.023,.09],[.472,0,.029,.095],[.454,.001,.035,.098],
 [.441,.0015,.039,.0995],[.426,.002,.044,.1],[.402,.003,.051,.099],
 [.386,.004,.055,.098],[.367,.004,.059,.097],[.348,.005,.064,.096],
 [.329,.005,.068,.096],[.31,.006,.072,.095],[.294,.006,.075,.094],
 [.261,.007,.08,.092],[.163,.009,.086,.084],[.055,.006,.08,.073],
 [-.082,.002,.063,.052],[-.182,-.004,.046,.038],[-.278,-.006,.027,.021],
 [-.345,-.004,.016,.012],[-.381,.001,.018,.011],[-.432,.015,0,0]
]
const {sin,cos,PI,abs,exp,max,min,sign}=Math,tau=2*PI
const bell=x=>exp(-x*x)
function ease(lo,hi,x){
 const a=min(1,max(0,(x-lo)/(hi-lo)))
 return a*a*(3-2*a)
}

export function buildWhaleShark({grid,paint,material,atlas,line,common,lateral}){
 const parts=[]
 function loft(n,m,tag,point,details){
  const g=grid(n,m,point),N=g.attributes.normal
  // Smooth the meridian, including the single-vertex tips of the fins.
  for(let i=0;i<=n;i++){
   const j=i+m*(n+1)
   const x=N.getX(i)+N.getX(j),y=N.getY(i)+N.getY(j),z=N.getZ(i)+N.getZ(j)
   const h=Math.hypot(x,y,z)||1
   N.setXYZ(i,x/h,y/h,z/h);N.setXYZ(j,x/h,y/h,z/h)
  }
  parts.push(paint(g,details?(x,y,z,i)=>[tag,...details(i%(n+1)/n,Math.floor(i/(n+1))/m)]:[tag,0,0]))
 }
 function section(row,b){
  const [x,y,h,w]=row
  const c=cos(tau*b),s=sin(tau*b)
  const nose=ease(.416,.495,x)
  const flatten=.32*ease(.238,.477,x)
  const z=w*sign(s)*abs(s)**(1-flatten*.46)
  const bend=(z/.088)**2*nose
  return [x-.018*bend+.002*nose*c,y+h*sign(c)*abs(c)**(1-flatten)-.003*bend,z]
 }
 const n=(profile.length-1)*8,m=72
 const stations=Array.from({length:n+1},(_,i)=>line(profile,i/n))
 const gills=new Float32Array((n+1)*(m+1))
 loft(n,m,0,(u,b)=>{
  const i=Math.round(n*u),c=cos(tau*b)
  const [x,y,z]=section(stations[i],b)
  let depth=0
  if(x>.28&&x<.4){
   // Five curved cuts, each with a raised anterior fold. Both the
   // shading and the silhouette follow the displaced skin itself.
   for(let k=0;k<5;k++){
    const q=x-(.383-.019*k+.008*c*c-.003*c)
    const fade=1-ease(.46,.81-.026*k,abs(c+.055))
    const slit=fade*bell(q/.00235)
    depth+=.0027*fade*bell((q-.0037)/.0034)-.0033*slit
    gills[i+Math.round(m*b)*(n+1)]+=slit
   }
  }
  if(x>.407&&abs(z)>.068){
   const dx=(x-.448)/.009,dy=(y-.009)/.006
   depth+=.0037*bell(dx*.61)*bell((dy-1.42)*1.35)-.0022*bell(dx)*bell(dy)
   depth-=.0015*bell((x-.479)/.0049)*bell((y-.008-.31*(x-.479))/.0021)
  }
  // Three lateral ridges taper out before the narrow caudal keel.
  const rise=ease(-.37,-.19,x)*(1-ease(.20,.309,x))
  const ridge=bell((c-.71)/.047)+bell((c-.42)/.05)+bell((c-.071)/.052)
  const keel=bell((x+.337)/.055)*bell(c/.24)
  return [x,y,z*(1+.069*rise*ridge+.29*keel)+sign(z)*depth]
 },(u,b)=>[cos(tau*b),gills[Math.round(u*n)+Math.round(m*b)*(n+1)]])

 // Deep oral cavity. The opening rolls inward, then widens again
 // behind the lips before narrowing to the dark throat.
 loft(26,m,6,(u,b)=>{
  const [x,y,z]=section(profile[0],b)
  const r=1-u**4
  const crease=sin(9*PI*u)*exp(-15*u)
  const pleat=.0012*ease(.09,.31,u)*cos(36*PI*b)
  return [x-.128*u,.001*u+r*(y*(1-.22*crease+.45*sin(u*PI))+pleat),r*z*(1-.049*crease-.11*u)]
 },(u,b)=>[u,cos(tau*b)])

 // A drawn-back lid meets a small convex eye on each side of the head.
 for(const side of [-1,1]){
  function eye(x,y,z){return [.448+x,.009+y,side*(z-.106*x-.097*y)]}
  loft(9,28,7,(u,b)=>{
   const c=cos(tau*b),s=sin(tau*b)
   const r=.0043+.009*u
   const hood=.0035*bell((u-.24)/.25)*(1+.32*s)
   return eye(r*c,r*s*.78+.0007*c,.0987-.005*u*u+hood)
  },(u,b)=>[u,sin(tau*b)])
  loft(10,24,8,(u,b)=>{
   const r=sin(PI*u)
   return eye(.0057*r*cos(tau*b),.0045*r*sin(tau*b),.0988+.0044*cos(PI*u))
  },(u,b)=>[sin(PI*u)*cos(tau*b),sin(PI*u)*sin(tau*b)])
 }

 // Tag 1 is shared with the fin trim and contact solver. Keep the
 // pectoral root socket and maximum span in the original local frame.
 function fin(rows,side=0){
  loft(30,16,1,(u,b)=>{
   const [front,back,reach,r,heel=0]=line(rows,u)
   const c=cos(tau*b),s=sin(tau*b),x=back+(front-back)*(.5+.5*c)
   const camber=r*s*(1+.39*c)
   return side?[x,heel+camber-.028*u*c*(front-back),side*reach]:[x,reach,camber]
  },(u,b)=>[side?sin(tau*b):0,u])
 }
 fin([[.168,.013,.06,.015],[.126,.014,.083,.014],[.097,.011,.113,.012],
  [.046,-.008,.16,.007],[-.011,-.034,.184,.003],[-.036,-.043,.18942,.001],[-.044,-.044,.185,0]])
 fin([[-.16,-.258,.018,.009],[-.206,-.24,.049,.006],[-.253,-.262,.07,.002],[-.268,-.268,.067,0]])
 fin([[-.17,-.248,-.026,.007],[-.206,-.234,-.052,.005],[-.257,-.263,-.072,.001],[-.269,-.269,-.069,0]])
 for(const side of [-1,1]){
  fin([[.305,.129,.054,.013,-.032],[.278,.131,.087,.014,-.042],
   [.23,.134,.117,.013,-.053],[.143,.08,.183,.007,-.074],
   [.066,.039,.214,.003,-.082],[.027,.019,.221,.001,-.081],[.012,.012,.222,0,-.08]],side)
  fin([[-.063,-.147,.024,.009,-.047],[-.112,-.148,.057,.005,-.069],
   [-.158,-.172,.074,.002,-.079],[-.177,-.177,.076,0,-.079]],side)
 }
 fin([[-.343,-.437,-.003,.012],[-.366,-.442,.021,.01],[-.382,-.443,.047,.009],
  [-.423,-.471,.102,.007],[-.481,-.503,.15,.003],[-.509,-.513,.158,.001],[-.516,-.516,.159,0]])
 fin([[-.343,-.435,.002,.011],[-.384,-.436,-.043,.009],[-.432,-.466,-.086,.005],
  [-.47,-.48,-.101,.002],[-.483,-.483,-.104,0]])
 const geo=mergeGeometries(parts)
 geo.userData.species='whaleshark'
 const mat=material(common+spotted,lateral,{},{dermis:{value:atlas}},'uniform sampler2D dermis;')
 return [geo,mat]
}

// Wrap the original spotted skin around the shoulders and curve the
// pale crossbars toward the belly. A small offset breaks exact repeats.
const spotted=`
 float x=L.x,y=L.y,z=abs(L.z);
 float gloss=.95;
 vec3 ivory=vec3(.864,.875,.813)+.096*blotch;
 if(B.x<1.5){
  float angle=acos(clamp(B.y,-1.,1.));
  float radius=.61+.39*smoothstep(-.31,.11,x);
  float flank=.016+radius*(.058*angle+.37*z);
  if(B.x>.5)flank=.13-.61*y-.52*z;
  float bow=.007*sin(28.*flank+5.*x)+.027*(y*y*20.)+.003*blotch;
  vec2 q=vec2((.51-.92*x+bow)*2.78,(flank+.004*blotch)*8.42);
  vec2 tile=.5-abs(fract(q*.5)-.5);
  vec3 mottled=texture(dermis,vec2(.023,.012)+tile*vec2(1.91,.448)).rgb;
  mottled*=vec3(1.04,1.13,1.17)*(.97+.14*blotch);
  if(B.x<.5){
   float seam=-B.y+.18*blotch+.04*sin(42.*x)+.13*smoothstep(.33,.48,x);
   float belly=smoothstep(.16,.52,seam);
   col=mix(mottled,ivory,belly);
   float branchial=B.z;
   col*=1.-.71*branchial;
   col+=vec3(.046,.031,.026)*branchial;
   // The cream lip turns under the flat forehead. Taper pigment and
   // light at the sockets to keep freckles away from the corneas.
   float margin=1.-smoothstep(.017,.132,U.x);
   vec3 lip=mix(ivory,vec3(.146,.19,.215),smoothstep(-.21,.28,B.y));
   col=mix(col,lip,margin*.92);
   col*=1.-.41*exp(-95.*U.x);
   vec2 eye=(L.xy-vec2(.448,.009))*vec2(61.,105.);
   float orbit=exp(-dot(eye,eye));
   col=mix(col,vec3(.09,.114,.131),orbit*smoothstep(.071,.092,z));
   vec2 nose=vec2(x-.479,y-.008-.31*(x-.479))*vec2(181.,425.);
   float hole=length(nose);
   col*=1.-.82*(1.-smoothstep(.42,1.23,hole))+.22*exp(-32.*(hole-1.29)*(hole-1.29));
  }else{
   float under=smoothstep(.11,.83,-B.y)*(1.-smoothstep(.45,.98,B.z));
   col=mix(mottled,ivory*.84,under*.86);
   col*=.92+.07*B.z;
  }
 }else if(B.x<6.5){
  float depth=B.y;
  float bands=.55+.45*cos(2950.*L.z+3.*blotch);
  vec3 tissue=mix(vec3(.208,.132,.128),vec3(.046,.024,.038),smoothstep(.03,.53,depth));
  tissue*=.58+.22*grain+.12*bands+.065*sin(143.*depth);
  col=mix(tissue,mix(ivory*.76,vec3(.113,.137,.14),smoothstep(-.2,.25,B.z)),exp(-39.*depth));
  gloss=.014+.24*exp(-21.*depth);
 }else if(B.x<7.5){
  float hood=exp(-24.*(B.y-.39)*(B.y-.39));
  col=mix(vec3(.039,.052,.066),vec3(.212,.248,.251),hood*(.78+.18*B.z));
  col+=.029*blotch+.023*grain;
  gloss=.35;
 }else{
  float iris=length(vec2(.94*B.y,B.z*1.41));
  float ring=smoothstep(.46,.67,iris)*(1.-smoothstep(.79,.98,iris));
  col=vec3(.009,.016,.023)+vec3(.156,.121,.071)*ring;
  gloss=1.27;
 }
 col*=.89+.21*grain;
 float glint=pow(sat(dot(reflect(rd,norm),sun)),B.x>7.5?53.:23.);
 float rim=pow(1.-abs(dot(rd,norm)),3.);
 col*=vec3(.46,.59,.62)+vec3(.63,.71,.73)*(facing+.27*top)+caustic(P,1.57)*(.27+facing);
 col+=vec3(.37,.67,.78)*(.65*glint+.27*rim)*gloss;
 col=mist(bounceLight(col,norm,rd),rd,d)+rays(rd,d)*.63;
`
