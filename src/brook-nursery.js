import {Vector3,Vector4,MathUtils} from 'three'
import {swimArc,arcState,climb} from './swim-arc.js'
import {colony,portrait} from './brook-kit.js'

const {sin,cos,min,hypot}=Math
const {smoothstep}=MathUtils

// Two quiet pockets between the gravel beds and the pane. Each animal
// carries its own clock and seed. Observing one never resets its neighbours.
export function juvenilePool(diver,i,seed=0){
 const bank=diver?-2.41:2.29
 let state=(seed+Math.imul(90713,i+1)+(diver?407:0))>>>0
 const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)
 const a=arcState(diver?.083:.063,{x:bank,width:1.07,front:-.086,back:-.418})
 a.yaw=i%2?Math.PI:0
 const p=new Vector3(bank+((i*7)%15-7)*.114,.648+.026*(i%7),-.186-.097*rand())
 if(i===0)p.x=bank
 const goal=p.clone()
 let last,age=0,next=0,breath=4.6+i*4,rest=false,surface=false,stroke=i*1.94
 const pose={p,air:0,pitch:0}
 function update(t,winter,wet){
  if(last===t)return pose
  const dt=last==null?0:MathUtils.clamp(t-last,0,.08)
  last=t
  age+=dt
  if(age>=next){
   if(diver&&age>=breath){
    surface=true
    rest=false
    next=age+5.9+rand()*1.7
    breath=next+10+rand()*14
    goal.set(bank+1.56*rand()-.78,1.637,-.278)
   }else{
    rest=!surface&&!rest&&rand()<.48+.33*winter
    surface=false
    if(rest)goal.copy(p)
    else goal.set(bank+1.91*(rand()-.5),.558+rand()*(diver?.49:.392)*(1-.73*winter),-.192-.153*rand())
    next=age+(rest?(.8+2.8*rand())*(1+1.26*winter):2.8+4.2*rand())
   }
  }
  const dx=goal.x-p.x,dz=goal.z-p.z,gap=hypot(dx,dz)
  const contact=surface?smoothstep(p.y,1.48,1.634):0
  const air=pose.air+(contact-pose.air)*(1-Math.exp(-6*dt))
  const kick=diver?.81+.19*sin(stroke):.43+.57*(.5+.5*cos(i+age*2.84))**2
  const speed=(diver?.179:.148)*kick*(1-.43*winter+.091*wet)
  swimArc(a,p,dx,dz,rest?0:min(gap*1.86,speed)*(1-air),dt)
  const lift=climb(a,dt,1.65*(goal.y-p.y),diver)
  p.y+=lift*dt
  // Air is stored beneath the elytra. Pitch the *back* to the surface,
  // pause with the tip exposed, then lead the dive with the head.
  const pitch=a.pitch*(1-air)-air*.912
  stroke+=dt*(diver?1.13+57*a.speed+16*Math.abs(lift):2.1+168*a.speed)
  pose.pitch+=MathUtils.clamp(pitch-pose.pitch,-1.97*dt,1.97*dt)
  pose.yaw=a.yaw;pose.stroke=stroke;pose.air=air
  pose.thrust=min(1,a.speed*6+Math.abs(lift)*2.6)
  return pose
 }
 return update
}

