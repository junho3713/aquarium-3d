import {BufferAttribute,Vector3} from 'three'
import {section} from './anatomy.js'
import {finishSurface} from './field-detail.js'

const {PI,abs,max,min,sin,cos,sqrt,exp}=Math,tau=2*PI
const mix=(a,b,t)=>a+(b-a)*t
const bell=x=>exp(-x*x)
function ramp(a,b,t){
 const u=min(1,max(0,(t-a)/(b-a)))
 return u*u*(3-2*u)
}

// All positions below refer to the original full-resolution plate. The
// four station measurements are x, crown, belly and half breadth. A short
// interval over the gills gives each cover its own crest and recess.
const species={
 white:{
  origin:[887,242,1730],eye:[147,235,9.65,8.89],nose:[98,263,5.1,8.4],
  rows:[[26,246,254,1],[27,244,257,12],[31,242,260,23],[43,238,265,37],[55,232,272,54],[95,216,291,75],[147,198,309,91],
   [215,177,338,112],[273,162,355,126],[358,143,365,138],[414,131,369,142],
   [438,126,370,143],[461,122,370,143],[482,119,371,143],[506,117,372,143],
   [537,115,373,142],[657,111,375,138],[835,121,369,133],[1090,173,339,92],
   [1272,205,296,48],[1425,218,269,29],[1530,220,270,15],[1574,245,249,1]],
  gills:[245,161,338,423.65,453.6,478.2,495.4,507.7],
  // Root-to-tip foil stations, leading edge, trailing edge, axis y,
  // thickness, and (on paired fins) span and photographic y.
  fins:[
   [[642,940,146,31],[711,867,98,23],[750,848,68,17],[799,839,28,12],[831,839,10,6],[842,842,6,0]],
   [[1223,1342,219,14],[1273,1312,197,8],[1308,1314,183,4],[1317,1317,181,0]],
   [[1230,1332,282,11],[1260,1304,301,7],[1292,1312,309,4],[1309,1309,311,0]],
   [[1406,1584,245,25],[1493,1596,177,21],[1570,1636,125,16],[1653,1678,72,10],[1681,1693,56,7],[1710,1724,43,4],[1738,1738,34,0]],
   [[1406,1584,245,25],[1444,1591,274,22],[1506,1602,321,19],[1572,1626,381,13],[1621,1649,416,7],[1651,1651,429,0]],
   [[486,701,302,32,71,317],[505,668,317,29,131,325],[543,663,348,23,209,353],
    [580,666,382,20,284,382],[619,678,418,15,358,403],[661,695,454,9,426,418],
    [691,702,474,4,463,425],[701,701,479,0,471,426]],
   [[1032,1167,325,18,34,329],[1066,1142,342,13,74,345],[1108,1146,357,9,115,362],[1144,1144,376,0,144,374]]
  ]
 },
 tip:{
  origin:[1085,400,2150],eye:[185,405,20.3,18.7],nose:[94,437,7.7,10.7],
  rows:[[14,408,413,1],[16,405,417,18],[22,400,426,32],[41,389,438,49],[103,365,469,77],[180,341,494,97],
   [281,310,515,119],[398,278,526,135],[430,271,529,137],[470,263,532,140],
   [502,257,534,142],[538,250,536,144],[566,246,537,145],[680,234,540,149],
   [840,227,543,152],[1120,261,513,112],[1430,309,469,68],[1708,359,446,41],
   [1810,368,439,18],[1877,402,410,1]],
  gills:[423,361,482,425,457,488,517,537],
  fins:[
   [[696,1068,264,39],[764,967,202,32],[830,955,128,23],[910,963,60,14],[962,978,22,7],[978,978,15,0]],
   [[1425,1624,354,22],[1494,1572,303,14],[1557,1576,262,6],[1579,1579,252,0]],
   [[1431,1604,449,18],[1490,1552,500,11],[1543,1559,521,6],[1557,1557,526,0]],
   [[1674,1890,410,33],[1782,1935,350,29],[1871,1979,278,21],[1986,2046,197,15],
    [2040,2059,165,10],[2099,2131,137,5],[2144,2144,121,0]],
   [[1674,1890,410,33],[1741,1891,478,27],[1824,1907,556,19],[1909,1944,623,12],[1952,1966,647,6],[1970,1970,652,0]],
   [[510,752,480,34,70,491],[534,720,500,31,133,514],[597,741,547,24,228,584],
    [659,759,596,21,324,622],[715,764,651,14,427,663],[765,785,697,7,510,693],[787,787,713,0,536,703]],
   [[1156,1326,487,20,39,495],[1205,1302,508,15,82,515],[1268,1305,536,9,127,545],[1301,1301,559,0,158,555]]
  ]
 },
 hammer:{
  origin:[883,724,1745],eye:[132,692,12.35,11.75],
  rows:[[34,719,725,1],[89,697,747,41],[133,691,763,53],[206,688,782,62],
   [286,669,800,76],[306,663,805,79],[329,656,808,82],[353,650,810,85],
   [376,645,811,87],[404,639,812,90],[441,631,813,93],[534,620,813,97],
   [741,636,811,83],[900,661,781,57],[1091,670,769,44],[1257,690,740,27],
   [1345,699,730,8],[1358,710,718,1]],
  gills:[735,687,798,317,339,359,380,400],
  fins:[
   [[482,799,666,28],[571,721,584,23],[634,721,524,17],[695,742,466,11],[747,768,440,5],[775,775,435,0]],
   [[1077,1199,693,15],[1112,1165,655,10],[1152,1169,634,5],[1171,1171,630,0]],
   [[1065,1181,761,12],[1112,1145,800,9],[1137,1158,822,5],[1152,1152,827,0]],
   [[1222,1357,727,25],[1307,1441,652,21],[1437,1552,590,15],[1570,1640,539,12],
    [1634,1661,519,8],[1687,1724,493,4],[1754,1754,475,0]],
   [[1222,1357,727,25],[1262,1352,755,20],[1315,1362,794,14],[1352,1378,827,8],[1385,1385,847,0]],
   [[402,559,767,27,46,775],[425,533,785,24,99,793],[469,540,829,19,186,828],
    [511,551,884,14,270,858],[550,570,932,7,351,876],[565,565,949,0,379,879]],
   [[841,1003,764,15,27,771],[902,975,787,12,59,798],[956,989,807,7,108,817],[991,991,826,0,137,827]]
  ]
 }
}

