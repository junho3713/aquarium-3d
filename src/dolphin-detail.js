import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {dolphinFlex,dolphinJointCount} from './dolphins.js'
import {finishSurface} from './field-detail.js'

const {PI,cos,sin,min,max,exp,abs,sqrt}=Math
const bell=x=>exp(-x*x)
function rise(lo,hi,x){
 const u=min(1,max(0,(x-lo)/(hi-lo)))
 return u*u*(3-2*u)
}

// Stations run from the tip of the lower jaw to the caudal keel. Loft the
// roof and floor independently so the rising melon never pulls up the chin.
// [x, dorsal contour, ventral contour, half breadth]
const profile=[
 [.5,-.034,-.034,0],[.4995,-.0305,-.0376,.0057],[.498,-.026,-.041,.0106],
 [.495,-.021,-.044,.015],[.49,-.0178,-.046,.0185],[.481,-.016,-.047,.0211],
 [.467,-.0149,-.0484,.0233],[.451,-.0136,-.0496,.0257],
 [.438,-.0118,-.0504,.0285],[.429,-.0101,-.051,.0313],
 [.423,-.0078,-.0515,.0338],[.419,-.0038,-.0519,.0358],
 [.416,.004,-.0523,.0376],[.412,.015,-.0529,.04],[.405,.028,-.0536,.0441],
 [.394,.0421,-.0549,.0506],[.381,.0533,-.0562,.0566],
 [.365,.0628,-.0574,.0624],[.348,.0696,-.0593,.0666],
 [.334,.0735,-.061,.0695],[.322,.0758,-.0624,.0714],
 [.312,.0772,-.0636,.0727],[.304,.0781,-.0646,.0736],
 [.296,.0789,-.0657,.0745],[.286,.0799,-.067,.0756],
 [.271,.0813,-.0694,.0775],[.249,.0831,-.0732,.0797],
 [.215,.0856,-.0793,.0822],[.165,.0878,-.0852,.0847],
 [.107,.0884,-.0877,.085],[.041,.088,-.0845,.0812],
 [-.025,.0844,-.078,.0746],[-.089,.0774,-.0692,.0652],
 [-.149,.067,-.0617,.0536],[-.207,.055,-.0558,.0419],
 [-.26,.043,-.0511,.0313],[-.307,.032,-.046,.0225],
 [-.347,.021,-.039,.0167],[-.374,.012,-.032,.0142],
 [-.397,.006,-.026,.015],[-.413,.0006,-.020,.016],
 [-.425,-.006,-.014,.008],[-.428,-.01,-.01,0]
]
const lip=x=>-.031+.012*bell((x-.354)/.044)-.0027*bell((x-.424)/.037)+.0012*bell((x-.487)/.021)
const valve=z=>.299+.0046*(z/.013)**2
function crown(x,z){
 const k=(x-valve(z))/.0034
 return bell((z/.014)**2)*(.00115*bell((k+1.32)/1.25)-.00215*bell(k))
}

function breadth(x,y,w,c){
 const edge=y-lip(x),jaw=rise(.339,.363,x)
 // Roll both lip margins in toward their common groove. Behind the
 // corner the masseter swells under a shallow infraorbital depression.
 const fold=jaw*(.00092*bell((edge-.0034)/.0031)+.00123*bell((edge+.0047)/.004)
   -.00265*bell(edge/.00194))
 const socket=bell((x-.326)/.015)*bell((y+.007)/.009)
 const brow=bell((x-.324)/.026)*bell((y-.0028)/.008)
 const cheek=bell((x-.35)/.037)*bell((y+.032)/.013)
 const shoulder=bell((x-.213)/.045)*bell((y+.034)/.022)
 const keel=bell((x+.298)/.096)*bell(c/.34)
 const root=bell((x+.389)/.041)*bell(c/.37)
 return sqrt(max(0,1-c*c))*w*(1+.17*jaw*c*c+.06*brow-.053*socket+.057*cheek+
   .046*shoulder-.092*keel+.22*root+fold/max(.01,w))
}

