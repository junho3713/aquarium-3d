import {reefBreath,reefFace} from './reef-face.js'
import {reefPaddleSkin,reefPaddleStroke} from './reef-paddles.js'

// This is a silver rendering of the same fish in both tanks. Keep the
// source mesh and its atlas coordinates together when selecting a template.
export const trenchFish=2

// Retain the atlas detail and silhouette, but light this shoal with
// the cold overhead lamps of the trench, including its silver lateral line.
export function silverSkin(material,pattern,tunnel=false){
 return material(`
  vec4 skin=texture(pattern,U);
  if(B.r>.2){
   float aa=max(.084,fwidth(skin.a)*.68);
   alpha=smoothstep(.26-aa,.26+aa,skin.a);
   if(alpha<.06)discard;
  }
  vec3 base=skin.rgb;
  ${tunnel?reefPaddleSkin:''}
  float value=dot(base,vec3(.273,.615,.112));
  float line=1.-smoothstep(.002,.017,abs(L.y-.015-.026*L.x));
  float shine=pow(sat(dot(reflect(rd,norm),normalize(vec3(.241,.911,-.33)))),12.);
  vec3 silver=mix(vec3(.659,.866,.991),vec3(.294,.461,.636),smoothstep(.013,.147,L.y));
  col=silver*value*(.813+.276*top+.287*caustic(P,1.81));
  col+=vec3(.522,.813,.966)*(.371*shine+.139*line*value);
  ${tunnel?`
  // The tunnel has grazing daylight instead of the recessed tank lamps.
  float sweep=reflect(rd,norm).y;
  float foil=exp(-24.*(sweep-.29)*(sweep-.29));
  col*=.73+.19*facing+.15*top;
  col+=vec3(.2,.34,.42)*value*(.65*foil+.25*smoothstep(.34,.83,sweep));
  // Keep the iris silver, even when the shared atlas contains a gold eye.
  base=value*vec3(.78,.903,.99);
  ${reefFace}
  col=mist(bounceLight(col,norm,rd),rd,max(0.,d-2.5));
  `:'col=mix(col,vec3(.02,.167,.362),.09+.252*smoothstep(3.,10.,d));'}
 `,`
  #ifdef USE_INSTANCING
  float phase=t*passMotion.y+passMotion.x+stroke.x;
  float power=stroke.y;
  #else
  float seed=length(modelMatrix[0].xyz)*73.;
  float phase=t*(7.2+.63*sin(seed))+seed;
  float power=1.;
  #endif
  float u=max(.0,.375-p.x);
  float a=phase-5.5*u;
  p.z+=power*(.149*(u*u+.031)*sin(a)+B.g*.047*sin(a));
  norm.x-=power*.149*(2.*u*sin(a)-5.5*u*u*cos(a))*norm.z;
  #ifdef USE_INSTANCING
  ${reefBreath}
  ${reefPaddleStroke}
  float aft=min(0.,p.x);
  p.z+=stroke.z*aft*aft;
  norm.x-=2.*stroke.z*aft*norm.z;
  p=(instanceMatrix*vec4(p,1.)).xyz;
  norm=normalize(mat3(instanceMatrix)*norm);
  #endif
 `,{alphaToCoverage:true},{pattern},'uniform sampler2D pattern;',tunnel?'attribute vec3 passMotion;':'')
}
