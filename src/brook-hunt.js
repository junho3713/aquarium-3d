import {Object3D,Vector3,Quaternion} from 'three'
import {ease,pulse,wrap} from './brook-kit.js'
import {strikes} from './brook-weather.js'

const {atan2,sin,cos,PI,min,max,exp}=Math
const zAxis=new Vector3(0,0,1),yAxis=new Vector3(0,1,0)
const rotation=new Quaternion()

// Mirror the bird vertex shader at the inside of the bill. Include the
// lean in flight, the head swivel and the dipper's crouch on its stone.
// The actual live animal can then ride the bill without changing meshes.
function bill(point,q,bird,f,seat=0,bow=0,glance=0,down=0,swallow=0){
 const hinge=f?.044:.242,base=f?.245:.207
 const x=f?.413-.231*swallow:.451-.114*swallow
 const y=f?.266+.044*swallow:.262-.006*swallow
 const nod=(f?.694:.262)*(1-seat)+bow,lean=-(f?.733:.276)*(1-seat)
 point.set(x-hinge,y-base,0)
 q.setFromAxisAngle(yAxis,-glance)
 q.premultiply(rotation.setFromAxisAngle(zAxis,nod))
 point.applyQuaternion(q)
 point.x+=hinge;point.y+=base
 rotation.setFromAxisAngle(zAxis,lean)
 point.applyQuaternion(rotation)
 if(!f)point.y-=seat*.044*down
 point.multiplyScalar(bird.scale.x).applyQuaternion(bird.quaternion).add(bird.position)
 q.premultiply(rotation).premultiply(bird.quaternion)
 // The fry hangs obliquely across the bill. Turn its head towards
 // the throat as the bird swallows, instead of drawing it in sideways.
 const skew=f?.58:0
 q.multiply(rotation.setFromAxisAngle(yAxis,PI/2+skew+(PI/2-skew)*swallow))
 q.multiply(rotation.setFromAxisAngle(zAxis,(f?.46:.54)*(1-swallow)))
}

function nearest(pool,f,lap){
 let best=null,score=f?2.53:.45
 for(const a of f?pool.fish:pool.bottom){
  if(a.grip||a.emerged!=null||(f?!a.fry:a.kind!=='river-shrimp'))continue
  // Look from the branch into the shallows, or from the submerged
  // rock face towards the shrimp grazing on the upstream gravel.
  const p=a.p,x=p.x-(f?-.36:1.69)+.24*sin(2.17*lap),z=p.z+(f?2.71:1.95)
  const distance=x*x+z*z+(f?3*(1.44-p.y)**2:.058*a.effort)
  if(distance<score){score=distance;best=a}
 }
 return best
}

