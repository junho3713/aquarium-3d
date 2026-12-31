import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {anatomy,section} from './anatomy.js'

export const otterPeriod=24,otterBite=9.2
const {sin,cos,abs,PI,min,exp}=Math,tau=2*PI
const V=(x,y,z)=>new T.Vector3(x,y,z)
const brown=[.203,.148,.118],coffee=[.112,.082,.068],seal=[.094,.072,.066]
const charcoal=[.053,.042,.032],silver=[.717,.669,.568],cream=[.869,.828,.714]
const lerp=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u)
const spot=(x,y)=>exp(-x*x-y*y)
const head=V(.377,.159,-.008)

// A small number of tapered guard hairs break the silhouette. The close
// packed underfur is shaded in the rest coordinates of the same skin.
function guards(add,count,tag,sample){
 const p=[],n=[],colors=[]
 let seed=133+tag
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 for(let i=0;i<count;i++){
  const [start,normal,flow,col]=sample(rand)
  normal.normalize()
  flow.projectOnPlane(normal).normalize()
  const reach=(tag===4?.011:.014)*(.55+rand())
  const edge=V().crossVectors(flow,normal).multiplyScalar(.00032+.00054*rand())
  start.addScaledVector(normal,-.00038)
  const tip=start.clone().addScaledVector(flow,reach).addScaledVector(normal,reach*(.16+.34*rand()))
  p.push(...start.clone().sub(edge),...start.add(edge),...tip)
  n.push(...normal,...normal,...normal)
  colors.push(col,col,lerp(col,cream,.08+.147*rand()))
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('normal',new T.Float32BufferAttribute(n,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p.length/3*2),2))
 g.setIndex(Array.from({length:p.length/3},(_,i)=>i))
 add(g,(_x,_y,_z,i)=>colors[i],tag)
}

function trunk({surface,sweep,add}){
 // The back hangs in the water, the ribcage and the throat ride clear.
 // Sections run from the tailstock through the hips to the nape.
 const rows=[
  [-.48,-.061,.012,.019],[-.444,-.05,.072,.081],[-.39,-.043,.105,.118],
  [-.293,-.038,.121,.143],[-.204,-.037,.135,.154],[-.093,-.031,.142,.158],
  [.003,-.023,.142,.153],[.083,-.014,.142,.155],[.146,-.011,.139,.157],
  [.211,-.003,.129,.148],[.262,.018,.127,.136],[.311,.048,.117,.12],
  [.358,.061,.112,.115],[.406,.078,.096,.096],[.447,.093,.076,.075],[.477,.113,.046,.048],[.485,.12,.004,.003]
 ]
 function skin(u,a){
  const [x,mid,h,w]=section(rows,u)
  const fold=.0041*sin(16*u+2*sin(a))+.0027*sin(22*a+31*u)*sin(7*a-41*u)
  const ripple=fold*sin(PI*u)
  return V(x,mid+cos(a)*(h+ripple),sin(a)*(w+ripple))
 }
 const coat=(x,y,z)=>lerp(lerp(coffee,brown,.49+.29*sin(13*x+z*27)+.18*cos(52*y+.4)),
  [.469,.421,.368],.83*T.MathUtils.smoothstep(x+.061*sin(12*y),.187,.477))
 surface(65,39,skin,coat,0)
 guards(add,1410,0,rand=>{
  const u=.12+.75*rand(),a=tau*rand(),p=skin(u,a)
  return [p,V(-.16,cos(a),sin(a)),V(-1,rand()-.5,.43*sin(a*3)),coat(...p)]
 })
 sweep([[-.379,-.042,0,.047,.076],[-.449,-.05,0,.052,.073],
  [-.511,-.053,-.001,.038,.054],[-.616,-.06,.022,.028,.046],
  [-.715,-.038,.05,.025,.034],[-.791,-.017,.037,.018,.021],
  [-.837,-.015,.009,.003,.003]],coffee,1,21,5)
}

