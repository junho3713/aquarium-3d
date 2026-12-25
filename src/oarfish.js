import {Float32BufferAttribute} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {section} from './anatomy.js'
import {finishSurface} from './field-detail.js'

const {PI,sin,cos,max,min,sqrt,exp,hypot,round}=Math
const tau=PI*2
const bell=x=>exp(-x*x)
const clamp=x=>max(0,min(1,x))
const mix=(a,b,t)=>a+(b-a)*t

// Lateral landmarks on the lower strip of the 2172 × 724 oceanic atlas.
// Pixel x, dorsal edge of the silver skin, ventral edge, half breadth,
// exposed height of the red web. The trunk is much narrower than deep.
const stations=[
 [14,640,642,.6,0],[16.6,638,645,6,0],[18.7,629,647,9,0],
 [22,622,649,11.5,0],[29,612,652,13,0],[36,603,654,15.4,0],
 [46,590,658,17.2,0],[55,585,662,19.3,0],[65,581,665,20.7,0],
 [76,580,667,21.9,4],[92,579,671,22.8,12],[108,579,673,23.4,16],
 [126,579,676,23.3,20],[148,579,677,23,23],[174,580,680,22.4,26],
 [208,581,682,21.5,29],[260,583,682,20.4,32],[345,586,682,19.6,30],
 [445,589,681,18.4,31],[551,593,678,17.4,29],[661,595,675,16.3,29],
 [778,598,670,15.2,22],[898,601,666,14,21],[1014,601,662,12.7,24],
 [1135,605,660,11.4,23],[1256,609,658,10.3,21],[1375,615,655,9.1,19],
 [1493,620,653,7.2,16],[1604,622,648,6.2,15],[1707,626,645,4.7,13],
 [1800,631,644,3.5,11],[1884,635,644,2.5,8],[1955,640,645,1.7,7],
 [2018,641,644,1.1,6],[2069,641,643,.76,6],[2094,640,641,.38,4]
]

function distance(x,y,line){
 let d=Infinity
 for(let j=1;j<line.length;j++){
  const [a,b]=line[j-1],u=line[j][0]-a,v=line[j][1]-b
  const t=clamp(((x-a)*u+(y-b)*v)/(u*u+v*v))
  d=min(d,(x-a-u*t)**2+(y-b-v*t)**2)
 }
 return sqrt(d)
}
const lid=[[64,654],[82,656],[95,652],[104,645],[106,631],[104,614]]
const gill=[[98,664],[117,660],[135,652],[149,638],[145,625],[139,612]]

