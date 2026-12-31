import {BufferGeometry,Float32BufferAttribute} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {finishSurface} from './field-detail.js'

const bell=x=>Math.exp(-x*x)
function ramp(a,b,x){
 const u=Math.max(0,Math.min(1,(x-a)/(b-a)))
 return u*u*(3-2*u)
}

// Work on the continuous cheek in the side photograph's pixel space.
// The coarse folds use geometry. The fine keratin joint follows this same
// curve in the fragment shader so it stays crisp at the follow camera.
function sculptFace(head){
 const {position:p,uv,tint}=head.attributes
 for(let i=0;i<p.count;i++){
  const x=1254*uv.getX(i),y=1254*uv.getY(i)
  if(x<620)continue
  const eye=Math.hypot((x-839)/84,(y-505-.36*(x-839))/46)
  const nose=Math.hypot((x-1168)/23,(y-527)/30)
  const mouth=800-57*ramp(790,1142,x)+.0078*Math.max(0,x-1139)**2
  const jaw=ramp(682,775,x)*(1-ramp(1182,1202,x))
  const gap=y-mouth
  const width=22-10*ramp(895,1168,x)
  const profile=Math.sqrt(Math.max(0,1-tint.getY(i)**2))*Math.sign(p.getZ(i))
  // A low convex lens inside the palpebral fold, a raised nostril rim
  // and an overhanging upper beak with the mandible recessed beneath it.
  const lens=2.2*bell(eye*1.25)-1.8*bell((eye-.98)*3.6)
  const rim=1.9*bell((nose-1.12)*2.1)
  const lip=jaw*(2.25*bell((gap+width*1.56)/width)-3.9*bell(gap/width)-3.15*ramp(0,43,gap))
  const hook=ramp(1156,1242,x)
  const z=p.getZ(i)*(1+hook*(.19+.32*hook))+profile*(lens+rim+lip)/1220
  const h=p.getY(i)
  p.setXYZ(i,p.getX(i),h+(h+.002)*.19*hook-.0029*bell((x-1215)/15)*ramp(712,778,y),z)
 }
 head.computeVertexNormals()
}

// One recurved ungual on the leading edge of each paddle. Start inside
// the blade and use its exact axial stroke weight, including during twist.
function claw(paddle,n,m){
 const {position:p,tint}=paddle.attributes,id=tint.getX(0),front=id===3
 const root=(n+1)*(m/4)+Math.round((front?.49:.7)*n)
 const x=p.getX(root),y=p.getY(root),z=p.getZ(root),side=Math.sign(z)
 const dx=p.getX(root+1)-p.getX(root-1),dz=p.getZ(root+1)-p.getZ(root-1)
 const step=Math.hypot(dx,dz),cs=Math.abs(dz)/step,sn=-dx*side/step
 const size=front?.023:.015,along=8,around=10
 const xyz=[],data=[],st=[],index=[]
 for(let k=0;k<=around;k++){
  const a=2*Math.PI*k/around
  for(let j=0;j<=along;j++){
   const i=xyz.length/3,f=i-along-2,u=j/along
   const angle=1.43*u-.04
   const r=size*(.009+.25*(1-u)**.71)
   const c=Math.cos(angle),s=Math.sin(angle)
   const h=Math.cos(a)*r
   const run=size*(.88*s-.26)+s*h,width=size*.18*side*u+Math.sin(a)*r*1.23
   const span=sn*run+cs*width
   xyz.push(x+cs*run-sn*width,y+size*(.88*c-.88)+c*h,z+span)
   data.push(id,Math.cos(a),tint.getZ(root)+2*span/(n*dz))
   st.push(-1-u,k/around)
   if(j*k)index.push(f,i,f+1,f,i-1,i)
  }
 }
 for(let k=1;k<around-1;k++)index.push(along,along+k*(along+1),along+(k+1)*(along+1))
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(xyz,3))
 g.setAttribute('tint',new Float32BufferAttribute(data,3))
 g.setAttribute('uv',new Float32BufferAttribute(st,2))
 g.setIndex(index)
 g.computeVertexNormals()
 return g
}

