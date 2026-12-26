import {section} from './anatomy.js'
import {channel} from './east-sculpt.js'
const {PI,sin,cos,abs,max,min,sqrt,exp}=Math
export const bell=x=>exp(-x*x)
export const ramp=x=>{const t=max(0,min(1,x));return t*t*(3-2*t)}

// Each station describes the spine and the depth, width and drop of
// the trunk. Keep a lookup for placing lips, lids and creases on the
// finished, sculpted silhouette (including the hollows of the eyes).
export function trunk(k,stations,color,carve,{steps=5,sides=48,tag=0}={}){
 const rings=(stations.length-1)*steps
 const rows=Array.from({length:rings+1},(_,i)=>section(stations,i/rings))
 const g=k.surface(rings,sides,(u,a)=>{
  const [x,y,r,w,b]=rows[Math.round(u*rings)]
  const h=sin(a),v=y+(h>0?r:b)*h
  return k.V(x,v,cos(a)*max(0,carve(x,v,h,w)))
 },color,tag)
 channel(g,i=>sin(Math.floor(i/(rings+1))*2*PI/sides))
 function at(x){
  let lo=0,hi=rings
  while(hi-lo>1){
   const m=(lo+hi)>>1
   if(rows[m][0]>x)hi=m
   else lo=m
  }
  const a=rows[lo],b=rows[hi],t=min(1,max(0,(x-a[0])/(b[0]-a[0])))
  return a.map((c,i)=>c+(b[i]-c)*t)
 }
 const flank=(x,v)=>{
  const [,y,r,w,b]=at(x)
  const h=(v-y)/max(.00001,v>y?r:b)
  return max(0,carve(x,v,h,w))*sqrt(max(0,1-h*h))
 }
 flank.dorsal=x=>{const [,y,r]=at(x);return y+r}
 return flank
}

// Rib coordinates are leading x, trailing x, span, lift, thickness
// and twist. The thick leading edge is rounded. The thin trailing
// membrane can scallop over tendons without a separate overlay mesh.
export function paddle(k,s,rows,color,tag,ribs=0){
 const n=(rows.length-1)*4,m=ribs?32:20
 const frames=Array.from({length:n+1},(_,i)=>section(rows,i/n))
 const g=k.surface(n,m,(u,a)=>{
  const [lead,trail,z,y,h,tilt]=frames[Math.round(u*n)]
  const c=cos(a),v=sin(a),chord=.5-.5*c
  const tendon=ribs?cos(2*PI*(chord*ribs+.13*u))*ramp((u-.22)*2):0
  const x=lead+(trail-lead)*chord
  const camber=h*(v*(1+.35*c+.111*tendon)+.17*v*v)
  return k.V(x, y+camber+tilt*(chord-.5),s*(z+.24*h*tendon))
 },color,tag)
 channel(g,i=>(i%(n+1))/n)
}

// Rotate in the shoulder, then twist the distal blade. Taper the
// rotation to zero inside the body to keep the insertion watertight.
export const scull=`
 float side=sign(p.z);
 float reach=clamp(U.y,0.,1.);
 float pull=smoothstep(0.,.33,reach);
 vec3 axis=vec3(rootX,rootY,side*rootZ);
 float flex=side*rate*pull;
 mat2 bank=mat2(cos(flex),sin(flex),-sin(flex),cos(flex));
 float fan=side*sweep*pull;
 mat2 yawFin=mat2(cos(fan),sin(fan),-sin(fan),cos(fan));
 vec3 q=p-axis;
 q.yz=bank*q.yz;
 norm.yz=bank*norm.yz;
 q.xz=yawFin*q.xz;
 norm.xz=yawFin*norm.xz;
 p=axis+q;
`
