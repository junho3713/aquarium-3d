import {BufferGeometry,Float32BufferAttribute,Vector3} from 'three'
import {R,floorY} from './course.js'

const {sin,cos,PI,max,min}=Math
// The low gap just before the tall coral shelf. Face across the current
// from the next pane, with the skylight well to the side of the lens.
export const jackShelf=28.44
export function baitWindow(aspect,fov){
 const station=33.64,offset=-1.63
 const a=jackShelf/R
 const target=new Vector3(R-(R+6.19)*cos(a),3.66,-(R+6.19)*sin(a))
 const eye=new Vector3(R-(R-offset)*cos(station/R),floorY(station)+1.58,-(R-offset)*sin(station/R))
 const span=2*eye.distanceTo(target)*Math.tan(fov*PI/360)
 const zoom=max(.68,min(4.2,span*min(1/4.64,aspect/6.15)))
 return {station,offset,target,zoom}
}

// A compression travels around the school faster than the fish swim.
// Each row rolls as it enters the crest and straightens on the far side.
// Time and the member's stable lane define both signals, including when
// the hunter asks for a future position or playback resumes after a seek.
function wave(f,t){
 return 1.04*t-f.angle-.41*f.y+.13*sin(.48*t)
}
export function schoolBank(f,t){
 const pulse=wave(f,t),w=.5+.5*cos(pulse)
 return .14+.087*sin(.69*t+.62*f.u)+.052*sin(f.phase+1.7*t)
    +.72*w*w*cos(pulse+.23)-.29*sin(pulse)*w
}

export function shelfPoint(g,f,t,out){
 const pulse=wave(f,t),w=.5+.5*cos(pulse),surge=w*w*w
 const theta=f.angle+g.phase+.397*t+.124*sin(.37*t+g.phase)
   +.102*surge+.021*sin(f.phase+.62*t)
 const radius=f.radius*(1-.078*surge)+.031*sin(.47*t+f.phase)
 const across=2.18*radius*cos(theta)
 const rise=1.47*radius*sin(theta)
 const layer=f.y+.057*cos(f.phase+.72*t)
 // A tilted circuit, with enough depth for the returning stream to
 // cross behind the front rank. Keep the arc in metres, not radians.
 const along=.754*rise-.657*layer+.121*surge
 const s=g.s0+.89*(.647*across+.762*along)+.114*sin(.31*t)
 const x=g.x0-.762*across+.647*along+.078*cos(.43*t)
 const y=g.y0+.657*rise+.754*layer+.063*surge*sin(pulse)+.072*sin(.45*t)
 return out.set(R-(R-x)*cos(s/R),y,-(R-x)*sin(s/R))
}

