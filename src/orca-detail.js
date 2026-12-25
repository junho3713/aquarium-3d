// Lateral landmarks in giants.png. Preserve the existing trunk and
// peduncle while resolving the rounded melon and the step of the chin.
export const orcaSections=[
 [56,325.8,325.8,0],[56.8,319.5,331.5,15],[59.1,314,336.4,29.4],
 [62.1,309.8,340,39],[66,303.5,345,47.5],[71,291.9,352.8,55.2],
 [82,277.5,366.4,66],[106,258.6,380.2,79],[152,237.5,397.4,96.5],
 [210,222.2,413,108],[297,209.3,426.4,120],[395,196,433,128],
 [556,188,435,134],[734,183,432,128],[845,185,427,116],[981,198,423,104],
 [1136,218,405,82],[1260,242,387,66],[1389,265,370,48],[1491,296,355,32],
 [1578,320,346,20],[1630,333,333,0]
]
const {cos,sin,acos,sqrt,PI,exp,abs}=Math
const bell=x=>exp(-x*x)
function ease(a,b,x){
 const u=Math.max(0,Math.min(1,(x-a)/(b-a)))
 return u*u*(3-2*u)
}

// A continuous cut from one cheek around the front of the jaw to the
// other. The rolls are displaced horizontally, preserving the height
// of the pigment boundary and keeping the upper and lower lips joined.
function cheek(section,y,c,s){
 const {x,w}=section
 if(x>325)return [x,y,w*s,0,c,0]
 const front=1-ease(65,157,x)
 const gap=y-section.lip
 const depth=bell(gap/1.94)*section.corner
 const fold=section.corner*(1.28*bell((gap+3.9)/3.45)+1.13*bell((gap-4.7)/3.2))-2.89*depth
 const eyeX=(x-216)/8.3,eyeY=(y-319.8+.055*(x-216))/5.86
 const orbit=eyeX*eyeX+eyeY*eyeY
 const lid=-2.24*exp(-.51*orbit)+1.12*bell((eyeY+1.65)*1.89)*bell(eyeX*.53)
 const melon=2.87*bell((x-137)/59)*bell((y-302)/19)*ease(57,78,x)
 const z=(w*(1+.081*c*front)+melon+lid+fold)*s
 return [x-front*fold,y,z,0,c,depth,x,y]
}

export function orcaBody(add,parts,profile,breadth){
 function section(t){
  const {x,y:top,z:bottom}=profile(t)
  const middle=(top+bottom)/2,h=(bottom-top)/2
  const lip=342.62-5.7*bell((x-161)/45)
  const corner=1-ease(185,211,x)
  const angle=acos(Math.max(-.76,Math.min(.76,(middle-lip)/(h||1))))
  return {x,top,middle,h,lip,corner,angle,w:breadth(t).x}
 }
 // More meridians through the labial crease, easing back into the
 // regular trunk grid. The cap and tail each share one axial normal.
 const stations=[]
 for(const [i,next,count] of [[0,5,38],[5,6,16],[6,8,34],[8,9,48],[9,10,26],[10,11,16],[11,21,126]]){
  for(let j=0;j<count;j++)stations.push(section((i+(next-i)*j/count)/(orcaSections.length-1)))
 }
 stations.push(section(1))
 const n=stations.length-1,m=112
 add(n,m,(u,v)=>{
  const q=stations[Math.round(u*n)]
  if(u===0||u===1)return [q.x,q.middle,0]
  const j=Math.min(v,1-v)*m
  const a=j<21?(q.angle-.32)*j/21:
   j<30?q.angle-.32+.235*(j-21)/9:
   j<42?q.angle-.085+.17*(j-30)/12:
   q.angle+.085+(PI-q.angle-.085)*(j-42)/14
  const phi=j*PI/56+(a-j*PI/56)*ease(65,84,q.x)*(1-ease(230,325,q.x))
  const c=cos(phi)
  return cheek(q,q.middle-q.h*c,c,sin(phi)*(v<.5?1:-1))
 })
 const normal=parts[0].attributes.normal
 for(let j=0;j<=m;j++){
  const i=j*(n+1)
  normal.setXYZ(i,1,0,0)
  normal.setXYZ(i+n,-1,0,0)
 }

 // Evaluate small local surfaces in the very same loft as the head.
 function at(x){
  let lo=0,hi=1
  for(let j=0;j<20;j++){
   const mid=(lo+hi)*.5
   if(profile(mid).x<x)lo=mid
   else hi=mid
  }
  return section((lo+hi)*.5)
 }
 const orbit=Array.from({length:33},(_,i)=>at(216+(i-16)*.82))
 for(const side of [-1,1])add(32,24,(u,v)=>{
  const q=orbit[Math.round(32*u)]
  const dx=(q.x-216)/8.3,dy=(v-.5)*3.32*side
  const y=319.8-.055*(q.x-216)+5.86*dy
  const c=(q.middle-y)/q.h
  const flank=cheek(q,y,c,sqrt(1-c*c))[2]
  const r=Math.hypot(dx,dy*(1+.16*dx*dx))
  const hood=(dy<0?2.21:1.48)*bell((r-1.12)/.234)
  const cornea=3.72*Math.max(0,1-.75*r*r)
  const height=hood+cornea-.64*bell((r-.91)/.111)-2.9*ease(1.2,1.55,r)
  return [q.x,y,side*(flank+height),5,dx,dy]
 },false)

 // A submerged toothed whale has one closed valve. The paired
 // elevations meet along a curved transverse slit on the crown.
 add(26,32,(u,v)=>{
  const a=2*u-1,b=2*v-1,z=23*b
  const x=307+7.5*b*b+13*a,q=at(x)
  const roof=q.middle-q.h*sqrt(1-(z/q.w)**2)
  const arch=1.97*bell(a*1.41)+1.25*bell((a-.26)*4.76)-1.81*bell(a*10)
  const height=arch*bell(b*.79)-2.6*ease(.74,.98,Math.max(abs(a),abs(b)))
  return [x,roof-height,z,6,a,b,x,q.top+5]
 },false)
}

