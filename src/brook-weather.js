import {Vector3,Vector4} from 'three'
import {wrap,pulse} from './brook-kit.js'
import {striderPose} from './brook-shore.js'

export const shower=t=>pulse(22,27,37,42,wrap(t,86))
// A small sheet of quads handles rain, drips from the maple, spreading
// rings, and the spray kicked up by the two birds. No simulation cache
// is needed when jumping between the gallery, a photo and a tour.
export const strikes=[
 [0,3.71,-.683,-2.78],[0,4.15,-.329,-2.697],
 [1,4.63,3.482,-3.837],[1,8.89,3.37,-3.788]
]
export function brookWeather({k,material,motion},clocks){
 const {grid,flush,add}=k
 const level=1.65
 let seed=5482
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 function patch(x,z,id,phase,param=0){
  add(grid(1,1,(u,v)=>[x,level,z]),(x,y,z,j)=>[(j%2)*2-1,j<2?-1:1,phase],id,param)
 }
 for(let i=0;i<412;i++){
  const x=15*(random()-.5),z=-.32-4.76*random(),phase=random()
  patch(x,z,0,phase)
  patch(x,z,1,phase)
 }
 for(const [x,y,z] of [[-4.494,4.31,-3.38],[-5.29,3.99,-2.96],[4.318,4.41,-3.01],[6.21,3.99,-3.57]]){
  const phase=random()
  patch(x,z,2,phase,y)
  patch(x,z,3,phase,y)
 }
 for(let i=0;i<8;i++)patch(0,0,4,i*.653,i)
 for(const [i,[,,x,z]] of strikes.entries()){
  patch(x,z,5,0,i)
  for(let j=0;j<35;j++)patch(x,z,6,random(),i)
 }
 const surface={value:0},impacts={value:new Vector4()}
 const splashes={value:strikes.map(([i,at,x,z])=>clocks[i].splashes?.get(at)??new Vector3(x,level,z))}
 const feet={value:Array.from({length:8},()=>new Vector3())}
 motion.push(t=>{
  surface.value=shower(t)
  for(const [j,[index,at]] of strikes.entries()){
   const c=clocks[index]
   impacts.value.setComponent(j,wrap(t+c.offset-at,c.period))
  }
  for(let j=0;j<8;j++)striderPose(t,feet.value[j],j)
 })
 const obj=flush(null,false,material(`
  if(U.y<.003)discard;
  float r=length(B.xy);
  if(U.x>.5&&U.x<1.5||U.x>2.5&&U.x<5.5){
   float line=1.-smoothstep(.01,.049+fwidth(r),abs(r-.89));
   float echo=1.-smoothstep(.01,.041+fwidth(r),abs(r-.68));
   col=vec3(.698,.917,.887);
   alpha=(line+.39*echo)*U.y;
  }else{
   col=vec3(.767,.963,1.);
   alpha=(1.-smoothstep(.13,1.,r))*U.y;
  }
 `,`
  int idx=int(U.y);
  vec2 q=B.xy;
  float life=fract(t*(.768+B.z*.356)+B.z*5.1);
  float amount=rain;
  float radius=.126;
  if(U.x<2.){
   if(U.x==0.){
    p.y+=3.71*(1.-life)+q.y*.154;
    p.x+=q.x*.0075+.081*(p.y-1.65);
    amount*=.398;
   }else amount*=.47;
  }else if(U.x<4.){
   life=fract(t*(.38+.15*B.z)+B.z);
   amount=.614;
   if(U.x==2.){
    float drop=max(0.,(life-.687)/.313);
    p.xy+=vec2(.009*q.x,(U.y-1.65)*(1.-drop*drop)+q.y*(.011+.035*drop));
   }
  }else if(U.x==4.){
   life=fract(1.47*t+B.z);
   p=striderFeet[idx];
   p.x-=.09*life*cos(t*.918+float(idx)*2.604);
   radius=.083;
   amount=.603;
  }else{
   p=splashPoint[idx];
   life=impactAge[idx];
   radius=.514;
   amount=.963;
   if(U.x==6.){
    float splash=clamp((life-B.z*.06)*2.5,0.,1.);
    p.y+=.947*splash*(1.-splash)*(.21+.79*B.z);
    p.xz+=splash*(.124+.269*B.z)*vec2(cos(B.z*73.),sin(B.z*73.));
    p.xy+=vec2(.008,.019)*q;
    amount*=1.-splash;
   }
  }
  if(U.x>.5&&U.x<1.5||U.x>2.5&&U.x<5.5){
   p.xz+=radius*(.13+.87*min(life,1.))*q;
   p.y+=.008+.005*sin(4.6*p.x-3.61*p.z-1.8*t);
   amount*=1.-smoothstep(.046,1.,life);
  }
  U.y=amount;
  if(amount<.003)p=position;
 `,{transparent:true,depthWrite:false,forceSinglePass:true},
 {rain:surface,impactAge:impacts,striderFeet:feet,splashPoint:splashes},'','uniform float rain;uniform vec4 impactAge;uniform vec3 striderFeet[8];uniform vec3 splashPoint[4];'))
 obj.renderOrder=3
 obj.frustumCulled=false
}

export function bedShadows({k,material,motion,residents}){
 const sizes={sculpin:[.69,.246],'river-crab':[.548,.381],'river-shrimp':[.575,.176]}
 const animals=residents.filter(r=>Object.hasOwn(sizes,r.model))
 for(const {length,model} of animals){
  const [w,h]=sizes[model]
  k.add(k.grid(1,1,(u,v)=>[(2*u-1)*w*length,.411,(2*v-1)*h*length]),
   (x,y,z,j)=>[(j%2)*2-1,j<2?-1:1,0])
 }
 const obj=k.flush(null,false,material(`
  col=vec3(.012,.031,.021);
  alpha=B.z*(1.-smoothstep(.06,1.,dot(B.xy,B.xy)));
 `,'',{transparent:true,depthWrite:false,forceSinglePass:true}))
 obj.frustumCulled=false
 const {position,tint}=obj.geometry.attributes
 const rest=position.array.slice()
 motion.push(()=>{
  for(const [i,{o}] of animals.entries()){
   const s=Math.sin(o.rotation.y),c=Math.cos(o.rotation.y)
   const opacity=(o.scale.x<.001?0:.71)/(1+24*Math.max(0,o.position.y-.424))
   for(let j=i*4;j<i*4+4;j++){
    const x=rest[3*j],z=rest[3*j+2]
    position.setXYZ(j,x*c+z*s+o.position.x,.411,z*c-x*s+o.position.z)
    tint.setZ(j,opacity)
   }
  }
  position.needsUpdate=tint.needsUpdate=true
 })
}
