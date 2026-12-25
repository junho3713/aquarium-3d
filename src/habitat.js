// Detail is sampled in rest space. Mirrored coordinates and a guard band
// keep mip filtering inside each of the four material scans.
export const habitatDetail=`
 uniform sampler2D habitat;
 vec3 habitatTex(vec2 tile,vec2 p){
  vec2 uv=1.-abs(mod(p,2.)-1.);
  return texture(habitat,.5*tile+.016+.468*uv).rgb;
 }
 float valueOf(vec3 c){return dot(c,vec3(.286,.593,.121));}
 // Apply the height field in the deformed surface's tangent plane.
 vec3 microNormal(vec3 point,vec3 normalW,float h){
  vec3 x=dFdx(point),y=dFdy(point);
  vec3 b=cross(y,normalW),a=cross(normalW,x);
  float j=dot(x,b);
  vec3 slope=(dFdx(h)*b+dFdy(h)*a)*sign(j)/max(1.e-10,abs(j));
  return normalize(normalW-slope*inversesqrt(1.+6.*dot(slope,slope)));
 }
`
