import {drift,flow,shoalTime} from './habitat-motion.js'
import {section} from './anatomy.js'
import {colony,portrait,pulse,wrap} from './brook-kit.js'
import {Vector3} from 'three'

const {sin,cos,PI}=Math
// Transverse sections from the lips to the peduncle. A sculpin's head
// is substantially broader than the rest of the body, even in plan.
const trout=[
 [.5,.008,.006,.009],[.46,.016,.041,.035],[.386,.022,.073,.054],
 [.304,.017,.096,.067],[.157,.012,.112,.075],[-.025,.011,.105,.064],
 [-.177,.008,.077,.048],[-.28,.006,.051,.029],[-.342,.007,.045,.019]
]
const bottom=[
 [.5,-.036,.009,.029],[.458,-.019,.052,.093],[.397,-.006,.079,.124],
 [.306,.008,.095,.138],[.166,.003,.097,.109],[.037,0,.086,.077],
 [-.129,-.005,.068,.043],[-.256,-.014,.046,.024],[-.34,-.016,.036,.016]
]
export function fishForm({surface,grid,V,add,oval,line},species){
 const flat=species==='sculpin',chub=species==='chub'
 const h=chub?.8:1
 const fin=[.57,.51,.34],dark=[.167,.151,.103]
 const rows=flat?bottom:trout
 const at=(u,a)=>{
  const [x,y,height,width]=section(rows,u)
  return V(x,h*(y+height*cos(a)),width*sin(a)*h)
 }
 surface(chub?24:40,chub?14:22,at,[1,1,1])
 // Encode ray position and distance from the base for the fin membrane.
 function fan(n,fn){
  // The rays are straight from root to rim. Keep the full outline and
  // only subdivide the span enough for swimming deformation.
  add(grid(n,3,(u,v)=>fn(u,v)),(x,y,z,i)=>[i%(n+1)/n,Math.floor(i/(n+1))/3,0],1)
 }
 fan(20,(u,v)=>{
  const l=2*u-1
  const fork=flat?.05*(1-l*l):(.069+(chub?.034:0))*(1-Math.abs(l))
  return [-.31-v*(.205-fork),h*((flat?-.016:.006)+l*(.034+v*(flat?.053:.096))),.009*sin(4*u)*v]
 })
 function dorsal(a,b,base,tip,reach){
  fan(14,(u,v)=>[a+(b-a)*u-v*reach,base(u)+tip*v*(.7+.3*sin(PI*u)-.43*u),0])
 }
 if(flat){
  dorsal(.178,-.012,()=>.064,.102,.054)
  dorsal(.009,-.301,u=>.068-.058*u,.082,.047)
 }else{
  dorsal(.096,-.064,()=>.086*h,.129*h,.069)
  if(!chub)dorsal(-.216,-.267,()=>.057,.037,.031)
 }
 dorsal(-.12,-.264,u=>h*(-.059+.045*u),-.094*h,.045)
 for(const s of [-1,1]){
  fan(14,(u,v)=>{
   const f=flat?.251:.166
   return [.272-.049*u-f*v*(.75+.25*sin(PI*u)),h*(-.01-.034*u+v*(flat?.104-.212*u:-.016-.07*u)),
    s*(flat?.102+.147*v*(.78+.22*sin(PI*u)):.052*h+.064*v)]
  })
  fan(7,(u,v)=>[.008-.046*u-.093*v,-.072*h-.05*v*(1-.51*u),s*(.029+.051*v)])
  const x=flat?.391:.401,y=(flat?.063:.042)*h,z=(flat?.073:.051)*h
  oval(x,y,s*z,.023,.022,.011,[.201,.192,.139],3,0,10,6)
  oval(x+.001,y+.001,s*(z+.005),.019,.018,.011,[.624,.534,.332],3,0,10,6)
  oval(x+.003,y+.001,s*(z+.011),.0138,.0131,.009,[.009,.015,.017],4)
  const mouth=flat?[[.499,-.034,0],[.479,-.029,.063*s],[.45,-.03,.101*s],[.385,-.044,.118*s]]:
   [[.499,.008,0],[.476,.001,.026*s],[.441,-.004,.042*s],[chub?.424:.388,-.008,.051*s]]
  line(mouth.map(([x,y,z])=>[x,h*y,flat?z:z*h,Math.max(.12,1.-Math.abs(.481-x)*8)]),.0022,dark,2,6,3)
  const gill=[.894,1.196,1.457,1.731,1.94,2.188,2.523].map((a,i)=>{
   const p=at([.374,.393,.41,.414,.41,.397,.369][i],a*s)
   return [p.x,p.y,p.z,.296+.704*sin(i*.524)]
  })
  line(gill,.0026,[.263,.26,.193],2,6,3)
  line(gill.map(([x,y,z])=>[x+.004,y,z]),.0013,fin,2,5,3)
 }
}
function skin(id){
 const trout=id==='amago',flat=id==='sculpin'
 return `
 if(part==0.){
  float back=L.y+.016*(mottling-.5);
  float stripe=sin(L.x*13.+individual)*.006;
  float silver=.75+.272*dust+.034*sin(L.x*416.+sin(L.y*291.));
  vec2 scaleUV=vec2(103.*L.x,154.*L.y)+.147*mottling;
  scaleUV.x+=.5*mod(floor(scaleUV.y),2.);
  vec2 scales=fract(scaleUV)-.5;
  float arc=length(vec2(scales.x+.216,.877*scales.y));
  float flake=smoothstep(.39,.498,arc)*(1.-smoothstep(.492,.558,arc));
  silver+=.107*flake*(1.-smoothstep(.23,.31,L.x));
  col=mix(vec3(.915,.844,.682),vec3(.534,.633,.526),smoothstep(-.085,.002,back));
  col=mix(col,vec3(.168,.246,.175),smoothstep(.014,.098,back));
  ${flat?`
   float bars=sin(L.x*32.+mottling*7.+individual);
   col=mix(vec3(.213,.154,.092),vec3(.671,.553,.356),smoothstep(.14,.87,mottling+.212*bars));
   col*=.89+.23*sin(128.*L.x+62.*L.z+9.*mottling);
   col=mix(col,vec3(.795,.711,.539),1.-smoothstep(-.084,-.046,back));
   wet=.34;
  `:trout?`
   vec2 spot=vec2((L.x+.284)*13.1,(back-.01-stripe)*11.7);
   float mark=length(vec2(fract(spot.x)-.5,spot.y*.73));
   col=mix(col,vec3(.088,.187,.233),.77*(1.-smoothstep(.205,.375,mark))*step(L.x,.275));
   for(int row=0;row<2;row++){
    vec2 coords=vec2(L.x,L.y)*vec2(21.,27.)+float(row)*vec2(.371,.5);
    vec2 key=floor(coords)+individual*13.;
    vec2 pos=fract(coords)-.5+.56*(ns(key).xy-.5);
    float r=length(pos);
    float dots=(1.-smoothstep(.137,.22,r))*smoothstep(.39,.74,n(key+43.));
    col=mix(col,vec3(.062,.068,.035),dots*smoothstep(.036,.068,back)*(1.-smoothstep(.31,.411,L.x)));
    if(back>-.07&&back<.072&&L.x<.258){
     dots*=smoothstep(-.072,-.038,back)*(1.-smoothstep(.036,.072,back))*.93;
     col=mix(col,vec3(1.,.882,.572),.54*dots);
     col=mix(col,vec3(1.,.181,.048),dots*(1.-smoothstep(.103,.176,r)));
    }
   }
  `:`
   float band=sin(73.*L.x+L.y*19.+mottling*2.);
   float flank=1.-smoothstep(.014,.061,abs(back-stripe));
   col=mix(col,mix(vec3(.147,.496,.576),vec3(.963,.449,.267),smoothstep(.25,.83,band)),flank*.89);
   col+=vec3(.071,.188,.201)*(1.-smoothstep(.003,.008,abs(back-.034)));
  `}
  col*=silver;
  col+=vec3(.175,.189,.187)*pow(sat(dot(shineDir,vec3(.0,.8,.6))),4.);
 }else if(part==1.){
  float ribs=pow(.5+.5*cos(B.x*75.4),3.);
  col=${flat?'mix(vec3(.345,.243,.134),vec3(.712,.615,.393),smoothstep(.36,.66,mottling+.18*sin(28.*B.y)))':
   trout?'mix(vec3(.527,.477,.314),vec3(.851,.582,.295),smoothstep(.002,.097,-L.y))':
   'mix(vec3(.542,.519,.412),vec3(.983,.314,.166),smoothstep(-.01,.083,-L.y))'};
  col*=.84+.232*ribs+.137*dust;
  col=mix(col,vec3(.169,.339,.288),B.y*(.51-.302*ribs));
 }else if(part==4.)wet=1.25;
 else if(part==3.)col*=.662+.419*dust+.135*sin(244.*L.y+116.*L.x);
 `
}
function swim(bottom,live){
 return `
 float tail=1.-smoothstep(-.56,.288,p.x);
 float phase=age*(${bottom?'5.8':'14.7'}+.85*sin(individual))+.79*sin(age*2.17)+7.05*p.x;
 float strokeSize=${bottom?'.036':'.088'};
 ${live?`
 vec3 pulse=brookStroke[int(individual)];
 phase=pulse.x+7.05*p.x;
 strokeSize*=.092+1.108*sqrt(pulse.y);
 // Keep the gill cover moving while the tail is quiet.
 float cover=1.-smoothstep(.009,.047,abs(p.x-.296));
 p.z+=sign(p.z)*.0017*cover*sin(5.41*age+individual);
 p.z+=pulse.z*tail*tail;
 norm.x+=norm.z*2.36*pulse.z*tail;`:''}
 p.z+=strokeSize*tail*tail*sin(phase);
 norm.x-=norm.z*7.05*strokeSize*tail*tail*cos(phase);
 p.x+=.11*strokeSize*tail*sin(phase*2.);
 `
}
const stations=[-3.62,-5.12,-1.856,-.94,1.91,3.344,5.736]
export function amagoPose(t,out,i=0){
 const a=flow(t,i+22)+i*1.42
 // Hold station below the ayu. At the outer rocks turn earlier to
 // leave room for the shoulders of the submerged bank.
 const edge=i===1||i===6
 const front=.5+.5*cos(.181*a+2.14*i+.69*drift(.049*a,14+i))
 const near=(edge?-2.023:-1.024)-(edge?.016:.236)*(1+drift(.048*a,i))
 const far=-2.46-.362*(1+drift(.058*a,7+i))
 const slip=(i===2||i===4 ? .134 : .041)*drift(.073*a,i+43)
 return out.set(stations[i]+slip+.143*sin(.68*a)+.038*sin(1.69*a),
 .792+.024*cos(.93*a)+.009*sin(i*5.8),far+(near-far)*front+.075*sin(.65*a))
}
// One chub on either side breaks formation to inspect the gravel.
// The nearby shrimp use this same phase for their escape response.
const feedingTime=(t,side)=>wrap(t+(side>0?6.5:0),13)
export function forage(t,side){
 return pulse(1.7,3.58,3.9,6.18,feedingTime(t,side))
}
const spacing=[0,.427,.861,1.439,1.918,2.567]
export function chubPose(t,out,i=0){
 const lane=i%6,s=i<6?1:-1
 const u=shoalTime(t,7+s,lane,i),a=u+lane*.646
 const dive=lane===2?forage(t,s):0
 // Pass in front of the ayu before dropping to the shrimp bed.
 const seek=lane===2?pulse(.14,2.41,5.72,8.03,feedingTime(t,s)):0
 const x=1.904+spacing[lane]+.194*drift(t*.069,s)+.371*sin(u*.51)+.054*cos(1.9*a)
 const y=1.503+.016*sin(a*2.2)+.012*cos(lane*3)
 const turn=.204*a+s*1.29+.64*drift(.087*a,lane+s)
 const laneZ=-1.56-.092*sin(.76*a)-.153*(lane%3)+.437*(1+cos(turn))
   -.186*(1-cos(turn))*drift(.076*a,s)
 const z=laneZ*(1-seek)-.97*seek
 return out.set(s*(x*(1-dive)+2.71*dive),y*(1-dive)+.656*dive,z*(1-dive)-.729*dive)
}
export function sculpinPose(t,out,i=0){
 const a=wrap(flow(t,18+i,.65)+4.5*i,19)
 const lunge=pulse(3.1,3.7,11,14,a)
 return out.set([-1.63,1.89,-3.22,3.21][i]+.185*lunge,
  .429+.031*sin(PI*lunge),-.463-.078*lunge)
}
export function brookFish(context,targets){
 // Face the local current even on a downstream glide. Sample either
 // side of a stroke so a chub turns into its dive without a pivot.
 const before=new Vector3(),after=new Vector3(),stroke=.28
 function heading(pose,t,i,side){
  pose(t-stroke,before,i)
  pose(t+stroke,after,i)
  const dx=.62*2*stroke+side*(after.x-before.x)
  return (side<0?PI:0)-side*Math.atan2(after.z-before.z,dx)
 }
 function add(id,lengths,pose,lens,point,still,motion){
  const {brook}=context
  const agents=lengths.map((length,i)=>{
   const p=pose(0,new Vector3(),i)
   if(id==='sculpin')return brook?.bottomDweller(id,p.x,.429,-.486,i%2?PI-.27:-.32,length)
   if(id==='chub'&&length<.12){
    const x=(i<6?-1:1)*(i%6===1?.325:.974)
    return brook.swimmer(id,[x,1.312+.127*cos(3.72*i),-2.76+.621*sin(4.83*i)],length)
   }
   if(id==='amago'&&Math.abs(p.x)>3.36)p.z=Math.min(-2.437,p.z)
   if(id==='chub')p.set((i<6?1:-1)*(1.94+.446*(i%6)),1.483,-1.42+.224*(i%3))
   return brook?.swimmer(id,p.toArray(),length,id==='amago'?null:6+Math.floor(i/6))
  })
  const stroke=brook?lengths.map(()=>new Vector3()):null
  const animate=brook?(t,o,i)=>{
   const a=agents[i]
   if(id==='sculpin')stroke[i].set(5.8*t+6*i,a.effort,0)
   else if(a.grip)stroke[i].set(22*t,.27,0)
   else stroke[i].set(a.phase,Math.min(1,a.v.length()*1.65+Math.abs(a.bank)),a.bank*.53)
   if(id==='sculpin')brook.groundPose(agents[i],o)
   else brook.pose(agents[i],o)
  }:motion
  const rig=brook?{...context,skinVertex:`uniform vec3 brookStroke[${lengths.length}];`}:context
  const info=colony(rig,id,lengths,k=>fishForm(k,id),animate,skin(id),swim(id==='sculpin',!!brook))
  if(brook)info.o.material.uniforms.brookStroke={value:stroke}
  portrait(context,targets,info,lens,point,{track:brook?(t,out)=>out.copy(info.o.position):pose,still})
 }
 add('amago',[.386,.327,.35,.307,.344,.363,.314],amagoPose,[1.99,.27,.53],[-3.62,.792,-1.96],[2.61,.76,1.37],
  (t,o,i)=>{
   amagoPose(t,o.position,i)
   o.rotation.set(.057*sin(1.1*t+i),heading(amagoPose,t,i,i<4?-1:1),.051*cos(.94*t+i),'YZX')
  })
 add('chub',Array.from({length:12},(_,i)=>context.brook&&[1,2].includes(i%6)?.086+.009*cos(i*2.48):.191+.018*cos(i*2.48)),chubPose,[1.96,.382,.704],[1.904,1.503,-1.12],[1.94,.83,2.12],
  (t,o,i)=>{
   chubPose(t,o.position,i)
   const s=i<6?1:-1
   const pitch=i%6===2?3.14*(forage(t-.18,s)-forage(t+.18,s)):0
   o.rotation.set(.121*sin(2*t+i),heading(chubPose,t,i,s),pitch+.073*cos(2.2*t+i),'YZX')
  })
 add('sculpin',[.192,.16,.167,.176],sculpinPose,[1.21,.132,.284],[-1.54,.432,-.5],[1.21,.198,.478],
  (t,o,i)=>{
   sculpinPose(t,o.position,i)
   o.rotation.set(0,-.384+.20*cos(.92*t+i),.042+.024*sin(2*t+i),'YZX')
  })
}