function contour([x,top,bottom,w],a){
 const mid=(top+bottom)*.5,h=(top-bottom)*.5
 const f=cos(a),s=sin(a),offset=(lip(x)-mid)/max(.001,h)
 // Pull stations toward the lip without changing the cross section.
 const focus=rise(.328,.364,x)*(1-rise(.496,.5,x))
 const c=f+focus*(max(-.46,min(.44,offset))-.55*f)*(1-f*f)
 const y=mid+h*c,edge=y-lip(x)
 const z=Math.sign(s)*breadth(x,y,w,c)
 const nose=rise(.463,.499,x)
 const overhang=.0039*rise(-.003,.001,edge)+.002*bell(edge/.00146)*rise(-.003,-.001,edge)
 return [x-nose*overhang,y+(y>.051?crown(x,z):0),z,c,edge]
}

export function buildDolphin({grid,paint,material,line}){
 const parts=[],grids=[]
 // Keep UV parametric. The other two tint channels carry anatomical
 // coordinates so pigment stays locked to the skin under joint motion.
 function loft(n,m,tag,point){
  const detail=new Float32Array((n+1)*(m+1)*2)
  const g=grid(n,m,(u,v)=>{
   const [x,y,z,a=0,b=0]=point(u,2*PI*v)
   const i=Math.round(n*u)+Math.round(m*v)*(n+1)
   detail[2*i]=a;detail[2*i+1]=b
   return [x,y,z]
  })
  const normal=g.attributes.normal
  // The diagonal of a collapsed pole can leave the seam corner unused.
  for(let j=0;j<=m;j++)for(const i of [0,n]){
   const k=i+j*(n+1)
   if(!normal.getX(k)&&!normal.getY(k)&&!normal.getZ(k))normal.copyAt(k,normal,k+(i?-1:1))
  }
  parts.push(paint(g,(_,y,z,i)=>[tag,detail[2*i],detail[2*i+1]]))
  grids.push([n,m])
 }
 const n=4*(profile.length-1)
 const stations=Array.from({length:n+1},(_,i)=>line(profile,i/n))
 loft(n,60,0,(u,a)=>contour(stations[Math.round(n*u)],a))

 // Sample the same skull contour for the lids and the blowhole. The
 // inset eye beds and flared valve are continuous with the underlying skin.
 function skull(x){
  let lo=0,hi=n
  while(hi-lo>1){
   const i=(lo+hi)>>1
   if(stations[i][0]>x)lo=i
   else hi=i
  }
  const a=stations[lo],b=stations[hi],u=(x-a[0])/(b[0]-a[0])
  return a.map((p,i)=>p+u*(b[i]-p))
 }
 for(const side of [-1,1]){
  function eye(r,a,d){
   const q=r*cos(a),s=r*sin(a)
   const x=.326+.00875*q,y=-.007+.0014*q+.00432*s*(1-.28*cos(a)**2)
   const [,top,bottom,w]=skull(x)
   const z=breadth(x,y,w,(2*y-top-bottom)/(top-bottom))
   return [x,y,side*(z+d),q,s]
  }
  loft(8,32,6,(u,a)=>{
   const r=u*1.19
   return eye(r,a,.00313-.00257*r*r)
  })
  loft(13,32,9,(u,a)=>{
   const h=.00174*bell((u-.11)/.094)*(1+.31*sin(a))+.00094*bell((u-.25)/.23)
   const [x,y,z]=eye(.875+1.39*u,a,h-.0018*rise(.36,.86,u))
   return [x,y,z,u,sin(a)]
  })
 }
 loft(28,8,2,(u,a)=>{
  const z=.013*(2*u-1),r=.00136*sin(PI*u)
  const x=valve(z)+r*cos(a),[,top,bottom,w]=skull(x)
  const y=top-.5*(top-bottom)*(1-sqrt(1-(z/w)**2))
  return [x,y+crown(x,z)+.56*r*sin(a)-.001*bell((abs(z)-.013)/.002),z]
 })

 // Foils have rounded leading edges, thin trailing margins and a small
 // angle of incidence that changes from the insertion to the tip.
 function foil(tag,rows,side=0){
  const count=4*(rows.length-1)
  const sections=Array.from({length:count+1},(_,i)=>line(rows,i/count))
  loft(count,18,tag,(u,a)=>{
   const [front,back,reach,h,y=0,twist=0]=sections[Math.round(count*u)]
   const c=cos(a),s=sin(a)
   const nick=side?0:.0036*bell((u-.54)/.023)+.0017*bell((u-.61)/.03)
   const x=front+(back-front+nick)*(.5-.5*c)
   const camber=h*s*(1+.42*c)
   return side?[x,y+camber+twist*c,reach*side,s,u]:[x,reach,camber,s,u]
  })
 }
 foil(1,[[.125,-.123,.056,.021],[.09,-.109,.081,.0165],
  [.055,-.091,.09,.0133],[.019,-.076,.107,.011],
  [-.015,-.071,.132,.0079],[-.04,-.076,.15,.0054],
  [-.063,-.084,.161,.0031],[-.083,-.091,.166,.0015],[-.094,-.094,.1665,0]])
 for(const side of [-1,1]){
  foil(7,[[.266,.144,.041,.014,-.025,.003],[.255,.144,.064,.0145,-.034,.002],
   [.237,.144,.082,.0128,-.045,.0005],[.213,.132,.101,.0113,-.056,-.0015],
   [.176,.109,.124,.009,-.07,-.003],[.135,.085,.147,.006,-.086,-.0026],
   [.094,.065,.162,.0037,-.097,-.0017],[.066,.055,.17,.0018,-.102,-.0005],
   [.049,.049,.171,0,-.102,0]],side)
  foil(8,[[-.358,-.435,0,.0106,-.01,0],[-.359,-.448,.008,.011,-.0104,-.0003],
   [-.363,-.456,.024,.0118,-.011,-.0009],[-.375,-.46,.056,.0113,-.012,-.0017],
   [-.396,-.457,.098,.0092,-.013,-.0021],[-.42,-.461,.133,.0065,-.011,-.0014],
   [-.452,-.473,.16,.0042,-.006,-.0008],[-.482,-.49,.177,.002,.001,-.0004],
   [-.5,-.5,.182,0,.004,0]],side)
 }
 const g=finishSurface(mergeGeometries(parts),grids)
 g.userData.species='dolphin'
 const joints='uniform mat4 joints['+dolphinJointCount+'];'
 return [g,material(skin,dolphinFlex,{},{joints:{value:null}},'',joints)]
}

