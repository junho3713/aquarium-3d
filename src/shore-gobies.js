import {section} from './anatomy.js'
import {body,channel,crease,eyeLight,shade} from './east-sculpt.js'

const {PI,sin,cos,sqrt,max,abs}=Math
const tau=2*PI
// The mud ledge is 0.101 body lengths below the animal's origin. Rest
// the narrow tail and underside of the wrist at this level. Keep a gap
// under the chin and a broad cheek above the gill and pectoral girdle.
const profiles=[
 [
  [-.339,-.074,.008,.004,.009],[-.298,-.073,.021,.017,.022],[-.224,-.071,.029,.023,.027],
  [-.138,-.066,.037,.031,.031],[-.011,-.052,.052,.049,.047],[.115,-.032,.069,.064,.06],
  [.197,-.014,.073,.078,.068],[.266,.008,.078,.089,.079],[.324,.024,.072,.096,.078],
  [.381,.032,.067,.086,.069],[.433,.037,.045,.073,.048],[.468,.034,.031,.05,.028],
  [.485,.032,.017,.026,.016],[.491,.03,.001,.002,.001]
 ],
 [
  [-.328,-.073,.011,.004,.014],[-.292,-.068,.026,.021,.03],[-.218,-.065,.036,.029,.033],
  [-.123,-.055,.046,.045,.044],[.006,-.041,.063,.062,.058],[.112,-.021,.078,.076,.073],
  [.192,-.004,.081,.093,.082],[.259,.015,.081,.102,.088],[.329,.032,.076,.103,.082],
  [.381,.039,.065,.098,.078],[.434,.039,.049,.085,.062],[.465,.037,.033,.064,.039],
  [.485,.035,.017,.033,.019],[.493,.031,.001,.002,.001]
 ]
]

// A sloping supraorbital ridge rises out of the cheek. The iris and
// stacked lid margins follow its curved surface, including the back edge.
function orbit(k,s,blue,c,flank){
 const x=blue?.371:.378,y=blue?.088:.078,z=blue?.038:.034
 const w=blue?.042:.039,h=blue?.062:.058
 const radius=blue?.0203:.0208
 const ridge=(dx,dy)=>z+w*sqrt(max(0,1-(dx/.079)**2-((dy-.11*dx)/h)**2))
 k.surface(18,22,(u,a)=>{
  const dx=.079*cos(PI*u),q=max(.004,sin(PI*u))
  return k.V(x+dx,y+.11*dx+h*q*sin(a),s*(z+w*q*cos(a)))
 },c,5)
 // The upper rim shades the cornea. Boleophthalmus has a small notch
 // in the upper edge of its pupil. Keep the lower iris slightly brighter.
 const rings=[.002,.38,.571,.627,.682,.791,.854,.926,1.033,1.193,1.46,1.69]
 const depth=[.508,.459,.392,.357,.314,.252,.172,.138,.241,.223,.058,-.19]
 const pupil=[.018,.024,.021],iris=blue?[.522,.422,.235]:[.584,.423,.192]
 const colors=[pupil,pupil,pupil,shade(iris,.52),iris,shade(iris,.8),shade(iris,.235),
  shade(c,.42),shade(c,.866),shade(c,1.04),c,c]
 const n=rings.length-1,m=28
 const lens=k.surface(n,m,(u,a)=>{
  const i=Math.round(u*n),r=rings[i],edge=max(0,r-.84)
  const notch=blue&&i<4?.154*max(0,1-abs(cos(a))*2.91)*max(0,sin(a)):0
  // Turn the lens toward the snout. Ease the outer lid back under
  // the curved ridge so that the seam stays buried at the front.
  const dx=.034-.009*edge+radius*(r*cos(a)+.068*sin(a))
  const dy=(blue?.025:.021)+radius*(r*.943*sin(a)-notch-.32*edge)
  const rim=i>=8&&i<=9?.103*max(0,sin(a)):0
  return k.V(x+dx,y+dy,s*(ridge(dx,dy)+radius*(depth[i]+rim)))
 },(_x,_y,_z,i)=>{
  const ring=i%(n+1),a=tau*Math.floor(i/(n+1))/m
  return shade(colors[ring],1-.331*max(0,sin(a))+(ring===4||ring===5?.131*cos(a*12):0))
 },21)
 channel(lens,i=>rings[i%(n+1)])
 // A shallow fold of the moist dermal cup stays on the skull when the
 // projecting orbit retracts. Its root is buried below the cheek.
 const cup=[]
 for(let i=0;i<=12;i++){
  const u=i/12,dx=.034+.041*(2*u-1),dy=.016-.018*sin(PI*u)
  const rim=max(flank(x+dx,y+dy),ridge(dx,dy))
  cup.push([x+dx,y+dy,s*(rim-.002),.0005+.0054*sin(PI*u)])
 }
 const fold=k.sweep(cup,shade(c,1.095),7,8,1)
 channel(fold,()=>-1)
}

