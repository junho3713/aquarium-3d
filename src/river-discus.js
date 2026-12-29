import {flow,drift,forage} from './habitat-motion.js'
import {Vector3,BufferGeometry,Float32BufferAttribute} from 'three'
import {section} from './anatomy.js'
import {gridNormals} from './mesh-build.js'

const {PI,sin,cos,floor,exp}=Math
const tau=2*PI

// Build the discs with shared rings. Both ends of the body close at
// one vertex. The eyes have just one pole and a rim inside the cheek.
function rings(k,n,m,tag,point,closed=false){
 const xyz=[],color=[],faces=[]
 let previous=0
 for(let j=0;j<=n;j++){
  const start=color.length,pole=j===0||closed&&j===n
  for(let i=0;i<(pole?1:m);i++){
   const [x,y,z,a,b]=point(j/n,tau*i/m)
   xyz.push(x,y,z)
   color.push([a,b,0])
  }
  if(j)for(let i=0;i<m;i++){
   const next=(i+1)%m
   if(j===1)faces.push(0,start+i,start+next)
   else if(pole)faces.push(previous+i,start,previous+next)
   else faces.push(previous+i,start+i,start+next,previous+i,start+next,previous+next)
  }
  previous=start
 }
 const g=new BufferGeometry().setAttribute('position',new Float32BufferAttribute(xyz,3)).setIndex(faces)
 gridNormals(g)
 k.add(g,(_x,_y,_z,i)=>color[i],tag)
}

// Green discus. The closed jaw projects a little from a short, rounded
// forehead. A low flange follows the gill cover down into the throat.
function discus(k){
 const {grid,V,add}=k
 const body=[
  [.499,.022,.022,0],[.496,.035,.007,.014],[.482,.047,-.013,.024],
  [.459,.067,-.052,.034],[.438,.106,-.109,.044],[.401,.169,-.173,.056],
  [.342,.241,-.242,.07],[.267,.299,-.299,.082],[.181,.334,-.333,.094],
  [.078,.35,-.349,.098],[-.025,.341,-.329,.092],[-.121,.297,-.269,.076],
  [-.195,.225,-.191,.054],[-.248,.144,-.111,.039],[-.293,.076,-.061,.026],
  [-.342,.054,-.049,.019],[-.374,.032,-.026,.009],[-.387,.003,.003,0]
 ]
 rings(k,38,20,0,(u,a)=>{
  const [x,hi,lo,w]=section(body,u),q=cos(a)
  const y=lo+.5*(hi-lo)*(1+q)
  const socket=exp(-(((x-.339)/.049)**2+((y-.088)/.046)**2))
  const gill=x-.211-1.38*(y-.012)**2
  const cheek=(.071*exp(-((gill-.041)**2)/.0017)-.059*exp(-gill*gill/.00038))*exp(-y*y/.038)
  const lip=y-.022+.255*(.497-x)
  const pout=exp(-lip*lip/.000038-((.49-x)**2)/.0013)
  return [x-.0034*pout,y,w*sin(a)*(1-.158*socket+cheek-.143*pout),q,0]
 },true)

 // Each membrane is embedded along its full root. Extra vertices along
 // the edge follow the rays, instead of just drawing lines on a flat rim.
 function fin(rows,n,m,tag,rays,side=1){
  add(grid(n,m,(u,v)=>{
   const [x,y,z,X,Y,Z]=section(rows,u)
   const spread=sin(PI*u),flute=cos(tau*rays*u)
   const t=v-.017*v**4*spread*(1-flute)
   const arch=(.009*sin(PI*v)+.0024*v*flute)*spread
   return V(x+(X-x)*t,y+(Y-y)*t,side*(z+(Z-z)*t+arch))
  }),(_x,_y,_z,i)=>[i%(n+1)/n,floor(i/(n+1))/m,rays],tag)
 }
 fin([
  [.362,.191,0,.36,.229,0],[.299,.242,0,.29,.309,.002],
  [.212,.287,0,.199,.381,.004],[.101,.313,0,.077,.421,.004],
  [-.011,.304,0,-.058,.422,.002],[-.107,.253,0,-.183,.384,.006],
  [-.181,.181,0,-.286,.302,.003],[-.23,.123,0,-.351,.22,.001],
  [-.264,.075,0,-.385,.153,0],[-.279,.059,0,-.357,.091,0],
  [-.302,.042,0,-.315,.048,0]
 ],46,4,1,23)
 fin([
  [.212,-.274,0,.177,-.339,0],[.12,-.308,0,.088,-.394,-.002],
  [.029,-.308,0,-.035,-.413,-.003],[-.074,-.263,0,-.153,-.383,-.001],
  [-.146,-.183,0,-.262,-.313,-.004],[-.205,-.127,0,-.337,-.213,-.003],
  [-.239,-.083,0,-.382,-.14,0],[-.271,-.056,0,-.355,-.084,0],
  [-.295,-.039,0,-.318,-.044,0]
 ],40,4,2,20)
 fin([[-.313,.046,0,-.444,.116,0],[-.337,.034,0,-.479,.11,.002],
  [-.363,.019,0,-.496,.067,0],[-.374,.003,0,-.501,.008,0],
  [-.363,-.015,0,-.497,-.057,-.002],[-.336,-.032,0,-.483,-.097,0],
  [-.309,-.043,0,-.447,-.109,0]],26,3,3,13)
 for(const side of [-1,1]){
  fin([[.223,-.009,.076,.037,.025,.16],[.216,-.019,.083,.003,.006,.171],
   [.209,-.033,.086,-.008,-.033,.166],[.208,-.048,.081,.019,-.081,.157],
   [.212,-.069,.078,.078,-.114,.13]],14,3,4,11,side)
  fin([[.266,-.237,.033,.061,-.451,.054],[.247,-.245,.029,.069,-.411,.061],
   [.227,-.25,.031,.08,-.368,.063],[.207,-.253,.03,.101,-.337,.047]],6,3,5,5,side)

  // Tilt the lens into the forehead. The last ring sinks beneath the
  // skin so side, front and grazing views share the same sealed orbit.
  rings(k,4,20,6,(v,a)=>{
   const u=v*cos(a),w=side*v*sin(a)
   const x=.339+.049*u,y=.088+.048*w
   const z=.0784-.0117*u-.0062*w-.021*v*v-.014*v**10
   return [x,y,side*z,u,w]
  })
 }
}

