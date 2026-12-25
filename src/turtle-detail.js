import {BufferGeometry,Float32BufferAttribute} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {finishSurface} from './field-detail.js'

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
 for(const i of [1,2]){
  const fold=tuck(parts[i],...grids[i],i===1)
  sections.push(fold)
  grids.push(dimensions(fold))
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
  if((id===3||id===4)&&p.getZ(i)>0)uv.setY(i,1-uv.getY(i))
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
 return finishSurface(g,grids)
}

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
  vec3 shell=mix(pigment,olive,.33+.33*wear);
  shell=mix(shell,vec3(.41,.345,.189),.63*smoothstep(.38,.84,pigment.b));
  shell*=.89+.2*wear+.046*grain;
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
  float joint=min(min(s,a),abs(edge-a));
  float width=max(.0007,.43*fwidth(joint));
  float plates=smoothstep(-.002,.006,edge-a)*(1.-smoothstep(.94,1.,abs(longAxis)));
  float seam=(1.-smoothstep(.00065,.0019+width,joint))*plates*min(1.,.002/width);
  float polish=(1.-smoothstep(.002,.012,joint))*plates;
  float growth=sin(1090.*joint+wear*6.)*plates*(1.-smoothstep(.0008,.0017,width));
  vec3 belly=ivory*(.85+.158*plates+.03*grain+.011*growth);
  belly*=1.-.143*seam-.053*polish;
  belly=mix(belly,vec3(.77,.638,.441)*(.72+.39*wear),.36*(1.-plates));
  vec2 side=vec2(L.x,abs(L.z));
  float socket=min(length((side-vec2(.215,.107))*vec2(13.,17.)),
                   length((side-vec2(-.326,.096))*vec2(15.,21.)));
  float dorsal=smoothstep(-.095,.008,B.y);
  col=mix(belly,shell,dorsal);
  ao=mix(.8+.2*smoothstep(.32,1.14,socket),1.,dorsal);
  gloss=mix(.052,.123+.055*wear,dorsal);
  relief=mix(-.00037*seam-.00023*polish,.00028*tone-.00057*cut,dorsal)+.000091*grain;
 }else if(B.x<2.5){
  vec2 atlas=1254.*U;
  vec2 socket=atlas-vec2(840.,505.);
  socket.y-=socket.x*.27;
  float ring=length(socket/vec2(81.,47.));
  float nostril=length((atlas-vec2(1168.,527.))/vec2(22.,27.));
  // Inset the profile at grazing angles to leave the studio backdrop
  // outside the mip footprint. Keep the eye, eyelid and nares aligned.
  vec2 cheekUV=vec2(min(.984,U.x),U.y+.014*B.y*pow(abs(B.y),5.));
  vec3 cheek=texture(chelonia,cheekUV).rgb;
  float brow=smoothstep(.65,.97,B.y)*smoothstep(.289,.346,L.x)*(1.-smoothstep(.414,.459,L.x));
  vec2 crownUV=vec2((614.+1220.*L.x)/1254.,.5+.89*L.z);
  vec3 crown=texture(turtleSkin,crownUV).rgb;
  col=mix(cheek,crown,brow*.74);
  cornea=1.-smoothstep(.72,1.,ring);
  float lid=exp(-19.*(ring-1.18)*(ring-1.18));
  float pore=1.-smoothstep(.46,1.13,nostril);
  col*=1.-.082*lid-.30*pore;
  ao=.59+.41*smoothstep(.198,.348,L.x);
  gloss=mix(.042,.21,cornea)*(1.-pore);
  relief=(.00033*(.55-valueOf(col))+.00005*grain)*(1.-cornea)
     +.00065*exp(-ring*ring*1.53)+.00019*lid-.00042*pore;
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
 const mat=material(skin,flapping,{},{
  turtleSkin:{value:turtleSkin},chelonia:{value:chelonia}
 },'uniform sampler2D turtleSkin,chelonia;')
 return [turtleSurface(parts),mat]
}
