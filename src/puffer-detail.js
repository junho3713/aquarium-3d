import {first,step,floorY} from './course.js'

// Join the two flanks at the lip and caudal peduncle. A nonzero
// terminal radius would leave an opening when viewed head on.
export const pufferSections=[
 [801,534,554,0],[829,506,579,52],[899,458,610,97],[1048,421,653,124],
 [1173,435,630,103],[1306,494,583,48],[1387,509,572,16],[1416,527,551,0]
]
export const pufferCols=49,pufferRows=32

// Sweep rays out from buried bases around each rounded perimeter.
// The fins remain a single draw with the body during inflation.
const webs=[
 [[1371,521,1394,495],[1376,524,1431,472],[1383,528,1475,449],[1388,532,1496,459],
  [1389,535,1513,492],[1390,539,1519,539],[1389,543,1514,588],[1388,548,1497,624],
  [1383,552,1477,636],[1379,556,1440,620],[1372,558,1394,586]],
 [[1206,479,1226,441],[1211,482,1247,410],[1223,484,1278,385],[1234,487,1297,384],
  [1246,491,1317,407],[1257,494,1321,430],[1268,499,1315,454],[1280,503,1303,463],[1283,506,1283,465]],
 [[1201,586,1229,616],[1211,583,1247,645],[1224,581,1275,669],[1237,578,1296,673],
  [1249,574,1310,653],[1263,571,1313,628],[1274,566,1305,609],[1282,562,1282,603]],
 [[1022,519,1036,521],[1024,522,1054,498],[1025,525,1083,479],[1026,529,1098,478],
  [1027,535,1110,498],[1028,541,1114,528],[1029,546,1110,558],[1031,551,1099,580],
  [1033,555,1084,592],[1035,560,1068,590],[1036,564,1045,574]]
]
export function pufferFins(add,spline){
 for(const [index,rows] of webs.entries()){
  const roots=spline(rows.map(([x,y])=>[x,y]))
  const rays=spline(rows.map(([,,x,y])=>[x,y]))
  const paired=index===3
  for(const side of paired?[-1,1]:[1])add(32,10,(u,v)=>{
   const theta=Math.PI*2*v,b=.5-.5*Math.cos(theta)
   const root=roots(u),edge=rays(u)
   const span=1-Math.abs(2*u-1)**3
   const x=root.x+(edge.x-root.x)*b,y=root.y+(edge.y-root.y)*b
   const fold=1.3*b*b*Math.sin(13*Math.PI*u)
   const thickness=Math.sin(theta)*(3.4-1.7*b)*(.2+.8*span)
   if(!paired)return [x,y,thickness+fold,1,0,b*b]
   const z=101+91*b+8*span*b+thickness+fold
   // Sample the soft, ridged membrane all the way to its hinge.
   return [x-13*b,y,side*z,2,side*b,u,1046+(edge.x-1046)*b,y]
  })
 }
}
export function pufferWindow(loc){
 const station=first+3.5*step,height=1.55
 const route=t=>{
  const a=2.52+.237*t+.105*Math.sin(.53*t)
  const arc=station+.777*Math.sin(a)+.055*Math.sin(2.71*a)
  const gap=4.14+.35*Math.cos(a)
  return loc(arc,gap,floorY(station)+height+.117*Math.sin(1.57*a)+.033*Math.cos(t))
 }
 return {station,height,offset:1.66,route}
}

// Measurements in the right-hand half of mola.png. Both the original
// skin and the inflated one keep these UVs as the surface stretches.
export const pufferAtlas={
 size:[1536,1024],eye:[907.5,491.6],iris:[20.8,20.3],mouth:[809.5,550.1],gill:[1012.45,540.5],
 // Local tangent stretches and shear measured across the eye at rest
 // and at full inflation. A fixed UV circle would become a tall oval.
 rest:[.97,.28,1.12],round:[1.26,1.24,2.45]
}
const vec=a=>'vec'+a.length+'('+a.map(x=>x.toFixed(2)).join(',')+')'