const flex=`
 float phase=t*(6.03+1.37*variation)+fishLength*397.;
 float weight=smoothstep(-.153,.5,-p.x);
 float bend=phase+4.83*p.x+.36*sin(t*.853+phase*.21);
 float flexion=power*.093*weight*weight*sin(bend);
 if(U.x>3.5&&U.x<4.5){
  float beat=1.847*phase+sign(p.z)*.47-.82*B.y+.47*B.x;
  float reach=B.y*(.77+.23*sin(B.x*3.14159));
  p.z+=sign(p.z)*reach*(.037*sin(beat)-.013);
  p.y+=.021*reach*sin(beat+.946);
  p.x+=.013*reach*sin(beat);
  norm.x+=.154*sin(beat);
 }else if(U.x>.5&&U.x<5.5){
  float wave=phase*.92+6.*p.x+5.*p.y-1.22*B.y;
  p.z+=B.y*B.y*.016*sin(wave);
  if(U.x>4.5)p.y+=.009*B.y*sin(wave+sign(p.z));
  norm.z+=.069*sin(wave);
 }
 p.z+=flexion;
 norm.x+=power*weight*norm.z*(.32*sin(bend)-.34*cos(bend));
`

const skin=`
 float part=floor(U.x+.5);
 float fade=variation-.5;
 vec3 reflection=reflect(rd,norm);
 float gleam=pow(sat(dot(reflection,riverKey)),17.);
 float glow=sat(reflection.y);
 float rim=pow(1.-sat(dot(-rd,norm)),3.);
 vec2 q=L.xy;
 vec4 fleck=ns(q*173.+variation*31.);
 vec4 wash=ns(q*vec2(13.,9.)+variation*7.);
 float grain=fleck.r,veil=wash.r;
 float high=smoothstep(-.283,.322,q.y);
 float silvery=sin(5.*norm.x+3.1*norm.z+fade);
 vec3 pearl=mix(vec3(.103,.528,.497),vec3(.509,.957,.865),sat(.721+.32*silvery));
 vec3 amber=mix(vec3(.909,.648,.266),vec3(.41,.308,.156),high);
 vec3 lake=mix(vec3(.731,.769,.394),vec3(.099,.348,.236),high);
 vec3 base=mix(amber,lake,smoothstep(.056,.77,variation+.28*(veil-.5)));
 base*=.864+.211*veil+.137*grain;
 if(part==6.){
  // A dark pupil beneath a curved cornea. A broken copper ring and
  // reflected skylight move independently of the iris pigmentation.
  float r=length(B.xy),angle=atan(B.y,B.x+.00001);
  float fibers=.5+.5*cos(angle*35.+1.94*grain+5.6*r);
  vec3 iris=mix(vec3(.971,.468,.098),vec3(.584,.116,.038),sat(.48+.44*B.y+.258*(grain-.5)));
  iris*=.641+.19*fibers+.217*fleck.g;
  iris+=vec3(.271,.173,.071)*(1.-smoothstep(.012,.072,abs(r-.47)));
  vec3 border=mix(vec3(.024,.039,.036),base*.541,smoothstep(.778,.954,r));
  col=mix(border,iris,smoothstep(.394,.448,r)*(1.-smoothstep(.681,.788,r)));
  col=mix(col,vec3(.009,.019,.025),1.-smoothstep(.339,.421,r));
  float glint=length(B.xy-vec2(.158,.263)-.091*reflection.xy);
  float light=(1.-smoothstep(.024,.132,glint))*.878+.203*exp(-8.47*glint);
  light+=.164*smoothstep(.071,.51,B.y)*(1.-smoothstep(.437,.811,r));
  col+=vec3(.758,.897,.933)*(light+.446*pow(glow,27.)+.361*gleam);
 }else{
  // A heavy nape bar crosses the eye. The others taper and dissolve
  // into the silver flanks before the fin membranes begin.
  float arc=q.x+.231*q.y*q.y-.036*q.y+.006*sin(33.*q.y+12.*q.x)+.008*(wash.g-.5);
  float axis=(arc-.339)*12.31+.136*(veil-.5);
  float band=abs(fract(axis+.5)-.5);
  float bars=1.-smoothstep(.043,.262+.098*wash.b,band);
  float eyeBar=1.-smoothstep(.392,.74,abs(axis));
  float depth=.264+.124*cos(floor(axis+.5)*1.89+variation*4.)+.422*eyeBar;
  depth*=1.-smoothstep(.371,.409,q.x);
  depth*=1.-.37*smoothstep(.165,.331,abs(q.y));
  col=base*(1.-depth*bars);
  // Broken turquoise strokes curve along the gill cover. Leave a
  // quieter patch across the barrel and a warm, unstriped muzzle.
  float cover=q.x-.211-1.38*(q.y-.012)*(q.y-.012);
  float temple=smoothstep(.105,.279,q.x);
  float crown=smoothstep(.119,.292,abs(q.y-.012)+.056*veil);
  float ripple=q.y*19.6+.754*wash.g+.174*sin(32.*q.x+12.*q.y+variation*4.);
  ripple+=.087*sin(76.*q.x+12.*q.y)+.076*fleck.g-.46*temple*sin(29.*q.y+9.*q.x);
  float stroke=abs(fract(ripple)-.5);
  float ink=1.-smoothstep(.019,.087+.141*wash.a,stroke);
  ink*=.502+.444*veil+.116*grain;
  ink*=1.-smoothstep(.37,.454,q.x);
  // Loose red freckles, weighted towards the rear and lower fin.
  vec2 cells=q*vec2(28.7,30.6)+fade*7.+.83*wash.ba;
  cells.x+=floor(cells.y)*.5;
  vec4 seed=ns(floor(cells)*9.7+variation*5.3);
  vec2 spot=(fract(cells)-.5+.36*(seed.xy-.5))*vec2(.879,1.12);
  float ruby=1.-smoothstep(.042,.137+.157*seed.z,length(spot));
  ruby*=smoothstep(.174,.451,seed.w+.17*veil-.67*q.y)*(1.-smoothstep(.137,.252,q.x));
  ruby*=.71+.24*grain;
  if(part==0.){
   // Scale pockets use staggered rows of overlapping arcs. Fade the
   // glints and shadows before the scales become smaller than a pixel.
   vec2 scales=vec2(q.x+.317*q.y*q.y,q.y+.055*q.x*q.x)*vec2(52.,58.);
   float visible=1.-smoothstep(.43,1.33,length(fwidth(scales)));
   scales.x+=floor(scales.y)*.5;
   vec2 tile=fract(scales)-.5;
   float curve=tile.x-.651*tile.y*tile.y;
   float shadow=1.-smoothstep(.019,.143,abs(curve+.157));
   float lip=1.-smoothstep(.017,.147,abs(curve+.012));
   float sheen=visible*(1.-smoothstep(.163,.291,q.x))*(1.-.76*abs(tile.y));
   float glint=smoothstep(.337,.817,ns(floor(scales)+variation*37.).b);
   col*=1.+sheen*(.123*glint-.166*shadow-.039);
   col+=vec3(.846,.946,.731)*sheen*lip*(.041+.114*glint+.251*gleam);
   col=mix(col,pearl,(.081+.806*max(crown,temple))*ink);
   col=mix(col,vec3(.752,.142,.056),ruby);
   float slit=1.-smoothstep(.116,.215,abs(q.y));
   col*=1.-.657*exp(-abs(cover)*169.)*slit;
   col+=pearl*.22*exp(-abs(cover-.011)*119.)*slit;
   float orbit=length(q-vec2(.339,.088));
   col*=1.-.31*(1.-smoothstep(.039,.057,orbit));
   col+=pearl*.17*exp(-abs(orbit-.056)*178.)*smoothstep(.074,.124,q.y);
   float jaw=q.y-.022+.255*(.497-q.x);
   float mouth=smoothstep(.429,.473,q.x);
   col=mix(col,vec3(.517,.321,.207),mouth*(1.-smoothstep(.007,.021,abs(jaw))));
   col*=1.-.886*(1.-smoothstep(.001,.0054,abs(jaw)))*mouth;
   col+=vec3(.325,.223,.126)*mouth*exp(-abs(jaw+.009)*257.);
   float pore=length((q-vec2(.428,.052))*vec2(.875,1.07));
   col*=1.-.61*(1.-smoothstep(.0013,.0057,pore));
  }else{
   float rayCoord=B.x*B.z+.053*grain;
   float ray=1.-smoothstep(.017,.176,abs(fract(rayCoord+.5)-.5));
   ray=mix(ray,.192,smoothstep(.48,1.,fwidth(rayCoord)));
   float thin=.5+.5*cos(12.56637*rayCoord+.57*grain);
   float border=smoothstep(.781,.921,B.y);
   if(part==4.){
    // A faint body tint through the membrane, but no flank scales
    // or red pigment travelling out past the sides of the fish.
    vec3 web=mix(vec3(.464,.546,.374),vec3(.257,.428,.359),B.y);
    col=mix(col,web,.273+.424*B.y);
    col*=.817+.155*ray+.069*thin;
    col+=vec3(.181,.178,.087)*ray+.039*pearl*smoothstep(.62,.96,B.y);
   }else if(part==5.){
    col=mix(vec3(.894,.341,.123),pearl,smoothstep(.243,.806,B.x));
    col*=.713+.196*ray+.16*grain;
   }else{
    float tail=part==3.?1.:0.;
    float fringe=smoothstep(.741,.98,B.y);
    vec3 web=vec3(.068,.183,.168)+vec3(.172,.161,.042)*wash.r;
    col=mix(col,web,smoothstep(.244,.751,B.y)*(.733-.226*tail));
    col=mix(col,pearl,ink*(.781-.47*tail)*(1.-fringe));
    col=mix(col,vec3(.789,.134,.049),ruby*(part==2.?.94:.51)*(1.-fringe));
    col=mix(col,vec3(.617,.269,.116),border*(.73-.48*tail));
    col=mix(col,vec3(.514,.623,.436),tail*(.192+.382*B.y));
    col*=.856+.164*ray+.134*grain+.044*thin;
    col+=vec3(.162,.181,.12)*ray*(.166+.414*B.y);
    col+=pearl*.273*smoothstep(.959,.991,B.y);
   }
  }
 }
 float edge=.172*rim+.157*pow(glow,12.)+.191*gleam;
 col*=vec3(.713,.743,.638)+.473*sat(dot(norm,riverKey))+.17*top+.23*caustic(P,2.);
 col+=vec3(.721,.902,.885)*edge;
 col=mix(col,vec3(.072,.187,.116),.031+.205*smoothstep(3.,10.,d));
`

