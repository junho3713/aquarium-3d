import {BufferAttribute,SphereGeometry,Vector3} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {anatomy,section} from './anatomy.js'

const {PI,cos,sin,abs,exp,round}=Math
const V=(x,y,z)=>new Vector3(x,y,z)

// Thor amboinensis. Dorsal and ventral edges of each section are measured
// independently so the abdomen can double back without pinching the shell.
// Thousandths of a body length, rostrum at +X. Abdominal plates begin at 6.
const shell=[
 [337,292,337,289,2], [314,323,311,239,56],
 [280,361,269,186,89], [211,391,206,157,114],
 [124,404,124,154,126],[49,402,46,158,122],
 [-14,390,-20,157,110],[-73,371,-78,149,112],
 [-152,363,-214,145,114],[-208,387,-323,204,94],
 [-246,429,-379,314,76],[-267,474,-391,433,59],
 [-288,532,-374,545,44]
]

export function anemoneShrimp({grid,material}){
 const parts=[]
 function add(g,tag){
  const count=g.attributes.position.count,values=new Float32Array(count*3)
  for(let i=0;i<count;i++)values.set(typeof tag==='function'?tag(i):tag,3*i)
  g.setAttribute('tint',new BufferAttribute(values,3))
  parts.push(g)
  return g
 }
 const {surface,sweep}=anatomy({V,grid,add})
 const circles=(n,m,tag)=>i=>tag(2*PI*Math.floor(i/(n+1))/m)
 const n=108,m=32
 const trunk=surface(n,m,(u,a)=>{
  const [x1,y1,x2,y2,w]=section(shell,u)
  const c=cos(a),s=sin(a)
  const plate=u*12+.126*s*s
  const pinch=plate>5.5?.077*exp(-(((plate-round(plate))/.131)**2)):0
  const skirt=exp(-(((u*12-7.59)/.72)**2))*s*s
  const f=.5+.5*c*(1-pinch)-.062*skirt
  return V(x2+(x1-x2)*f,y2+(y1-y2)*f,w*s*(1-pinch+.109*skirt))
 },circles(n,m,a=>[0,cos(a),sin(a)]))
 const cap=Array.from(trunk.index.array)
 for(let j=1;j<m-1;j++){
  const i=j*(n+1),r=i+n+1
  cap.push(0,i,r,n,n+r,n+i)
 }
 trunk.setIndex(cap)

 // The dorsal crest carries three teeth, the last ending between the eyes.
 sweep([[249,354,0,13,9],[294,349,0,14,8],[328,347,0,10,6],
  [362,349,0,6,4],[383,358,0,.45,.37]],[8,0,0],0,10,4)
 for(const [x,y] of [[275,355],[308,355],[344,352]]){
  sweep([[x,y,0,4],[x+10,y+11,0,3],[x+20,y+16,0,.23]],[8,0,0],0,6,2)
 }

 for(const side of [-1,1]){
  const limb=(kind,j,rows,sides=7,steps=2,tag=side)=>
   sweep(rows.map(([x,y,z,h,w=h])=>[x,y,z*side,h,w]),[kind,j,tag],0,sides,steps)
  // Stalk and proximal eye cup are embedded in the head.
  limb(8,1,[[268,302,47,26],[306,305,73,20],[328,313,88,22],
   [341,318,97,29],[350,322,104,25]],13,3)
  add(new SphereGeometry(1,24,16).scale(36,30,31).rotateZ(.37)
   .rotateY(-.41*side).translate(354,324,107*side),[2,0,side])
  limb(8,2,[[279,254,58,18,9],[308,258,79,15,9],[343,263,98,11,7],
   [386,275,118,6,5],[411,287,123,.38]],8)

  // Hind three pairs bear weight. The narrow dactyl curves into the rock.
  for(let j=0;j<3;j++){
   const x=159-70*j,knee=x+72-87*j,toe=x+141-161*j
   const z=279+17*j+side*7
   limb(1,j,[[x,210,62,15],[x+7,163,108,17],[x+11-21*j,143,141,11],
    [knee-14+23*j,185,206,13],[knee,199,224,14],
    [knee+12-14*j,172,240,9],[toe-20+27*j,77,z-18,7.6],
    [toe-9+12*j,42,z,8.1],[toe,12,z+1,4.9],
    [toe+10-11*j,3,z-4,2.4],[toe+19-21*j,.72,z-10,.37]],8,3)
  }
  // Slender arms and opposed pincers. Move the fingers with their palms.
  for(let j=0;j<2;j++){
   const x=443-34*j,y=128-42*j+side*8,z=111+61*j
   limb(3,j,[[243-43*j,224,46,19],[262-35*j,155,70+38*j,15],
    [316-31*j,111-23*j,91+45*j,10],[336-32*j,103-28*j,z,11.5],
    [364-22*j,104-36*j,z+8,7],[x-36,y-12,z+6,6.4],
    [x-15,y-8,z,13.4],[x,y,z,8.1]],9,3)
   for(const finger of [-1,1]){
    limb(9,j,[[x-8,y-3,z,6.7],[x+7,y+4+10*finger,z,5.8],
     [x+23,y+11+11.4*finger,z-3,3.7],[x+36,y+16+3.6*finger,z-8,.55]],6,3,finger)
   }
  }
  for(let j=0;j<3;j++){
   limb(5,j,[[264,241,23+j*7,12],[299,198,24+j*13,9.6],
    [339,181+j*7,28+j*14,6],[365+j*12,194+j*9,29+j*23,4.2],
    [378+j*22,214+j*12,37+j*30,.53]],6)
  }
  // Five paired swimming appendages follow the curving underside.
  for(let j=0;j<5;j++){
   const [dx,dy,x,y,w]=section(shell,(6.39+j)/12)
   const z=w*.39,len=Math.hypot(dx-x,dy-y)
   const a=(x-dx)/len,b=(y-dy)/len
   const below=(out,back)=>[x+a*out+b*back,y+b*out-a*back]
   limb(6,j,[[...below(-45,0),z,14],[x,y,z,12],
    [...below(28,4),z+7,10],[...below(41,37),z+11,13,5],
    [...below(46,81),z+8,1.3]],7,3)
   limb(6,j,[[...below(-34,0),z,9],[...below(22,10),z-6,6],
    [...below(28,43),z-10,9,4],[...below(29,76),z-7,.56]],6)
  }

  // Jointed peduncle, forked antennules and a single long flagellum.
  limb(4,0,[[292,260,48,19],[354,257,78,12],[424,289,104,6],
   [548,327,148,3.6],[712,358,208,2.9],[892,346,293,2.1],
   [1038,290,391,1.6],[1121,228,464,.76]],6,4)
  limb(4,1,[[299,291,23,15],[353,292,36,12],[411,316,50,9],
   [483,370,68,5.9],[554,446,92,4.1],[624,511,130,2.4],[688,538,166,.58]],6,4)
  limb(4,2,[[299,291,23,12],[353,292,36,10],[413,315,52,7],
   [493,340,78,4.2],[613,382,111,2.9],[731,409,159,1.8],[842,420,187,.53]],6,4)
 }

 // A pointed central telson between two cupped pairs of uropods.
 for(let j=-2;j<=2;j++){
  const lobe=abs(j)
  const blade=(u,q,h)=>{
   const bulge=sin(PI*u)
   const r=(.014+bulge**.63)*[32,44,49][lobe]
   const edge=q*r
   const arch=(h*.187-q*q*.144)*r-.231*j*edge
   return V(-332+[168,115,46][lobe]*u-16*bulge+arch-12*lobe,
    507+[149,177,152][lobe]*u+17*bulge-.64*arch,
    j*(10+66*u)+edge)
  }
  surface(18,14,(u,a)=>blade(u,sin(a),cos(a)),circles(18,14,a=>[7,j,sin(a)]))
  // Fine distal setae and paired terminal spines.
  for(let r=-4;r<=4;r++){
   if(!r)continue
   const u=1-abs(r)/18,q=Math.sign(r),root=blade(u,.84*q,0)
   const tip=blade(u,q,0).add(V(14-4*lobe,12+abs(r),q*abs(r)*2))
   sweep([[...root,1.75],[...tip,.18]],[10,j,q],0,4,1)
  }
 }
 const g=mergeGeometries(parts)
 g.scale(.001,.001,.001)
 g.computeBoundingBox()
 g.computeBoundingSphere()
 g.boundingSphere.radius+=.15
 g.userData.species='anemone-shrimp'
 return [g,material(colour,rock,{transparent:true,forceSinglePass:true,depthWrite:true},{},pattern)]
}