// Before lighting. B.r tags 0,1,2,3 identify skin, fixed fin, paired
// fin and spines. Work entirely on the skin, without displacing any
// vertices used by pufferSkin's barycentric attachment points.
export const pufferRelief=`
 vec2 pf=U*${vec(pufferAtlas.size)};
 vec2 pfDx=dFdx(pf),pfDy=dFdy(pf);
 float pfPixel=max(length(pfDx),length(pfDy));
 float pfFocus=1.-smoothstep(2.1,8.,pfPixel);
 vec2 pfDelta=pf-${vec(pufferAtlas.eye)};
 float pfAmount=sat((720.*L.y/max(4.,535.-pf.y)-1.)/1.42);
 vec3 pfFit=mix(${vec(pufferAtlas.rest)},${vec(pufferAtlas.round)},pfAmount);
 vec2 pfEye=vec2(dot(pfFit.xy,pfDelta),pfFit.z*pfDelta.y)/${vec(pufferAtlas.iris)};
 float pfRadius=length(pfEye);
 float pfHeight=0.,pfMouth=0.,pfGill=0.;
 if(B.r<.5){
  // Continue the spotted flank underneath the moving pectoral.
  if(pf.x>1022.&&pf.x<1127.&&pf.y>465.&&pf.y<606.){
   vec2 fin=pf-vec2(1027.,544.);
   float edge=length((pf-vec2(1080.,535.))/vec2(40.,65.));
   float fan=smoothstep(-2.,7.,fin.x)*(1.-smoothstep(1.08,1.17,edge));
   fan*=smoothstep(-5.,4.,fin.y+23.+.81*fin.x)*smoothstep(-4.,6.,28.+.51*fin.x-fin.y);
   vec2 patchUV=(pf+vec2(113.,.5))/${vec(pufferAtlas.size)};
   vec3 spots=textureGrad(pattern,patchUV,pfDx/${vec(pufferAtlas.size)},pfDy/${vec(pufferAtlas.size)}).rgb;
   base=mix(base,spots*.85,fan);
  }
  // Avoid stamping a second dorsal/anal membrane on the body when
  // the inflated skin brings the fin base forward.
  if(pf.x>1200.&&pf.x<1346.){
   float fin=smoothstep(1200.,1237.,pf.x)*(1.-smoothstep(1315.,1346.,pf.x));
   float upper=1.-smoothstep(438.,454.,pf.y-.45*(pf.x-1224.));
   float lower=smoothstep(602.,623.,pf.y+.30*(pf.x-1224.));
   vec2 mirror=vec2(-100.,pf.y>530.?6.:-4.)/${vec(pufferAtlas.size)};
   vec3 flank=textureGrad(pattern,U+mirror,pfDx/${vec(pufferAtlas.size)},pfDy/${vec(pufferAtlas.size)}).rgb;
   base=mix(base,flank*.96,fin*max(upper,lower));
  }
  float spot=smoothstep(.66,.91,valueOf(base))*(1.-smoothstep(564.,607.,pf.y));
  float pore=(ns(pf*.67).b-.5)*(1.-smoothstep(.8,2.8,pfPixel));
  pfHeight=.00015*spot+.00012*pore;
  base*=vec3(.97,.928,.86)*(1.+.104*pore*pfFocus);
  // Restore nearby skin where the stretched photo of the eye would
  // otherwise remain above or below the corrected orbit.
  float raw=length(pfDelta/${vec(pufferAtlas.iris)});
  if(raw<1.54&&pfRadius>1.06){
   float blend=(1.-smoothstep(1.15,1.54,raw))*smoothstep(1.06,1.37,pfRadius);
   vec3 cheek=textureGrad(pattern,U+vec2(.041,0.),pfDx/${vec(pufferAtlas.size)},pfDy/${vec(pufferAtlas.size)}).rgb;
   base=mix(base,cheek*.93,blend);
  }
  if(pfRadius<1.8){
   float socket=exp(-72.*(pfRadius-1.31)*(pfRadius-1.31));
   float orbit=exp(-95.*(pfRadius-1.09)*(pfRadius-1.09));
   float brow=pfEye.y+.12*pfEye.x+1.28;
   float ridge=exp(-24.*brow*brow-1.6*pfEye.x*pfEye.x);
   pfHeight+=.00116*orbit-.00074*socket+.00064*ridge;
   base*=1.+pfFocus*(.088*ridge-.24*socket-.15*orbit);
  }
  if(pf.x<852.){
   vec2 m=pf-${vec(pufferAtlas.mouth)};
   float dy=m.y-.151*m.x;
   float gap=length(vec2(max(0.,m.x)/14.2,dy/3.68));
   float roll=exp(-3.1*(gap-1.66)*(gap-1.66));
   float edge=m.x-25.8+.019*m.y*m.y;
   float fold=exp(-edge*edge*.235-m.y*m.y*.0023);
   pfMouth=1.-smoothstep(.64,1.12,gap);
   pfHeight+=.00141*roll-.00124*pfMouth-.00053*fold;
   base=mix(base,vec3(.716,.555,.435),.19*roll);
   base*=1.-.21*fold;
  }
  if(abs(pf.x-1012.)<27.){
   vec2 g=pf-${vec(pufferAtlas.gill)};
   // The dark slit widens under the cover while the fin root stays anchored.
   float inhale=.5+.5*sin(4.73*t+.39*sin(1.47*t));
   float arch=g.x-.009*g.y*g.y+.064*g.y;
   float hollow=length(vec2(arch/(3.41+.75*inhale),g.y/23.));
   pfGill=1.-smoothstep(.74,1.16,hollow);
   float cover=exp(-.032*(arch+9.)*(arch+9.)-.00133*g.y*g.y);
   pfHeight+=.0011*cover-.00166*pfGill;
   base*=1.-.16*pfGill+.075*cover;
  }
 }
 norm=microNormal(P,norm,pfHeight*pfFocus);
 top=sat(norm.y);facing=sat(dot(norm,sun));
`