// Small, independent territories along the front roots. Each fish can
// hold under a leaf, dip to the gravel and turn out on a different arc.
// The two lobes cross in plan without reversing the tangent.
const families=[[0,0,1,8],[-3.46,.57,-1,6],[3.46,.384,1,6]]
const slots=[
 [0,1.146],[-.75,.883],[.73,.647],[1.039,1.163],[-1.053,1.163],
 [-.533,.622],[.56,.903],[-.327,1.394]
]
function track(time,out,band,i,pose){
 const [x0,y0,dir]=families[band], [s,h]=slots[i]
 const seed=2.4*i+4.81*band,t=flow(time,seed,.81)
 const beat=.416*t+seed+.296*sin(.647*t+seed)
 const a=beat-.262*sin(1.473*beat+band)
 const aim=forage(out,a,seed,dir*.286,.47,.178)
 const current=.159*drift(.136*time,24+band)
 if(pose){
  const yaw=aim+.054*sin(2.71*time+seed)
  pose.set(.087*sin(t*1.64+seed),yaw,.112*cos(.448*time+band)+.051*sin(a),'YZX')
 }
 return out.set(x0+dir*(s+current)+out.x,
  y0+h+.046*sin(.448*time+band)+.014*sin(.381*t+seed)-.008*cos(2*a),
  -.538+out.z+.046*cos(.59*t+seed))
}
const focus=new Vector3()
export function discusCenter(time,out,life){
 return (life?life.shoal('discus',0,time,focus,null,(t,p)=>track(t,p,0,0)):track(time,focus,0,0)).toArray(out)
}

