import {Vector3} from 'three'
import {R,first,step,insideGate,walkHalfWidth} from './course.js'

const {sin,cos,min,max,abs,tan,atan2,hypot,PI,exp}=Math
const clamp=(a,b,x)=>max(a,min(b,x))
const angle=x=>atan2(sin(x),cos(x))
const smooth=x=>x*x*(3-2*x)

// Choose a real pane once. Score the current angle, the upcoming
// broadside, and any sibling about to cut across the line of sight.
export function podWindow(animals,time,viewer,aspect,chosen){
 const orca=animals[0].podIndex!==undefined
 const moments=[0,1.22,2.7,4.8,7.7].map(x=>time+x*(orca?1:.69))
 const weights=[1.55,1.68,1.43,1.23,.58]
 const samples=animals.map(info=>moments.map(t=>({
  at:info.route(t),
  dir:info.route(t+.3).sub(info.route(t-.3)).normalize()
 })))
 const line=new Vector3(),delta=new Vector3()
 let best=-Infinity,result
 for(const [i,info] of animals.entries()){
  if(chosen&&chosen!==info)continue
  const path=samples[i],length=info.length
  // Include the fast return leg when an individual is selected from
  // the field guide. Give it room to cross the pane without a whip pan.
  const approach=Array.from({length:19},(_,j)=>info.route(time+j*(orca?.75:.39)))
  const p=path[1].at
  const centre=R*atan2(-p.z,R-p.x)
  const pane=first+step*(Math.floor((centre-first)/step)+.5)
  for(let k=-2;k<=2;k++){
   const station=pane+k*step
   if(insideGate(station,1.8))continue
   for(const side of [1.54,.36,-1.46]){
    if(abs(side)>=walkHalfWidth(station))continue
    const eye=viewer(station,side)
    let score=.046*length
    let previous=0,peak=0,closest=Infinity
    for(let j=0;j<approach.length;j++){
     line.subVectors(approach[j],eye)
     const az=atan2(-line.x,-line.z)
     if(j)peak=max(peak,abs(angle(az-previous))/(orca?.75:.39))
     closest=min(closest,line.length()/length)
     previous=az
    }
    score-=36*max(0,peak-(orca?.185:.36))+12*max(0,(orca?.97:1.62)-closest)
    for(let j=0;j<path.length;j++){
     const {at,dir}=path[j]
     line.subVectors(at,eye)
     const distance=line.length()
     line.divideScalar(distance)
     const away=dir.dot(line)
     const speed=orca?1.28:2.2
     const rate=speed*Math.sqrt(max(0,1-away*away))/distance
     const ratio=distance/length
     const aim=j===0?-.72:j===1?-.58:j===2?-.41:j===3?-.14:.14
     const forward=line.x*cos(station/R)+line.z*sin(station/R)
     const comfort=max(0,rate-(orca?.152:.345))
     const room=max(0,(aspect<.71?1.77:1.02)-ratio)
     const axis=abs(away-aim)
     let value=-.41*ratio-1.31*axis-3*comfort-1.6*room-5*max(0,.61-forward)
     for(let other=0;other<animals.length;other++){
      if(i===other)continue
      const {at,dir}=samples[other][j]
      const otherLength=animals[other].length
      for(let m=-1;m<=1;m++){
       delta.subVectors(at,eye).addScaledVector(dir,m*otherLength*.31)
       const z=delta.dot(line)
       if(z<=0||z>distance)continue
       if(delta.addScaledVector(line,-z).length()<.14*otherLength+.18*length*z/distance){
        value-=2.15
        break
       }
      }
     }
     score+=value*weights[j]
    }
    if(score>best){
     best=score
     result={info,station,side}
    }
   }
  }
 }
 return result
}

// Body landmarks include the dorsal tip, belly, flippers and both
// flukes. Follow the animated spine, not the unconstrained route.
const sites=[
 [.5,0,0],[.4,0,0],[.19,-.08,0],[.04,.17,0],
 [.26,-.079,.163],[.26,-.079,-.163],[-.13,.05,0],
 [-.39,0,0],[-.47,0,-.17],[-.47,0,.17],[-.5,0,0]
]
export class PodLens{
 constructor(start,orca){
  this.start=start
  this.orca=orca
  this.q=new Vector3()
  this.relative=new Vector3()
  this.last=null
 }
 update(info,eye,t,fov,aspect){
  const {q,relative,orca}=this,{o}=info
  const pose=o.userData.course??o.userData.podPose
  relative.subVectors(o.position,eye)
  const centre=atan2(-relative.x,-relative.z)
  let left=0,right=0,low=PI,high=-PI
  for(let i=0;i<sites.length;i++){
   q.fromArray(sites[i])
   if(i===3)q.y=o.geometry.boundingBox.max.y
   if(!orca&&(i===4||i===5))q.x=.12
   if(pose)pose.deform(q,!orca&&(i===4||i===5))
   q.multiply(o.scale).applyQuaternion(o.quaternion).add(relative)
   const az=angle(atan2(-q.x,-q.z)-centre),el=atan2(q.y,hypot(q.x,q.z))
   left=min(az,left);right=max(az,right)
   low=min(el,low);high=max(el,high)
  }
  const yaw=centre+(left+right)/2
  const pitch=(low+high)*.5
  const coverage=atan2(info.length,relative.length())
  const halfW=max(coverage*.375,(right-left)*.5)
  const halfH=max(coverage*.211,(high-low)*.5)
  const fit=tan(fov*PI/360)*min(.703*aspect/tan(halfW),.645/tan(halfH))
  const zoom=clamp(.54,5.18,fit),age=t-this.start
  const end=orca?17:9
  this.reframe=this.last===null&&this.aspect!=null
  if(this.last===null||t<this.last||aspect!==this.aspect){
   this.yaw=yaw;this.pitch=pitch;this.zoom=zoom
  }else{
   const dt=min(.1,t-this.last)
   const settle=smooth(clamp(0,1,(end-age)/(orca?3.8:1.9)))
   const gain=1-exp(-dt*9.54),vel=(orca?.223:.433)*dt
   this.yaw+=clamp(-vel,vel,angle(yaw-this.yaw)*gain)*settle
   this.pitch+=clamp(-vel*.69,vel*.69,(pitch-this.pitch)*gain)*settle
   const k=dt*this.zoom
   this.zoom+=clamp(-k*(orca?.22:.59),k*(orca?.123:.218),(zoom-this.zoom)*(1-exp(-dt*(zoom<this.zoom?6.3:3.4))))*settle
  }
  this.done=age>=end
  this.last=t;this.aspect=aspect
  return this
 }
}
