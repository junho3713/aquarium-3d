import {Vector3,Vector4} from 'three'
import {ease,pulse,tau,wrap} from './brook-kit.js'

const {atan2,cos,sin,floor,sqrt}=Math
export const tide=t=>1.663-.218*cos(t*tau/64)
export const archerLength=.491
export const launch=3.52,cutoff=3.826,flight=.423,arc=4.905*flight*flight
export const release=4.01,capture=5.12
const start=2.04,aimed=3.476,depart=5.46
// The last twig of plantMangroves slopes toward the pane. Let the
// insect grip its underside with all three pairs of feet.
const branchX=-.691,branchY=2.89,branchZ=-2.399
const catchX=-.562,catchAngle=.53,restX=-1.428
const lipX=.49*archerLength,lipY=.042*archerLength
const reach=pitch=>lipX*cos(pitch)-lipY*sin(pitch)
const rise=pitch=>lipX*sin(pitch)+lipY*cos(pitch)
const exitX=restX+(catchX-reach(catchAngle)-restX)/ease(release,depart,capture)
function nozzle(level){
 const height=branchY-level+arc
 return atan2(height,branchX-restX-reach(atan2(height,.68)))
}

// Use the same rigid skull for the live mesh, jet, prey and camera.
// The outbound stroke carries the fish past the catch. Spread the
// return to the aiming station over the far side of its circuit.
export function archerPose(time,o){
 const phase=wrap(time,16),level=tide(time)
 const lock=pulse(start,aimed,capture+.067,6.23,phase)
 const aim=pulse(start,aimed,cutoff+.016,4.98,phase)
 const pitch=.061+(catchAngle-.061)*lock+(aim?(nozzle(level)-catchAngle)*aim:0)
 const hunt=floor((time-depart)/16)
 const cruise=wrap(time-depart,16)
 const angle=tau*ease(0,16+start-depart,cruise)
 const radius=.71+.09*sin(hunt*2.068),look=.173+.36*cos(2.539*hunt),depth=.85+.036*sin(1.7*hunt)
 const c=cos(angle),s=sin(angle),shift=(restX-exitX)/tau
 const x=exitX+shift*(angle-s)+radius*s+look*(1-c)+(exitX-restX)*ease(release,depart,cruise+depart-16)
 const yaw=atan2(-depth*s,radius*c+look*s+shift*(1-c))+.083*sin(time*.91)*(1-lock)
 const dive=.082*pulse(cutoff,4.432,4.53,capture,phase)
 o.position.set(x+.101*sin(.829*time)*(1-lock),
  level-rise(pitch)-.112*(1-lock)**2-dive,branchZ+depth*(1-c))
 o.rotation.set(0,yaw,pitch,'YZX')
}

export function archerLip(out,fish,depth=0){
 return out.set(lipX-depth,lipY,0).applyQuaternion(fish.quaternion).add(fish.position)
}

// Share the shot with the twig just long enough to see the hit. Follow the
// catch back to the surface, then stay close through the return circuit.
// Keep the height responsive to the tide and leave the low edge clear of UI.
export function archerCamera(t,fish,out,lens){
 const phase=wrap(t,16)
 const up=pulse(.62,3.24,4.011,5.337,phase)
 const wide=pulse(.53,3.11,4.166,5.67,phase)
 const hunt=pulse(1.13,3.26,4.011,5.37,phase)
 const catchUp=pulse(4.01,4.85,5.32,6.61,phase)
 const height=branchY-tide(t)
 lens[1]=.676+(height+.326)*wide
 lens[2]=1.017+.397*wide
 out.copy(fish.position)
 out.x+=(-1.067-out.x)*hunt+.155*catchUp
 out.y+=(tide(t)+height*.368-.132-out.y)*up+.067*catchUp
 return out
}

// The tide keeps moving while the insect falls. Solve the intersection
// once per pass, including when a photo seek skips the release entirely.
export class ArcherHunt{
 constructor(){
  this.branch=new Vector3(branchX,branchY,branchZ)
  this.origin=new Vector3()
  this.prey=new Vector3()
  this.ring=new Vector4()
  this.wake=new Vector4()
 }
 sample(time,fish){
  const p=this.phase=wrap(time,16),start=floor(time/16)*16
  if(this.start!==start){
   this.start=start
   let fall=.5
   for(let i=0;i<3;i++)fall=sqrt((branchY-tide(start+release+fall))/4.905)
   this.landing=release+fall
   this.x=branchX+.189*fall
   this.z=branchZ+.065*fall
   this.launchX=restX+reach(nozzle(tide(start+launch)))
   this.endY=tide(start+cutoff)
   this.endX=restX+reach(nozzle(this.endY))
  }
  const level=this.level=tide(time)
  this.spit=pulse(3.34,launch,cutoff,3.993,p)
  this.bite=pulse(4.873,5.072,5.154,5.331,p)
  // Once the trailing edge detaches, the jet cannot follow the swimming fish.
  if(p<=cutoff)archerLip(this.origin,fish)
  else this.origin.set(this.endX,this.endY,branchZ)
  const splash=p-this.landing
  this.ring.set(this.x,this.z,Math.max(0,splash*.456),pulse(0,.084,.157,1.26,splash))
  const gulp=p>4.83,age=p-(gulp?capture:launch)
  this.wake.set(gulp?catchX:this.launchX,branchZ,
   Math.max(0,.419*age),pulse(0,.081,.186,1.214,age)*(gulp?.89:.47))

  const food=this.prey
  this.mass=1
  if(p<release||p>12.8){
   // Arrive from the foliage and settle on the twig before the clock
   // wraps, rather than respawning in the middle of the close-up.
   const arrival=p<release?p+16:p
   const fly=1-ease(12.81,15.51,arrival)
   this.mass=ease(12.81,13.38,arrival)
   this.effort=.14+.83*fly
   food.set(branchX-.64*fly,branchY+fly*(.51+.081*sin(13*arrival)),branchZ-.42*fly)
   this.yaw=-.26+.4*fly
   this.pitch=-.24+.37*fly
   this.roll=Math.PI*(1-fly)
  }else if(p<this.landing){
   const t=p-release,u=t/(this.landing-release)
   food.set(branchX+.189*t,branchY-4.905*t*t,branchZ+.065*t)
   this.effort=.14+.86*ease(0,.064,t)
   this.yaw=-.26+1.173*sin(Math.PI*u)
   this.pitch=-.24+(tau+.24)*u
   this.roll=Math.PI*(1-u)
  }else{
   const u=ease(this.landing,capture,p)
   const bite=p-capture
   food.set(this.x+(catchX-this.x)*u,level+.003*sin(22*splash)*(1-u),this.z+(branchZ-this.z)*u)
   this.effort=(.76+.24*cos(22*splash))*(1-ease(-.09,.071,bite))
   this.yaw=-.26+.5*sin(9*splash)*(1-u)
   this.pitch=.18*sin(19*splash)*(1-u)
   this.roll=.27*sin(12*splash)*(1-u)
   this.mass=1-ease(.008,.158,bite)
   if(bite>=0)archerLip(food,fish,.043*ease(0,.152,bite))
  }
  return this
 }
}