// The throat and tail both pass under the lip of the shell. Turn each
// exposed cut edge back up inside the plastron. The original edge and
// its extension have identical weights for the swimming stroke.
function tuck(g,n,m,throat){
 const {position:p,tint:b,uv}=g.attributes,steps=6
 const xyz=[],data=[],st=[],index=[]
 for(let k=0;k<=m;k++){
  const a=k*(n+1)+(throat?0:n)
  const x=p.getX(a),y=p.getY(a),z=p.getZ(a)
  for(let j=0;j<=steps;j++){
   const t=j/steps,h=t*(.28+.72*t)
   const i=xyz.length/3,f=i-steps-2
   xyz.push(x+(throat?-.062:.046)*t,y+((throat?-.019:-.003)-y)*h,z*(1-.4*h))
   data.push(b.getX(a),b.getY(a),b.getZ(a))
   st.push(uv.getX(a),uv.getY(a))
   if(k*j){
    if(throat)index.push(f,i,f+1,f,i-1,i)
    else index.push(f,f+1,i,f,i,i-1)
   }
  }
 }
 const fold=new BufferGeometry()
 fold.setAttribute('position',new Float32BufferAttribute(xyz,3))
 fold.setAttribute('tint',new Float32BufferAttribute(data,3))
 fold.setAttribute('uv',new Float32BufferAttribute(st,2))
 fold.setIndex(index)
 fold.computeVertexNormals()
 return fold
}

function turtleSurface(parts){
 const sections=parts.slice()
 // The first three longitudinal sections are carapace, head and tail.
 // The remainder run from each shoulder or hip to its paddle tip.
 function dimensions(g){
  const {tint}=g.attributes
  let stride=1
  while(stride<tint.count&&tint.getY(stride)===1)stride++
  return [stride-1,tint.count/stride-1]
 }
 const grids=parts.map(dimensions)
 sculptFace(parts[1])
 for(const i of [1,2]){
  const fold=tuck(parts[i],...grids[i],i===1)
  sections.push(fold)
  grids.push(dimensions(fold))
 }
 for(let i=3;i<parts.length;i++){
  const horn=claw(parts[i],...grids[i])
  sections.push(horn)
  grids.push(dimensions(horn))
 }
 const g=mergeGeometries(sections)
 const {position:p,normal,uv,tint}=g.attributes
 // Preserve the signed dorsal coordinates on the carapace. Each flipper
 // gets its own side of the photograph, including the asymmetric scales.
 for(let i=0;i<p.count;i++){
  const id=tint.getX(i),x=p.getX(i)
  if(id===2){
   // Compress the folded skin behind the cheek into the real neck strip
   // instead of folding it back on itself at each end of a sine wave.
   const cheekX=(983-614+200*.214)/1220
   if(x<cheekX)uv.setX(i,(7+193*Math.max(0,(x-.12)/(cheekX-.12)))/1254)
  }
  if((id===3||id===4)&&p.getZ(i)>0&&uv.getX(i)>=0)uv.setY(i,1-uv.getY(i))
 }
 // Round off the hard change of curvature at the rim without blunting
 // the ridges between the vertebral and costal plates.
 const [n,m]=grids[0],w=n+1,saved=normal.array.slice(0,3*w*(m+1))
 for(const side of [m/4,3*m/4]){
  for(let i=(side-1)*w;i<(side+2)*w;i++){
   const weighted=c=>saved[(i-w)*3+c]+2*saved[i*3+c]+saved[(i+w)*3+c]
   const x=weighted(0),y=weighted(1),z=weighted(2),r=Math.hypot(x,y,z)
   if(r>1e-7)normal.setXYZ(i,x/r,y/r,z/r)
  }
 }
 // Share vertex normals across the two extension joins.
 let offset=parts.reduce((count,g)=>count+g.attributes.position.count,0)
 let base=parts[0].attributes.position.count
 for(const i of [1,2]){
  const [n,m]=grids[i],stride=grids[parts.length+i-1][0]+1
  for(let k=0;k<=m;k++){
   const a=base+k*(n+1)+(i===1?0:n),b=offset+k*stride
   const x=normal.getX(a)+normal.getX(b),y=normal.getY(a)+normal.getY(b),z=normal.getZ(a)+normal.getZ(b)
   const r=Math.hypot(x,y,z)
   normal.setXYZ(a,x/r,y/r,z/r)
   normal.setXYZ(b,x/r,y/r,z/r)
  }
  base+=parts[i].attributes.position.count
  offset+=(m+1)*stride
 }
 g.userData.shellGrid=grids[0]
 return finishSurface(g,grids)
}

