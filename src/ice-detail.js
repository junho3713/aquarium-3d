import {relief} from './habitat-detail.js'

const {PI,sin,cos}=Math
const ice=[.62,.91,.987]
// A chisel-shaped shoulder, cornice and shallow snow cap all share the
// same section. Facets track through the full height of each serac.
export function glacier(k,fjord){
 const {random,strip,stem,finish}=relief(k,fjord?505:404)
 function block(x,z,w,d,h,lean){
  const silhouette=Array.from({length:12},()=>.78+.22*random())
  const height=[0,.41,.81,.91,.965,1],width=[1,.88,.79,.83,.68,.027]
  const slope=.28*random()-.14
  strip(12,5,3,ice,(u,v,i,j)=>{
   const a=2*PI*u,r=silhouette[i]*width[j],dx=cos(a)*r,dz=sin(a)*r
   const y=.14+(h-.14)*height[j]*(1+slope*dx+.049*dz)
   const along=x+dx*w+lean*height[j],back=z+dz*d+.047*sin(3*a+8*v)
   const shade=.26+.65*v+.167*dx
   return fjord?[along,y,back,shade]:[-back,y,along,shade]
  },true)
 }
 if(fjord){
  // Stay behind the far edge of the seal swim and surfacing paths.
  for(const side of [-1,1]){
   for(let i=0;i<8;i++){
    const x=28.76+side*(1.46+.45*i)
    block(x,-44.19+.24*cos(i),.35+.37*random(),.48+.15*random(),1.44+.32*i+.81*random(),side*.19)
   }
   // Overhanging lip anchors the entire row of icicles to the headland.
   const lip=u=>side<0?2.91+.29*u+.107*sin(7*u):3.22+.32*u+.06*cos(11*u)
   const start=side<0?2.19:2.94,span=side<0?1.58:1.91
   const face=u=>-43.61+.058*sin(13*u+side)+.054*sin(21*u)
   strip(29,6,3,ice,(u,v,i,j)=>{
    const dx=start+span*u,s=lip(u)
    const h=[2.01,2.43,s-.26,s-.125,s+.111,s+.201,s+.11][j]
    const dz=[-.48,-.33,-.18,.02,.013,-.094,-.64][j]
    const y=h+.052*sin(57*u+v*3)+.076*cos(18*u+side)
    return [28.76+side*dx,y,face(u)+dz,.39+.67*v]
   })
   for(let i=0;i<21;i++){
    const u=.03+.94*random()
    const x=28.76+side*(start+span*u),z=face(u)-.033
    const top=lip(u),r=.018+.047*random()
    stem([[x,top,z,r],[x+.014,top-.149,z,r*.72],[x+.008,top-.223-.461*random(),z,.004]],ice,3,5)
   }
  }
 }else{
  for(const side of [-1,1]){
   for(let j=0;j<13;j++){
    const offset=2.7+.507*j
    const h=2.94+.34*(offset-2.7)+.63*random()+.54*sin(1.86*offset+side)
    block(-18.95+offset*side,-38.86-.51*random(),.52+.27*random(),.66,h,.31*sin(j*4.1))
   }
  }
 }
 finish()
}