// After lighting. Reconstruct the tangent frame from the deformed
// surface, including the mirrored UVs on the far side of the animal.
export const pufferFace=`
 vec3 pfX=dFdx(P),pfY=dFdy(P);
 vec2 pfU=dFdx(pfEye),pfV=dFdy(pfEye);
 if(B.r<.5){
  col=mix(col,vec3(.075,.035,.026),.78*pfMouth);
  col=mix(col,vec3(.019,.018,.024),.73*pfGill);
  if(pfRadius<1.17){
   vec3 du=pfX*pfV.y-pfY*pfU.y;
   vec3 dv=pfY*pfU.x-pfX*pfV.x;
   float hand=sign(pfU.x*pfV.y-pfU.y*pfV.x);
   vec3 tilt=pfEye.x*du/max(length(du),1.e-9)+pfEye.y*dv/max(length(dv),1.e-9);
   vec3 lens=normalize(norm+.53*hand*tilt);
   vec3 reflected=reflect(rd,lens);
   float light=pow(sat(dot(reflected,normalize(vec3(-.45,1.,-.34)))),56.);
   float ceiling=smoothstep(.13,.85,reflected.y);
   float strokes=sin(59.*atan(pfEye.y,pfEye.x+.00001)+.103*pf.x);
   float fiber=strokes*(1.-smoothstep(.4,2.2,pfPixel));
   vec3 iris=mix(min(base,vec3(.46,.335,.176)),vec3(.325,.233,.118),.62);
   iris*=(.84+.16*fiber+.12*top)*(1.-.71*smoothstep(.79,1.,pfRadius));
   vec3 eye=mix(vec3(.006,.012,.019),iris,smoothstep(.526,.614,pfRadius));
   eye+=vec3(.123,.178,.23)*(.29*ceiling+.92*light);
   col=mix(col,eye,(1.-smoothstep(.9,1.11,pfRadius))*(1.-smoothstep(5.,22.,pfPixel)));
  }
 }
`