function skull({surface,sweep,add}){
 // Face space is measured from the skull centre, towards the observer.
 // Forehead, eye sockets, upper muzzle and vibrissal pads share one loft.
 const profile=[
  [-.128,-.032,.008,.006],[-.115,-.015,.061,.075],[-.087,-.005,.086,.1],
  [-.052,-.001,.098,.12],[-.014,.002,.101,.122],[.031,.002,.098,.12],
  [.062,.001,.082,.112],[.084,.0,.069,.097],[.098,-.004,.055,.085],
  [.114,-.011,.045,.079],[.129,-.017,.038,.073],[.14,-.022,.029,.061],
  [.145,-.024,.017,.035],[.147,-.021,.001,.002]
 ]
 const face=(x,y,z)=>V(x,y,z).add(head)
 function skin(u,a){
  const [z,mid,h,w]=section(profile,u)
  const x=w*sin(a)*(1-.052*cos(a)),y=mid+h*cos(a)*(1+.163*sin(a)**2)
  const dx=abs(x)-.058
  const orbit=.006*spot(dx/.018,(y-.025)/.014)
  const brow=.005*spot(dx/.032,(y-.044)/.013)
  const pad=.017*spot((abs(x)-.037)/.027,(y+.024)/.029)
  const cleft=.011*spot(x/.011,(y+.033)/.022)
  const water=.00096*sin(31*a+u*13)*sin(23*u-a*9)
  return face(x,y,z+T.MathUtils.smoothstep(z,.031,.081)*(brow-orbit+pad-cleft)+water)
 }
 function color(x,y,z){
  x=abs(x-head.x);y-=head.y;z-=head.z
  const pale=.669*spot((x-.097)/.076,(y+.015)/.082)+.55*spot(x/.115,(y-.09)/.059)
  const muzzle=.82*T.MathUtils.smoothstep(z,.067,.141)
  const mask=spot((x-.058)/.027,(y-.025)/.022)*T.MathUtils.smoothstep(z,.055,.079)
  const bridge=spot(x/.032,(y-.021)/.052)*T.MathUtils.smoothstep(z,.089,.129)
  const tone=lerp([.388,.304,.251],silver,min(1,pale+muzzle))
  return lerp(tone,coffee,.84*mask+.42*bridge)
 }
 surface(60,60,skin,color,4)
 guards(add,2470,4,rand=>{
  const a=tau*rand(),u=.15+.62*rand()
  let p=skin(u,a)
  // Part long guard hairs around the wet rim of each eye.
  if(p.z>.043&&abs(abs(p.x-head.x)-.058)<.023&&abs(p.y-head.y-.025)<.014)
   p=skin(.42,a)
  const normal=p.clone().sub(head)
  const away=V(1.17*sin(a),.91*cos(a)-.31,-.54-rand())
  return [p,normal,away,lerp(color(...p),cream,.34*rand())]
 })
 // Find the skin itself so neither whisker roots nor eyelids hover.
 function front(x,y){
  let lo=.34,hi=1
  for(let j=0;j<13;j++){
   const u=.5*(lo+hi),[,mid,h,w]=section(profile,u)
   // Invert the rounded cheek cross section, including its vertical
   // bulge. Otherwise the lower rows start outside the vibrissal pads.
   const c=latitude((y-mid)/h)
   if((x/(w*(1-.052*c)))**2+c*c>1)hi=u
   else lo=u
  }
  const [,mid,h,w]=section(profile,lo)
  const c=latitude((y-mid)/h)
  return skin(lo,Math.atan2(x/(w*(1-.052*c)),c))
 }
 function latitude(q){
  if(abs(q)>=1)return q
  let c=q
  for(let i=0;i<3;i++)c=q/(1+.163*(1-c*c))
  return c
 }
 const jaw=[[.012,-.056,.032,.071],[.067,-.052,.032,.076],
  [.104,-.052,.025,.065],[.126,-.054,.018,.052],[.137,-.054,.012,.034],[.142,-.052,.001,.015]]
 surface(20,28,(u,a)=>{
  const [z,y,h,w]=section(jaw,u)
  return face(w*sin(a),y+h*cos(a),z)
 },[.529,.445,.358],5)
 // The inner mouth stays dark as the lower jaw drops away.
 surface(12,23,(u,a)=>face(.057*(1-u*.36)*sin(a),-.046+.008*cos(a),.083+.058*u),[.113,.049,.044],6)
 const nose=[[.021,.111,.008,.006],[.017,.126,.017,.014],[.009,.14,.024,.015],
  [.001,.146,.03,.016],[-.008,.151,.032,.014],[-.015,.149,.026,.012],[-.02,.144,.012,.006]]
 surface(16,32,(u,a)=>{
  const [y,z,w,h]=section(nose,u)
  const x=w*sin(a),pit=spot((abs(x)-.019)/.007,(y+.007)/.005)
  return face(x,y,z+h*cos(a)-.004*pit)
 },[.097,.091,.088],9)
 for(const s of [-1,1]){
  // Low, folded pinna with an inward crease and a darker concha.
  surface(11,21,(u,a)=>{
   const r=.0165*sin(u*PI*.823)+.0014
   const lip=.022*sin(u*PI)**2-.008*u
   return face(s*(.106+lip-.42*r*sin(a)),.018+1.38*r*cos(a),-.056+r*sin(a)+.005*lip)
  },(x,y,z,i)=>i%12<4?seal:lerp(coffee,silver,.29),11)
  const eye=front(s*.058,.025)
  const point=(x,y,z)=>eye.clone().add(V(s*(x*.858+z*.514),y,z*.858-x*.514))
  // Short almond-shaped wet cornea, nested below the upper lid.
  surface(12,21,(u,a)=>{
   const r=sin(PI*u)**.72
   return point(.0117*(2*u-1),.0084*r*cos(a)-.0011*(u-.5),.0016+.0054*r*sin(a))
  },[.041,.026,.017],7)
  for(const high of [-1,1]){
   const rows=Array.from({length:9},(_,i)=>{
    const u=i/8,r=sin(PI*u)**.74
    return [...point(.0123*(2*u-1),high*r*.0082-.0011*(u-.5),.0008+.0024*r),.0014+.0011*r]
   })
   sweep(rows,high>0?seal:[.219,.157,.109],8,6,2)
  }
  // The upper rim overhangs a pair of narrow angled nostrils.
  surface(8,12,(u,a)=>face(s*(.01+.019*u),-.003-.009*u+.0041*cos(a)*sin(PI*u),
    .163-.005*u-.008*u*u+.0029*sin(a)*sin(PI*u)),[.014,.012,.011],10)
  // Rows of mystacial whiskers. The lower ones angle down over the
  // chin while the upper ones fan out beyond the cheeks.
  for(let row=0;row<3;row++)for(let i=0;i<9;i++){
   const x=.017+.0056*i+.0016*row,y=-.035+.0093*row+.0024*sin(4*i+s)
   const p=front(s*x,y)
   const len=.052+.057*i/8+.013*sin(17*row+i*3+s)
   const tilt=.122*(row-1)+.173*sin(i*2.41+s+row*.91)
   const rows=Array.from({length:5},(_,j)=>{
    const v=j/4
    return [p.x+s*len*v,p.y+len*v*(tilt+.16-.432*v),p.z-.0012+len*v*(.698-.521*v),.00051*(1-.886*v)]
   })
   const hair=sweep(rows,lerp(silver,cream,.59+.33*sin(i*4)),12,4,2)
   const uv=hair.attributes.uv
   for(let j=0;j<uv.count;j++)uv.setY(j,j%9/8)
  }
  for(let i=0;i<5;i++){
   const p=front(s*(.046+i*.006),.052+.003*cos(i))
   sweep([[...p,.00037],[p.x+s*.014,p.y+.013,p.z+.017,.00021],
    [p.x+s*(.025+i*.004),p.y+.022-i*.004,p.z+.026,.0001]],cream,12,4,2)
  }
 }
}

