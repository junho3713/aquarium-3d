import {Vector3,Vector4,MathUtils} from 'three'
import {swimArc,arcState,climb} from './swim-arc.js'
import {colony,portrait,closeSurface} from './brook-kit.js'
import {section} from './anatomy.js'

const {sin,cos,min,hypot,abs,max}=Math
const {smoothstep,clamp}=MathUtils

const tadpoleLengths=[.053,.045,.041,.038,.046,.039,.047,.041,.051,.038,.042,.054]
const beetleLengths=[.038,.033,.035]
// Stagger heads in the viewing plane, including the two nearest the
// portrait lens. Beetles return to separate patches of open surface.
const beetleHomes=[0,-.68,.68]
const tadpoleHomes=[0,-.38,.79,.42,-.84,-.21,.62,-.55,.22,-.68,.92,-.95]
// Two quiet pockets between the gravel beds and the pane. Each animal
// carries its own clock and seed. Observing one never resets its neighbours.
export function juvenilePool(diver,i,seed=0,guide){
 const bank=diver?-2.41:2.29
 let state=(seed+Math.imul(90713,i+1)+(diver?407:0))>>>0
 const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)
 const home=bank+(diver?beetleHomes:tadpoleHomes)[i]
 const span=diver?.31:i===0?.61:.33
 const left=max(home-span,bank-.978),right=min(home+span,bank+.978)
 const a=arcState(diver?.083:.063,{x:diver?home:bank,width:diver?.332:1.07,front:-.086,back:-.387})
 a.yaw=i%2?Math.PI:0
 const p=new Vector3(home,.673+.041*((i*3+2)%7),-.186-.097*rand())
 const goal=p.clone()
 let last,age=0,next=0,breath=4.6+i*4,rest=false,surface=false,stroke=i*1.94
 const pose={p,air:0,pitch:0,vx:0}
 function update(t,winter,wet){
  if(last===t)return pose
  const dt=last==null?0:clamp(t-last,0,.08)
  last=t
  age+=dt
  if(age>=next){
   if(diver&&age>=breath){
    surface=true
    rest=false
    next=age+5.9+rand()*1.7
    breath=next+10+rand()*14
    goal.set(home+.606*(rand()-.5),1.637,-.243)
   }else{
    rest=!surface&&!rest&&rand()<.48+.33*winter
    surface=false
    if(rest)goal.copy(p)
    else goal.set(MathUtils.lerp(left,right,rand()),.65+rand()*(diver?.46:.35)*(1-.57*winter),-.161-.142*rand())
    next=age+(rest?(.8+2.8*rand())*(1+1.26*winter):2.8+4.2*rand())
   }
  }
  const dx=goal.x-p.x,dz=goal.z-p.z,gap=hypot(dx,dz)
  const contact=surface?smoothstep(p.y,1.48,1.634):0
  const air=pose.air+(contact-pose.air)*(1-Math.exp(-6*dt))
  const kick=diver?.81+.19*sin(stroke):.43+.57*(.5+.5*cos(i+age*2.84))**2
  const speed=(diver?.179:.148)*kick*(1-.43*winter+.091*wet)
  const x=p.x
  const pace=guide?guide.pace:1
  swimArc(a,p,dx,dz,rest?0:min(gap*1.86,speed)*(1-air)*pace,dt)
  // In a tight trio, split the available water between both neighbours.
  // Never push a position sideways or teleport across a passing animal.
  let target=goal.y
  if(guide)target=guide.high<guide.low?(guide.high+guide.low)*.5:clamp(target,guide.low,guide.high)
  const lift=climb(a,dt,1.65*(target-p.y),diver)
  p.y+=lift*dt
  pose.vx=dt?(p.x-x)/dt:0
  // Air is stored beneath the elytra. Pitch the *back* to the surface,
  // pause with the tip exposed, then lead the dive with the head.
  const pitch=a.pitch*(1-air)-air*.912
  stroke+=dt*(diver?1.13+57*a.speed+16*Math.abs(lift):2.1+168*a.speed)
  pose.pitch+=clamp(pitch-pose.pitch,-1.97*dt,1.97*dt)
  pose.yaw=a.yaw;pose.stroke=stroke;pose.air=air
  pose.thrust=min(1,a.speed*6+Math.abs(lift)*2.6)
  return pose
 }
 // Cue the next decision, never a change of position. Neighbours keep
 // swimming on their own clocks and the current breath can finish.
 if(diver)update.breathe=()=>{
  if(surface)return
  next=breath=age+1.83
 }
 return update
}

