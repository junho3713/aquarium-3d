import {Euler,Vector3,Vector4} from 'three'
import {frontSeal,breathPeriod,leadSeed,leadSize,ease} from './seal-time.js'

const {sin,cos}=Math

// One sample per swimmer drives the head, the prey target and the nose.
export function stroke(time,seed,power,look,out){
 const phase=time*4.28+.42*sin(time*1.24)+seed*3.92
 const yaw=.396*look+.027*(.085+.915*power)*sin(phase+.21)
 return out.set(phase,yaw,.039*sin(.97*time+.7*seed)-.036*power,0)
}

// Same order and pivots as the two upper spine joints in the vertex shader.
export function headPoint(x,y,drive,out){
 const a=.29+cos(drive.y)*(x-.29)-.301,b=y-.021
 return out.set(.301+a*cos(drive.z)-b*sin(drive.z),.021+a*sin(drive.z)+b*cos(drive.z),sin(drive.y)*(x-.29))
}

// Match the fjord's long swell and both short waves, in tank coordinates.
export function waterAt(x,z,t){
 return 2.42+.029*sin(.913*x+1.477*t+.727*z)+.017*sin(1.7*z-1.519*t+.796*x)
  +.012*sin(7.416*x+2.391*t+.647*z)+.008*cos(6.191*z+1.938*t)
}

export function sealWake(){
 const up=new Vector3(),down=new Vector3(),collar=new Vector4()
 const uniforms={sealUp:{value:up},sealDown:{value:down},sealCollar:{value:collar}}
 const point=new Vector3(),drive=new Vector4(),axis=new Euler()
 const sample=new Float64Array(11)
 let last=-1
 function distance(t){
  const p=frontSeal(t,sample)
  stroke(t,leadSeed,p[7],p[9],drive)
  headPoint(.5,.059,drive,point).multiplyScalar(leadSize).applyEuler(axis.set(p[6],p[4],p[5],'YZX'))
  point.x+=p[1];point.y+=p[2];point.z-=p[3]
  return point.y-waterAt(point.x,point.z,t)
 }
 // Solve once per visit to the surface. This also works on a direct
 // jump to the middle of a breath, with no dependency on prior frames.
 function crossing(lo,hi,rising,ring){
  for(let i=0;i<10;i++){
   const mid=(lo+hi)*.5
   if((distance(mid)>0)===rising)hi=mid
   else lo=mid
  }
  ring.set(point.x,point.z,(hi+lo)*.5-last)
 }
 function update(t,o,head){
  const age=t%breathPeriod
  if(age<5.8||age>12){
   collar.w=0
   return
  }
  const cycle=Math.floor(t/breathPeriod)*breathPeriod
  if(last!==cycle){
   last=cycle
   crossing(cycle+5.8,cycle+6.95,true,up)
   crossing(cycle+9,cycle+10,false,down)
  }
  headPoint(.5,.059,head,point).multiply(o.scale).applyQuaternion(o.quaternion).add(o.position)
  const high=point.y-waterAt(point.x,point.z,t)
  const air=ease((high-.016)/.064)
  head.w=air*(.74+.26*cos(5.1*age))
  const depth=ease((high+.028)/.231)
  point.lerp(o.position,Math.min(.51,Math.max(0,high)/Math.max(.1,point.y-o.position.y)))
  collar.set(point.x,point.z,.048+.088*depth,ease((high+.049)/.102))
 }
 return {uniforms,update}
}
