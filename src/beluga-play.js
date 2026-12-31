import {Object3D,Vector3} from 'three'
import {pulse,ease} from './brook-kit.js'
import {bubbleVortex} from './bubble-vortex.js'

const {sin,cos,abs,floor,exp,max,min}=Math
// Cue the portrait before the adult faces straight into the glass,
// while the near eye and the circular rim can both be seen.
export const firstRing=1.027,ringInterval=15.7
const travel=t=>.486*(1-exp(-2.21*t))+.246*t
const lift=t=>.047*t+.034*t*t
function fit(a,b){
 const gap=abs(a-b)
 return max(a,b)+(gap<.23?(.23-gap)**2/.92:0)
}

// Sample the same two hinges as the adult's vertex shader. Keep the mouth
// origin in tank coordinates so that, after release, the ring has its own
// path even while the whale turns back towards the pane.
function face(t,pose,age,head){
 const aim=pulse(-1.24,-.18,.19,1.13,age)
 const nod=.106*sin(.794*t)-.052*cos(.47*t)
 const swivel=.175*sin(.67*t+.43*sin(.393*t))
 const look=.351*sin(1.57*cos(pose.rotation.y))
 head[0]=nod+aim*(.054-.84*pose.rotation.z-nod)
 head[1]=swivel+aim*(look-swivel)
 head[2]=pulse(-.42,-.065,.058,.323,age)
}
export function belugaPoint(out,pose,scale,head,x,y,z=0){
 const a=head[0],b=head[1]
 const dx=(x-.284)*cos(a)-y*sin(a)
 return out.set(.284+dx*cos(b)-z*sin(b),(x-.284)*sin(a)+y*cos(a),dx*sin(b)+z*cos(b))
  .multiplyScalar(scale).applyQuaternion(pose.quaternion).add(pose.position)
}

// The swimming route varies on every crossing. Choose a safe stretch of
// open water within each interval, not a release aimed into the glass.
// Evaluate candidates once per interval, including on a backward seek.
export function belugaPlay(swim,scale){
 const pose=new Object3D(),probe=new Object3D()
 const mouth=new Vector3(),axis=new Vector3(),test=new Vector3()
 const origin=new Vector3(),jet=new Vector3(),ring=new Vector3(),point=new Vector3()
 const head=new Float32Array(3)
 let epoch,release,now
 function choose(k){
  epoch=k
  release=Infinity
  let best=-Infinity
  for(let j=0;j<7;j++){
   // Even the latest release must finish its camera return before
   // the next interval can pick a different release point.
   const t=k*ringInterval+(k===0?firstRing:1.62)+j*1.58
   swim('beluga',t,pose)
   face(t,pose,0,head)
   belugaPoint(mouth,pose,scale,head,.529,-.017)
   belugaPoint(axis,pose,scale,head,.629,-.017).sub(mouth).normalize()
   if(axis.z<.081||mouth.y>2.14||mouth.z+travel(2.6)*axis.z>-.407)continue
   const score=1-abs(axis.z-.673)-.063*abs(mouth.x)-.112*abs(mouth.z+1.73)
   if(score<=best)continue
   let clear=true
   for(let dt=.3;dt<=2.51;dt+=.31){
    test.copy(mouth).addScaledVector(axis,travel(dt))
    test.y+=lift(dt)
    // Do not release into the calf, or into a quick turn of the snout.
    swim('beluga',t+dt,probe,1)
    if(probe.position.distanceToSquared(test)<1.09){clear=false;break}
    swim('beluga',t+dt,probe)
    face(t+dt,probe,dt,head)
    belugaPoint(point,probe,scale,head,.519,-.017)
    if(point.distanceToSquared(test)<min(.145,.38*dt*dt)){clear=false;break}
   }
   if(!clear)continue
   best=score
   release=t
   origin.copy(mouth)
   jet.copy(axis)
   if(k===0&&j===0)break
  }
 }
 const play={head,ring,origin,jet,age:0,fade:0,radius:0,
  sample(t){
   if(now===t)return
   now=t
   const k=floor(t/ringInterval)
   if(epoch!==k)choose(k)
   const age=play.age=t-release
   swim('beluga',t,pose)
   face(t,pose,age,head)
   play.fade=pulse(0,.073,2.18,2.6,age)
   if(age<=0||age>=4.31)return
   // Retain a gently coasting focus point after the last bead vanishes.
   // The camera should never snap back to the mouth at the fade cutoff.
   const drift=age<=2.6?age:2.6+.18*(1-exp(-(age-2.6)/.18))
   ring.copy(origin).addScaledVector(jet,travel(drift))
   ring.y+=lift(drift)
   play.radius=.013+.169*(1-exp(-2.94*drift))+.024*drift
  },
  frame(t,out,lens){
   play.sample(t)
   belugaPoint(out,pose,scale,head,.408,.002)
   let width=1.432,height=1.035
   if(play.age>0&&play.age<4.31){
    // The near edge magnifies faster than the head. Fit their projected
    // widths, with a soft return to the face as the bubbles dissolve.
    const depth=.98-out.z,front=.98-ring.z
    const x=ring.x-out.x,y=ring.y-out.y
    const weight=pulse(0,.82,2.32,4.31,play.age)
    const mix=depth/(depth+front)
    out.x+=x*mix*weight
    out.y+=y*mix*weight
    const edge=1.09*play.radius+.029
    const span=(delta,r)=>fit((abs(delta)*mix+r)/depth,(abs(delta)*(1-mix)+edge)/front)
    const scale=2.36*depth
    width+=weight*(fit(width,scale*span(x,.263))-width)
    height+=weight*(fit(height,scale*span(y,.238))-height)
   }
   lens[1]=height
   lens[2]=width
   return out
  }
 }
 return play
}

export function addBelugaRings(context,targets,clock,play){
 const {group,level,motion}=context
 const vortex=bubbleVortex()
 group.add(vortex)
 const base=targets.get('beluga'),tracking=[3,1.035,1.432]
 targets.set('beluga-ring',{...base,tracking,aim(t,out,fixed){
  if(fixed)return base.aim(t,out,true)
  return play.frame(t+clock.offset,out,tracking).add(group.position)
 }})
 motion.push(t=>{
  play.sample(t+clock.offset)
  vortex.visible=play.fade>0
  if(!vortex.visible)return
  vortex.position.copy(play.ring)
  vortex.rotation.set(-.031-.174*play.age,Math.atan2(play.jet.x,play.jet.z),.081*sin(play.age*3.11),'YXZ')
  vortex.userData.update(play.age,play.radius,play.fade,level.value)
 })
}