// Test each pair against the same snapshot. Project motion parallel
// to the glass so a pass that clears in depth doesn't obscure the
// featured swimmer head-on. Only the next stroke and climb are steered.
export function nurserySwim(diver,seed){
 const lengths=diver?beetleLengths:tadpoleLengths
 const guide=lengths.map(()=>({low:.63,high:1.04,pace:1}))
 const swimmers=lengths.map((_,i)=>juvenilePool(diver,i,seed,guide[i]))
 const poses=swimmers.map(()=>null)
 let last
 function advance(t,winter,wet){
  if(last===t)return poses
  // Leave room for the tallest point of either salamander's back,
  // the gravel and the rearward tip of the longest flexing tail.
  for(const g of guide){g.low=.63;g.high=diver?1.637:1.04;g.pace=1}
  if(last!=null)for(let i=0;i<poses.length;i++)for(let j=0;j<i;j++){
   const a=poses[i],b=poses[j]
   const dx=a.p.x-b.p.x,dy=a.p.y-b.p.y
   if(abs(dx)>.46||abs(dy)>.29)continue
   const closing=(b.vx-a.vx)*Math.sign(dx)
   const gap=max(0,abs(dx)-max(0,closing)*1.22)
   if(gap>.218)continue
   if(!diver){
    const lower=dy>0?guide[j]:guide[i],upper=dy>0?guide[i]:guide[j]
    const centre=clamp((a.p.y+b.p.y)*.5,.696,.974)
    const fade=.286*smoothstep(gap,.073,.218)
    upper.low=max(upper.low,centre+.064-fade)
    lower.high=min(lower.high,centre-.064+fade)
   }
   // Only slow the animal closing the gap. Let the other clear it,
   // and leave a beetle free to climb or dive on its breath clock.
   const speed=max(smoothstep(abs(dx),.105,.158),diver?0:smoothstep(abs(dy),.083,.105))
   if(a.vx*dx<0)guide[i].pace=min(speed,guide[i].pace)
   if(b.vx*dx>0)guide[j].pace=min(speed,guide[j].pace)
  }
  last=t
  for(let i=0;i<poses.length;i++)poses[i]=swimmers[i](t,winter,wet)
  return poses
 }
 if(diver)advance.breathe=swimmers[0].breathe
 return advance
}

