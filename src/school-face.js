const {PI,sin,cos,min}=Math

// Use the very same loft as the underlying skin. Only the portrait
// mesh needs the translucent corneal bulge, gill flange and paired lips.
// U.x is split into whole surface number and fractional local coordinate.
const cornea=[[0,.41],[.42,.392],[.78,.281],[.94,.11],[1.09,.157],[1.31,-.115]]
export function schoolFace(mesh,skin,{eye,plate,lips,eyeProfile=cornea}){
 const [ex,ey,r]=eye,[gx,gy,span,slope]=plate,[x0,y0,len,drop,thickness]=lips
 for(const sign of [-1,1]){
  mesh.disc(eyeProfile.length-1,19,(i,u)=>{
   const [k,h]=eyeProfile[i],angle=2*PI*u
   const x=ex+k*r*cos(angle),y=ey+k*r*.952*sin(angle)
   return [x,y,sign*(skin(x,y)+h*r),7+.75*u,k]
  })
  mesh.patch(16,6,(u,v)=>{
   const y=gy+span*(2*u-1),arc=sin(u*PI)
   const x=gx+slope*(y-gy)**2+r*(v*1.81+.16*(1-v)**9)
   const rim=.255*arc*(1-v)**1.63-.31*(1-v)**13-.054
   return [x,y,sign*(skin(x,y)+r*rim),.17+.31*v,(1-v)*arc]
  })
  mesh.patch(16,10,(u,v)=>{
   const q=2*v-1,t=u*u,curve=1-.83*t
   const y=y0-drop*t+q*thickness*curve
   const x=x0-len*t
   const pad=(.16+.41*sin(PI*Math.abs(q))-.34*q**6)*thickness*curve
   const z=(skin(x,y)+pad)*min(1,u/.22)
   return [x+(1-u)*(.36*thickness+pad),y,sign*z,8+.71*u,v]
  })
 }
}

export const schoolFaceSkin=`
 if(fin==7.){
  float r=U.y,a=atan(lens.y,lens.x);
  float s=.43-.47*lens.y+.115*sin(a*36.)+.17*sin(a*54.+r*9.);
  vec3 iris=mix(vec3(.14,.123,.097),irisTint,sat(s));
  float ring=smoothstep(.476,.571,r)*(1.-smoothstep(.801,.972,r));
  vec3 glass=mix(vec3(.008,.017,.026),iris,ring);
  glass+=vec3(.068,.102,.146)*smoothstep(.03,.61,lens.y);
  glass+=vec3(.738,.905,.982)*(1.-smoothstep(.018,.13,length(lens-vec2(.239,.214))));
  skin=mix(skin*.71,glass,1.-smoothstep(.978,1.21,r));
 }
 if(fin==8.){
  float roll=abs(2.*U.y-1.);
  skin=mix(skin,lipTint,.65*(1.-smoothstep(.36,.96,roll)));
  skin*=.62+.35*sin(roll*3.14)+.035*sin(146.*U.x);
  skin=mix(skin,vec3(.041,.021,.016),1.-smoothstep(.04,.177,roll));
 }
`
// Each member keeps its own breathing and pectoral-fin rhythm.
export const schoolFaceMotion=`
 if(fin==7.||fin==8.||fin==0.){
  float breath=.5+.5*sin(4.17*t+B.x);
  if(fin==0.)p.z+=sign(p.z)*.006*U.y*breath;
  if(fin==8.)p.y-=.003*breath*(1.-smoothstep(.22,.64,U.y))*(1.-(U.x-8.));
 }
 if(fin==4.){
  float scull=4.63*t+B.x+.39*sign(p.z)-1.68*U.y;
  float force=U.y*U.y*(1.-.46*min(1.,stroke.y));
  p.z+=sign(p.z)*force*(.028*sin(scull)-.006);
  p.x+=.021*force*sin(scull-.39);
  p.y+=.016*force*cos(scull);
  norm.x+=.18*force*sign(p.z)*sin(scull);
 }
`