function tadpole({sweep,oval,line}){
 const umber=[.153,.127,.074],ink=[.018,.016,.009]
 sweep([[-.65,0,0,.002],[-.494,.017,0,.023,.012],[-.321,.031,0,.036,.021],
  [-.09,.043,0,.052,.038],[.009,.016,0,.088,.093],[.13,-.003,0,.125,.132],
  [.238,.009,0,.104,.106],[.327,.014,0,.056,.068],[.35,.002,0,.004,.013]],umber,0,10,2)
 sweep([[-.646,0,0,.002],[-.525,.013,0,.046,.003],[-.38,.027,0,.078,.004],
  [-.21,.048,0,.102,.007],[-.066,.048,0,.096,.011],[.116,.063,0,.047,.012]],[.405,.358,.251],1,6,2)
 for(const s of [-1,1]){
  oval(.223,.069,.089*s,.035,.032,.027,[.435,.333,.11],2,0,9,6)
  oval(.23,.071,.103*s,.024,.023,.016,ink,3,0,8,5)
  oval(.238,.082,.116*s,.005,.005,.004,[.94,.96,.91],4,0,5,4)
 }
 line([[.311,-.024,-.042],[.328,-.027,0],[.311,-.024,.042]],.005,ink,0,4)
}
const tadSkin=`
 float flecks=smoothstep(.72,.91,dust)*smoothstep(.37,.69,mottling);
 if(part<1.5){
  col*=.54+.61*mottling+.26*top;
  col+=vec3(.64,.51,.19)*flecks;
  col+=vec3(.183,.143,.075)*(1.-smoothstep(-.1,.03,L.y))*smoothstep(.0,.08,L.x);
  if(part==1.){
   alpha=.38+.26*mottling;
   wet=.18;
  }
 }
 if(part==3.)wet=1.21;
`
const tail=`
 float wavePhase=drive[int(individual)];
 float reach=max(0.,.086-p.x);
 p.z+=reach*reach*(.085+.38*effort[int(individual)])*sin(wavePhase-9.2*reach);
 p.y+=.017*reach*sin(.61*wavePhase-6.*reach);
`
function beetle({sweep,oval,line}){
 const shell=[.074,.112,.071],ink=[.026,.026,.018],rim=[.699,.517,.172],leg=[.249,.167,.068]
 sweep([[-.49,0,0,.013,.009],[-.424,.013,0,.083,.139],[-.239,.022,0,.143,.222],
  [-.026,.028,0,.167,.244],[.184,.024,0,.138,.218],[.201,.009,0,.116,.187]],shell,0,14,3)
 sweep([[.178,.012,0,.128,.214],[.26,.018,0,.122,.193],[.337,.012,0,.097,.159]],shell,1,12,3)
 oval(.371,.001,0,.126,.092,.157,shell,2,0,14,9)
 line([[-.479,.038,0,.32],[-.409,.102,0],[-.23,.168,0],[-.04,.197,0],[.18,.166,0]],.005,ink,4,4,3)
 for(const s of [-1,1]){
  line([[-.483,.008,0,.17],[-.421,.021,.14*s,.72],[-.241,.038,.22*s],
   [-.033,.045,.24*s],[.203,.035,.208*s],[.304,.021,.176*s],[.364,.01,.142*s,.18]],.016,rim,3,5,3)
  oval(.407,.029,.126*s,.049,.041,.032,ink,5,0,9,6)
  line([[.452,.016,.076*s],[.491,.045,.135*s],[.553,.062,.209*s],[.597,.05,.267*s,.32]],.006,leg,4,4)
  for(const j of [0,1]){
   const x=.241-j*.197
   line([[x,-.071,.108*s],[x-.044,-.138,.214*s],[x+.061,-.197,.261*s],[x+.16,-.211,.299*s,.21]],.018,leg,6,6)
  }
  sweep([[-.056,-.064,.127*s,.041,.033],[-.133,-.108,.266*s,.036,.044],
   [-.268,-.136,.348*s,.023,.044],[-.426,-.143,.411*s,.015,.038],[-.566,-.121,.463*s,.003,.005]],leg,7,7)
  for(let j=0;j<11;j++){
   const x=-.249-.023*j,z=.345+.009*j
   line([[x,-.142,z*s],[x-.044,-.151,(z+.076)*s,.11]],.0033,rim,7,3)
  }
 }
}
const enamel=`
 wet=.87;
 if(part<2.5){
  float line=.5+.5*cos(190.*L.z+.22*dust);
  col*=.68+.39*dust+.18*line+.17*mottling;
  col+=vec3(.017,.062,.057)*top;
  if(part==1.&&L.x>.316)col=mix(col,vec3(.704,.51,.15),.7);
 }
 if(part==5.){
  wet=1.37;
  col+=.31*vec3(.98,.91,.71)*(1.-smoothstep(.003,.01,length(L.xy-vec2(.422,.044))));
 }
 if(part>=6.)col*=.81+.27*dust+.15*sin(122.*L.x);
`
const paddle=`
 if(part==7.){
  float angle=(.12+.5*effort[int(individual)])*sin(drive[int(individual)])*sign(p.z);
  vec2 pivot=vec2(-.056,.127*sign(p.z));
  p.xz=pivot+mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*(p.xz-pivot);
 }
`
export function nursery(context,targets,seed){
 for(const diver of [false,true]){
  const lengths=diver?[.038,.033,.035]:[.053,.045,.041,.038,.046,.039,.047,.041,.051,.038,.042,.054]
  const drive=new Float32Array(lengths.length),effort=drive.slice()
  const swim=lengths.map((_,i)=>juvenilePool(diver,i,seed))
  if(diver)context.beetleTips=lengths.map(()=>new Vector4())
  const info=colony(context,diver?'diving-beetle':'tadpole',lengths,diver?beetle:tadpole,(t,o,i)=>{
   const {p,pitch,yaw,stroke,thrust,air}=swim[i](t,context.climate.weights.w,context.climate.rain(t))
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
  if(!diver){
   info.o.material.transparent=true
   info.o.material.forceSinglePass=true
  }
  portrait(context,targets,info,diver?[1.08,.116,.197]:[1.09,.168,.284],
   [diver?-2.41:2.29,diver?1.11:.748,-.25],{track:(_t,out)=>out.copy(info.o.position),still:[1.32,1.24,2.28]})
 }
}
