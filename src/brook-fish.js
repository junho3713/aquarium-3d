import {drift,flow,shoalTime} from './habitat-motion.js'
import {closeSurface,colony,portrait,pulse,wrap} from './brook-kit.js'
import {sculpinForm,sculpinSkin,sculpinMotion} from './brook-sculpin.js'
import {swimmerForm,swimmerSkin,swimmerMotion} from './brook-swimmers.js'
import {Vector3} from 'three'

const {sin,cos,PI}=Math
export function fishForm(k,species,close=false){
 if(species==='sculpin')sculpinForm(k,close)
 else swimmerForm(k,species,close)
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
  const rig={...context,skinDecl:'uniform sampler2D brookStudy;',
   skinVertex:brook?`uniform vec3 brookStroke[${lengths.length}];`:''}
  const bottom=id==='sculpin'
  const shape=(k,close)=>fishForm(k,id,close)
  const info=colony(rig,id,lengths,shape,animate,bottom?sculpinSkin:swimmerSkin(id),
   bottom?sculpinMotion(!!brook):swimmerMotion(!!brook))
  info.o.material.transparent=true
  info.o.material.forceSinglePass=true
  closeSurface(context,info,shape)
  if(brook)info.o.material.uniforms.brookStroke={value:stroke}
  portrait(context,targets,info,lens,point,{track:brook?(t,out)=>out.copy(info.o.position):pose,still})
 }
 add('amago',[.386,.327,.35,.307,.344,.363,.314],amagoPose,[1.99,.332,.592],[-3.62,.792,-1.96],[2.61,.76,1.37],
  (t,o,i)=>{
   amagoPose(t,o.position,i)
   o.rotation.set(.057*sin(1.1*t+i),heading(amagoPose,t,i,i<4?-1:1),.051*cos(.94*t+i),'YZX')
  })
 add('chub',Array.from({length:12},(_,i)=>context.brook&&[1,2].includes(i%6)?.086+.009*cos(i*2.48):.191+.018*cos(i*2.48)),chubPose,[1.96,.239,.476],[1.904,1.503,-1.12],[1.94,.83,2.12],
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