// The tips are solid even where the source is a transparent cut-out.
// A thick leading margin rolls gently towards a flexible trailing edge.
function foils(add,fins){
 const tessellation=[[30,16],[14,10],[14,10],[34,18],[34,18],[32,18],[16,12]]
 for(const [i,rows] of fins.entries()){
  const paired=i>=5,[n,m]=tessellation[i]
  for(const side of paired?[-1,1]:[1]){
   add(n,m,(u,v)=>{
    const [lead,rear,h,r,span,atlasY=h]=section(rows,u)
    const c=cos(tau*v),s=sin(tau*v),chord=.5-.5*c
    const web=sin(PI*u)**2
    const x=mix(lead,rear,chord)+web*(1.5*sin(41*u)+.56*sin(74*u))*chord**3
    const camber=s*r*(1+.425*c+.057*web*sin(5*c))
    const y=paired?h+camber-(rear-lead)*(.058+.061*u)*c:h
    const z=paired?side*(span-.37*camber):camber
    // Only tag 2 is bound to the shoulder in preparePectorals. The
    // forward edge of a short pelvic fin can lie inside that same x range.
    return [x,y,z,i===6?2.25:paired?2:1,side*u,s,x,atlasY]
   })
  }
 }
}

function facialDepth(row,y,spec){
 const [x,top,bottom,width]=row
 const c=1-2*(y-top)/max(.01,bottom-top)
 const [ex,ey,rx,ry]=spec.eye
 const brow=bell((x-ex)/(3.17*rx))*bell((y-ey+1.34*ry+.063*(x-ex))/(.57*ry))
 const hollow=bell((x-ex)/(1.6*rx))*bell((y-ey)/(1.52*ry))
 return sqrt(max(0,1-c*c))*(width+ry*(.38*brow-.38*hollow))
}