// A continuous corrugated sheet, with a concave edge between rays.
// Pectoral rays curve down into the sediment along the outer arc.
function fan(k,base,edge,tag,c,rays,s=0){
 const n=rays*(tag===3?4:2),web=tag===4
 const g=k.grid(n,6,(u,v)=>{
  const [x,y,z=0]=section(base,u),[tx,ty,tz=0]=section(edge,u)
  const rib=cos(tau*u*rays)
  const r=v-(1-rib)*(tag===3?.029:.008)*v**3
  const bow=sin(PI*v)*sin(PI*u)
  const sweep=web?-.011*bow:-.004*bow
  const rise=web?.009*bow+.0019*rib*v:.004*bow
  const curl=web?.005*bow:.009*bow+.0021*v*rib
  return [x+r*(tx-x)+sweep,y+r*(ty-y)+rise,(s||1)*(z+r*(tz-z)+curl)]
 })
 k.add(g,c,tag,(_x,_y,_z,i)=>rays*(i%(n+1))/n)
}

function pectoral(k,s,c,blue){
 // The fleshy base folds back against the flank, narrows at the joint,
 // then turns out again into the much thinner, planted fan.
 const z=blue?.146:.138
 const arm=k.sweep([
  [.241,.003,s*.056,.029,.023],[.227,-.003,s*.087,.032,.037],
  [.188,-.021,s*(z-.032),.029,.034],[.155,-.044,s*(z-.021),.022,.026],
  [.158,-.062,s*(z-.012),.016,.02],[.173,-.075,s*z,.012,.024],
  [.177,-.081,s*(z+.004),.005,.019]
 ],shade(c,1.085),4,14,3)
 channel(arm,()=>-1)
 fan(k,[[.149,-.067,z-.013],[.163,-.076,z],[.187,-.079,z+.011]],
  [[.047,-.089,z+.019],[.071,-.104,z+.045],[.113,-.112,z+.068],
   [.172,-.112,z+.076],[.219,-.109,z+.059],[.238,-.101,z+.028]],
  4,shade(c,1.357),15,s)
}

