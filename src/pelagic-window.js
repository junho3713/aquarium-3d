import {Vector3} from 'three'
import {R,first,step,floorY,expansion,insideGate,walkHalfWidth,distance} from './course.js'
import {entrance} from './annex-route.js'

const {abs,atan2,cos,sin,tan,PI,min,max,hypot,exp}=Math
const clamp=(lo,hi,x)=>max(lo,min(hi,x))
const arc=(x,z)=>R*atan2(-z,R-x)
const wrap=x=>atan2(sin(x),cos(x))
const weights=[3.6,2.8,2.2,2,1.8,1.5,1.3,1.1,.9,.64]
const approachTimes=[0,.85,1.9,3.25,4.8,6.3,8,9.55,11.2,12.85]
const returnTimes=Array.from({length:24},(_,i)=>16+i*3)

// The squid skirts the canyon. Its normal movement solver can raise
// the whole body several metres to clear a ridge underneath the arms.
// Predict that lift without mutating the live solver or its animation.
function approach({length,route,body},time,terrain,squid,times=approachTimes){
 return times.map(dt=>{
  const t=time+dt,at=route(t),span=squid?.94:.36
  const dir=route(t+span).sub(route(t-span)).normalize()
  const back=at.clone().sub(route(t-(squid?4.8:1.8))).normalize()
  const head=at.clone().addScaledVector(dir,length*(squid?.27:.36))
  const tail=at.clone().addScaledVector(back,-.35*length)
  const q=new Vector3()
  let lift=0
  if(squid){
   for(const {local,r} of body.balls){
    q.copy(at).addScaledVector(dir,length*local.x)
    q.x-=length*local.z*dir.z
    q.z+=length*local.z*dir.x
    lift=max(lift,terrain.at(q.x,q.z)+.21+1.48*r-q.y-length*local.y)
   }
  }else for(let i=-4;i<=4;i++){
   q.copy(at).addScaledVector(i<0?back:dir,i*length*.106)
   const radius=length*.094
   lift=max(lift,terrain.at(q.x,q.z)+.21+1.48*radius-q.y)
  }
  at.y+=lift;head.y+=lift;tail.y+=lift
  return {at,dir,head,tail,dt}
 })
}

// Trace from a real spot on the deck. A clear shot can pass through
// a narrow panel seam, but never through an arch, parapet or the branch.
function shadow(eye,p,terrain,margin,field){
 const dx=p.x-eye.x,dy=p.y-eye.y,dz=p.z-eye.z
 const n=Math.ceil(hypot(dx,dz)*(field?5.2:2.6))
 let exit=false,loss=0
 for(let i=1;i<n;i++){
  const f=i/n,x=eye.x+dx*f,y=eye.y+dy*f,z=eye.z+dz*f
  if(!exit){
   const s=arc(x,z),side=R-hypot(R-x,z),h=y-floorY(s)-.96,extra=expansion(s)
   if(abs(side)>2.2+extra&&h<.16)return 2
   if(side*side+h*h<(2.44+extra)**2)continue
   if(insideGate(s,.42)||side<0&&abs(distance(s,entrance))<2.54)return 2
   exit=true
  }
  if(field){
   // floorField retains the canyon's actual rock heights, before
   // invisible swimming approach slopes are added to the terrain.
   const {data,width}=field.tex.image,{x:u,y:v,z:k}=field.uv
   const i=Math.floor((x*k+u)*width),j=Math.floor((z*k+v)*width)
   loss=max(loss,data[i+j*width]/16-8+margin-y)
  }else loss=max(loss,terrain.at(x,z)+margin-y)
 }
 // Narrow ruined columns and anemone bases use separate colliders.
 if(!field&&terrain.columns){
  for(const c of terrain.columns){
   const t=((c.x-eye.x)*dx+(c.z-eye.z)*dz)/(dx*dx+dz*dz)
   if(t<=0||t>=1||eye.y+t*dy>c.hi+margin)continue
   if((eye.x+dx*t-c.x)**2+(eye.z+dz*t-c.z)**2<(c.r+margin)**2)return 1
  }
 }
 return min(1,loss*1.8)
}