// Silver jack on the middle right of reef.png. A closed eight-sided
// section with a sharp keel, a rounded brow and a narrow caudal peduncle.
// Coordinates are atlas x, roof, belly and half-width in pixels.
const sections=[
 [636,625,653,8],[646,610,660,18],[660,590,671,27],
 [676,573,679,34],[695,556,686,40],[722,538,695,46],
 [752,527,704,51],[794,514,712,56],[849,506,715,56],
 [896,504,715,51],[952,508,694,41],[1006,535,663,28],
 [1059,575,636,16],[1087,599,621,10]
]
function schoolBody(){
 const vertices=[],tex=[],faces=[]
 function point(x,y,z){
  const index=vertices.length/3
  vertices.push((936-x)/604,(615-y)/604,z/604)
  tex.push(x/1254,y/1254)
  return index
 }
 const nose=point(632,644,0)
 for(const [x,top,base,width] of sections){
  for(let j=0;j<8;j++){
   const a=j*PI/4
   point(x,top+(base-top)*(.5-.5*cos(a)),width*sin(a))
  }
 }
 const tail=point(1105,611,0)
 for(let j=0;j<8;j++){
  const a=1+j,b=1+(j+1)%8
  faces.push(nose,a,b)
  for(let k=0;k<sections.length-1;k++){
   const i=a+k*8,q=b+k*8
   // Mirror the diagonals too, so the two flanks reflect light alike.
   if(j<4)faces.push(i,i+8,q,q,i+8,q+8)
   else faces.push(q,i,q+8,i,i+8,q+8)
  }
  faces.push(tail,tail-8+(j+1)%8,tail-8+j)
 }
 // Single double-sided membranes keep the fork notch open and the
 // trailing edges thin. Roots extend under the skin before lifting out.
 function web(rows,side=1){
  let prev
  for(const [x,y,z,x1,y1,z1] of rows){
   const k=point(x,y,z*side)
   point(x1,y1,z1*side)
   if(prev!==undefined)faces.push(prev,k,prev+1,k,k+1,prev+1)
   prev=k
  }
 }
 // Keep the centre seam coincident through each stroke.
 for(const sign of [-1,1]){
  web([[1069,611,0,1069,611+sign*8,0],[1096,611,0,1096,611+sign*9,0],
   [1112,611,0,1112,611+sign*19,0],[1141,611,0,1141,611+sign*48,0],
   [1160,611,0,1160,611+sign*70,0],[1185,sign<0?571:663,1.1,1185,sign<0?524:711,0],
   [1212,sign<0?529:708,1.7,1212,sign<0?503:732,0],[1237,sign<0?495:742,.37,1237,sign<0?493:744,0]])
  web([[797,640,42,810,662,37],[811,630,65,834,658,63],
   [840,615,80,865,650,82],[886,605,89,909,622,90],[932,599,92,935,603,92]],sign)
  web([[791,700,13,843,701,11],[815,730,22,846,729,22],[845,758,32,848,759,32]],sign)
 }
 web([[861,529,0,1054,580,0],[895,494,2,998,527,1],
  [919,474,2,956,497,1],[951,456,1,958,463,0],[977,448,0,980,446,0]])
 web([[871,690,0,1055,635,0],[913,723,2,995,704,1],[944,742,2,985,719,1],
  [965,756,1,980,744,0],[982,769,0,985,766,0]])
 web([[824,514,0,868,516,0],[841,498,1,853,501,0],[848,490,0,850,489,0]])
 const g=new BufferGeometry().setIndex(faces)
 g.setAttribute('position',new Float32BufferAttribute(vertices,3))
 g.setAttribute('uv',new Float32BufferAttribute(tex,2))
 g.computeVertexNormals()
 g.computeBoundingBox()
 return g
}

// Keep the instance layout shared with ordinary schools, the pod hunt and
// the ID pass. The population, jaw targets and stroke clock are unchanged.
export const beat=`
 float u=.5-p.x;
 float phase=B.x+t*B.y-u*5.62+.26*sin(t*1.7+B.x)+stroke.x;
 float side=max(.0,u-.13),trail=min(0.,p.x);
 float flex=.144*stroke.y*(side*side+.024);
 p.z+=flex*sin(phase)+stroke.z*trail*trail;
 norm.x+=norm.z*(.288*stroke.y*side*sin(phase)-5.62*flex*cos(phase)-2.*stroke.z*trail);
 // Only the two swept pectoral tips extend beyond this width.
 float reach=smoothstep(.095,.15,abs(position.z));
 if(reach>0.){
  float trim=.79*phase+sign(position.z)*.25;
  p.z+=sign(position.z)*.013*reach*sin(trim);
  p.y+=.009*reach*cos(trim);
  norm.x+=.08*reach*sin(trim)*norm.z;
 }
 p=(instanceMatrix*vec4(p,1.)).xyz;
 vec3 stretch=vec3(1.,.64+.36*abs(B.z),.89);
 norm=normalize(mat3(instanceMatrix)*(norm/(stretch*stretch)));
 // The exposed side of each banking fish catches the overhead strip.
 // Reuse the beat channel now that the stroke is complete.
 B.y=smoothstep(.145,.414,abs(normalize(instanceMatrix[2].xyz).y));
`