// At the centre the cornea sits just proud of the undisturbed temple.
// Follow the overhanging brow, fading its fold into the two corners. A
// deeper bony recess in the giant reconstruction needs a thicker pad.
export function orbitalRelief(i,j,pad=0){
 const r=Math.hypot(i,j)
 const aperture=Math.hypot(i,j+.086*i+.035*i*i)
 const lens=.558-.489*aperture*aperture
 // End the glassy portion on the curved temple itself. A proud ring
 // around the entire lens reads like a separate part from the side.
 const lip=.061+.055*bell((aperture-.791)/.153)
 const hood=.048*bell((j+.785+.072*i)/.22)*bell(i/1.07)
 const skin=(lip+hood)*(1-ramp(.82,1.083,r))
 return mix(lens,skin,ramp(.657,.819,aperture))+pad*bell(r/.813)-.53*ramp(.82,1.34,r)
}

// Keep the sensory slits and lens clear of the cut which moves the
// mandible. The square-to-disc parametrisation has no pole at the pupil.
function face(add,parts,spec,profile){
 function surface(x,y){
  if(spec===species.hammer)return 239.5-.0061*(x-132)**2-.015*(y-692)**2
  let a=0,b=.4
  for(let i=0;i<16;i++){
   const mid=(a+b)*.5
   if(profile(mid).x<x)a=mid
   else b=mid
  }
  return facialDepth(section(spec.rows,(a+b)*.5),y,spec)
 }
 for(const side of [-1,1])for(const nostril of [false,true]){
  const point=nostril?spec.nose:spec.eye
  if(!point)continue
  const [cx,cy,rx,ry]=point
  const n=nostril?14:28
  add(n,n,(u,v)=>{
   const a=2*u-1,b=2*v-1
   const scale=nostril?1:2.31
   const i=scale*a*sqrt(1-.5*b*b),j=scale*b*sqrt(1-.5*a*a)
   const r=Math.hypot(i,j)
   const slope=spec===species.tip?.81:.39
   const x=cx+rx*(nostril?i+slope*j-.27*j*j:i)
   // The transverse skull narrows rapidly above and below the lateral
   // orbit. Turn the outer skirt inward before it reaches the edge.
   const tuck=spec===species.hammer?ramp(.9,2.6,r):0
   const y=cy+ry*(j-.075*i-.047*i*i*j)*(1-.335*tuck)
   let h
   if(nostril){
    h=ry*(.082+.32*bell((i+.29)/.24)+.21*bell((i-.35)/.23)-.65*r**4)
   }else if(spec===species.white||spec===species.tip){
    h=ry*orbitalRelief(i,j)
   }else{
    const lens=.931-.436*r*r
    const lid=.377+.222*bell((r-1.14)/.171)-.112*bell((r-1.49)/.136)
    h=ry*(mix(lens,lid,ramp(.86,1.06,r))-.062*j*ramp(.71,1.13,r)-1.07*ramp(1.37,2.29,r))
   }
   return [x,y,side*(surface(x,y)+h-6.8*tuck*tuck),nostril?3.5:3,i,j]
  })
  parts.at(-1).userData.jaw=1
 }
}

// Offset from centreline, leading edge, trailing edge, height, radius.
// The indentation at the middle opens into two gently swept wings. They
// join the cranium above the flexible lower lip, never across the gape.
const hammerHead=[
 [0,32,212,718,23],[24,18,207,717,23],[54,12,195,715,24],
 [77,20,179,713,23.5],[106,23,171,710,22],[143,32,174,707,22],
 [177,45,180,702,23],[203,62,183,697,24],[218,78,183,694,25],
 [230,94,178,692,24],[236,111,161,691,21],[240,125,142,691,13],[241,133,133,691,0]
]
function cephalofoil(add,parts){
 add(88,40,(u,v)=>{
  const a=abs(2*u-1),c=cos(tau*v),s=sin(tau*v)
  const [span,front,back,y,r]=section(hammerHead,a)
  const x=mix(front,back,.5-.5*c)
  const pad=bell((span-184)/26)
  const naris=pad*bell((s-.33)/.19)*ramp(.55,.88,c)
  const height=y+s*r*(1+.204*c)-1.93*naris+.038*c*(back-front)
  return [x,height,Math.sign(u-.5)*(span-2.9*naris),4,span/241,s,258-27*c,717+31*s]
 })
 parts.at(-1).userData.jaw=1
}

