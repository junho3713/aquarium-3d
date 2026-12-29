import {pigment} from './cretaceous-pigment.js'

// Coordinates in rest space preserve individual markings when a fin bends.
// Reserve a gutter inside a tile at every mip level used by the close views.
export const skinDecl=`
${pigment}
uniform sampler2D eastDetail;
varying vec3 restAxis;
vec3 hideSample(vec2 cell,vec2 uv){
 vec2 span=vec2(.303);
 vec2 guard=vec2(.034);
 vec2 tileUV=mix(guard,1.-guard,1.-abs(mod(uv,2.)-1.));
 return textureGrad(eastDetail,(cell+tileUV)/3.,clamp(span*dFdx(uv),-.014,.014),clamp(span*dFdy(uv),-.014,.014)).rgb;
}
// Map pebbled skin across a flexing joint without stretching the
// grain around its sides. Use smooth, undeformed normals for the blend.
vec3 pebbles(vec3 at){
 vec3 n2=restAxis*restAxis;
 vec3 w=n2*n2;
 w/=max(.0001,w.x+w.y+w.z);
 vec2 tile=vec2(1.,2.);
 return w.z*hideSample(tile,at.xy)+w.y*hideSample(tile,at.xz)+w.x*hideSample(tile,at.zy);
}
// Rows of scales must keep their direction. Crossfade only across
// the joint where the last column of one panel meets the next one.
vec3 scales(vec2 cell,vec2 uv){
 vec2 coord=vec2(fract(uv.x)*.82,1.-abs(mod(uv.y,2.)-1.));
 vec2 at=(cell+.035+.93*coord)/3.;
 vec2 dx=clamp(dFdx(uv)*vec2(.254,.31),-.013,.013);
 vec2 dy=clamp(dFdy(uv)*vec2(.254,.31),-.013,.013);
 vec3 c=textureGrad(eastDetail,at,dx,dy).rgb;
 vec2 previous=vec2((cell.x+.035+.93*(.82+min(coord.x,.17)))/3.,at.y);
 vec3 prev=textureGrad(eastDetail,previous,dx,dy).rgb;
 return mix(prev,c,smoothstep(0.,.17,coord.x));
}
`

const reptile='pebbles(L*5.61+.19)'
const maps={
 walrus:['hideSample(vec2(0.),vec2(.513-L.x*1.542+.819*L.z,.81-L.y*2.09+.967*L.z+.188*L.x))',.00143,'part<1.5||part==4.'],
 beluga:['hideSample(vec2(1.,0.),vec2(.5-L.x*1.13,.58-L.y*2.3+L.z*.92))',.00049,'part<3.'],
 narwhal:['hideSample(vec2(2.,0.),vec2(.322+3.64*L.x-1.19*L.y,.5-4.47*L.y+1.68*L.z)+.076*mottling)',.00014,'part<3.'],
 mudskipper:['hideSample(vec2(0.,1.),vec2(.083+2.47*L.x+.34*L.z,.53-L.y*3.51+.76*L.z))',.00089,'part==0.||part==5.'],
 'lagoon-ray':['hideSample(vec2(2.),vec2(.219+L.x*2.79+.525*L.z,.684+2.79*L.z-.525*L.x)+vec2(.034*sin(14.*L.z),.038*sin(13.*L.x)+.417*individual))',.00024,'part==0.&&U.y>.0'],
 fiddler:['hideSample(vec2(0.,2.),vec2(L.x+.371*L.z,L.y-.813*L.z)*2.7+individual*.13)',.00171,'part<9.&&part!=1.'],
 elasmo:[reptile,.00094,'part<3.'],
 archelon:[reptile,.00129,'part<4.'],
 softshell:['pebbles(L*8.56+.18)',.00061,'part<4.'],
 koi:['scales(vec2(1.),vec2((.069*L.y-L.x)*5.36+.27*individual,.5-.58*U.y))',.00118,'part==0.&&L.x<.264'],
 goldfish:['scales(vec2(2.,1.),vec2((.106*L.y-L.x)*5.74+.29*individual,.501-.831*U.y))',.00115,'part==0.&&L.x<.27'],
 archer:['scales(vec2(1.),vec2(-L.x*7.25+.22*individual,.5-.462*U.y))',.00057,'part==0.&&L.x<.24']
}
maps.hermit=maps.fiddler
maps.rockskipper=maps.mudskipper

export function eastSkin(id,paint){
 const [sample,strength,show]=maps[id]
 return `
  vec3 dermis=${sample};
  float tone=valueOf(dermis);
  // Height is expressed as a fraction of body length. Converting it to
  // world units keeps the relief consistent for calves and smaller fish.
  float units=clamp(length(dFdx(P))/max(.000001,length(dFdx(L))),.1,5.);
  float detail=1.-smoothstep(.003,.024,length(fwidth(L)));
  vec3 relief=microNormal(P,norm,${strength}*units*tone);
  if(${show}){
   norm=normalize(mix(norm,relief,detail*.79));
   top=sat(norm.y);
   facing=sat(dot(norm,sun));
   shineDir=reflect(rd,norm);
   edgeLight=pow(sat(1.+dot(rd,norm)),3.);
  }
  ${paint}
  // Broad reflection of the water surface, broken up by the local relief.
  float skySheen=smoothstep(.44,.94,shineDir.y)*(.046+.057*edgeLight);
  float fill=sat(-.81*norm.y+.19*norm.x);
  col*=mix(vec3(1.024,1.012,1.),vec3(.742,.79,.862),fill);
  col+=wet*skySheen*vec3(.71,.903,.979);
 `
}
