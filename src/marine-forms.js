import {SphereGeometry} from 'three'

// Local anatomical parts are merged by the landscape kit, including all
// fin rays, teeth and articulated legs. The UV tag selects motion in GLSL.
export function shapes(k){
 const {V,add,rod,grid}=k
 function oval(x,y,z,w,h,d,color,tag=0,tilt=0,n=14){
  return add(new SphereGeometry(1,n,Math.max(6,n>>1)).scale(w,h,d).rotateZ(tilt).translate(x,y,z),color,tag)
 }
 function joint(a,b,c,r,col,tag=0){
  rod(a,b,r,col,tag,r*.75,6)
  rod(b,c,r*.77,col,tag,r*.11,6)
 }
 function fan(root,tip,count,color,tag){
  for(let i=0;i<count;i++){
   const a=tip(i/count),b=tip((i+1)/count)
   add(grid(5,4,(u,v)=>{
    const p=root.clone().lerp(a.clone().lerp(b,u),v*(1-.105*Math.sin(u*Math.PI)))
    p.z+=.009*Math.sin(u*Math.PI)*v
    return p
   }),color,tag)
   rod(root,a,.006,color.map(x=>x*1.41),tag,.0014,5)
   if(i===count-1)rod(root,b,.006,color,tag,.0014,5)
  }
 }
 function eye(x,y,z,r,side,rim,tag=0){
  oval(x,y,z,r,r,r*.52,rim,tag)
  oval(x+.08*r,y,z+.19*side*r,r*.79,r*.79,r*.47,[.008,.016,.02],tag)
  oval(x+.24*r,y+.34*r,z+.61*side*r,r*.104,r*.09,r*.049,[.75,.93,.98],tag,0,8)
 }
 return {oval,joint,fan,eye,V}
}