function shape(grid){
 const pieces=[],grids=[]
 function skin(tag,n,m,point,cap=false){
  const uv=[],flags=[]
  const g=grid(n,m,(u,v)=>{
   const [x,y,z,a=0,b=0,tx=x,ty=y]=point(u,v*tau)
   uv.push(tx/2172,ty/724)
   flags.push(tag,a,b)
   return [(1090-x)/2160,(622-y)/2160,z/2160]
  })
  g.setAttribute('uv',new Float32BufferAttribute(uv,2))
  g.setAttribute('tint',new Float32BufferAttribute(flags,3))
  if(cap){
   const faces=Array.from(g.index.array)
   for(let j=1;j<m-1;j++){
    const k=j*(n+1),l=k+n+1
    faces.push(0,k,l)
    if(cap!=='centre')faces.push(n,n+l,n+k)
   }
   g.setIndex(faces)
  }
  pieces.push(g)
  grids.push([n,m])
 }
 const n=5*(stations.length-1)
 const rows=Array.from({length:n+1},(_,i)=>section(stations,i/n))
 skin(0,n,30,(u,a)=>{
  const [x,top,low,r]=rows[round(u*n)]
  const c=cos(a),s=sin(a),y=mix(top,low,.5-.5*c)
  // Broad polished planes, narrowing continuously into two fine keels.
  let w=r*(1+.368*c*c)
  let lip=0
  if(x<171){
   const edge=min(distance(x,y,lid),distance(x,y,gill))
   const orbital=hypot(x-65,y-614)
   const crease=distance(x,y,[[15,638],[22,640],[31,644],[41,646],[48,641]])
   lip=bell(crease/2.15)
   w+=1.24*bell(edge/7)-3.18*bell(edge/3)+1.35*bell((orbital-14)/3.6)
     -2.61*bell(orbital/11)-2.38*lip*clamp((x-16)/9)
   w+=1.28*bell((x-29)/5)*bell((y-628)/10)
  }
  const ridge=.031*bell((c+.32)/.148)-.025*bell((c-.25)/.194)
  const tx=max(16,x),ty=y+min(2.2,(low-top)*.13)*c**7
  return [x,y,s*w*(1+ridge),c,lip,tx,ty]
 },true)

 // A folded, thin membrane starts at the same stations as the trunk.
 // This keeps the base inside the dorsal keel as the entire spine bends.
 const first=8*5
 skin(1,n-first,14,(u,a)=>{
  const [x,top,low,r,h]=rows[first+round((n-first)*u)]
  const reach=.5-.5*cos(a),height=max(1.4,h)
  const root=min(2.73,(low-top)*.33)
  const tx=x+height*.36*reach-(u===1?1.35:0)
  const py=top+root-(height+root)*reach
  const fold=.91+.09*cos(.29*x)
  const z=sin(a)*min(.79,.3*r)*fold
  return [tx,py,z,reach,height/2160,tx,mix(top-1.1,top-.907*height,reach)]
 },true)

 // The ten leading rays have separate origins, curved shafts and a
 // slightly expanded distal vane. Sweep in the local tangent frame.
 function filament(tag,steps,centre,radius,phase){
  const path=Array.from({length:steps+1},(_,i)=>centre(i/steps))
  skin(tag,steps,6,(u,a)=>{
   const j=round(u*steps),[x,y,z]=path[j]
   const lo=path[max(0,j-1)],hi=path[min(steps,j+1)]
   const dx=hi[0]-lo[0],dy=hi[1]-lo[1],d=hypot(dx,dy)
   const [w,b]=radius(u)
   return [x-dy/d*w*cos(a),y+dx/d*w*cos(a),z+b*sin(a),u,phase,184+u*132,562+7*cos(a)]
  },true)
 }
 const banner=[[338,150,12],[233,137,8],[425,131,28],[297,126,18],[348,117,34],
  [257,105,18],[403,101,21],[283,92,11],[215,79,9],[159,71,7]]
 for(const [i,[span,rise,fall]] of banner.entries()){
  const [x,y]=rows[30+round(i*1.7)],phase=i*2.399
  filament(2,33,u=>[
   x+span*u*(.27+.73*u),
   y+3.9-rise*u*(2-u)+fall*u**5+2.8*u*sin(6.8*u+phase),
   u*(9.2*sin(phase)+4.5*sin(5*u+phase))
  ],u=>[.29+1.87*(1-u)**1.63+2.37*bell((u-.956)/.042),.22+1.03*(1-u)+.56*bell((u-.947)/.039)],phase)
 }

 for(const side of [-1,1]){
  // A short ray fan projects beyond the operculum. Underlying red
  // pigment from the lateral photograph is replaced in the material.
  skin(4,18,14,(u,a)=>{
   const chord=.076+(.35+.65*u)*(1-u**9)**.54
   const x=144+61*u+4*cos(a)*chord
   const y=653-4.4*u-20.3*cos(a)*chord
   const z=14+26*u+8*sin(PI*u)+sin(a)*(.19+2.1*(1-u))
   return [x,y,side*z,u,side]
  },true)
  // Narrow paired pelvic rays sweep back below the belly and flatten
  // into small paddle-shaped expansions. There is no ventral fin web.
  filament(3,38,u=>[
   147+(285+side*27)*u*(.49+.51*u),
   672+(98+side*8)*u*(1.92-.92*u)+9.2*sin(3.37*u)-14*u**4,
   side*(4+33*u+9*sin(3.8*u))
  ],u=>[.34+1.46*(1-u)**2+4.26*bell((u-.928)/.045),
   .21+.85*(1-u)+1.27*bell((u-.926)/.043)],side)

  // A projecting cornea surrounded by an annular fold of silver skin.
  // Read the iris and pupil at their original locations in the atlas.
  const rings=[[.04,5.23],[2.2,5.08],[4.6,4.72],[6.9,3.82],[8.6,2.74],[9.9,1.3],
   [10.6,.89],[11.2,1.69],[12.27,2.14],[13.46,.61],[14.43,-3.9]]
  skin(5,rings.length-1,28,(u,a)=>{
   const [r,h]=rings[round(u*(rings.length-1))]
   const dx=r*cos(a),dy=r*sin(a)
   const z=20.28+.097*dx+.079*dy+h
   return [65.1+dx,614.2+dy,side*z,r/10,side]
  },'centre')
 }
 filament(6,19,u=>[2052+108*u,642.04-27*u**2.87,.72*sin(PI*u)],
  u=>[.19+.48*(1-u)+1.36*sin(PI*u),.15+.22*(1-u)],0)
 return finishSurface(mergeGeometries(pieces),grids)
}