// Continue the shoulder and neck deformation supplied by greenTurtle().
// Keep the jaw closed while swimming. A little gular motion travels
// underneath, and the head can look into the stroke during a glide.
const swim=`
 if(B.x<1.5){
  // Only the shell uses this interval of the part tag. Carry the
  // animal's fixed amber/olive balance without another varying.
  B.x=1.+.42*cos(seed*3.41);
 }else if(B.x<2.5){
  float look=.64*sin(.46*cycle)+.84*rudder;
  float lift=sin(.32*cycle);
  float neck=clamp((L.x-.21)/.267,0.,1.);
  vec2 reach=vec2(.018+.009*lift-effort*.006*sin(cycle-.65),.019*look);
  norm.x-=6.*neck*(1.-neck)/.267*dot(norm.yz,reach);
  float turn=smoothstep(.258,.407,L.x);
  float yaw=.051*turn*(look+rudder);
  float pitch=.042*turn*lift;
  mat2 nod=mat2(cos(pitch),sin(pitch),-sin(pitch),cos(pitch));
  mat2 pan=mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw));
  vec3 delta=p-L;
  vec3 point=L-vec3(.415,0.,0.);
  point.xy=nod*point.xy;
  point.xz=pan*point.xz;
  p=point+vec3(.415,0.,0.)+delta;
  norm.xy=nod*norm.xy;
  norm.xz=pan*norm.xz;
  float throat=smoothstep(.26,.36,L.x)*(1.-smoothstep(.37,.459,L.x))*smoothstep(.17,.88,-B.y);
  p.y-=.0033*throat*smoothstep(.28,.98,sin(.51*cycle-.6*sin(.23*cycle)+L.x*12.));
  // This varying's longitudinal coordinate is unused on the face.
  float beat=mod(t+seed*.612+1.26*sin(.17*t+seed),13.92)-.36;
  B.z=smoothstep(-.21,-.027,beat)*(1.-smoothstep(.04,.35,beat));
 }else if(B.x>4.5){
  p.z+=.009*sin(.42*cycle+B.z*.55)*(1.-smoothstep(.04,.78,B.z));
 }
`