function buildBody(add,parts,name,sharkBody){
 const spec=species[name],hammer=name==='hammer',white=name==='white'
 const profile=u=>{
  const [x,y,z]=section(spec.rows,u)
  return new Vector3(x,y,z)
 }
 function surface(u,a){
  const row=section(spec.rows,u),[x,top,bottom,width]=row
  const c=cos(tau*a),y=mix(top,bottom,.5-.5*c)
  return [x,y,width*sin(tau*a),0,0,-c,x,y,row]
 }
 const [axis,start,end,...station]=spec.gills
 const refine=(n,m,fn)=>add(n,m,(u,v)=>{
  const p=fn(u,v)
  if(p[3]!==0)return p
  const [x,y,z,,,,,,row]=p,side=Math.sign(z)
  if(!hammer&&x<sampleEnd){
   // Remove the pinch in the temple caused by the sharp change in chin
   // radius at the lip. The actual cut and both dental arcs stay fixed.
   const hood=(1-ramp(sampleEnd-48,sampleEnd,x))*(1-ramp(maskY,maskY+15,y))
   p[2]=mix(z,side*facialDepth(row,y,spec),hood)
  }
  if(x>station[0]-45&&x<station[4]+43){
   const dy=y-axis
   const aperture=ramp(start,start+23,y)*(1-ramp(end-28,end,y))
   let cover=0,cut=0
   for(let i=0;i<5;i++){
    const sweep=white?[.012,-.060,-.160,-.178,-.192][i]:hammer?-.197:-.155
    const bow=white?[.00025,.00051,.00013,.00047,.00054][i]:hammer?.0018:.00145
    const q=x-station[i]-dy*(sweep+dy*bow)
    cover+=3.94*bell((q+5)/5.75)-4.73*bell(q/3.29)
    cut+=bell(q/3.1)
   }
   p[2]+=side*aperture*cover
   // B.y is positive on the lip. Elsewhere the negative part measures
   // the recess below each gill cover, independent of belly pigment.
   p[4]-=aperture*cut
  }
  const [root]=spec.fins[5],width=row[3]
  const joint=bell((x-root[0]-44)/89)*bell((y-root[2])/41)
  const rear=x-(hammer?1240:white?1441:1710)
  const keel=bell(rear/107)*bell((y-(hammer?725:white?244:404))/6.45)
  p[2]+=side*abs(z)/max(.01,width)*(6.4*joint+4.21*keel)*ramp(304,370,x)
  return p
 })
 const sampleEnd=white?230:284,maskY=white?271:451
 const jaw=sharkBody(refine,parts,profile,surface,...spec.origin,name,172,36)
 // Carry a little more soft tissue on the exposed part of the lip.
 // This moves with the jaw, leaving its hinge and the teeth unmodified.
 for(const part of parts){
  const {position:p,tint:b}=part.attributes
  if(b.getX(0)!==7)continue
  for(let i=0;i<p.count;i++){
   const u=b.getY(i),curve=b.getZ(i)
   const roll=(white?1:.8)*(1-.67*u*u)*curve*(1+.157*sin(u*39))
   p.setY(i,p.getY(i)-roll/spec.origin[2])
  }
  part.computeVertexNormals()
 }
 if(hammer)cephalofoil(add,parts)
 face(add,parts,spec,profile)
 foils(add,spec.fins)
 return jaw
}

function animal(name,map,{grid,material,sharkBody,rigShark,jawMotion,jawUniforms,palateShade}){
 const [ox,oy,length]=species[name].origin
 const grids=[],parts=[]
 function add(n,m,sample){
  const coords=[],tags=[]
  const g=grid(n,m,(u,v)=>{
   const [x,y,z,id=0,h=0,k=0,s=x,t=y]=sample(u,v)
   coords.push(s/map.w,t/map.h)
   tags.push(id,h,k)
   return [(ox-x)/length,(oy-y)/length,z/length]
  })
  g.setAttribute('uv',new BufferAttribute(new Float32Array(coords),2))
  g.setAttribute('tint',new BufferAttribute(new Float32Array(tags),3))
  grids.push([n,m])
  parts.push(g)
 }
 const jaw=buildBody(add,parts,name,sharkBody)
 const geometry=finishSurface(rigShark(parts,jaw),grids)
 const mat=material(coat(name==='tip')+palateShade,stroke(jawMotion,name),{},
  {pattern:{value:map.tex}},'uniform sampler2D pattern;')
 return [geometry,jawUniforms(mat)]
}