// The muscle, membrane and markings all use the same longitudinal stations.
// y is measured from the centre of the swimming muscle, including at the tip.
function tadpole({surface,grid,add,V},close=false){
 const rows=[
  // x, axis, muscle height, half width, dorsal and ventral fin edges
  [-.65,-.013,.0002,.0002,.001,-.001],
  [-.586,.001,.007,.004,.038,-.021],
  [-.49,.013,.016,.011,.066,-.042],
  [-.366,.018,.026,.019,.087,-.054],
  [-.225,.022,.035,.027,.102,-.061],
  [-.096,.027,.043,.038,.104,-.071],
  [-.021,.023,.059,.062,.101,-.063],
  [.052,.002,.104,.106,.119,-.048],
  [.139,-.008,.128,.133,.118,-.049],
  [.223,.003,.114,.121,.091,-.04],
  [.295,.006,.081,.09,.063,-.03],
  [.336,.001,.046,.056,.032,-.02],
  [.35,-.003,.0001,.0001,.001,-.001]
 ]
 const steps=close?4:2,n=(rows.length-1)*steps
 const rings=Array.from({length:n+1},(_,i)=>section(rows,i/n))
 const ring=u=>rings[Math.round(u*n)]
 surface(n,close?24:9,(u,a)=>{
  const [x,y,h,w]=ring(u),c=cos(a)
  const belly=smoothstep(x,-.08,.08)*(1-smoothstep(x,.21,.31))
  return V(x,y+h*c*(1-.042*belly*min(0,c)),w*sin(a)*(1-.057*c))
 },(x,y,z,i)=>{
  const [,centre,h]=rings[i%(n+1)]
  return [(y-centre)/h,0,0]
 })
 // A single two-sided web goes through the muscle, without a second
 // transparent surface over the first one at glancing angles.
 const span=8*steps,web=grid(span,close?10:4,(u,v)=>{
  const [x,y,,,upper,lower]=rings[Math.round(span*u)]
  return V(x,y+lower+(upper-lower)*v,.0035*sin(u*11+v*2)*sin(Math.PI*u))
 })
 add(web,(x,y,z,i)=>{
  const [,centre,h,,upper,lower]=rings[i%(span+1)]
  return [(y-centre)/(y>centre?upper:lower),y-centre,h]
 },1)
 // Tuck the base of each cornea into the head. Local polar coordinates
 // let the iris follow the curved eye at any viewing angle.
 for(const s of [-1,1]){
  const axis=V(.34,.43,.83*s).normalize(),right=V(.83,0,-.34*s).normalize()
  const up=V().crossVectors(axis,right).multiplyScalar(s),centre=V(.226,.061,.098*s)
  const bands=close?8:4,sides=close?18:9
  surface(bands,sides,(u,a)=>{
   const r=.031*sin(2.1*u)
   return centre.clone().addScaledVector(right,r*cos(a)).addScaledVector(up,r*sin(a))
    .addScaledVector(axis,.022*cos(u*2.1))
  },(x,y,z,i)=>{
   const u=(i%(bands+1))/bands,a=Math.floor(i/(bands+1))*2*Math.PI/sides
   return [u*cos(a),u*sin(a),0]
  },2)
 }
 // Small, downturned feeding disc, inset into the chin.
 const lip=close?6:3
 surface(lip,close?16:8,(u,a)=>{
  const r=sin(1.99*u),rim=.009*sin(3.6*u)
  return V(.329+.011*r*cos(a)+.6*rim,-.032+.009*r*cos(a)-rim,.029*r*sin(a))
 },(x,y,z,i)=>[(i%(lip+1))/lip,0,0],3)
}
const tadSkin=`
 float grain=n(83.*L.xy+L.z*vec2(73.,-64.)+individual);
 float patches=fb(16.*L.xy+vec2(11.,23.)*L.z+individual);
 float pigment=.63*grain+.37*mottling;
 float pepper=smoothstep(.596,.773,pigment);
 if(part==0.){
  float head=smoothstep(-.114,.055,L.x);
  float belly=(1.-smoothstep(-.91,-.04,B.x+.22*(patches-.5)))*head;
  float spot=smoothstep(.68,.83,.73*dust+.27*mottling);
  vec3 skin=mix(vec3(.099,.077,.046),vec3(.374,.321,.173),patches);
  skin+=vec3(.47,.354,.117)*spot*(.43+.57*grain);
  skin*=1.-.57*pepper;
  float bars=sin(155.*(L.x+.046*abs(B.x)*smoothstep(-.59,-.08,L.x)));
  skin+=vec3(.064,.053,.03)*(1.-head)*(.48+.52*bars+.54*B.x);
  vec2 gut=(L.xy-vec2(.123,-.062))*vec2(9.2,14.3);
  float coil=sin(18.*length(gut)-atan(gut.y,gut.x));
  vec3 yolk=vec3(.745,.635,.404)*(.63+.46*patches+.12*grain+.055*coil);
  col=mix(skin,yolk,.83*belly);
  col+=vec3(.087,.115,.098)*smoothstep(.37,.91,shineDir.y)*top;
  wet=.51;
 }else if(part==1.){
  float vein=abs(sin(75.*L.x+18.*abs(B.y)+.85*mottling+2.*patches));
  float branch=1.-smoothstep(.025,.122,vein);
  float border=smoothstep(.897,.993,B.x);
  float cells=smoothstep(.648,.79,pigment*.81+.19*dust);
  float core=1.-smoothstep(0.,.034,abs(B.y)-B.z);
  col=mix(vec3(.56,.51,.343),vec3(.14,.101,.043),.79*cells+.21*branch);
  col+=vec3(.14,.167,.132)*border;
  alpha=.179+.22*core+.14*border+.09*branch+.36*cells+.12*grain;
  wet=.18;
 }else if(part==2.){
  vec2 uv=B.xy;
  float r=length(uv*vec2(1.,1.11));
  float ray=.5+.5*sin(36.*atan(uv.y,uv.x)+grain);
  vec3 iris=vec3(.66,.502,.199)*(.39+.25*ray+.33*grain+.26*uv.y);
  col=mix(vec3(.024,.019,.013),iris,smoothstep(.304,.362,r)*(1.-smoothstep(.516,.612,r)));
  col+=vec3(.111,.147,.137)*smoothstep(-.04,.32,uv.y);
  col+=vec3(.77,.87,.84)*(1.-smoothstep(.035,.093,length(uv-vec2(.096,.166))));
  wet=1.05;
 }else{
  col=mix(vec3(.047,.027,.012),vec3(.41,.312,.165),smoothstep(.29,.61,B.x));
  wet=.18;
 }
`
const tail=`
 float wavePhase=drive[int(individual)];
 float reach=max(0.,.035-p.x);
 if(reach>0.){
  // Integrate the tangent, keeping the arc length of a moving tail fixed.
  float flex=.13+.94*effort[int(individual)];
  vec2 spine=vec2(.035,0.);
  float segment=reach/6.;
  for(int j=0;j<6;j++){
   float x=(float(j)+.5)*segment;
   float a=flex*x*sin(wavePhase-10.4*x);
   spine+=segment*vec2(-cos(a),sin(a));
  }
  float a=flex*reach*sin(wavePhase-10.4*reach);
  p.xz=spine+p.z*vec2(sin(a),cos(a));
  norm.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*norm.xz;
  p.y+=.017*reach*sin(.61*wavePhase-6.*reach);
 }
`