const skin=`
 // Two oblique fields keep mottling off the midline and out of the UV
 // seam. Filter smaller pores as the pod moves away from the visitor.
 float x=L.x,y=L.y;
 vec2 st=vec2(x+.38*L.z,1.36*y-.82*L.z);
 vec2 m=ns(29.*st).rg-.5;
 vec2 q=ns(79.*vec2(x-.34*L.z,y+.69*L.z)+.6*m).gb-.5;
 float grain=texture(randomMap,st*.79).g-.5;
 float clouds=.69*m.x+.36*q.y+.23*q.x;
 float pixel=max(.00008,length(fwidth(L)));
 float edge=B.z,soft=max(.00016,.52*fwidth(edge));
 float tag=B.x;
 bool lens=abs(tag-6.)<.5;
 vec3 slate=vec3(.126,.153,.169);
 vec3 silver=vec3(.465,.486,.488);
 vec3 ivory=vec3(.798,.747,.691);
 if(tag<.5||tag>8.5){
  // Pigment follows the elliptical section into the narrow tailstock.
  float h=tag<.5?B.y:(y-.005)*14.;
  float dip=exp(-102.*(x-.215)*(x-.215));
  float cape=.21+.18*cos(10.2*x+.36)-.21*dip+.076*clouds;
  float saddle=.68*smoothstep(-.32,.29,h-cape)+.32*smoothstep(-.105,.14,h-cape);
  float throat=smoothstep(.255,.369,x);
  float belly=1.-smoothstep(-.81,-.279,h-.148*throat+.08*cos(17.*x)+.064*clouds);
  col=mix(mix(silver,slate,saddle),ivory,belly);
  // The paler streak under the dorsal cape tapers into a charcoal
  // peduncle. Vary its edge with the same pigment as the shoulder.
  float streak=h-cape+.19+.14*cos(11.*x)+.047*q.y;
  col+=vec3(.094,.087,.076)*exp(-abs(streak)*6.3)*(1.-throat);
  col*=1.-.21*(1.-smoothstep(-.29,-.055,x))*exp(-abs(h+.17+.037*m.y)*5.);

  // A soft bridle runs from the socket toward the pectoral insertion.
  vec2 orbit=(L.xy-vec2(.326,-.007))/vec2(.023,.011);
  float bridle=y+.007-.29*(x-.326)+.0015*m.x;
  float width=.008+.009*smoothstep(.018,.128,.326-x);
  float mask=exp(-bridle*bridle/(width*width))*smoothstep(.181,.247,x)*(1.-smoothstep(.334,.38,x));
  col*=1.-.37*exp(-dot(orbit,orbit))-.29*mask;
  col+=vec3(.092,.09,.082)*mask*smoothstep(.12,.81,bridle/width);
  vec2 joint=vec2(x-.213,y+.037+.19*(.213-x))/vec2(.061,.019);
  col*=1.-.31*exp(-dot(joint,joint));
  if(tag<.5){
   // The very tip of the mandible extends beyond the dark upper bill.
   float mouth=smoothstep(.34,.358,x);
   float crease=1.-smoothstep(.00036,.00103+soft,abs(edge));
   float chin=smoothstep(.367,.434,x)*(1.-smoothstep(.017,.046,edge));
   vec3 jaw=mix(vec3(.78,.714,.654),vec3(.256,.286,.302),smoothstep(-.002,.003,edge));
   jaw*=1.-.31*smoothstep(.469,.499,x);
   col=mix(col,jaw,chin);
   col*=1.-mouth*(.54*crease+.132*exp(-abs(edge)*188.));
   col+=vec3(.075,.05,.04)*mouth*exp(-abs(edge+.003)*451.);
   col*=1.-.26*exp(-length((L.xy-vec2(.421,-.007))*vec2(125.,167.)));

   // A short, asymmetric cluster of old tooth rakes beneath the cape.
   if(L.z>.024&&abs(x-.088)<.074){
    float t0=x-.086+.52*y-1.46*y*y+.00049*q.x;
    float trace=min(abs(t0),min(abs(t0+.0033+.037*y),abs(t0-.0041+.009*y)));
    float mark=(1.-smoothstep(.00015,.00084+.32*pixel,trace))*min(1.,.002/pixel);
    col+=mark*.092*exp(-940.*(y-.005)*(y-.005));
   }
  }else{
   col*=.45+.55*smoothstep(.035,.51,B.y);
   col+=.071*exp(-abs(B.y-.183)*16.)*(1.-.57*B.z);
  }
 }else if(lens){
  vec2 iris=B.yz*vec2(1.31,.88);
  float radius=length(iris);
  float ring=smoothstep(.48,.72,radius)*(1.-smoothstep(.77,1.,radius));
  float lid=1.-smoothstep(.4,.93,B.z);
  col=vec3(.009,.015,.017)+vec3(.141,.087,.045)*ring*(.56+grain*.23)*lid;
 }else if(tag<2.5&&tag>1.5){
  col=vec3(.049,.055,.061);
 }else{
  float dorsal=1.-step(1.5,tag);
  float under=(1.-dorsal)*(1.-smoothstep(-.47,.07,B.y));
  float span=smoothstep(.02,.33,B.z);
  col=mix(slate,vec3(.414,.437,.434),under*(.68+.32*span));
  col+=.025*(1.-span)-.031*smoothstep(.68,1.,B.z);
  col*=1.-.19*smoothstep(.927,.998,-cos(6.283185*U.y));
 }
 if(!lens){
  float close=1.-smoothstep(.002,.011,pixel);
  float flecks=smoothstep(.18,.48,q.x+.31*m.y+.28*grain);
  col*=1.+.205*clouds+.102*grain+.059*q.x;
  col+=vec3(.031,.030,.029)*flecks*close;
 }
 float wet=sat(dot(reflect(rd,norm),sun));
 float rim=pow(sat(1.-abs(dot(norm,rd))),3.);
 float light=caustic(P,1.57);
 float pool=sat(-norm.y);
 col*=vec3(.514,.608,.658)+vec3(.63,.68,.712)*(.81*facing+.31*top)
  +vec3(.055,.108,.119)*pool+light*(.146+.65*facing);
 if(lens){
  float shine=sat(dot(reflect(rd,norm),normalize(vec3(.24,.96,-.17))));
  float sky=smoothstep(.04,.67,reflect(rd,norm).y)*(1.-smoothstep(.45,.93,B.z));
  col+=vec3(.49,.72,.78)*(.047*rim+.103*sky+.51*pow(shine,26.)+.17*pow(wet,52.));
 }else{
  float sheen=.19*pow(wet,38.)+.063*pow(wet,8.);
  col+=vec3(.53,.71,.81)*(sheen+.137*rim)*(.41+.59*top);
 }
 col=mist(bounceLight(col,norm,rd),rd,d)+rays(rd,d)*.55;
`