export function livingSharks(options){
 return {
  whiteShark:animal('white',options.twins,options),
  hammer:animal('hammer',options.twins,options),
  blacktip:animal('tip',options.tip,options)
 }
}


// Keep the exact phase used by the contact predictor in mouthAt. Apply
// skeletal jaw normals before the swimming slope, without cancelling
// the CoursePose rotation of a banking pectoral.
function stroke(jawMotion,name){
 const head=`
 vec3 trimmed=norm;
 ${jawMotion}
 if(B.x>1.5&&B.x<2.5)norm=trimmed;
 `
 // The white shark's whole swimming wave is already in the spine.
 if(name==='white')return head
 return head+`
 float len=length(modelMatrix[0].xyz);
 float phase=t*2.42*(.92+.12*sin(44.*len))+len*188.+.37*sin(t*.99+len*22.);
 float u=.5-L.x;
 float arg=phase-u*5.5+attack.z;
 float amp=.104*(1.+attack.y*.63);
 #ifdef COURSE_POSE
  arg+=swimMotion.x;
  amp*=swimMotion.y;
 #endif
 float w=pow(max(0.,u-.125),2.)+.035;
 p.z+=sin(arg)*amp*w;
 norm.x+=norm.z*amp*(2.*max(0.,u-.125)*sin(arg)-5.5*w*cos(arg));
 `
}

// B.yz is in the local plane of the orbit (positive y points down the
// photograph). The shadow from the upper margin stays on the eye while
// the soft reflected strip moves with the viewing direction.
export const lamnidEye=`
 vec2 axis=B.yz;
 float lidY=.948*(axis.y+.04*axis.x);
 float eyelid=length(vec2(axis.x,lidY));
 float aa=clamp(.41*fwidth(eyelid),.018,.172);
 float aperture=1.-smoothstep(.769-aa,.769+aa,eyelid);
 // A continuous dark lens with a faint blue-black iris. Keep the
 // internal contrast much lower than the edge of the cornea.
 vec2 optic=vec2(axis.x+.054,lidY-.017);
 float iris=smoothstep(.41,.66,length(optic));
 vec3 lens=vec3(.006,.012,.017)+iris*vec3(.016,.022,.026)*(.73+.43*grain);
 vec3 surface=reflect(rd,dome);
 float grazing=pow(sat(1.+dot(rd,dome)),3.);
 float arcY=lidY+.377-.626*optic.x*optic.x+.05*surface.y;
 float skyArc=exp(-arcY*arcY*62.-5.8*optic.x*optic.x);
 // The overhead strip breaks into a small, off-centre glint under
 // the brow. The reflection slides across the eye as the shark turns.
 vec2 glint=(optic-vec2(.115-.154*surface.x,-.318+.097*surface.y))*vec2(6.3,8.7);
 float spot=exp(-dot(glint,glint))*(.321+.16*sat(surface.y));
 float strip=.137*skyArc+.049*pow(sat(surface.y),4.)+.042*grazing;
 lens+=vec3(.64,.792,.873)*(strip+spot);
 float margin=exp(-abs(eyelid-.865)*14.)*(1.-smoothstep(.32,.78,abs(axis.x)));
 vec3 skin=col*(.69+.31*smoothstep(.755,.978,eyelid));
 skin+=vec3(.052,.062,.072)*margin*smoothstep(-.69,.495,lidY);
 col=mix(skin,lens,aperture);
`

