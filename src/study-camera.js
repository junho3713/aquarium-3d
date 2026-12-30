import {Vector3} from 'three'
import {R,first,step,floorY,insideGate,walkHalfWidth,distance} from './course.js'
import {entrance} from './annex-route.js'

const {abs,atan2,cos,sin,hypot,exp,tan,min,max,PI}=Math
const clamp=(lo,hi,x)=>max(lo,min(x,hi))
const angle=a=>atan2(sin(a),cos(a))
const arc=p=>R*atan2(-p.z,R-p.x)
const side=p=>R-hypot(R-p.x,p.z)

// A stationary reader can keep an animal in view for a whole turn if
// the pane is centred on its circuit, rather than its initial position.
// Score the first few seconds more heavily. Sample the real reef so that
// a turtle behind an overhang loses to one in open water.
export function studyWindow(candidates,time,viewer,terrain,nests=[]){
 let best=-Infinity,result
 const q=new Vector3()
 for(const info of candidates){
  const {route,length}=info
  const path=[0,1.5,3,5,8,11,14].map(dt=>route(time+dt))
  const facing=route(time+.2).sub(route(time-.2)).normalize()
  const span=side(path[0]),start=arc(path[0])
  const mid=first+(Math.floor((start-first)/step)+.5)*step
  for(let i=-1;i<=1;i++){
   const station=mid+i*step
   if(insideGate(station,1.7)||span<0&&abs(distance(station,entrance))<4)continue
   const offset=Math.sign(span)*min(1.66,walkHalfWidth(station)-.12)
   const eye=viewer(station,offset)
   const view=path[0].clone().sub(eye).normalize()
   const direction=view.dot(facing)
   let score=.27*min(1.6,length)-1.7*abs(direction+.2)-.05*abs(span)
   // Meet a visiting turtle at the next pane instead of watching its
   // shell recede. Keep the same reef, gate and sight-line checks.
   if(info.turtlePose){
    const ahead=distance(arc(path[3]),station)
    score-=.47*abs(ahead)+2.4*max(0,direction)
   }
   const nearby=nests.filter(n=>eye.distanceToSquared(n.center)<100)
   for(let j=0;j<path.length;j++){
    const p=path[j],w=j===0?3:j<4?1:.43
    const d=p.distanceTo(eye),along=abs(distance(arc(p),station))
    score-=w*(.045*d+.026*along*along+.17*abs(p.y-eye.y))
    const reach=min(.51,length*.25)
    for(let k=1;k<=12;k++){
     q.lerpVectors(eye,p,k/12)
     const gap=abs(side(q))
     if(gap<2.7&&q.y<floorY(arc(q))+1.01||
        gap>2.7&&(q.y-reach<terrain.at(q.x,q.z)||
         nearby.some(({center:c})=>q.y-reach<c.y+.33&&(q.x-c.x)**2+(q.z-c.z)**2<.22))){
      score-=w*3.7
      break
     }
    }
   }
   if(score>best){
    best=score
    result={info,station,offset}
   }
  }
 }
 return result
}

// The subject's motion already includes steering. A lightly damped
// angular tracker does not amplify the last few millimetres of avoidance.
// A near-constant lens during each stroke avoids a breathing background.
export class StudyCamera{
 constructor(id,feature=false){
  this.id=id
  this.feature=feature
  this.limit=id==='emperor-young'?48:feature?22:id==='marlin'||id==='tuna'?3.28:14
  this.dir=new Vector3()
  this.panRate=1
  this.last=null
 }
 update(info,eye,time,fov,aspect){
  const {id,dir}=this
  const {o,length}=info
  dir.subVectors(o.position,eye)
  const d=dir.length()
  const tall=id==='mola'||id==='jelly'
  const fill=this.feature?.56:id==='oar'?.68:id==='marlin'?.61:id==='tuna'?.39:tall?.43:id==='puff'?.41:.5
  const height=tall?(id==='jelly'?2.5:1.38):id==='turtle'?.86:.74
  const fit=2*d*tan(fov*PI/360)/length*min(.73/height,aspect*min(.76,fill+.32*max(0,1.52-aspect)))
  if(id==='jelly')dir.y-=.65*length
  const yaw=atan2(-dir.x,-dir.z),pitch=atan2(dir.y,hypot(dir.x,dir.z))
  const lens=clamp(1,this.limit,fit)
  if(this.last===null||aspect!==this.aspect||time<this.last){
   this.yaw=yaw;this.pitch=pitch;this.zoom=lens
  }else{
   const dt=min(.082,time-this.last)
   const gain=1-exp(-dt*10.8)
   // Scale the bounded steps, so even a fast fish already at the angular
   // speed limit eases out when it passes behind the last window.
   this.yaw+=this.panRate*clamp(-.39*dt,.39*dt,angle(yaw-this.yaw)*gain)
   this.pitch+=this.panRate*clamp(-.28*dt,.28*dt,(pitch-this.pitch)*gain)
   const k=this.zoom*dt*.114
   this.zoom+=this.panRate*clamp(-k,k,(lens-this.zoom)*(1-exp(-dt*1.8)))
  }
  this.last=time;this.aspect=aspect
  return this
 }
}
