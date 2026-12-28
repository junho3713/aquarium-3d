// Pigment samples from unobstructed patches of the 1672 x 941 concept
// plate. No outlines, eyes, joints or silhouette edges are projected.
// Coordinates stay in the sculpt's rest space as the limbs articulate.
export const pigment=`
 uniform sampler2D cretaceousPlate;
 vec3 swatch(vec4 rect, vec2 at){
  vec2 pixel=1./vec2(1672.,941.);
  vec2 span=rect.zw*pixel;
  vec2 mirror=1.-abs(mod(at,2.)-1.);
  return textureGrad(cretaceousPlate,rect.xy*pixel+span*mirror,
    clamp(span*dFdx(at),-.006,.006),clamp(span*dFdy(at),-.006,.006)).rgb;
 }
 // A broad, cool rim from the canopy, broken by the moving water.
 vec3 canopy(vec3 nrm,vec3 viewRay,float caustics){
  float sky=smoothstep(-.28,.98,nrm.y);
  float rim=pow(clamp(1.+dot(nrm,viewRay),0.,1.),3.);
  float reflected=smoothstep(.25,.95,reflect(viewRay,nrm).y);
  return vec3(.61,.84,.99)*(.03+.35*rim+.157*reflected)*sky*(.68+caustics);
 }
`