// The two displacements and their common clock are the ribbon branch of
// SwimSpace.poseVolumes. Include both spatial derivatives on the normals.
// Additional movement is anchored at a fin's embedded root.
const swim=`
 float len=length(modelMatrix[0].xyz);
 float phase=t*2.74*(.92+.12*sin(44.*len))+len*188.+.37*sin(.99*t+len*22.);
 float u=.5-L.x;
 float aft=max(0.,u-.125),gain=aft*aft+.035;
 float a=phase-u*11.2,b=5.*t-u*21.;
 float offset=.086*gain*sin(a)+.028*sin(b)*u;
 float slope=.086*(2.*aft*sin(a)-11.2*gain*cos(a))+.028*(sin(b)-21.*u*cos(b));
 if(B.x>.5&&B.x<1.5){
  float q=5.28*t-33.7*u+.37*sin(1.36*t+len);
  float flex=.56+.44*B.y;
  float angle=flex*(.58*sin(q)+.13*sin(b));
  float grad=-flex*(19.546*cos(q)+2.73*cos(b));
  float r=B.y*B.z;
  float c=cos(angle),s=sin(angle);
  p.yz+=r*vec2(c-1.,s);
  norm.yz=mat2(c,s,-s,c)*norm.yz;
  norm.x+=r*grad*dot(norm.yz,vec2(-s,c));
 }else if(B.x>1.5&&B.x<3.5){
  float r=B.y*B.y;
  float drift=2.24*t-6.1*B.y+len;
  float flutter=2.81*t-7.6*B.y+.77*B.z;
  p.z+=r*(.0051*sin(drift)+.0018*sin(flutter));
  p.y+=r*(.0024*cos(drift)+.0014*sin(flutter));
  norm.x-=r*.092*(norm.z*cos(drift)-norm.y*sin(drift));
 }else if(B.x>3.5&&B.x<4.5){
  float pulse=.006*B.z*cos(phase-.54*B.y+.3*B.z);
  p.z+=B.y*pulse;
  p.y+=B.y*.0028*sin(phase);
  norm.x+=norm.z*pulse*32.;
 }else if(B.x>5.5){
  p.y+=.0023*B.y*B.y*sin(b-.4*B.y);
 }
 p.z+=offset;
 norm.x+=norm.z*slope;
`