export function birdHunt(pool,f,clock,pose){
 const hit=f?3.91:7.08,seek=f?2.28:4.71,commit=hit-(f?.272:.292)
 const digest=f?8.6:12.4,finish=f?9:12.67
 const approach=new Object3D(),aim=new Vector3(),shift=new Vector3()
 const socket=new Vector3(),tip=new Vector3(),frame=new Quaternion()
 const prev=new Vector3(),relative=new Vector3(),step=new Vector3(),pivot=new Vector3()
 const initial=new Quaternion(),start=new Vector3()
 const state={target:null,carried:null,tip,contact:Infinity}
 const splashes=clock.splashes=new Map()
 for(const [i,t,x,z] of strikes)if(i===(f?0:1))splashes.set(t,new Vector3(x,1.65,z))
 const launch=f?3.02:seek
 let chaseFrom=launch
 const weight=a=>pulse(chaseFrom,hit,hit,f?5.28:8.89,a)
 let last,cycle,stalked,locked,heading=0,grab=0,havePrev=false
 function finishMeal(){
  if(state.carried)pool.consumed(state.carried)
  state.target=state.carried=null
 }
 function reset(){
  finishMeal()
  state.contact=Infinity
  shift.set(0,0,0)
  heading=0
  chaseFrom=launch
  stalked=locked=havePrev=false
 }
 function offset(p,a){
  const follow=weight(a)
  p.x+=follow*shift.x
  p.z+=follow*shift.z
  p.y+=(f?pulse(3.71,hit,hit,4.15,a):follow)*shift.y
  return follow
 }
 // The camera runs before the habitat update. Sample this frame's
 // flight without starting a hunt or advancing the prey a second time.
 state.focus=(t,out)=>{
  pose(t,approach,f)
  out.copy(approach.position)
  if(t>=last&&t-last<=.38&&Math.floor(t/clock.period)===cycle)offset(out,wrap(t,clock.period))
  return out
 }
 function track(t,bird,seat,bow,glance,down){
  const dt=t-last,a=wrap(t,clock.period),lap=Math.floor(t/clock.period)
  if(dt<0||dt>.38||lap!==cycle)reset()
  cycle=lap;last=t
  if(!stalked&&a>=seek&&a<commit){
   stalked=true
   const prey=state.target=nearest(pool,f,lap)
   if(prey){
    chaseFrom=max(launch,a)
    aim.copy(prey.p)
    pose(hit,approach,f)
    approach.scale.copy(bird.scale)
    const yaw=f?atan2(-3-aim.z,max(.38,aim.x+1.62)):atan2(-3.837-aim.z,aim.x-3.482)
    const diff=yaw-approach.rotation.y
    heading=max(-1.38,min(1.38,atan2(sin(diff),cos(diff))))
    approach.rotation.y+=heading
    if(!f)approach.rotation.z-=.55
    bill(socket,frame,approach,f)
   }
  }
  const prey=state.target
  if(prey&&!locked){
   // Track observed motion, then commit. Never drag the prey along
   // with the dive, even if it takes fright on the very last stroke.
   if(dt>0)aim.lerp(prey.p,1-exp(-min(dt,.1)*14))
   shift.subVectors(aim,socket)
   if(f)shift.addScaledVector(prey.v,.288)
   else shift.y+=.14*prey.size
   if(a>=commit){locked=true;pool.startle(prey)}
  }
  const follow=offset(bird.position,a)
  if(follow){
   bird.rotation.y+=heading*follow
   if(!f)bird.rotation.z-=.55*pulse(6.17,hit,hit,7.62,a)
  }
  if(f)for(const [at,p] of splashes){
   if(a<=at){
    p.x=(at<hit?-.683:-.329)+weight(at)*shift.x
    p.z=(at<hit?-2.78:-2.697)+weight(at)*shift.z
   }
  }
  const swallow=ease(digest,finish,a)
  bill(tip,frame,bird,f,seat,bow,glance,down,swallow)
  if(prey&&!state.carried&&a>hit-.34&&a<hit+.23){
   relative.subVectors(tip,prey.p)
   if(!f)relative.y-=.14*prey.size
   // Sweep the relative motion over this frame. At low frame rates the
   // tip can cross the whole animal between two rendered samples.
   let gap=relative.length()
   if(havePrev&&dt>0&&dt<=.16){
    step.subVectors(relative,prev)
    const along=max(0,min(1,-prev.dot(step)/max(1e-10,step.lengthSq())))
    gap=prev.addScaledVector(step,along).length()
   }
   prev.copy(relative);havePrev=true
   if(gap<(f?.023:.017)){
    state.carried=prey
    state.contact=gap
    grab=a
    start.copy(prey.p)
    const grip=prey.grip=new Object3D()
    grip.rotation.set(prey.bank||0,prey.yaw,prey.pitch||0,'YZX')
    initial.copy(grip.quaternion)
   }
  }
  if(!state.carried)return 0
  if(a>=finish){finishMeal();return 0}
  const g=prey.grip,join=ease(grab,grab+.061,a)
  g.quaternion.slerpQuaternions(initial,frame,join)
  g.position.lerpVectors(start,tip,join)
  g.scale.setScalar(max(.00001,prey.size*(1-swallow)))
  // The shrimp's origin is at its feet. Hold the carapace even
  // when the bird pitches up through the water or turns on the rock.
  if(!f)g.position.add(pivot.set(0,-.14*g.scale.x*join,0).applyQuaternion(g.quaternion))
  return join*(1-swallow)
 }
 state.track=track
 return state
}
