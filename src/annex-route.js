import {R,first,step,distance,floorY} from './course.js'

// d increases away from the ring centre. The branch leaves a single
// outer bay four spans past the wreck, between regular ring ribs.
export const entrance=first+13.5*step,threshold=1.87,extension=10
export const radius=1.96,clearWidth=1.47,foyer=extension+5.97
export const centre=extension+13.4,tankRadius=2.62
export const heading=Math.PI/2-.026
const {cos,sin,abs,atan2,min,max,hypot}=Math
const limit=(l,h,x)=>max(l,min(h,x))
export function fromRing(s,offset){
 const a=distance(s,entrance)/R
 return {x:(R-offset)*sin(a),d:(R-offset)*cos(a)-R}
}
export function toRing(x,d){
 return {s:entrance+R*atan2(x,R+d),offset:R-hypot(x,R+d)}
}
// Walking along the outer rail should never pull a visitor into the
// branch. The handover is a little beyond the normal walking width.
export function inMouth(s,offset){
 return abs(distance(s,entrance))<2&&abs(fromRing(s,offset).x)<=clearWidth+1e-8
}
// Follow the ring grade across the entire junction, then ease to a level
// floor. The deck, acrylic and camera all use this surface.
export function deckY(x,d){
 const u=limit(0,1,(d-2.7)/4)
 const y=floorY(entrance)
 return y+(floorY(toRing(x,d).s)-y)*(1-u*u*(3-2*u))
}
export const stops={
 gallery:[0,extension+5.98,0],
 'jelly-hall':[-4.48,extension+12.34,1.73],
 'reef-hall':[4.37,extension+12.9,-1.65],
 'lagoon-hall':[0,extension+17.94,0]
}
export function areaName({x,d}){
 if(d<extension+8.6||(abs(x)<1.95&&d<centre))return d<extension+5.3?'연결 통로':'별관 중앙홀'
 if(d>extension+17.1||abs(x)<1.95)return '가오리관'
 return x<0?'해파리관':'산호초관'
}
export function advance(p,turn,forward,right){
 const dx=cos(turn)*right-sin(turn)*forward,dd=sin(turn)*right+cos(turn)*forward
 // Substep large strides and slide along both jambs and curved acrylic.
 const n=max(1,Math.ceil(hypot(dx,dd)/.085))
 for(let i=0;i<n;i++){
  const d=p.d+dd/n
  let x=p.x+dx/n
  if(p.d<foyer)x=limit(-clearWidth,clearWidth,x)
  p.x=limit(-7.16,7.16,x)
  p.d=limit(abs(p.x)>clearWidth?foyer:0,extension+20.22,d)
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
 [4.57,16.81],[5.25,14.48],[5.25,12.42],[4.78,9.91],[2.89,8.11]].map(([x,d])=>[x,d+extension])
export function nextStop(p){
 if(p.d<extension+6.8)return 0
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
 return angle+limit(0,1,(p.d-extension-7.65)/1.2)*.56*delta
}