// Pockets follow the roots in small clusters. Where two territories
// overlap in plan, the upper and lower clearings are at different levels.
// Within each family, keep the featured fish first for the close-up.
const pockets=[
 [[.18,1.21],[-1.334,.815],[1.226,.929],[1.749,1.57],[-2.313,.868],[-.882,1.495],[2.267,.89],[-1.892,1.53]],
 [[-5.34,1.51],[-3.812,.827],[-5.875,.829],[-6.382,1.557],[-3.292,1.528],[-4.831,.822]],
 [[5.33,1.49],[3.8,.822],[5.857,.828],[6.381,1.508],[3.264,1.484],[4.32,1.473]]
]
function steer(band){
 return (o,index,life,entry)=>{
  const i=index%8
  entry.refuge=new Vector3(...pockets[band][i],-.465)
  const slot=i+families.slice(0,band).reduce((n,row)=>n+row[3],0)
  const swim=(t,p,r)=>track(t,p,band,i,r)
  return time=>life?life.shoal('discus',slot,time,o.position,o.rotation,swim):swim(time,o.position,o.rotation)
 }
}

export function greenDiscus(context,shoalBatch){
 const school=shoalBatch(context,'discus',skin,flex,discus)
 for(let b=0;b<families.length;b++){
  const sizes=Array.from({length:families[b][3]},(_,i)=>
   b===0&&i===0?.186:.153+.022*cos(1.97*i+2.71*b))
  school(sizes,steer(b),8*b)
 }
}