const surface=`
 float part=floor(B.x+.5);
 vec4 photo=texture(pattern,U);
 vec2 pixel=U*vec2(2172.,724.);
 vec2 local=L.xy+vec2(.09,.62)*L.z;
 float fleck=n(local*vec2(462.,868.));
 float grain=n(local*vec2(1481.,1014.));
 float patina=n(local*vec2(92.,153.));
 float relief=.000018*grain;
 float gloss=.082;
 float metal=0.,eye=0.,thin=0.;
 if(part==0.){
  // Clear the photographed pectoral on the flank, beneath the raised fan.
  float socket=length((pixel-vec2(180.,651.))/vec2(39.,23.));
  vec3 adjacent=texture(pattern,U+vec2(.055,0.)).rgb;
  vec3 skin=mix(photo.rgb,adjacent,(1.-smoothstep(.72,1.15,socket))
     *smoothstep(.035,.13,photo.r-photo.g));
  float face=1.-smoothstep(126.,224.,pixel.x);
  float flank=1.-smoothstep(.73,1.,abs(B.y));
  float contact=smoothstep(.29,.88,photo.a);
  float tone=valueOf(skin);
  float seam=1.-smoothstep(.09,.28,tone);
  float usePhoto=contact*(.35+.65*flank);
  vec3 silver=mix(vec3(.36,.412,.491),vec3(.785,.781,.739),
   .54*tone+.22*fleck+.24*patina);
  silver=mix(silver,skin,usePhoto*(.78+.14*face));
  silver*=.91+.079*fleck+.081*grain;
  silver=mix(silver,vec3(.255,.319,.373),.54*smoothstep(.72,1.,B.y));
  float scute=(B.y+.18)*43.+1.2*patina;
  float rib=sin(scute)*(1.-smoothstep(1.3,3.1,fwidth(scute)));
  col=silver*(1.+.027*flank*rib-.44*B.z);
  col*=1.-.23*(1.-smoothstep(.31,1.,length((pixel-vec2(149.,651.))/vec2(25.,13.))));
  metal=(.52+.48*flank)*(1.-.69*seam)*(.86+.14*patina);
  relief+=.00047*contact*(tone-.46)+.000082*grain+.000118*rib-.00058*B.z;
  gloss=.14;
 }else if(part==5.){
  float radius=B.y;
  eye=1.-smoothstep(.81,1.09,radius);
  float iris=smoothstep(.396,.538,radius)*(1.-smoothstep(.782,.941,radius));
  float pupil=1.-smoothstep(.409,.504,radius);
  vec3 lens=vec3(.012,.022,.036)+iris*vec3(.355,.389,.367)*(.73+.44*fleck);
  col=mix(lens,photo.rgb,.39);
  col=mix(col,vec3(.01,.017,.023),.84*pupil);
  col=mix(col,photo.rgb,smoothstep(.97,1.21,radius));
  relief*=1.-eye;
  gloss=.066+.28*eye;
 }else{
  // Partial light transmission through the fine scarlet web. Filter
  // individual rays before their spacing falls below a pixel.
  float rayPhase=part==4.?atan(pixel.y-653.,pixel.x-137.)*33.:
    (pixel.x-B.y*B.z*778.)*1.21;
  float spacing=fwidth(rayPhase);
  float raysVisible=(1.-smoothstep(1.42,3.78,spacing))*float(part==1.||part==4.);
  float rib=pow(.5+.5*cos(rayPhase),3.)*raysVisible;
  float colorant=smoothstep(.02,.145,photo.r-photo.g)*smoothstep(.44,.89,photo.a);
  vec3 red=mix(vec3(.58,.086,.075),vec3(.951,.325,.193),.21*fleck+.28*grain+.2*patina+.23*rib);
  red=mix(red,photo.rgb,.39*colorant);
  if(part==1.)red*=.72+.37*smoothstep(.01,.68,B.y);
  if(part==4.)red*=.67+.32*B.y;
  col=red*(.93+.19*rib);
  relief+=.000134*rib;
  thin=.6+.4*B.y;
 }
 norm=microNormal(P,norm,relief);
 vec3 ref=reflect(rd,norm);
 float key=sat(dot(norm,sun));
 float back=sat(dot(-norm,sun));
 float upward=sat(.5+.5*norm.y);
 float grazing=pow(sat(1.+dot(norm,rd)),3.);
 float ca=caustic(P,1.68);
 float flash=pow(sat(dot(ref,sun)),45.);
 vec3 fill=vec3(.56,.625,.691)+vec3(.187,.206,.216)*upward;
 col*=fill+vec3(.591,.589,.55)*key+ca*(.113+.413*key)*(1.-eye);
 col+=thin*(.11+.29*back)*vec3(.745,.183,.106);
 // Broad bands reflected by the polished lateral skin remain legible
 // on the shaded side. Keep the strong skylight catch on the cornea.
 float horizon=exp(-18.*(ref.y-.21)*(ref.y-.21));
 float pool=pow(sat(ref.y),5.);
 col+=metal*(vec3(.063,.104,.135)*horizon+vec3(.092,.133,.136)*pool)*(.54+.66*fleck);
 col+=gloss*vec3(.66,.846,.925)*(.67*flash+.43*grazing+.23*pool);
 col+=eye*vec3(.632,.776,.891)*(.74*pow(sat(dot(ref,normalize(vec3(.171,.854,.34)))),67.)+.16*pool);
 col=mix(bounceLight(col,norm,rd),col,eye);
 col=mist(col,rd,d*.79)+rays(rd,d)*.56;
`

export function oarfish({grid,material,texture}){
 const coat=material(surface,swim,{},{pattern:{value:texture}},'uniform sampler2D pattern;')
 return [shape(grid),coat]
}
