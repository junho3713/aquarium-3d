import {Vector4} from 'three'
import {pulse,wrap} from './brook-kit.js'

const {sin,cos,PI}=Math
export const berth={x:4.03,y:3.171,z:-4.78,yaw:PI+.88,size:1.949}
const c=cos(berth.yaw)/berth.size,s=sin(berth.yaw)/berth.size
export const tuskLengths=[.292,.303]

// One pose for both the animal and its moving shadows. The pelvis, elbows
// and webbed feet stay put throughout the head turn. Work in body lengths.
export function walrusRest(){
 const pose=new Float32Array(8),tips=[new Vector4(),new Vector4()]
 function sample(t){
  const phase=wrap(t+.65,26)
  const alert=pulse(.6,3.17,5.21,8.48,phase)
  const sniff=pulse(2.39,2.86,3.09,3.6,phase)+.81*pulse(3.52,3.83,4.01,4.62,phase)
  const drowsy=pulse(13.64,16.92,19.57,22.38,phase)
  const breath=.5+.5*sin(1.307*t+.46*sin(.467*t))
  const yaw=.174*sin(.393*t+.48*cos(.493*t))-.05-.623*alert
  const tilt=-.055+.05*sin(.681*t)+.033*breath+.196*alert+.042*sniff-.054*drowsy
  pose[0]=cos(yaw);pose[1]=sin(yaw)
  pose[2]=cos(tilt);pose[3]=sin(tilt)
  pose[4]=breath
  pose[5]=sniff
  const lid=wrap(t+.31*sin(.7*t),5.42)
  pose[6]=Math.max(drowsy,pulse(3.89,4.024,4.09,4.326,lid))
  pose[7]=(.4+.6*breath)*sin(7.1*t+.431*sin(2.91*t))
  // Match the two ivory tips to the rigid transform about the neck.
  for(let i=0;i<2;i++){
   const side=2*i-1
   const dx=.461-.239,dy=.218-tuskLengths[i]-.204,dz=side*(.095+.003*side)
   const x=dx*pose[2]-dy*pose[3],height=.204+dx*pose[3]+dy*pose[2]+.137
   tips[i].set(.239+x*pose[0]-dz*pose[1],x*pose[1]+dz*pose[0],
    1/(.029+.51*height),.74/(1+height*18))
  }
 }
 return {sample,pose,tips}
}

// Project the shelf back into the stationary body frame once. The
// contact below each flipper is narrower than the diffuse body shadow.
export const floeShade=`
 vec2 offset=L.xz-vec2(${berth.x},${berth.z});
 vec2 bed=mat2(${c},${s},${-s},${c})*offset;
 vec2 feet=vec2(bed.x,abs(bed.y));
 float front=length((feet-vec2(.211+.012*sign(bed.y),.303))*vec2(9.9,9.2));
 float rear=length((feet-vec2(-.486,.165))*vec2(7.3,10.2));
 float body=length((bed+vec2(.061,0.))*vec2(2.36,4.53));
 float contact=1.-smoothstep(.59,1.151,min(front,rear));
 // Pale old snow and two tapering fractures at the exposed rim.
 float edge=smoothstep(.339,.58,length(bed));
 float warp=.066*(noiseA-.46)+.015*(grain-.51);
 float fault=min(abs(bed.x+.53*bed.y-.422+warp),abs(bed.y+.308*bed.x+.463-warp));
 float fissure=edge*(1.-smoothstep(.001,.012,fault))*smoothstep(.0,.182,L.y-eastLevel);
 col*=.912+.13*grain+.045*speck;
 col*=1.-vec3(.456,.276,.127)*fissure;
 col*=1.-.72*(1.-smoothstep(.55,1.45,body));
 col*=1.-.79*contact;
 for(int j=0;j<2;j++){
  vec4 tip=ivoryTips[j];
  float gap=length(bed-tip.xy)*tip.z;
  col*=1.-tip.w*(1.-smoothstep(.13,1.92,gap));
 }
`