function sculptGoby(k,blue){
 const c=blue?[.312,.322,.243]:[.446,.406,.302]
 const flank=body(k,profiles[+blue],c,0,3,32)
 const web=shade(c,1.26)
 fan(k,[[-.274,-.051],[-.296,-.07],[-.272,-.084]],
  [[-.431,-.001],[-.474,-.016],[-.503,-.047],[-.49,-.084],[-.45,-.101]],2,web,15)
 fan(k,[[.063,.01],[-.068,-.027],[-.199,-.051],[-.302,-.068]],
  [[.041,.071],[-.086,.044],[-.221,.011],[-.306,-.033]],1,web,18)
 fan(k,[[.219,.052],[.132,.036],[.039,.008]],
  blue?[[.205,.194],[.147,.172],[.103,.133],[.054,.085],[.019,.037]]:
   [[.193,.123],[.156,.131],[.114,.117],[.072,.08],[.046,.039]],3,web,blue?5:10)
 for(const s of [-1,1]){
  orbit(k,s,blue,c,flank)
  pectoral(k,s,c,blue)
  const lip=[[.294,-.009,.11],[.346,-.008,.57],[.417,.012,1],
   [.453,.021,.96],[.477,.027,.88],[.49,.031,.54]]
  crease(k,s,flank,lip,.00236,shade(c,.281))
  crease(k,s,flank,lip.map(([x,y,r])=>[x,y-.005*r,r]),.00416,shade(c,1.197))
  const gill=[[.278,.052,.03],[.238,.017,.92],[.247,-.031,1],[.279,-.05,.1]]
  crease(k,s,flank,gill,.00254,shade(c,.391))
  crease(k,s,flank,gill.map(([x,y,r])=>[x+.006*r,y,r]),.0049,shade(c,1.122))
  k.oval(.448,.054,s*flank(.448,.054),.0053,.0027,.0028,shade(c,.31),7,-.24,10,6)
 }
}

// Local rest coordinates make the speckles travel with the skin. One
// jittered cell per spot, feathered before the lens resolves individual
// flecks. Use the atlas already sampled by eastSkin for the fine scales.
function pigment(blue){
 return `
  bool arm=part==4.&&U.y<0.;
  bool flesh=part==0.||part==5.||arm;
  bool blade=part==1.||part==2.||part==3.||(part==4.&&!arm);
  vec2 plane=vec2(L.x+.281*L.y,L.y-.879*abs(L.z));
  vec2 grid=plane*vec2(26.7,32.6)+vec2(.263,.383)*mottling;
  grid+=vec2(individual*3.143,4.917*L.z);
  vec3 seed=fract(floor(grid).xyx*vec3(.1031,.11369,.13787));
  seed+=dot(seed,seed.yzx+19.19);
  vec3 cell=fract((seed.xxy+seed.yzz)*seed.zyx);
  vec2 chip=fract(grid)-.5-.529*(cell.xy-.5);
  float width=min(.34,.56*length(fwidth(grid)));
  float radius=.066+.118*cell.z;
  float fleck=length(chip*vec2(.91,1.09));
  float spots=(1.-smoothstep(radius-width,radius+width+.039,fleck))
      *(1.-smoothstep(.083,.311,width))*smoothstep(.21,.63,cell.z);
  vec3 pebble=${blue?'mix(vec3(.118,.451,.657),vec3(.463,.921,.899),cell.x)':'vec3(.795,.738,.546)'};
  if(flesh){
   float band=sin(51.*L.x-11.*L.y+1.95*mottling+1.16*individual);
   float bars=smoothstep(.03,.86,band)*(1.-smoothstep(.208,.367,L.x));
   float belly=part==0.?smoothstep(.39,.946,-U.y):0.;
   vec3 hide=${blue?'mix(dermis,vec3(tone)*vec3(.754,.862,.726),.461)':'vec3(1.117,1.011,.813)*tone'};
   col=mix(B,hide,.654)*(.74+.27*mottling+.18*dust-.33*bars);
   col=mix(col,vec3(.764,.707,.551),belly*.761);
   float mask=length((L.xy-${blue?'vec2(.389,.116)':'vec2(.396,.102)'})*vec2(17.,28.));
   float socket=1.-smoothstep(.43,1.277,mask);
   float halo=1.-smoothstep(.028,.077+width,abs(fleck-radius));
   col*=1.-.274*socket-.197*halo*spots;
   col=mix(col,pebble*(.711+.33*dust+.203*edgeLight),spots*(1.-belly)*(1.-socket)*${blue?'.943':'.597'});
   float jaw=1.-smoothstep(.021,.07,L.y+.28*(.414-L.x));
   float cheek=smoothstep(.29,.431,L.x);
   col=mix(col,vec3(.682,.574,.362)*(.61+.36*tone+.19*mottling),.401*jaw*cheek);
   col+=vec3(.134,.152,.137)*smoothstep(.762,.917,shineDir.y)*(.26+.74*tone);
   if(arm)col*=.61+.46*smoothstep(-.082,-.029,L.y);
   wet=.632;
  }else if(blade){
   float line=pow(.5+.5*cos(6.283185*U.y),4.);
   float ray=(line-.347)*(1.-smoothstep(.21,.72,fwidth(U.y)));
   col*=.742+.203*mottling+.127*dust+.351*ray;
   if(part==3.){
    float rim=smoothstep(.081,.137,L.y+.034*mottling);
    col=mix(col,vec3(.076,.146,.161)*(.72+.42*tone),.87*rim);
    col+=vec3(.173,.151,.104)*ray;
    col+=vec3(.046,.087,.108)*smoothstep(.36,.742,tone)*rim;
   }
   if(part==4.)col*=.68+.338*smoothstep(-.109,-.081,L.y);
   col=mix(col,pebble,spots*(part==3.?.86:.574));
   wet=.368;
  }
  ${eyeLight}
  if(part==21.){
   float glass=1.-smoothstep(.49,.907,U.y);
   float sky=smoothstep(.364,.912,shineDir.y);
   col+=vec3(.073,.123,.147)*glass*sky;
   col*=1.-.154*smoothstep(.894,1.19,U.y);
  }
 `
}