const skin=`
 vec2 grainUV=L.xz*127.+L.y*vec2(81.,-64.);
 float grain=n(grainUV)-.5;
 float wear=fb(.106*grainUV+grain*.046);
 vec3 ivory=mix(vec3(.73,.574,.33),vec3(.96,.91,.732),wear);
 float ao=1.,gloss=.064,relief=.0,cornea=0.;
 if(B.x<1.5){
  // One continuous photograph over the dome. Keep its radial streaks,
  // but tone down the pale joins so they read as horn under water.
  vec4 scute=texture(turtleSkin,U);
  vec3 pigment=mix(vec3(.404,.315,.131),scute.rgb,scute.a);
  float tone=valueOf(pigment);
  vec3 olive=mix(vec3(.116,.126,.067),vec3(.635,.607,.354),tone);
  float cut=1.-smoothstep(.3,5.4,B.z);
  float band=1.-smoothstep(.0,.137,abs(B.y));
  // Fine growth ridges just inside the sutures. Fade them before the
  // spacing approaches the size of a screen pixel.
  float spacing=fwidth(B.z);
  float striae=sin(.88*B.z+4.3*wear)*smoothstep(3.,9.,B.z)
     *(1.-smoothstep(23.,42.,B.z))*(1.-smoothstep(1.3,3.4,spacing));
  vec3 shell=mix(pigment,olive,.33+.33*wear);
  shell=mix(shell,vec3(.41,.345,.189),.63*smoothstep(.38,.84,pigment.b));
  shell*=vec3(1.)+(B.x-1.)*vec3(.281,.052,-.157);
  shell*=.89+.2*wear+.046*grain+.034*striae;
  shell=mix(shell,vec3(.203,.145,.07),.39*cut);
  shell=mix(shell,ivory*.79,band*(.44+.19*wear));

  // Plastral plates meet in six unequal pairs. Follow their curving
  // margins towards the limb openings rather than projecting the
  // dorsal image through the lower half of the body.
  float x=L.x+.0028*(wear-.5)+.009*L.z;
  float z=L.z+.0016*sin(x*37.)+.002*(wear-.45);
  float a=abs(z);
  float longAxis=(x+.078)*3.2;
  float edge=.158*sqrt(max(0.,1.-longAxis*longAxis));
  edge*=1.-.215*smoothstep(.13,.218,x)-.18*(1.-smoothstep(-.326,-.24,x));
  float s=min(abs(x+.275-.43*a),abs(x+.154+.12*a+.63*a*a));
  s=min(s,abs(x+.016+.21*a-.39*a*a));
  s=min(s,abs(x-.083-.32*a+.8*a*a));
  s=min(s,abs(x-.173-.09*a+.98*a*a));
  float plates=smoothstep(-.002,.006,edge-a)*(1.-smoothstep(.94,1.,abs(longAxis)));
  // Four poreless inframarginals bridge each side of the plastron
  // between the limbs. Curve the end seams around the two sockets.
  float outwards=max(0.,a-edge);
  float arch=.113*(-B.y-.257-.065*longAxis*longAxis)+.004*(wear-.5);
  float hip=x+.286-.52*outwards,shoulder=.167-x-.34*outwards;
  float span=min(hip,shoulder);
  float bridge=smoothstep(-.012,.002,span)*smoothstep(-.009,.002,arch);
  float split=min(abs(x+.177-.226*outwards),abs(x+.048+.079*outwards));
  split=min(split,abs(x-.083+.262*outwards));
  float joint=min(abs(edge-a),mix(min(s,a),min(split,min(abs(arch),abs(span))),step(edge,a)));
  float width=max(.0007,.43*fwidth(joint));
  float covered=max(plates,bridge);
  float seam=(1.-smoothstep(.00065,.0021+width,joint))*covered*min(1.,.0024/width);
  float polish=(1.-smoothstep(.002,.012,joint))*covered;
  float growth=sin(1090.*joint+wear*6.)*covered*(1.-smoothstep(.0008,.0017,width));
  vec3 belly=ivory*(.86+.15*covered+.044*grain+.018*growth);
  belly=mix(belly,vec3(.77,.638,.441)*(.72+.39*wear),.36*(1.-covered));
  belly*=1.-.205*seam-.069*polish;
  vec2 side=vec2(L.x,abs(L.z));
  float socket=min(length((side-vec2(.215,.107))*vec2(13.,17.)),
                   length((side-vec2(-.326,.096))*vec2(15.,21.)));
  float dorsal=smoothstep(-.095,.008,B.y);
  col=mix(belly,shell,dorsal);
  ao=mix(.8+.2*smoothstep(.32,1.14,socket),1.,dorsal);
  // The two visitors are instanced and do not cast into the large
  // tank shadow map. Let each obscure a small, soft patch of skylight
  // on the upper plates, fading away as it lifts off the carapace.
  #ifndef KELP_FOREST
  if(shellShade[0].z>0.&&B.y>0.){
   for(int j=0;j<2;j++){
    vec3 shade=shellShade[j];
    vec2 delta=(L.xz-shade.xy)*vec2(13.,23.);
    ao*=1.-.31*shade.z*exp(-dot(delta,delta));
   }
  }
  #endif
  gloss=mix(.052,.123+.055*wear,dorsal);
  relief=mix(-.00046*seam-.00032*polish,.00028*tone-.00057*cut+.000104*striae,dorsal)+.000091*grain;
 }else if(B.x<2.5){
  vec2 atlas=1254.*U;
  vec2 socket=atlas-vec2(839.,505.);
  socket.y-=socket.x*.36;
  float ring=length(socket/vec2(84.,46.));
  float nostril=length((atlas-vec2(1168.,527.))/vec2(22.,27.));
  // Inset the profile at grazing angles to leave the studio backdrop
  // outside the mip footprint. Keep the eye, eyelid and nares aligned.
  vec2 cheekUV=vec2(min(.984,U.x),U.y+.014*B.y*pow(abs(B.y),5.));
  vec3 cheek=texture(chelonia,cheekUV).rgb;
  // Draw the folds over the iris, principally from below. Sample the
  // scales at the rim so the pupil never stretches or moves on a blink.
  float cover=0.,crease=0.;
  float feather=max(1.3,.57*fwidth(socket.y));
  if(B.z>.001&&ring<1.54){
   float arc=sqrt(max(0.,1.-socket.x*socket.x/(89.*89.)));
   float halfGap=49.*arc;
   float lower=socket.y-halfGap*(1.-1.64*B.z);
   float upper=-socket.y-halfGap*(1.-.388*B.z);
   float edge=max(lower,upper);
   float fromRim=(lower>upper?1.:-1.)*(halfGap+4.+.41*max(0.,edge));
   vec2 fold=cheekUV+vec2(0.,(fromRim-socket.y)/1254.);
   cover=smoothstep(.001,.16,B.z)*smoothstep(-feather,feather,edge)*(1.-smoothstep(1.,1.54,ring));
   crease=exp(-edge*edge/19.)*cover;
   cheek=mix(cheek,textureLod(chelonia,fold,log2(max(1.,feather))).rgb,cover)*(1.-.52*crease);
  }
  float brow=smoothstep(.65,.97,B.y)*smoothstep(.289,.346,L.x)*(1.-smoothstep(.414,.459,L.x));
  vec2 crownUV=vec2((614.+1220.*L.x)/1254.,.5+.89*L.z);
  vec3 crown=texture(turtleSkin,crownUV).rgb;
  col=mix(cheek,crown,brow*.74);
  cornea=(1.-smoothstep(.72,1.,ring))*(1.-cover);
  float lid=exp(-19.*(ring-1.18)*(ring-1.18));
  float pore=1.-smoothstep(.46,1.13,nostril);
  float tip=max(0.,atlas.x-1139.);
  float gap=atlas.y-800.+57.*smoothstep(790.,1142.,atlas.x)-.0078*tip*tip;
  float jaw=smoothstep(682.,775.,atlas.x)*(1.-smoothstep(1182.,1202.,atlas.x));
  float joint=jaw*exp(-gap*gap*.022)*(1.-smoothstep(7.,19.,fwidth(gap)));
  float beak=smoothstep(910.,1165.,atlas.x)*smoothstep(530.,657.,atlas.y);
  col*=1.-.082*lid-.30*pore-.34*joint;
  ao=.59+.41*smoothstep(.198,.348,L.x);
  gloss=mix(.042+.04*beak,.205,cornea)*(1.-pore);
  relief=(.00033*(.55-valueOf(col))+.00005*grain)*(1.-cornea)
     +.00065*exp(-ring*ring*1.53)+.00019*lid-.00042*pore-.00039*joint-.00014*crease;
 }else if(U.x<-.5){
  float u=-U.x-1.;
  float ridge=sin(37.7*U.y+.8*wear);
  col=mix(vec3(.292,.22,.126),ivory,.22+.54*u+.18*wear);
  col*=.96+.034*ridge+.07*grain;
  ao=.51+.49*smoothstep(.22,.59,u);
  gloss=.073;
  relief=.000086*ridge+.000056*grain;
 }else{
  vec4 scales=texture(turtleSkin,U);
  float rear=step(3.5,B.x);
  float root=1.-smoothstep(.23,.422,B.z);
  float edge=1.-smoothstep(.03,.22,abs(B.y));
  vec2 foldUV=vec2(.009+.149*B.z*2.2+.038*L.x,.53-.219*B.y+.075*rear);
  vec3 folded=texture(chelonia,foldUV).rgb;
  vec3 skin=mix(vec3(.429,.377,.236),scales.rgb,scales.a);
  if(B.x>4.5){
   root=0.;
   edge*=.4;
   ao=.88-.28*smoothstep(-.429,-.35,L.x);
  }else{
   ao=.51+.49*smoothstep(.12,.47,B.z);
  }
  skin=mix(skin,folded,max(.57*edge,root));
  vec3 lower=mix(ivory*.94,skin,.31+.37*root);
  col=mix(lower,skin,smoothstep(-.58,.29,B.y));
  relief=.00051*(.43-valueOf(col))+.00006*grain;
 }
 norm=microNormal(P,norm,relief);
 float ca=caustic(P,1.57);
 float light=sat(dot(norm,sun));
 float skyLight=.5+.5*norm.y;
 vec3 ref=reflect(rd,norm);
 col*=ao*(vec3(.32,.449,.488)+vec3(.39,.43,.392)*skyLight+.342*light+(.082+.62*light)*ca*(1.-.76*cornea));
 col+=vec3(.42,.71,.75)*gloss*pow(sat(dot(ref,sun)),mix(26.,87.,cornea));
 col+=vec3(.39,.683,.725)*gloss*pow(sat(ref.y),7.);
 col+=vec3(.068,.199,.215)*pow(1.-sat(abs(dot(norm,rd))),3.)*(.28+skyLight*.39);
 col=mix(col,vec3(.031,.297,.381),.072-.054*cornea);
 col=mix(bounceLight(col,norm,rd),col,.72*cornea);
 #ifdef KELP_FOREST
  col=mix(col*vec3(1.36,1.22,1.03)+vec3(.05,.074,.053)*skyLight,vec3(.018,.38,.335),.12+.16*smoothstep(5.,13.,d));
 #else
  col=mist(col,rd,d)+rays(rd,d)*.59;
 #endif
`

export function finishTurtle(parts,material,flapping,turtleSkin,chelonia){
 const mat=material(skin,flapping+swim,{},{
  turtleSkin:{value:turtleSkin},chelonia:{value:chelonia},shellShade:{value:new Float32Array(6)}
 },'uniform sampler2D turtleSkin,chelonia;uniform vec3 shellShade[2];')
 return [turtleSurface(parts),mat]
}
