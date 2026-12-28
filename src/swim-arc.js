import {MathUtils} from 'three'

const {sin,cos,abs,atan2,exp,min,max}=Math
const {clamp,smoothstep}=MathUtils

// A swimmer must leave enough water for at least one turning circle.
// Test both centres, not just its nose. This starts the bend before a
// corner and lets it leave the pane without reflecting the velocity.
function clearance(pool,x,z){
 const side=abs(x-pool.x)
 let room=min(pool.width-side,z-pool.back,pool.front-z)
 if(pool.bank)room=min(room,max(pool.bank-side,pool.shelf-z))
 return room
}

export function arcState(radius,pool){
 return {radius,pool,turn:0,speed:0,bend:0,helm:0,lift:0,pitch:0}
}

// Heading and translation share one arc length. At zero thrust the
// fish settles in its last direction, even if its next goal is behind.
export function swimArc(a,p,dx,dz,speed,dt){
 const {radius:r,yaw,pool}=a
 const nx=-sin(yaw)*r,nz=-cos(yaw)*r
 const left=clearance(pool,p.x+nx,p.z+nz)-r
 const right=clearance(pool,p.x-nx,p.z-nz)-r
 const space=max(left,right),side=left>right?1:-1
 const angle=speed<.001?0:atan2(-dz,dx)-yaw
 const error=atan2(sin(angle),cos(angle))
 // Keep the chosen side when the target drifts across the tail.
 if(abs(error)<1.36)a.helm=0
 else if(!a.helm)a.helm=abs(error)>2.54&&abs(left-right)>.43*r?side:Math.sign(error)
 let bend=a.helm||clamp(error*1.72,-1,1)
 const guard=1-smoothstep(space,.12*r,1.06*r)
 bend+=(side-bend)*guard
 a.bend+=(bend-a.bend)*(1-exp(-dt*(7.8+guard*5.1)))
 if(guard>.8)a.helm=side
 // Brake on the approach, then transfer thrust into the outgoing arc.
 // At a station keep the last heading instead of aiming at atan2(0,0).
 const thrust=min(speed*(1-.31*abs(bend)),(1.77+.39*guard)*r/max(.01,abs(bend)))
 a.speed+=(thrust-a.speed)*(1-exp(-dt*(3.81+4.39*guard)))
 const rate=a.speed*a.bend/r
 a.turn=clamp(rate,-2.24,2.24)
 const ds=dt*a.speed
 const half=.5*dt*a.turn
 const chord=ds*(1-half*half/6)
 p.x+=chord*cos(yaw+half)
 p.z-=chord*sin(yaw+half)
 a.yaw+=2*half
 return ds
}

// Depth error drives a damped vertical velocity. Couple the available
// lift to forward travel, except for a directed dive or a rising ledge.
// Ease the body back to level as thrust falls off, even in still water.
export function climb(a,dt,want,dive=false,clearance=-Infinity){
 const slope=dive?.39:.022+.39*a.speed
 const lift=max(clearance,clamp(want,-slope,slope))
 const urgent=clearance>0||dive
 a.lift+=(lift-a.lift)*(1-exp(-dt*(urgent?6.1:4.08)))
 const pitch=(dive?.77:.62)*atan2(a.lift,.126+a.speed)
 a.pitch+=(pitch-a.pitch)*(1-exp(-dt*(urgent?4.95:3.48)))
 return a.lift
}
