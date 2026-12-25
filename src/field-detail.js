// The loft is indexed as (n+1) vertices per row. Its last row wraps to
// its first on the body, fins and individual crowns. A shark's divided
// jaw instead joins the two skin patches only behind the lip corners.
export function finishSurface(geometry,grids){
 const {position,normal,jawNormal,jawTravel,jawArc}=geometry.attributes
 const same=(a,i,j)=>Math.abs(a.getX(i)-a.getX(j))+Math.abs(a.getY(i)-a.getY(j))+Math.abs(a.getZ(i)-a.getZ(j))<1e-7
 function join(attr,i,j){
  const x=attr.getX(i)+attr.getX(j),y=attr.getY(i)+attr.getY(j),z=attr.getZ(i)+attr.getZ(j)
  const size=Math.hypot(x,y,z)
  if(size<1e-7)return
  attr.setXYZ(i,x/size,y/size,z/size)
  attr.setXYZ(j,x/size,y/size,z/size)
 }
 function seam(i,j){
  if(!same(position,i,j))return
  // Some vertices coincide with the jaw shut but separate in a bite.
  if(jawTravel&&(!same(jawTravel,i,j)||!same(jawArc,i,j)))return
  join(normal,i,j)
  if(jawNormal)join(jawNormal,i,j)
 }
 let offset=0
 for(const [n,m] of grids){
  for(let i=offset;i<=offset+n;i++)seam(i,i+(n+1)*m)
  // On spherical eyes the closed parameter runs across columns.
  for(let j=0;j<=m;j++)seam(offset+j*(n+1),offset+j*(n+1)+n)
  offset+=(n+1)*(m+1)
 }
 if(jawNormal){
  const [[head,rows],[chin]]=grids
  const lower=(head+1)*(rows+1)
  for(let i=0;i<=chin;i++){
   const a=head-chin+i,b=lower+i
   seam(a,b+rows*(chin+1))
   seam(a+rows*(head+1),b)
  }
 }
 return geometry
}

// The white shark and hammerhead share a texture and shader program.
// Use the actual five curves in the upper half of the skin atlas, softening
// their relief with distance. No change to jaw travel or collision probes.
export const sharkFace=`
 vec2 facePx=U*vec2(1774.,887.);
 float relief=0.;
 float footprint=max(fwidth(facePx.x),fwidth(facePx.y));
 if(B.r<.5&&facePx.y<405.){
  vec2 eye=(facePx-vec2(147.,235.))/vec2(9.6,9.1);
  float r=length(eye);
  if(r<3.5){
   float orbit=r-1.17;
   float brow=(eye.y+1.29+.16*eye.x);
   float ridge=exp(-brow*brow*5.6-eye.x*eye.x*.51);
   float socket=exp(-orbit*orbit*11.);
   base*=1.-.24*socket+.11*ridge;
   relief+=.006*exp(-r*r*1.45)-.0028*socket+.004*ridge;
  }
  if(facePx.x>409.&&facePx.x<543.&&facePx.y>151.&&facePx.y<335.){
   float y=facePx.y-245.;
   float cuts[5]=float[5](423.65+y*(.012+.00025*y),453.6+y*(-.060+.00051*y),
     478.2-y*(.096+.00013*y),495.4+y*(-.160+.00013*y),507.7+y*(-.254+.00054*y));
   float slit=0.,fold=0.;
   for(int i=0;i<5;i++){
    float level=facePx.y+5.*float(i);
    float w=smoothstep(169.,198.,level)*(1.-smoothstep(307.,332.,facePx.y));
    float q=facePx.x-cuts[i];
    slit+=exp(-q*q*.29)*w;
    fold+=exp(-(q-4.)*(q-4.)*.068)*w;
   }
   float depth=.82+.18*attack.y;
   base*=1.+.061*fold-.31*slit*depth;
   relief+=depth*(.0036*fold-.0052*slit);
  }
 }
 norm=microNormal(P,norm,relief*(1.-smoothstep(2.2,6.,footprint)));
 top=sat(norm.y);
 facing=sat(dot(norm,sun));
`

// Keep the iris texture. Suppress reflected caustics on the pupil and
// project the sky reflection onto the lens using the local atlas frame.
export function fieldDetail(white){
 const frame=white?`
 vec3 irisAt=vec3(147.,235.,9.5);
 `:`
 vec2 facePx=U*1254.;
 vec3 irisAt;
 if(facePx.y<421.)irisAt=facePx.x<628.?vec3(106.,197.,19.5):vec3(782.,241.,17.);
 else if(facePx.y<800.)irisAt=facePx.x<628.?vec3(94.,612.,20.):vec3(693.,610.,18.);
 else irisAt=facePx.x<628.?vec3(79.,1011.,22.):vec3(728.,1040.,20.);
 `
 return frame+`
 vec2 irisUV=(facePx-irisAt.xy)/irisAt.z;
 vec2 du=dFdx(facePx),dv=dFdy(facePx);
 vec3 tx=dFdx(P),ty=dFdy(P);
 float blur=max(length(du),length(dv))/irisAt.z;
 float rEye=length(irisUV);
 if(B.r<.5&&rEye<1.52&&blur<1.34){
  float focus=1.-smoothstep(.35,1.34,blur);
  float socket=exp(-abs(rEye-1.08)*6.3);
  col*=1.-.15*socket*focus;
  vec3 lens=base*vec3(.79,.887,.94)*(.68+.34*top+.14*facing);
  lens=mix(lens,vec3(.009,.015,.021),.68*(1.-smoothstep(.28,.64,rEye)));
  vec3 hx=tx*dv.y-ty*du.y,hy=ty*du.x-tx*dv.x;
  vec3 halfRay=(sun-rd)/max(.001,length(sun-rd));
  float hand=sign(du.x*dv.y-du.y*dv.x);
  vec2 tilt=vec2(dot(halfRay,hx)/max(1.e-9,length(hx)),dot(halfRay,hy)/max(1.e-9,length(hy)));
  vec2 spec=irisUV-.78*hand*tilt;
  float gloss=exp(-dot(spec,spec)*46.)*smoothstep(.08,.72,dot(halfRay,norm));
  lens+=vec3(.129,.184,.199)*gloss;
  col=mix(col,lens,focus*(1.-smoothstep(.72,1.13,rEye)));
 }
 `
}