function limbs({sweep,add,grid}){
 for(const s of [-1,1]){
  const row=(x,y,z,r,w=r)=>[x,y,z*s,r,w]
  // Hip, hock and broad hind foot. On each foot the outside digit is
  // longest. The membrane between adjacent digits bows under load.
  sweep([row(-.26,-.036,.073,.058),row(-.336,-.032,.084,.081,.068),
   row(-.396,-.028,.095,.071,.068),row(-.442,.019,.079,.044,.045),
   row(-.469,.042,.082,.036,.053),row(-.507,.064,.092,.026,.058),
   row(-.531,.087,.101,.013,.049)],brown,2,17,4)
  const foot=(j,u)=>{
   const t=j-2
   return V(-.49-u*(.103+.009*t),.061+.006*t+u*(.078+.009*t)+.021*sin(PI*u),
    s*(.091+.028*u+t*(.016+.011*u)))
  }
  for(let i=0;i<5;i++){
   const toe=Array.from({length:5},(_,j)=>{
    const v=j/4
    return [...foot(i,v),(.018-.009*v)*(j===4?.77:1),.017-.009*v]
   })
   sweep(toe,i===4?coffee:seal,2,9,3)
   const p=foot(i,1)
   sweep([[...p,.0056],[p.x-.007,p.y+.004,p.z,.0031],[p.x-.01,p.y+.003,p.z,.0005]],charcoal,3,6)
   if(i<4)add(grid(6,7,(u,v)=>{
    const p=foot(i+u,v*(.944-.098*sin(PI*u)))
    p.y-=.006*sin(PI*u)*v
    return p
   }),[.186,.119,.078],3)
  }
  // The elbow sits outside the ribcage. Both wrists curve back towards
  // the clam. Weight along the arm gives the shoulder a fixed socket.
  const arm=sweep([row(.236,.006,.089,.049),row(.204,.031,.133,.051),
   row(.146,.054,.153,.044),row(.097,.079,.15,.039),row(.073,.112,.119,.033),
   row(.066,.14,.089,.032,.037),row(.065,.15,.066,.024,.032)],brown,16,17,4)
  const uv=arm.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setY(i,(i%25)/24)
  for(let i=0;i<5;i++){
   const x=.025+.019*i,y=.152+.007*sin(.77*i),z=.038+.004*abs(i-2)
   sweep([row(.066+(x-.066)*.71,.135,.084,.012),row(x,y,.068,.0135),
    row(x-.001,y+.011,z+.012,.011),row(x+.001,y+.009,z,.0088),
    row(x+.002,y+.005,z-.006,.0034)],coffee,17,8,3)
   sweep([row(x+.002,y+.012,z,.0039),row(x+.004,y+.01,z-.007,.0027),
    row(x+.005,y+.005,z-.009,.0004)],[.333,.246,.158],18,5)
  }
 }
}