const rock=`
 float kind=floor(B.x+.5);
 float phase=dot(modelMatrix[3].xyz,vec3(126.7,39.3,-82.61));
 float beat=t*3.92+phase+.51*sin(2.31*t+.7*phase);
 if(kind==0.||kind==6.||kind==7.||kind==10.){
  // Curl at the abdomen and wag the lifted fan. All blades and their
  // terminal filaments share the end transform. Feet stay planted.
  float tail=smoothstep(.001,.239,-L.x+max(0.,L.y-.414));
  float energy=.68+.29*sin(t*1.14+.39*phase);
  float wave=beat-.71*tail;
  float lift=tail*energy*(.122*sin(wave)+.026*sin(2.*wave+.47));
  float roll=tail*energy*(.21*cos(.93*beat-.94*tail)+.06*sin(wave));
  mat2 up=mat2(cos(lift),sin(lift),-sin(lift),cos(lift));
  mat2 sway=mat2(cos(roll),sin(roll),-sin(roll),cos(roll));
  if(kind==6.){
   float flutter=13.1*t+phase-1.12*B.y+.52*B.z;
   p.z+=.013*sin(flutter)*U.x;
   p.xy+=.010*vec2(cos(flutter),sin(flutter))*U.x;
  }
  p.xy-=vec2(-.017,.27);
  p.xy=up*p.xy;
  p.yz=sway*p.yz;
  p.xy+=vec2(-.017,.27);
  norm.xy=up*norm.xy;
  norm.yz=sway*norm.yz;
 }else if(kind==4.){
  float flick=2.47*t+phase+1.37*B.z+1.11*B.y-1.87*U.x;
  float arc=smoothstep(.34,1.,U.x)*(B.y==0.?1.:.68);
  p+=arc*vec3(.026*sin(.71*flick),.073*cos(flick),.077*sin(flick+sin(.82*t)));
 }else if(kind==3.||kind==9.){
  float pick=beat*1.41+2.17*B.y+1.71*sign(L.z);
  float wrist=smoothstep(.278,.395,L.x+.034*B.y);
  p+=wrist*vec3(.021*sin(pick),.024*cos(pick),.010*sin(.76*pick));
  if(kind==9.)p.y+=B.z*U.x*(.0026+.0043*sin(pick+.721));
 }else if(kind==5.){
  float brush=15.3*t+phase+1.18*B.y+.35*B.z;
  p+=U.x*vec3(.007*sin(brush),.011*cos(brush),.003*sin(.8*brush));
 }
`