const silver=`
 vec4 skin=texture(pattern,U);
 vec2 dx=dFdx(U),dy=dFdy(U);
 // The folded pectoral on the photo should be visible only on the web.
 // At close range continue the adjacent scales across its resting place.
 if(abs(L.z)<.093&&L.x>-.006&&L.x<.232&&L.y>-.084&&L.y<.048&&(abs(dx.x)+abs(dy.x))<.015){
  float folded=min(.23-L.x,min(.26*L.x+L.y+.025,.037-.29*L.x-L.y));
  skin=mix(skin,textureGrad(pattern,U+vec2(7.,-55.)/1254.,dx,dy),smoothstep(-.011,.006,folded));
 }
 float hue=fract(B.x*.153);
 float gold=abs(B.z);
 float bar=smoothstep(.05,.76,cos(48.*L.x+.9*L.y+sin(19.*L.x)*.32));
 float back=smoothstep(-.004,.122,L.y+.033*smoothstep(.19,.4,L.x));
 float fork=1.-smoothstep(-.367,-.245,L.x);
 float value=dot(skin.rgb,vec3(.299,.587,.114));
 vec3 flank=mix(skin.rgb,vec3(value),.59);
 // The membrane edges straddle transparent texels at coarse mip levels.
 // Fade to fin colour there, preserving the silhouette of the fork.
 flank=mix(vec3(.389,.46,.47),flank,smoothstep(.09,.77,skin.a));
 flank*=mix(vec3(.875,.97,1.03),vec3(1.09,.984,.718),gold*.76+hue*.16);
 flank*=mix(vec3(1.),vec3(.22,.354,.463),back)*(1.-bar*back*gold*.49);
 flank=mix(flank,vec3(.906,.786,.24)*(.6+.53*skin.g),gold*fork);
 float lineY=.015+.038*smoothstep(-.08,.21,L.x);
 float scute=exp(-132.*abs(L.y-lineY))*(1.-smoothstep(.13,.26,L.x));
 flank+=mix(vec3(.177,.22,.21),vec3(.296,.229,.086),gold)*scute;
 // Blue-grey skylight travels across the flank when a wave of fish banks.
 vec3 wet=reflect(rd,norm);
 float fleck=pow(sat(dot(wet,normalize(vec3(-.34,1.,.19)))),9.);
 float ribbon=1.-smoothstep(.089,.54,abs(wet.y-.42));
 float flankView=smoothstep(.12,.69,abs(dot(norm,rd)));
 float reflection=(.22+.78*flankView)*(1.-.73*back)*(1.-.67*fork);
 float glint=(.34*fleck+.223*ribbon)*(.66+.47*hue)+B.y*(.42+.23*ribbon);
 float light=caustic(P,2.75);
 col=flank*vec3(.84,.963,1.013)*(.681+.36*top+.24*facing+.101*hue+.355*light);
 // A broad, warm silver reflection at the crest, with the dark nape
 // and blue trailing edge still visible against the bright surface.
 col+=mix(vec3(.844,.95,1.),vec3(1.16,1.067,.933),B.y)*glint*reflection;
 col*=.87+.13*flankView;
 if(B.z<0.)col+=vec3(.38,.59,.68)*(.18+.37*top+.58*fleck);
 // Restore a dark pupil in the atlas eye. Filter out subpixel detail.
 vec2 eye=U*1254.-vec2(693.8,609.1);
 float radius=length(eye);
 float detail=1.-smoothstep(5.,24.,fwidth(radius));
 // Fine dark seam and pearl rim around the curved gill cover.
 float gap=L.x-.233-5.4*(L.y+.013)*(L.y+.013);
 float plate=detail*(1.-smoothstep(.063,.126,abs(L.y+.023)));
 col*=1.-.54*plate*(1.-smoothstep(.002,.012,abs(gap)));
 col+=vec3(.35,.33,.265)*plate*(1.-smoothstep(.003,.014,abs(gap-.013)));
 if(radius<21.){
  float iris=1.-smoothstep(13.,22.,radius);
  vec3 orbit=flank*(.54+.39*top)+.047*vec3(.77,.97,1.);
  orbit=mix(orbit,vec3(.023,.034,.043),1.-smoothstep(8.,11.,radius));
  orbit+=vec3(.142,.195,.218)*ribbon*(1.-smoothstep(8.,16.,radius));
  col=mix(col,orbit,iris*detail);
 }
 col=mix(col,bounceLight(col,norm,rd),.55-.39*back);
 // Feather very hot highlights rather than clipping to flat white.
 float hot=max(col.r,max(col.g,col.b));
 col/=1.+.805*max(0.,hot-.916);
 vec3 transmission=exp(-vec3(.099,.072,.057)*max(0.,d-4.9));
 col=mix(water(rd),col,transmission);
 col+=vec3(.04,.094,.114)*pow(sat(dot(rd,sun)),3.);
`

export function buildShoal(material,atlasTexture){
 return [schoolBody(),material(silver,beat,{},{pattern:{value:atlasTexture}},'uniform sampler2D pattern;')]
}