const dish=V(.071,.148,.006)
function shell({surface}){
 // Two surfaces meet at a wavy margin. The pearly interior is exposed
 // between the paws, with the morsel seated against the raised lip.
 for(const side of [-1,1]){
  surface(11,44,(u,a)=>{
   const x=cos(a),z=sin(a),r=.001+.999*u
   const rib=(.0013+.0011*cos(21*a))*r*r
   const rise=.024*r*r+.01*x*r+rib*r
   return V(.063*r*x,rise-.01-(side<0?.011*(1-r*r):0),.044*r*z*(1-.17*x)).add(dish)
  },side<0?[.312,.26,.233]:[.72,.662,.571],side<0?13:14)
 }
 surface(15,20,(u,a)=>{
  const r=.016*sin(PI*u)**.68*(.91+.16*sin(5*a+16*u))
  return V(-.014+.071*u,.001+.016*u+.73*r*cos(a),1.36*r*sin(a)).add(dish)
 },[.748,.406,.185],15)
}

// One pose per animal per frame. The mouth and both paws share the
// same target even while the head is turning. Keep the clock seekable
// for the guide camera and the instant replay of a bite.
const step=(a,b,x)=>T.MathUtils.smoothstep(x,a,b)
export function feedingPose(time,out=Array.from({length:5},()=>new T.Vector4())){
 const cycle=time-otterPeriod*Math.floor(time/otterPeriod),bite=cycle-otterBite
 const reach=step(-2.31,-.15,bite)*(1-step(1.93,4.07,bite))
 const look=step(-3.54,-.36,bite)*(1-step(2.27,5.41,bite))
 const breath=.68*sin(1.53*time)+.32*sin(2.77*time+.7)
 const chew=step(-.3,.04,bite)*(1-step(1.86,3.8,bite))
 const jaw=.087+.063*breath+.736*chew*(.57+.43*cos(8.7*bite))
 const glance=.38+.21*sin(.53*time)+.108*cos(1.216*time)
 const yaw=glance+(1.48-glance)*look+.027*sin(.94*time)
 const pitch=(-.054+.112*sin(.983*time))*(1-look)+.115*look+.052*jaw
 const shift=out[0].set(-.003*look,.085*look+.004*breath,.002*cos(1.23*time),jaw)
 const turn=out[1].set(cos(yaw),sin(yaw),cos(pitch),sin(pitch))
 // Rotate the point between the lips by the same pitch and yaw as
 // the skull. Bring the raised edge of the valve, not its centre, here.
 const up=-.041*turn.z-.146*turn.w,forward=.146*turn.z-.041*turn.w
 out[2].set(
  (head.x+shift.x-forward*turn.y-.053-dish.x)*reach,
  (head.y+shift.y+up-.018-dish.y)*reach+.004*breath*(1-reach)+.039*sin(PI*reach),
  (head.z+shift.z+forward*turn.x-dish.z)*reach+.003*sin(1.63*time)*(1-reach),
  reach)
 const stroke=step(15.31,17.12,cycle)*(1-step(19.17,21.39,cycle))
 const pull=(cycle-17.11)*2.09
 const at=cycle<6?3.81:cycle<12?9.31:cycle<18?15.47:20.54
 const blink=step(at-.085,at,cycle)*(1-step(at,at+.14,cycle))
 out[3].set(stroke*(2.72+.31*sin(pull)),stroke*.064*cos(pull),stroke,min(1,blink+.21*chew))
 // Two small bites pull flesh off the raised lip. The paw scoops
 // the next piece out of the deeper end as it returns to the shell.
 const eaten=(.54*step(.06,.37,bite)+.46*step(.785,1.123,bite))*(1-step(20.74,22.33,cycle))
 out[4].set(breath,eaten,.006*sin(5.08*time)+.003*chew*cos(8.7*bite),.003*cos(3.91*time))
 return out
}