function beetle({surface,sweep,oval,line,V},close=false){
 // Continuous sections from the exposed abdominal tip to the labrum.
 // The shoulder and nape constrictions coincide with the plate seams.
 const rows=[
  [-.49,.001,.001,.001,.001],[-.477,.007,.032,.018,.056],
  [-.445,.011,.062,.04,.115],[-.39,.017,.091,.069,.166],
  [-.307,.021,.119,.094,.214],[-.196,.026,.144,.114,.244],
  [-.072,.028,.156,.125,.255],[.05,.029,.154,.13,.249],
  [.146,.026,.141,.126,.236],[.196,.023,.132,.121,.224],
  [.214,.022,.125,.117,.219],[.221,.021,.117,.115,.213],
  [.229,.021,.125,.114,.215],[.276,.018,.116,.11,.197],
  [.335,.014,.098,.093,.17],[.344,.013,.088,.09,.157],
  [.351,.01,.082,.085,.148],[.372,.009,.086,.079,.147],
  [.422,.004,.074,.067,.13],[.459,-.001,.052,.045,.095],
  [.479,-.01,.039,.031,.082],[.486,-.013,.021,.024,.069],
  [.49,-.018,.001,.001,.001]
 ]
 const n=(rows.length-1)*(close?2:1),sides=close?32:16
 const rings=Array.from({length:n+1},(_,i)=>section(rows,i/n))
 surface(n,sides,(u,a)=>{
  const [x,y,h,b,w]=rings[Math.round(u*n)],c=cos(a)
  // Shallow belly and a more steeply rounded, paired wing case.
  const groove=.003*(1-smoothstep(x,.18,.22))*Math.exp(-260*sin(a)**2)
  return V(x,y+(c>0?h-groove:b)*c,w*sin(a)*(1-.067*c))
 },(x,y,z,i)=>{
  const [,axis,h,b,w]=rings[i%(n+1)]
  return [(y-axis)/(y>axis?h:b),z/w,w]
 })
 const leg=[.293,.162,.053],amber=[.436,.268,.093],ink=[.078,.05,.027]
 const facets=close?9:5,steps=close?2:1
 for(const s of [-1,1]){
  oval(.396,.029,.126*s,.056,.047,.026,[.026,.022,.014],1,-.34,close?16:10,close?10:6)
  line([[.44,-.005,.099*s,.93],[.488,.015,.136*s,1.12],[.53,.024,.177*s,.91],
   [.571,.027,.222*s,.8],[.604,.02,.265*s,.63],[.623,.013,.297*s,.29]],.0056,amber,2,close?6:4,steps)
  line([[.465,-.024,.062*s],[.5,-.029,.077*s,.84],[.513,-.016,.103*s,.72],
   [.54,-.012,.118*s,.32]],.009,leg,3,facets,steps)
  // The front feet are short and expanded. The middle pair has long
  // spurred shins. Neither pair rows with the hind legs.
  sweep([[.278,-.049,.086*s,.019],[.231,-.097,.175*s,.029,.02],
   [.201,-.112,.232*s,.016],[.257,-.116,.271*s,.016],[.304,-.137,.272*s,.021],
   [.32,-.151,.264*s,.01],[.363,-.159,.253*s,.014,.032],[.39,-.152,.25*s,.007,.019],
   [.41,-.14,.244*s,.001]],leg,4,facets,steps)
  sweep([[.076,-.059,.103*s,.018],[.133,-.093,.206*s,.026],
   [.155,-.094,.273*s,.014],[.105,-.116,.305*s,.018],[.045,-.147,.319*s,.021],
   [.013,-.16,.325*s,.009],[-.037,-.169,.335*s,.012],[-.109,-.163,.349*s,.005],
   [-.135,-.146,.344*s,.0004]],leg,5,facets,steps)
  // Start each moving segment a little inside the preceding joint.
  sweep([[-.038,-.061,.113*s,.026,.039],[-.063,-.081,.191*s,.034,.064],
   [-.094,-.088,.249*s,.026,.046],[-.112,-.086,.287*s,.021,.026],
   [-.123,-.084,.301*s,.007,.008]],leg,6,facets+1,steps)
  sweep([[-.096,-.084,.277*s,.009],[-.113,-.086,.288*s,.022,.023],
   [-.173,-.103,.329*s,.018,.032],[-.238,-.121,.367*s,.017,.039],
   [-.257,-.124,.376*s,.012,.02],[-.269,-.126,.378*s,.003]],amber,7,facets+1,steps)
  sweep([[-.237,-.121,.363*s,.008,.014],[-.254,-.124,.372*s,.012,.024],
   [-.314,-.13,.392*s,.013,.029],[-.381,-.131,.416*s,.011,.025],
   [-.445,-.127,.433*s,.009,.02],[-.502,-.117,.441*s,.004,.012],
   [-.528,-.106,.44*s,.0006,.001]],leg,8,facets,steps)
  // Thin, swept-back combs along the swimming blade, shorter at the tip.
  const count=close?31:10
  for(let j=0;j<count;j++){
   const u=j/count,x=-.25-.255*u,z=.387+.068*u-.011*u*u
   const d=.042+.046*sin(Math.PI*u),y=-.122-.009*sin(Math.PI*u)
   line([[x,y,s*z],[x-.68*d,y-.013,s*(z+d),.07]],close?.00192:.0029,amber,8,3)
   if(close)line([[x,y,s*(z-.036)],[x-.64*d,y+.004,s*(z-.037-.51*d),.09]],.00157,leg,8,3)
  }
  if(close){
   for(const j of [-1,1]){
    line([[.376,-.153,.25*s],[.409,-.142,(.25+.009*j)*s,.74],[.419,-.128,(.25+.012*j)*s,.17]],.004,ink,4,5)
    line([[-.223,-.12,.364*s],[-.264,-.13,(.371+.03*j)*s,.65],
     [-.297,-.139,(.381+.034*j)*s,.07]],.007,amber,7,5)
   }
  }
 }
}
const enamel=`
 wet=.59;
 if(part==0.){
  float x=L.x;
  float wing=1.-smoothstep(.203,.222,x);
  float shoulder=1.-smoothstep(.337,.351,x);
  float curve=B.x;
  float ridge=abs(curve-.117-.117*smoothstep(-.483,-.366,x)-.063*smoothstep(.14,.32,x));
  float band=(1.-smoothstep(.108,.142,ridge))*shoulder*smoothstep(-.49,-.452,x);
  float edge=abs(L.z);
  float suture=min(abs(x-.22),abs(x-.347));
  float split=abs(L.z)+.3*max(.0,x-.21)+.22*max(.0,.026-L.y);
  float notch=1.-smoothstep(.002,.006,min(split,suture));
  float ridges=.5+.5*cos(155.*B.y+.66*mottling);
  float sky=smoothstep(.08,.85,shineDir.y)*(.19+.78*fb(4.2*shineDir.xz));
  float bronze=.42*mottling+.58*fb(L.xz*6.+individual*3.);
  vec3 coat=mix(vec3(.028,.06,.043),vec3(.195,.225,.093),bronze);
  coat*=.75+.18*dust+.11*ridges*wing;
  coat+=vec3(.039,.068,.05)*top;
  coat=mix(coat,vec3(.062,.042,.025),1.-smoothstep(-.16,.02,curve));
  coat+=vec3(.064,.039,.013)*smoothstep(.5,.98,-curve)*(.62+.33*mottling);
  float plates=.5+.5*cos(93.*(x+.82*edge*edge));
  coat*=1.-.48*pow(plates,4.)*smoothstep(.29,.8,-curve)*smoothstep(.0,.17,-x);
  coat=mix(coat,vec3(.799,.613,.236)*(.86+.17*dust),band);
  coat+=vec3(.091,.074,.033)*(1.-smoothstep(.003,.009,abs(suture-.008)));
  coat+=vec3(.282,.361,.373)*sky*(.68+.32*bronze);
  coat+=vec3(.168,.159,.099)*(1.-smoothstep(.001,.005,abs(split-.008)))*wing*top;
  col=coat*(1.-.75*notch);
  wet=.76-.45*notch;
 }else if(part==1.){
  float facets=.5+.5*cos(785.*L.x)*cos(725.*L.y+sin(L.x*468.));
  col+=vec3(.037,.049,.036)*facets+vec3(.145,.197,.182)*smoothstep(.17,.92,shineDir.y);
  wet=1.23;
 }else{
  float joint=part==2.?449.:(part==8.?137.:88.);
  float rings=.5+.5*sin(joint*(L.x-.34*abs(L.z)));
  col*=.69+.17*dust+.21*mottling+.19*top;
  col*=1.-(part==8.||part==2.?.49:.17)*smoothstep(.79,.99,rings);
  if(part==4.&&L.x>.32)col+=vec3(.119,.091,.031);
  wet=.31;
 }
`
const paddle=`
 float phase=drive[int(individual)],power=effort[int(individual)];
 float side=sign(p.z);
 if(part>=6.){
  // Fold the blade in on recovery. Apply rotations in child-to-parent
  // order so every knee follows its hip, with identical normal transforms.
  float beat=sin(phase+.29*cos(phase));
  float recovery=.5+.5*cos(phase);
  float span=.17+.83*power;
  for(int joint=0;joint<3;joint++){
   if(part<8.-float(joint))continue;
   vec2 pivot;
   float angle;
   if(joint==0){
    pivot=vec2(-.254,.372);
    angle=-.09+span*(.17*sin(phase-.65)-.36*recovery);
   }else if(joint==1){
    pivot=vec2(-.112,.287);
    angle=span*(.27*sin(phase-.36)-.2*recovery);
   }else{
    pivot=vec2(-.038,.113);
    angle=.12+span*(.435*beat+.062);
   }
   pivot.y*=side;
   float a=-side*angle;
   mat2 turn=mat2(cos(a),sin(a),-sin(a),cos(a));
   p.xz=pivot+turn*(p.xz-pivot);
   norm.xz=turn*norm.xz;
  }
 }else if(part>1.5){
  vec2 pivot=part<3.5?vec2(.445,.091):(part==4.?vec2(.278,.086):vec2(.076,.103));
  pivot.y*=side;
  float a=side*(.072+.106*power)*sin(.59*phase+part*2.+side*.89);
  mat2 turn=mat2(cos(a),sin(a),-sin(a),cos(a));
  p.xz=pivot+turn*(p.xz-pivot);
  norm.xz=turn*norm.xz;
 }
`
export function nursery(context,targets,seed){
 for(const diver of [false,true]){
  const lengths=diver?beetleLengths:tadpoleLengths
  const drive=new Float32Array(lengths.length),effort=drive.slice()
  const swim=nurserySwim(diver,seed)
  let poses
  if(diver)context.beetleTips=lengths.map(()=>new Vector4())
  const shape=diver?beetle:tadpole
  const info=colony(context,diver?'diving-beetle':'tadpole',lengths,shape,(t,o,i)=>{
   if(i===0)poses=swim(t,context.climate.weights.w,context.climate.rain(t))
   const {p,pitch,yaw,stroke,thrust,air}=poses[i]
   o.position.copy(p)
   if(diver){
    const tip=-.49*lengths[i]
    const x=p.x+tip*cos(pitch)*cos(yaw),z=p.z-tip*cos(pitch)*sin(yaw)
    // Float with the two surface waves once the abdomen reaches the film.
    const water=1.65+.008*sin(x*4.6-z*3.61-1.8*t)+.004*cos(6.31*z+1.8*x+.95*t)
    const h=p.y+tip*sin(pitch)
    o.position.y+=air*(water+.002-h)
    context.beetleTips[i].set(x,water,z,air*smoothstep(h,1.637,1.65))
   }
   o.rotation.set(0,yaw,pitch,'YZX')
   drive[i]=stroke
   effort[i]=thrust
  },diver?enamel:tadSkin,diver?paddle:tail,null,{drive:{value:drive},effort:{value:effort}})
  closeSurface(context,info,shape)
  if(!diver){
   info.o.material.transparent=true
   info.o.material.forceSinglePass=true
  }
  portrait(context,targets,info,diver?[1.08,.094,.096]:[1.09,.124,.117],
   [diver?-2.41:2.29,diver?1.11:.748,-.25],{track:(_t,out)=>out.copy(info.o.position),still:[1.32,1.24,2.28]})
  if(diver)targets.get('diving-beetle').breathe=swim.breathe
 }
}