// Choose one stationary vantage point for the complete pass. Prefer
// a quartering view into the face, followed by a broadside. Keep room
// for the return turn, particularly for a portrait-format camera.
export function pelagicWindow(candidates,time,viewer,terrain,aspect,preferred,field,continuous=false){
 let best=Infinity,choice
 const line=new Vector3()
 for(const info of candidates){
  if(preferred&&preferred!==info)continue
  const squid=!!info.o.userData.jet,L=info.length
  const path=approach(info,time,terrain,squid)
  // A visitor staying at the glass sees the other side of the loop too.
  // Sample it once on entry. The squid needs its actual lift over the
  // canyon, but for a shark only the horizontal course matters here.
  const lap=!continuous?null:squid?approach(info,time,terrain,true,returnTimes).map(p=>p.at):
   returnTimes.map(dt=>info.route(time+dt))
  const p=path[2].at
  const pane=first+step*(Math.floor((arc(p.x,p.z)-first)/step)+.5)
  function evaluate(station,offset){
   if(abs(offset)>=walkHalfWidth(station)||insideGate(station,1.65))return
   const rib=abs(station-first-step*Math.round((station-first)/step))
   if(rib<.31)return
   const eye=viewer(station,offset)
   let cost=info.hunt?28:0,prevYaw=0,prevPitch=0
   for(let j=0;j<path.length;j++){
    const {at,head,tail,dir,dt}=path[j]
    line.subVectors(at,eye)
    const flat=hypot(line.x,line.z),length=line.length(),ratio=length/L
    const yaw=atan2(-line.x,-line.z),pitch=atan2(line.y,flat)
    const away=dir.dot(line)/length
    const angle=abs(away-(j<2?-.29:j<4?-.17:.04))
    const room=max(0,(aspect<.72?1.33:1.04)-ratio)
    let score=.36*ratio+.028*length+1.32*angle+3.1*max(0,angle-.7)
      +4*room+6*max(0,abs(pitch)-.98)
    if(j){
     const elapsed=dt-path[j-1].dt
     const speed=max(abs(wrap(yaw-prevYaw)),1.38*abs(pitch-prevPitch))/elapsed
     score+=18*max(0,speed-.215)
    }
    prevYaw=yaw;prevPitch=pitch
    const radius=squid?.16:min(.51,.081*L)
    if(squid)score+=.11*max(0,length-20)+.41*max(0,length-27)
    const map=squid?field:null
    score+=(j?1:2.4)*(12*shadow(eye,head,terrain,radius,map)
     +(squid?2.6:5)*shadow(eye,at,terrain,radius,map)+(squid?.41:1.4)*shadow(eye,tail,terrain,.42*radius,map))
    cost+=weights[j]*score
    if(cost>=best)return
   }
   if(lap){
    let closest=Infinity
    for(const p of lap){
     closest=min(closest,(p.x-eye.x)**2+(p.z-eye.z)**2)
     if(squid)cost+=4*shadow(eye,p,terrain,.14,field)
    }
    // Avoid a return directly over the lens, where a small sideways
    // displacement would otherwise turn the whole view upside down.
    const clearance=squid?(aspect<.72?L:.72*L):max(2.9,.85*L)
    cost+=5*max(0,clearance-Math.sqrt(closest))**2
    if(cost>=best)return
   }
   best=cost
   choice={info,station,offset}
  }
  const range=squid?4:3
  for(let i=-range;i<=range;i++)for(const offset of [-1.65,0,1.65]){
   evaluate(pane+step*i,offset)
   if(squid){
    evaluate(pane+step*i-1.78,offset)
    evaluate(pane+step*i+1.78,offset)
   }
  }
  if(choice?.info===info){
   const {station,offset}=choice
   for(const x of [-1.86,-.92,-.49,.49,.92,1.86])evaluate(station+x,offset)
  }
 }
 return choice
}

// SwimSpace has already posed the jaws, fins, mantle and arm probes.
// Fit these in the camera's tangent plane, even on high overhead turns.
// The collision volumes include padding, so avoid counting it twice.
export class PelagicLens{
 constructor(start,reduced=false,continuous=false){
  this.reduced=reduced
  this.end=continuous?Infinity:start+14
  this.last=null
  this.front=new Vector3()
  this.right=new Vector3()
  this.up=new Vector3()
 }
 update({o,body,length},eye,time,fov,aspect){
  const {front,right,up}=this
  front.subVectors(o.position,eye)
  const d=max(.01,front.length())
  front.normalize()
  right.set(-front.z,0,front.x).normalize()
  up.crossVectors(right,front)
  let left=0,top=0,bottom=0,end=0
  for(const {offset:v,r} of body.balls){
   const depth=max(.1,d+v.dot(front)),x=v.dot(right),y=v.dot(up)
   const edge=r*.74
   left=min(left,(x-edge)/depth);end=max(end,(x+edge)/depth)
   bottom=min(bottom,(y-edge)/depth);top=max(top,(y+edge)/depth)
  }
  const squid=!!o.userData.jet
  // An approaching squid can be almost end-on. Let the lens close in
  // on the mantle without chasing each individual tentacle stroke.
  const halfW=max((end-left)/2,length*(squid?.18:.336)/d)
  const halfH=max((top-bottom)/2,length*(squid?.109:.2)/d)
  front.addScaledVector(right,(left+end)*.5).addScaledVector(up,(bottom+top)*.5)
  const yaw=atan2(-front.x,-front.z),pitch=atan2(front.y,hypot(front.x,front.z))
  const fit=tan(fov*PI/360)*min(.727*aspect/halfW,.68/halfH)
  const zoom=clamp(.54,5.18,fit*(this.reduced?.82:1))
  // When returning from the overhead deck the animal may be halfway
  // around its circuit. Acquire it before displaying the tunnel again.
  this.reframe=this.last===null||time<this.last||time-this.last>.3||aspect!==this.aspect
  if(this.reframe){
   this.yaw=yaw;this.pitch=pitch;this.zoom=zoom
  }else{
   const dt=min(.1,time-this.last),u=clamp(0,1,(this.end-time)/2.6)
   const gain=u*u*(3-2*u),turn=1-exp(-dt*9.7)
   this.yaw+=gain*clamp(-.36*dt,.36*dt,wrap(yaw-this.yaw)*turn)
   this.pitch+=gain*clamp(-.29*dt,.29*dt,(pitch-this.pitch)*turn)
   const k=dt*this.zoom
   this.zoom+=gain*clamp(-.53*k,.2*k,(zoom-this.zoom)*(1-exp(-dt*(zoom<this.zoom?5.1:2.32))))
  }
  this.aspect=aspect
  this.last=time
  this.done=this.reduced||time>=this.end
  return this
 }
}