const declarations=`
 uniform float otterPhase,otterPelt,otterLift;
 uniform vec4 otterPose[5];
 varying float waterHeight;
 varying vec3 furLight;
`
const joints=`
 mat2 turnOtter(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
`
const pose=`
 float time=t+otterPhase;
 float part=U.x;
 float side=sign(p.z);
 vec3 skull=vec3(${head.toArray().join(',')});
 vec3 dish=vec3(${dish.toArray().join(',')});
 vec3 shift=otterPose[0].xyz;
 float jaw=otterPose[0].w,breath=otterPose[4].x;
 vec4 turn=otterPose[1];
 mat2 yaw=mat2(turn.x,turn.y,-turn.y,turn.x);
 mat2 nod=mat2(turn.z,turn.w,-turn.w,turn.z);
 if(part<.5){
  float neck=smoothstep(.208,.403,p.x);
  p+=shift*neck;
  p.y+=.005*breath*smoothstep(.0,.109,p.y)*(1.-neck);
 }else if(part<1.5){
  float h=smoothstep(.427,.848,-p.x);
  p.z+=h*.052*sin(1.61*time+11.*p.x);
  p.y+=h*.036*cos(1.1*time+8.*p.x);
 }else if(part<3.5){
  float h=smoothstep(.33,.505,-p.x);
  float kick=time*1.77+side*1.73+.53*sin(.97*time);
  mat2 ankle=turnOtter(h*(.161*sin(.787*time+side)+.321*sin(kick)));
  mat2 sweep=turnOtter(-h*side*(.088+.13*cos(kick)));
  vec3 root=vec3(-.417,.003,.092*side);
  p-=root;
  p.xy=ankle*p.xy;norm.xy=ankle*norm.xy;
  p.xz=sweep*p.xz;norm.xz=sweep*norm.xz;
  p+=root;
 }else if(part<12.5){
  p-=skull;
  if(part==5.||part==6.){
   float a=smoothstep(.045,.137,p.z)*jaw;
   p.y-=a*(part==5.?.021:.009);
   p.z-=.005*a;
  }
  if(part==7.||part==8.){
   float close=otterPose[3].w;
   p.y=mix(p.y,.025,.986*close);
   p.z-=close*(part==7.?.008:.002);
  }
  if(part==12.){
   p.yz+=otterPose[4].zw*U.y*U.y;
  }
  p.yz=nod*p.yz;norm.yz=nod*norm.yz;
  p.xz=yaw*p.xz;norm.xz=yaw*norm.xz;
  p+=skull+shift;
 }else{
  float weight=part==16.?smoothstep(.08,.856,U.y):1.;
  if(part==15.){
   float eaten=otterPose[4].y;
   p.x-=eaten*.032*smoothstep(-.014,.057,p.x-dish.x);
   p.yz=mix(p.yz,dish.yz-vec2(.005,0.),.49*eaten);
  }
  p+=otterPose[2].xyz*weight;
  if(part>=16.&&side>0.){
   mat2 roll=turnOtter(weight*otterPose[3].x);
   vec2 joint=vec2(.057,.158);
   p.yz=joint+roll*(p.yz-joint);
   norm.yz=roll*norm.yz;
   p.x+=weight*otterPose[3].y;
  }
 }
 // The wet fringe stays level as the shoulders rock and the paws roll.
 waterHeight=(mat3(modelMatrix)*p).y+otterLift;
 furLight=normalize(mat3(modelMatrix)*vec3(-.56,.81,.34));
`