// Match the vertical pupil and broken olive iris in the reef shark
// plate. A single shadow follows the upper lid across both materials.
const reefEye=`
 vec2 axis=B.yz;
 float y=axis.y+.068*axis.x;
 float r=length(vec2(axis.x,(1.03-.109*y)*y));
 float aa=clamp(.43*fwidth(r),.021,.155);
 float edge=smoothstep(.83-aa,.83+aa,r);
 vec2 q=vec2(axis.x+.026,y-.018);
 float pupil=length(q*vec2(1.74+.42*smoothstep(-.29,.25,-y),1.));
 float amber=smoothstep(.474-aa,.49+aa,pupil)*(1.-smoothstep(.651,.843,r));
 vec2 fibre=q/max(.07,length(q));
 float streak=sin(34.*fibre.x+22.*fibre.y+grain*4.)*sin(17.*fibre.y-29.*fibre.x+fine);
 float shade=smoothstep(-.67,.15,y);
 vec3 iris=mix(vec3(.119,.103,.081),vec3(.319,.29,.183),shade);
 iris*=.71+.4*grain+.095*streak;
 vec3 lens=vec3(.009,.014,.017)+iris*amber;
 vec3 surface=reflect(rd,dome);
 float arc=y+.36-.48*q.x*q.x+.063*surface.y;
 vec2 point=(q-vec2(.144-.19*surface.x,-.28+.095*surface.y))*vec2(6.1,8.4);
 float sheen=.127*exp(-51.*arc*arc-4.5*q.x*q.x)+.041*pow(sat(surface.y),4.);
 lens+=vec3(.65,.79,.91)*(sheen+.32*exp(-dot(point,point)));
 float lid=exp(-abs(r-.921)*13.);
 vec3 skin=col*(.69+.31*smoothstep(.78,1.14,r));
 skin+=vec3(.082,.078,.067)*lid*shade;
 col=mix(lens,skin,edge);
`