const motion=`
 float breath=sin(3.07*age+.48*sin(.69*age));
 float planted=smoothstep(-.084,-.012,p.y);
 p.y+=.0028*planted*breath;
 p.z*=1.+.032*planted*breath*exp(-pow(abs(19.*(p.x-.26)),2.));
 float lift=skipLift[gl_InstanceID];
 if(p.x<.04){
  // Sweep the tail through the turn, then release the bend on takeoff.
  float tail=smoothstep(.0,.549,.04-p.x);
  float bend=tail*(skipCurl[gl_InstanceID]+.044*sin(1.638*age+6.46*p.x));
  mat2 arc=mat2(cos(bend),-sin(bend),sin(bend),cos(bend));
  p.xz=arc*(p.xz-vec2(.04,0.))+vec2(.04,0.);
  norm.xz=arc*norm.xz;
  p.y+=tail*.038*lift;
 }
 if(part==3.){
  // The sail folds down towards the tail about its sloping base.
  float weight=smoothstep(.013,.088,L.y-.246*L.x);
  float fold=weight*skipSail[gl_InstanceID];
  mat2 furl=mat2(cos(fold),sin(fold),-sin(fold),cos(fold));
  vec2 hinge=vec2(.148,.048);
  p.xy=hinge+furl*(p.xy-hinge);
  norm.xy=furl*norm.xy;
  p.z+=.012*weight*sin(1.95*age);
 }
 if(part==4.){
  float fold=smoothstep(.012,.812,lift)*smoothstep(.068,.149,abs(p.z));
  float angle=sign(p.z)*.472*fold;
  mat2 tuck=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
  vec2 pivot=vec2(.223,.07*sign(p.z));
  p.xz=pivot+tuck*(p.xz-pivot);
  norm.xz=tuck*norm.xz;
  p.y+=.024*fold;
 }
 if(part==5.||part==21.||(part==7.&&U.y<0.)){
  // The raised eye retracts while the soft fold rises over its lower rim.
  float phase=mod(age+1.13+.026*sign(p.z),8.17);
  float blink=smoothstep(2.03,2.151,phase)*(1.-smoothstep(2.193,2.394,phase));
  if(part==7.)p.y+=.007*blink;
  else{
   p.y-=.049*blink;
   p.z*=1.-.371*blink;
  }
 }
`

export function shoreGoby(id){
 const blue=id==='mudskipper'
 return {shape:k=>sculptGoby(k,blue),skin:pigment(blue),motion}
}