const skin=`
 float part=floor(U.x+.5);
 bool face=part>=4.&&part<12.5;
 vec3 local=L-vec3(.377,.159,-.008);
 vec2 q=face?vec2(local.x,local.y+.37*local.z):vec2(L.x,L.y+.73*L.z);
 // The coat opens out from the bridge of the nose. On the torso, the
 // slicked hairs lie in the direction of the spine in overlapping locks.
 vec2 coat=face?vec2(local.z+.51*local.y,local.x*(1.-2.9*local.y)+.32*local.y):q;
 vec2 crossCoat=face?vec2(local.z-.57*local.y,local.x+.359*local.y):L.zy+vec2(-.23,.63)*L.x;
 float rake=fb(crossCoat*43.)-.5;
 coat.y+=.0042*rake;
 float lock=.53*n(coat*vec2(52.,94.))+.47*n(crossCoat*vec2(61.,118.));
 // Filter the thin hairs when an entire lock fits inside one pixel.
 // Fur on the forehead parts over the bridge and sweeps down the cheeks.
 float wisps=texture(randomMap,coat*vec2(.412,1.594)+.0031*lock).r;
 float fibre=texture(randomMap,crossCoat*vec2(.729,1.534)+.0021*wisps).g;
 float fleck=texture(randomMap,(q+vec2(.51,-.238)*L.z)*2.53+.0022*lock).b;
 float wet=1.-smoothstep(-.023,.054,waterHeight+.009*wisps);
 float dark=1.-smoothstep(-.156,-.017,waterHeight);
 vec3 Nw=microNormal(P,norm,.00097*lock+.00036*wisps+.00017*fibre);
 vec3 key=normalize(furLight);
 float diffuse=sat(dot(Nw,key));
 float edge=pow(sat(1.+dot(rd,Nw)),3.);
 float reflection=sat(dot(reflect(rd,Nw),key));
 float shine=pow(reflection,29.)+.6*pow(reflection,82.);
 vec3 sky=vec3(.61,.766,.874);
 vec3 lighting=vec3(.552,.522,.494)+vec3(.79,.723,.582)*diffuse;
 lighting+=sky*(.15*top+.132*sat(-Nw.y));
 float guard=smoothstep(.593,.921,.412*fibre+.358*wisps+.23*fleck);
 float stretch=pow(sat(.49*lock+.51*wisps),2.);
 vec3 base=B*(.094+.482*lock+.436*wisps+.408*fibre+.461*fleck+.326*rake);
 base+=vec3(.223,.217,.209)*guard;
 if(face){
  float crown=smoothstep(-.073,.066,local.y+.047*rake);
  float pad=smoothstep(.094,.142,local.z);
  base*=mix(vec3(.926,.94,.986),vec3(.651,.61,.585),otterPelt*(1.-.74*pad));
  base+=vec3(.064,.069,.078)*crown*(.348+guard)*(1.-otterPelt);
 }else base*=mix(vec3(1.),vec3(.796,.781,.778),otterPelt);
 col=base*lighting;
 col+=sky*(.103*edge+.207*shine)*(.187+stretch+guard*.38);
 // Contact shade below the forepaws, jaw and flipper folds.
 if(part==0.){
  vec3 cradle=vec3(L.x-.108,L.y-.143,abs(L.z)-.084)/vec3(.106,.061,.06);
  cradle.xy-=otterPose[2].xy*vec2(7.,11.);
  float lift=otterPose[3].z*smoothstep(.0,.088,L.z);
  col*=1.-.48*(1.-lift)*exp(-dot(cradle,cradle));
  col*=1.-.38*smoothstep(.173,.324,L.x);
 }else if(part==4.){
  // The dark line between the pads stays on the skin through a bite.
  float crease=1.-smoothstep(.0007,.0036,abs(local.x+.0007*rake));
  float lips=1.-smoothstep(.0,.004,abs(local.y+.047+.074*abs(local.x)));
  col*=1.-.544*max(crease*(1.-smoothstep(-.02,-.009,local.y)),lips)*smoothstep(.115,.14,local.z);
 }else if(part==7.){
  // Wet dark iris, with a reflected strip of sky above the pupil.
  vec3 refl=reflect(rd,norm);
  float strip=smoothstep(.22,.68,refl.y)*(1.-smoothstep(.77,.93,refl.y));
  col=B*(.811+.89*diffuse)+sky*(.146*strip+.082*edge+.491*pow(reflection,47.));
 }else if(part==8.||part==9.||part==10.||part==6.){
  float pore=n(q*835.);
  col=B*(.74+.466*pore)*lighting;
  col+=sky*(.074*edge+.269*shine)*(.18+.82*step(8.5,part)*(1.-step(9.5,part)));
  if(part==9.)col+=.093*sky*smoothstep(-.012,.017,local.y)*(.39+.88*pore);
 }else if(part==12.){
  col=B*(.68+.32*diffuse)+.11*edge;
 }else if(part>=13.&&part<=15.){
  vec2 xy=L.xy-vec2(.071,.154);
  float a=atan(L.z-.006,xy.x+.063);
  float r=length(vec2(xy.x,(L.z-.006)*1.34));
  float ring=.5+.5*sin(931.*r+.84*lock);
  float groove=.5+.5*sin(48.*a+3.*r);
  col=B*lighting*(.71+.16*ring+.21*groove+.07*fibre);
  if(part==14.)col+=vec3(.093,.149,.156)*(.64*edge+shine);
  if(part==15.)col+=vec3(.294,.247,.216)*shine;
 }else if(part==3.||part==18.){
  col=B*lighting*(.86+.24*wisps)+sky*(.1*edge+.23*shine);
 }
 col*=1.-.23*wet;
 col+=sky*wet*(.23*shine+.078*edge);
 col=mix(col,col*vec3(.54,.808,.88)+vec3(.029,.109,.126),dark);
 float waterEdge=abs(waterHeight+.007*(wisps-.5)+.004*rake);
 col+=sky*(.105+.276*stretch)*(1.-smoothstep(.001,.008,waterEdge));
`

export function seaOtter({grid,paint,material}){
 const pieces=[]
 function add(g,color,tag=0){
  paint(g,color)
  const uv=g.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,tag,0)
  pieces.push(g)
  return g
 }
 const parts={...anatomy({grid,add,V}),grid,add}
 trunk(parts)
 skull(parts)
 limbs(parts)
 shell(parts)
 const geometry=mergeGeometries(pieces)
 const mat=material(skin,pose,{},{otterPhase:{value:0},otterPose:{value:feedingPose(0)},otterPelt:{value:0},otterLift:{value:0}},declarations,declarations+joints)
 return [geometry,mat]
}