// Keep one shader for both animals on the twin plate. Reproject only the
// occluded shoulders and the extension of the hammerhead. Transparent
// pixels in the photograph never trim the silhouette of a solid blade.
function coat(tip){
 return `
 const bool blacktip=${tip?'true':'false'};
 vec2 size=blacktip?vec2(2172.,724.):vec2(1774.,887.);
 vec2 pixel=U*size;
 bool hammer=!blacktip&&pixel.y>433.;
 float x=pixel.x,y=pixel.y;
 float station=.5-L.x;
 vec2 q=L.xy+vec2(.246,.593)*L.z;
 float fine=n(q*962.);
 float grain=fb(q*129.);
 float clouds=n(q*43.);
 float height=.0019*(fine-.5)+.0026*(grain-.5);
 float occlusion=1.;
 float wet=.098;
 float pale=0.;
 float edge=0.;
 float lensDist=length(B.yz);
 float dotScale=length(fwidth(L))*432.;
 vec4 plate=texture(pattern,U);
 vec2 tex=blacktip?vec2(.345,.469):hammer?vec2(.328,.814):vec2(.42,.227);
 vec3 relief=texture(pattern,tex+vec2(.045*sin(9.*q.x),.024*sin(17.*q.y))).rgb;
 vec3 base=mix(relief,plate.rgb,smoothstep(.44,.97,plate.a));
 vec3 ivory=vec3(.879,.862,.824)*(.923+.113*grain+.032*fine);
 if(B.x<.5||B.x>2.66&&B.x<4.5){
  float joint=blacktip?.226:hammer?.219:.274;
  float shoulder=smoothstep(joint-.017,joint+.014,station)*(1.-smoothstep(.4,.446,station));
  float thigh=smoothstep(.552,.607,station)*(1.-smoothstep(.708,.79,station));
  float belly=B.z;
  bool wing=B.x>3.83;
  bool lens=B.x>2.86&&B.x<3.23;
  bool nose=B.x>3.23&&B.x<3.83;
  if(nose)belly=.58;
  if(lens)belly=-.21;
  float lip=B.x<.5?max(0.,B.y):0.;
  // On the small reef shark only the centre of the closed fold is dark.
  if(blacktip)lip*=.79*lip;
  float cover=mix(.68,.304,shoulder);
  cover=mix(cover,.46,thigh);
  pale=smoothstep(cover-.139,cover+.028,belly+.102*(clouds-.5)+.051*(grain-.5));
  pale*=1.-smoothstep(.753,.855,station);
  // Preserve real colour breaks on the sides, clean away the duplicate
  // flipper on the photograph, and continue the white field underneath.
  float pad=smoothstep(.21,.68,belly)*shoulder;
  float chin=smoothstep(.355,.416,L.x)*smoothstep(.34,.94,belly);
  // The side photograph runs out of pixels at the underside of the
  // snout. Carry the warm underside around it before shading the seam.
  if(blacktip&&B.x<.5){
   float turn=smoothstep(.396,.465,L.x)*smoothstep(.28,.8,belly);
   base=mix(base,ivory,.95*turn);
  }
  base=mix(base,relief,.64*pad);
  pale=max(pale,chin*(1.-lip));
  base=mix(base,ivory,.93*pale);
  if(hammer){
   // Only the lateral caps carry eyes. Remove the baked eye on the
   // middle of the cranium, where the two wings intersect the trunk.
   float head=wing?1.:1.-smoothstep(153.,271.,x);
   float grey=smoothstep(.136,.53,belly+.147*(grain-.5));
   vec3 warm=mix(vec3(.315,.294,.256),relief,.49);
   vec3 tone=mix(warm,ivory*.927,grey)*(.861+.216*grain+.043*fine);
   if(wing){
    float flap=1.-smoothstep(.028,.157,abs(B.y-.761));
    float slit=abs(B.z-.297+.32*(B.y-.76));
    float lipLine=flap*exp(-35.*slit)*smoothstep(.429,.466,L.x);
    tone*=1.-.62*lipLine;
    height-=.003*lipLine;
   }
   base=mix(base,tone,head);
  }
  float underarm=abs(belly-.379)+.26*abs(station-joint);
  float fold=exp(-8.1*underarm)*shoulder;
  occlusion*=1.-.198*fold;
  float gill=B.x<.5?clamp(-B.y,0.,1.):0.;
  base*=1.-.58*gill;
  height-=.00224*gill;
  if(B.x<.5){
   float rim=1.-smoothstep(.09,.87,abs(B.y-.425)*2.2);
   vec3 flesh=mix(vec3(.398,.349,.302),vec3(.175,.14,.132),lip);
   base=mix(base,flesh,smoothstep(.05,.98,lip));
   height+=.0018*rim-.0024*lip;
   occlusion*=1.-.57*lip;
  }
  if(nose){
   float slot=abs(B.y-(blacktip?.053*sin(5.*B.z):.204*sin(4.86*B.z+.33)));
   float aperture=(1.-smoothstep(.08,.38,slot))*(1.-smoothstep(.53,.815,abs(B.z)));
   float flap=smoothstep(.043,.267,abs(B.z+.052));
   aperture*=blacktip?.28+.47*flap:.43+.52*flap;
   base=mix(base,vec3(.036,.042,.039),aperture);
   height-=.0028*aperture;
  }
  vec2 pores=(L.xy+vec2(.34,.29)*L.z)*(blacktip?347.:324.);
  if(blacktip)pores.y=347.*(L.y*.76+abs(L.z)*.84);
  float dotR=length(fract(pores+.41*grain)-.5);
  float mask=smoothstep(.414,.487,L.x)*(1.-smoothstep(.085,.51,dotScale));
  float pit=mask*(1.-smoothstep(.06,.204,dotR));
  height-=.00077*pit;
  base*=1.-(blacktip?.19:.33)*pit;
  if(blacktip&&(lens||B.x<.5&&x<224.)){
   // Borrow cheek colour just behind the eye at the same height.
   // Replace the painted outline on the head as well as on the lid.
   vec2 off=(pixel-vec2(185.,405.))/vec2(20.3,18.7);
   float orbit=length(off);
   vec3 skin=texture(pattern,vec2((243.+off.x*7.)/2172.,U.y)).rgb;
   base=mix(skin,base,smoothstep(1.04,1.56,orbit));
  }
  if(!hammer&&!blacktip&&B.x<.5&&x<179.){
   // Remove the baked eye on the cheek as well as the corneal patch.
   // Otherwise the old outline encircles the new, lower lens.
   float orbit=length((pixel-vec2(147.,235.))/vec2(9.65,8.89));
   base=mix(.89*relief,base,smoothstep(.997,1.49,orbit));
  }
  if(lens){
   float eyelid=smoothstep(1.07,1.89,lensDist);
   // Erase the original iris below the smaller opening with adjacent
   // skin. Never sample the second animal on the shared plate.
   if(!blacktip&&!hammer)base=mix(.89*relief,base,smoothstep(.973,1.431,lensDist));
   else if(hammer)base=mix(vec3(.11,.089,.069),base,eyelid);
   height*=eyelid;
  }
 }else if(B.x<2.5){
  float reach=abs(B.y);
  float ray=sin(166.*q.x+56.*q.y+4.*grain);
  edge=1.-smoothstep(.056,.39,abs(B.z));
  float distal=smoothstep(.55,.966,reach);
  float tilt=.886+.125*grain+.027*ray;
  // The untextured half of a foil always comes from the same flank.
  // A crease on the root and fibres at the trailing edge give the
  // membrane tension without reflecting a strip of polished metal.
  base=mix(base,relief,.127+.22*edge)*tilt;
  if(B.x>1.5){
   pale=smoothstep(-.134,.411,B.z)*(1.-.76*distal);
   base=mix(base,ivory,.89*pale);
   occlusion=.74+.26*smoothstep(.13,.53,reach);
  }
  if(blacktip){
   float mark=smoothstep(.736,.86,reach+.068*(clouds-.5));
   float white=exp(-abs(reach-.683+.037*(grain-.5))*16.);
   base=mix(base,ivory,.44*white);
   base=mix(base,vec3(.074,.076,.078)*(.79+.49*grain),.92*mark);
  }
  base*=1.-.168*edge-.094*distal;
  height+=.00191*ray*distal*(1.-edge);
  wet=.053;
 }
 float fade=1.-smoothstep(.65,3.9,dotScale);
 float pigment=dot(base,vec3(.27,.59,.14));
 norm=microNormal(P,norm,(height+.0016*(pigment-.4))*fade);
 top=sat(norm.y);
 facing=sat(dot(norm,sun));
 float rim=pow(sat(1.+dot(rd,norm)),3.);
 vec3 sky=reflect(rd,norm);
 float shine=pow(sat(dot(sky,normalize(vec3(-.39,1.,-.21)))),23.);
 float sparkle=caustic(P,1.58);
 float illum=.568+.296*top+.418*facing+(.121+.818*top)*sparkle;
 illum+=.135*pale*(1.-top);
 col=base*vec3(.869,.974,1.043)*illum*occlusion*(.915+.142*grain+.035*fine);
 col+=vec3(.475,.741,.894)*wet*(1.18*rim+shine+.73*top*top)*(.34+.66*top);
 col+=vec3(.038,.061,.081)*sat(-norm.y);
 if(B.x>2.86&&B.x<3.23){
  // The reflection belongs to the smooth cornea, not the noisy skin.
  // One continuous aperture over both flanks with no opaque black disk.
  vec3 dome=normalize(N);
  if(dot(dome,rd)>0.)dome=-dome;
  if(blacktip){
   ${reefEye}
  }else if(!hammer){
   ${lamnidEye}
  }else{
   vec3 halfRay=(sun-rd)/max(.001,length(sun-rd));
   vec3 waterline=reflect(rd,dome);
   float glint=pow(sat(dot(dome,halfRay)),104.);
   float window=pow(sat(waterline.y),5.);
   float arc=exp(-41.*(waterline.y-.471)*(waterline.y-.471));
   vec3 cornea=vec3(.487,.727,.881)*(.737*glint+.183*window+.073*arc+.073*rim);
   float r=lensDist;
   float pupil=smoothstep(.46,.583,r);
   float iris=pupil*(1.-smoothstep(.77,.94,r));
   float fibre=.81+.169*grain+.115*sin(51.*B.z+2.*grain)*sin(58.*B.y);
   vec3 pigmentEye=vec3(.166,.135,.096);
   vec3 lens=vec3(.007,.013,.018)+pigmentEye*fibre*iris*(.74+.53*sat(dot(dome,sun)));
   float ring=exp(-abs(r-1.19)*7.);
   vec3 lid=mix(vec3(.036,.035,.033),vec3(.165,.142,.122),ring);
   lid*=.61+.44*sat(dot(dome,sun))+.149*grain;
   col=mix(lid,col,smoothstep(1.261,1.75,r));
   col=mix(lens+cornea,col,smoothstep(.857,.971,r));
  }
  norm=dome;
 }
 vec3 att=exp(-vec3(.088,.057,.041)*max(.0,d-3.));
 col=mix(water(rd),bounceLight(col,norm,rd),att)+rays(rd,d)*.62;
 `
}
