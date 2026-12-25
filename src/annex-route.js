import {R,first,step,distance} from './course.js'

// x points right when facing the entrance. d is measured into the annex
// from the ring centreline, so both sides of the threshold share one pose.
export const entrance=first+9.5*step,threshold=1.7,centre=13.4,tankRadius=2.62
const {cos,sin,abs,atan2,min,max,hypot}=Math
const limit=(l,h,x)=>max(l,min(h,x))
export function fromRing(s,offset){
 const a=distance(s,entrance)/R
 return {x:-(R-offset)*sin(a),d:R-(R-offset)*cos(a)}
}
// Let the observer pass the frame on either side without entering an
// opaque jamb. The usual rail clearance resumes beyond the two posts.
export function nearDoorLimit(s,width){
 const gap=abs(distance(s,entrance))
 if(gap>2.58)return width
 const x=abs(fromRing(s,width).x)
 const jamb=1.31+.86*max(0,x-1.93)
 return min(width,max(jamb,threshold-3.1*max(0,x-1.12)))
}
export function toRing(x,d){
 return {s:entrance-R*atan2(x,R-d),offset:R-hypot(x,R-d)}
}
export const stops={
 gallery:[0,5.98,0],
 'jelly-hall':[-4.48,12.34,1.73],
 'reef-hall':[4.37,12.9,-1.65],
 'lagoon-hall':[0,17.94,0]
}
export function areaName({x,d}){
 if(d<8.6||(abs(x)<1.95&&d<centre))return d<5.3?'연결 통로':'별관 중앙홀'
 if(d>17.1||abs(x)<1.95)return '가오리관'
 return x<0?'해파리관':'산호초관'
}
export function advance(p,turn,forward,right){
 const dx=cos(turn)*right-sin(turn)*forward,dd=sin(turn)*right+cos(turn)*forward
 // Substep large strides and slide along both jambs and curved acrylic.
 const n=max(1,Math.ceil(hypot(dx,dd)/.085))
 for(let i=0;i<n;i++){
  const d=p.d+dd/n
  let x=p.x+dx/n
  if(p.d<5.97)x=limit(-1.12,1.12,x)
  p.x=limit(-7.16,7.16,x)
  p.d=limit(abs(p.x)>1.12?5.97:0,20.22,d)
  const r=hypot(p.x,p.d-centre),clear=tankRadius+.59
  if(r<clear){
   p.x*=clear/r
   p.d=centre+(p.d-centre)*clear/r
  }
  if(p.d<threshold)return true
 }
 return false
}

// A closed centreline for the optional walking tour, with the same fork
// and rear connection as the paths in the floor and visitor map.
export const circuit=[[0,7.46],[-2.89,8.11],[-4.78,9.91],[-5.25,12.42],
 [-5.25,14.48],[-4.57,16.81],[-2.58,18.32],[0,18.78],[2.58,18.32],
 [4.57,16.81],[5.25,14.48],[5.25,12.42],[4.78,9.91],[2.89,8.11]]
export function nextStop(p){
 if(p.d<6.8)return 0
 let best=Infinity,index=0
 for(let i=0;i<circuit.length;i++){
  const [x,d]=circuit[i],r=hypot(p.x-x,p.d-d)
  if(r<best){best=r;index=i}
 }
 return best<.68?(index+1)%circuit.length:index
}
export function tour(p,dt){
 let [x,d]=circuit[p.next]
 if(hypot(p.x-x,p.d-d)<.36){
  p.next=(p.next+1)%circuit.length
  ;[x,d]=circuit[p.next]
 }
 const angle=atan2(p.x-x,d-p.d)
 advance(p,angle,dt*1.22,0)
 // Look obliquely into each outer habitat while keeping the route in view.
 const outward=atan2(-p.x,p.d-centre)
 const delta=atan2(sin(outward-angle),cos(outward-angle))
 return angle+limit(0,1,(p.d-7.65)/1.2)*.56*delta
}
