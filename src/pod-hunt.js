import {Vector3} from 'three'
import {R} from './course.js'

const {PI,sin,cos,floor}=Math
export const podStation=64
const angle=podStation/R,c=cos(angle),s=sin(angle)
const ramp=u=>u<=0?0:u>=1?1:u*u*(3-2*u)
export const period=84
export const passesAt=[14,28,42]
export function formation(t){
 const u=t-period*floor((t+10)/period)
 return ramp((u+10)/20)*ramp((68-u)/21)
}
export function attack(t,i){
 const dt=t-passesAt[i]
 const d=dt-period*Math.round(dt/period)
 return ramp((d+5)/3)*ramp((3-d)/3)
}

// Two laps per cycle. On the first, spread into thirds of a circle, then
// flatten the near side of the ellipse into a fast chord through the bait.
// During the second lap the pod folds back into a staggered procession.
export function podRoute(i){
 const level=[3.05,4.05,2.72][i]
 return t=>{
  const tight=formation(t),phase=(t-28)*PI/21
  const a=phase+(1-i)*(1.71+(2*PI/3-1.71)*tight)+.102*tight*sin(3*phase)
  const along=7.04*sin(a)
  const depth=15.72-7.53*cos(a)+3.1*tight*(1+cos(a))*.5
  const y=level+.32*sin(2*a+i)+.16*sin(phase)+(3.43-level)*tight*(.5+.5*cos(a))
  return new Vector3(R-(R-depth)*c+s*along,y,-(R-depth)*s-c*along)
 }
}

// Compress the ball before the first run. A travelling split propagates
// from the approaching side and relaxes long after the flukes have passed.
export function bait(time,angle,radial,height,offset,out){
 const u=time-offset*.12
 const phase=u-period*floor(u/period)
 const dt=phase-passesAt[Math.max(0,Math.min(2,Math.round(phase/14)-1))]
 const tight=formation(time)
 const front=dt+.97-.65*radial*cos(angle)
 const burst=tight*ramp((front+2.1)/2.2)*ramp((6-front)/4.6)
 const spread=1.3-.47*tight+.26*burst
 const along=2.62*radial*cos(angle)*spread+.48*burst
 const side=radial*sin(angle)
 const split=Math.tanh(2.7*side+.68*height+.1*offset)
 const gap=15.72-4.17*tight+(1.34*spread)*side+burst*1.72*split
 const y=3.42+height*(1.25+.54*burst)+.34*sin(angle+.1*u)+.33*burst
 out.set(R-(R-gap)*c+s*along,y,-(R-gap)*s-c*along)
}