// Insert in the body pigment block. Keep the small upturn at the
// corner of the mouth, where the measured boundary meets the atlas.
export const orcaMuzzle=`
  float lip=y-342.62+5.7*exp(-pow(abs(x-161.)/45.,2.));
  float edge=max(.69,.62*fwidth(lip));
  vec3 muzzle=mix(ink*1.18,ivory,smoothstep(.81-edge,.81+edge,lip));
  muzzle+=vec3(.031,.034,.033)*exp(-abs(lip+4.)*.29);
  muzzle*=1.-.14*exp(-abs(lip-4.)*.18);
  base=mix(base,muzzle,1.-smoothstep(163.,197.,x));
  base=mix(base,ink*1.27,smoothstep(.83,.976,B.y)*(1.-smoothstep(330.,434.,x)));
  base*=1.-.75*B.z;
`

// Insert after the main light pass, before water attenuation. Derive
// the moving sky reflection directly from the cornea's curved surface.
export const orcaFace=`
 if(B.x<.5){
  col*=1.-.68*B.z;
 }else if(B.x>4.5){
  vec3 surface=normalize(N);
  vec3 reflection=reflect(rd,surface);
  float ceiling=smoothstep(.17,.93,reflection.y);
  float highlight=sat(dot(reflection,normalize(vec3(-.39,1.,-.18))));
  vec3 lid=vec3(.062,.079,.096)*(.72+.27*grain+.36*top+.29*facing);
  lid+=vec3(.088,.155,.18)*(.32*ceiling+.54*pow(highlight,18.));
  if(B.x<5.5){
   float radius=length(vec2(B.y,B.z*(1.+.16*B.y*B.y)));
   float iris=length(vec2(.94*B.y,1.08*B.z));
   float pupil=1.-smoothstep(.48,.65,iris);
   float spokes=sin(41.*atan(B.z,B.y+.00001)+4.*grain);
   vec3 lens=mix(vec3(.089,.064,.046)*(.9+.14*spokes),vec3(.005,.012,.019),pupil);
   lens+=vec3(.097,.161,.214)*(.29*ceiling+.96*pow(highlight,75.));
   float fold=1.-smoothstep(.015,.165,abs(radius-.92));
   col=mix(lens,lid,smoothstep(.76,1.,radius))*(1.-.59*fold);
  }else{
   float slit=(1.-smoothstep(.034,.136,abs(B.y)))*(1.-smoothstep(.59,.82,abs(B.z)));
   col=mix(lid,vec3(.008,.015,.023),.91*slit);
  }
 }
`