const pattern=`
 // Rounded, blue-edged opal patches in shell coordinates. The transverse
 // coordinate is arc angle, so a patch can cross the dorsal seam.
 float saddle(vec2 p,vec2 centre,vec2 span,float tilt){
  vec2 q=(p-centre)/span;
  q.x+=tilt*q.y+.11*q.y*q.y;
  return length(q)+.042*sin(q.y*5.+centre.x)+.043*q.x*q.y;
 }
 vec3 inlay(vec3 base,vec3 pearl,float radius,float rim,float grain){
  float aa=clamp(.63*fwidth(radius),.026,.43);
  float border=1.-smoothstep(1.06-aa,1.06+aa,radius);
  float inner=1.-smoothstep(.972-aa,.972+aa,radius);
  float iridescence=.34+.44*grain+.36*rim;
  vec3 blue=mix(vec3(.043,.088,.212),vec3(.139,.539,.914),iridescence);
  vec3 opal=mix(pearl,vec3(.526,.736,.827),.507*rim+.28*grain);
  opal+=vec3(.038,.024,.009)*(1.-smoothstep(.58,1.,radius));
  return mix(mix(base,blue,border),opal,inner);
 }
`

const colour=`
 float kind=floor(B.x+.5);
 float incidence=sat(-dot(rd,norm));
 float rim=pow(1.-incidence,2.63);
 vec2 grainUV=L.xy+L.z*vec2(-.714,.447);
 vec4 pigment=ns(grainUV*38.);
 float grain=n(grainUV*239.);
 float freckles=smoothstep(.72,.96,grain);
 vec3 saffron=mix(vec3(.434,.142,.047),vec3(.839,.394,.126),pigment.r);
 vec3 rust=mix(vec3(.247,.079,.039),saffron,.201+.771*pigment.b);
 vec3 amber=mix(vec3(.637,.301,.136),vec3(.839,.599,.342),pigment.g);
 vec3 pearl=vec3(.824,.806,.706)*(.812+.179*pigment.g+.112*grain);
 float shine=.624;
 if(kind==0.){
  float plate=12.*U.x;
  float angle=atan(abs(B.z),B.y);
  vec2 shell=vec2(plate,angle)+(pigment.gb-.5)*vec2(.081,.052);
  float radius=saddle(shell,vec2(3.78,1.43),vec2(1.09,.787),-.24);
  radius=min(radius,saddle(shell,vec2(4.38,.0),vec2(.587,.764),-.022));
  radius=min(radius,saddle(shell,vec2(1.91,1.38),vec2(.367,.319),.05));
  radius=min(radius,saddle(shell,vec2(7.44,1.47),vec2(.886,.781),.226));
  radius=min(radius,saddle(shell,vec2(7.31,.0),vec2(.682,.613),.116));
  radius=min(radius,saddle(shell,vec2(9.72,1.52),vec2(.641,.647),.067));
  radius=min(radius,saddle(shell,vec2(11.19,.85),vec2(.59,.719),-.285));
  radius+=.028*(grain-.5);
  float fold=fract(plate+.126*B.z*B.z+.5)-.5;
  float rear=smoothstep(5.55,5.88,plate);
  float joint=rear*(1.-smoothstep(.028,.114,abs(fold)));
  float lip=rear*(1.-smoothstep(.011,.064,abs(fold+.117)));
  float skirt=smoothstep(1.87,2.87,angle);
  float gills=(1.-rear)*skirt*(.5+.5*cos(24.*plate-13.*angle+pigment.a));
  vec3 shellBase=mix(rust,amber,.43*skirt+.123*gills);
  shellBase*=.902+.153*grain+.162*pigment.a+.144*freckles;
  col=inlay(shellBase,pearl,radius,rim,pigment.a);
  col*=1.-.296*joint+.117*lip;
  col+=vec3(.154,.137,.092)*freckles*(.73+.27*B.y);
  alpha=.99-.211*skirt;
  shine=.818;
 }else if(kind==2.){
  // Staggered ommatidia on a tinted cornea. The view-facing darkening
  // is diffuse and weak, with a brighter dorsal field and smoky base.
  vec2 cells=U*vec2(44.,25.);
  float resolve=1.-smoothstep(.18,.74,max(fwidth(cells.x),fwidth(cells.y)));
  cells.x+=.5*mod(floor(cells.y),2.);
  vec2 lenslet=fract(cells)-.5;
  float lens=1.-smoothstep(.28,.516,length(lenslet));
  float glint=1.-smoothstep(.072,.255,length(lenslet-vec2(.096,.112)));
  float mosaic=n(floor(cells)+vec2(7.3,12.));
  vec3 iris=L-vec3(.354,.324,.107*B.z);
  float cap=smoothstep(-.009,.019,dot(iris,vec3(.59,.31,.74*B.z)));
  float gold=smoothstep(-.029,.031,iris.y+.006*pigment.r);
  col=mix(vec3(.212,.122,.065),vec3(.745,.62,.403),gold);
  col=mix(vec3(.168,.077,.043),col,.28+.72*cap);
  col*=.897+.13*grain+.102*pigment.b-.297*smoothstep(.75,1.,incidence);
  col*=1.+resolve*(-.347+.473*lens+.241*(mosaic-.5));
  col+=vec3(.282,.259,.189)*resolve*glint*(.4+.6*mosaic);
  shine=.918;
 }else if(kind==7.){
  float lobe=abs(B.y);
  float width=abs(B.z);
  float radius=length(vec2((U.x-.637+.034*lobe)/.263,B.z/.818));
  float spokes=cos(22.1*B.z+2.4*sin(4.*U.x)+.46*pigment.b);
  float vein=pow(.5+.5*spokes,5.);
  float margin=smoothstep(.76,1.,width);
  float membrane=smoothstep(.018,.944,U.x);
  col=inlay(mix(rust,amber,.27+.51*margin),pearl,radius+.057*(grain-.5),rim,grain);
  col*=.887+.148*vein+.127*grain;
  alpha=.916-.424*membrane*smoothstep(.92,1.13,radius)+.04*vein;
 }else if(kind==1.||kind==3.||kind==9.){
  float gait=kind==1.?1.:0.;
  float mark=fract((3.42-.31*B.y)*U.x+.071*B.y+.064*pigment.b+.11*U.x*U.x);
  float band=smoothstep(.08,.151,mark)*(1.-smoothstep(.279,.407,mark));
  float joint=pow(.5+.5*cos(6.28318*U.x*(kind==1.?10.:7.)),6.);
  if(kind==9.)band=smoothstep(.27,.78,U.x);
  float wrist=kind==3.&&B.y>.5?smoothstep(.41,.55,U.x)*(1.-smoothstep(.69,.81,U.x)):0.;
  float clear=smoothstep(.309,.836,U.x)*(.48+.52*gait);
  float vein=pow(.5+.5*cos(12.566*U.y+.482*U.x),4.);
  col=mix(mix(rust,amber,.418+.206*clear),pearl,.821*band);
  col*=.863+.131*grain+.146*vein-.194*joint+.115*wrist*sin(148.*U.x);
  col*=.584+.416*smoothstep(.0,.077,L.y);
  alpha=.718-.208*clear+.161*band+.081*joint+.034*vein;
  shine=.411;
 }else if(kind==4.){
  float annulus=.5+.5*cos((B.y==0.?418.:238.)*U.x);
  float stem=smoothstep(.089,.373,U.x);
  col=mix(saffron,pearl,.28+.656*stem);
  col*=.84+.147*annulus+.073*grain;
  alpha=.918-.196*stem;
 }else if(kind==8.){
  col=mix(saffron,amber,.384);
  if(B.y==1.)col=inlay(rust,pearl,length((L.xy-vec2(.304,.306))/vec2(.018,.014)),rim,grain);
  else col=mix(col,pearl,smoothstep(.55,.96,U.x));
 }else{
  col=mix(amber,pearl,.29+.37*U.x+.28*grain);
  alpha=kind==6.?.548:.816;
  shine=.428;
 }
 // Local wet glints are small and cool, in contrast with the amber
 // transmission at the edges of the shell and thin swimming appendages.
 vec3 reflected=reflect(rd,norm);
 float spec=pow(sat(dot(reflected,sun)),64.);
 float window=pow(sat(dot(reflected,normalize(vec3(-.38,.72,.58)))),37.);
 float light=.58+.374*facing+.137*top+.241*caustic(P,1.36);
 col*=light+.179*rim+.081;
 col+=vec3(.688,.869,.978)*shine*(.326*spec+.217*window+.164*rim);
 col=mist(bounceLight(col,norm,rd),rd,d)+rays(rd,d)*.5;
`
