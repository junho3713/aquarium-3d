import * as T from 'three'
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'
import {marineGLSL} from './coastal-surface.js'

const {sin,cos,abs,PI,max,min,floor}=Math
const tau=PI*2,width=16.5,depth=8.55,nx=170,nz=90
const clamp=x=>max(0,min(1,x))
const smooth=(a,b,x)=>{const q=clamp((x-a)/(b-a));return q*q*(3-2*q)}

// Use the colony's local coordinates for the feeding trail and contact
// shadow. Both follow the animal when the tank turns with the gallery.
const contact=`
 uniform vec4 snout;
 uniform vec4 swimmer;
 varying float shade;
 float meadowShade(vec3 pt){
  vec2 a=vec2(cos(swimmer.w),-sin(swimmer.w));
  float h=max(.0,swimmer.y-pt.y-.31);
  vec2 v=pt.xz-swimmer.xz-.158*a+.12*h*vec2(.69,-.48);
  vec2 q=vec2(dot(v,a),dot(v,vec2(-a.y,a.x)))/(vec2(1.19,.434)+h*.37);
  vec2 mouth=(pt.xz-snout.xz)/.227;
  return min(.83,.73*exp(-1.35*dot(q,q)-h*1.49)+.46*snout.w*exp(-dot(mouth,mouth)));
 }
`
const sunlight=`
 varying float shade;
 uniform sampler2D microReef;
 vec3 bayLight(vec3 pigment){
  float pool=caustic(P,1.93)*(1.-shade);
  float falloff=smoothstep(.7,9.,-L.z);
  float edge=smoothstep(6.4,8.3,abs(L.x));
  float scatter=.47*falloff+.089*edge+.081*smoothstep(4.,12.,distance(P,cameraPosition));
  pigment*=vec3(.829,1.013,1.036)*(.903+.481*pool)*(1.-.794*shade);
  pigment+=vec3(.013,.034,.041);
  return mix(pigment,vec3(.019,.299,.346)+vec3(.011,.064,.076)*L.y,scatter);
 }
`
const substrate=`
 vec2 q=L.xz+vec2(.42,-.19)*L.y;
 // Unfold the front face around the same edge, one metre of grains
 // per metre vertically. B.z is depth below the local top of the sand.
 if(U.x<.5)q+=vec2(.42,.81)*B.z;
 float cloud=fb(q*2.4);
 float fleck=n(q*342.);
 vec3 key=normalize(vec3(-.35,.893,.41));
 vec3 face=norm;
 float relief=0.;
 if(U.x<.5){
  // Small-scale carbonate grains, long refracted ridges and exposed
  // channels through the darker mat of rhizomes.
  vec2 uv=q*2.37+.153*cloud;
  vec2 cell=1.-abs(mod(uv,2.)-1.);
  vec3 grit=textureGrad(microReef,.014+.472*cell,dFdx(uv)*.472,dFdy(uv)*.472).rgb;
  float ridge=cos(q.y*34.+q.x*6.93+4.1*cloud+1.33*sin(4.*q.x+.57*q.y));
  float mound=smoothstep(-.967,.34,ridge);
  float meadow=smoothstep(.096,.936,B.x+.53*(cloud-.5));
  vec3 turf=marineTex(vec2(1.),q*1.82+.07*cloud);
  vec3 lime=grit*(.82+.26*cloud+.054*mound+.085*B.y+.087*fleck);
  col=mix(lime,vec3(.29,.358,.164)*(.316+1.57*turf),.817*meadow);
  float roots=texture(rootMap,L.xz/vec2(16.5,-8.55)+vec2(.5,0.)).r;
  col*=U.y*(.796+.204*mound+.064*B.y)*(1.-.53*roots);
  relief=.007*valueOf(grit)+.0043*mound+.008*meadow*valueOf(turf);
 }else if(U.x<1.5){
  vec2 patchUV=L.xy+vec2(.719,-.583)*L.z;
  float lichen=fb(patchUV*5.42+.95*cloud);
  float pocks=fb(patchUV*17.46+2.36*lichen);
  vec3 stone=surfaceScan(vec2(0.),1.31*L+.095*cloud,rockAxis);
  vec3 crust=surfaceScan(vec2(0.,1.),L*.89+.073*lichen,rockAxis);
  vec3 algae=surfaceScan(vec2(1.),1.18*L+.041*cloud,rockAxis);
  float moss=smoothstep(.377,.749,.53*lichen+.189*pocks+.291*top+.134*cloud);
  float growth=smoothstep(.502,.779,.536*cloud+.481*pocks+.133*lichen-.21*top);
  float pit=smoothstep(.568,.729,.683*pocks+.319*lichen+.074*fleck);
  vec3 grain=mix(stone,crust,growth);
  col=B*(.186+1.31*grain);
  col=mix(col,algae*vec3(.614,.794,.518)+vec3(.044,.126,.069),.82*moss);
  col*=U.y*(.684+.365*lichen+.273*cloud-.44*pit);
  relief=.026*valueOf(grain)+.012*lichen-.009*pit+.007*valueOf(algae)*moss;
 }else{
  float rays=.5+.5*cos(100.53*B.x);
  float band=cos(B.y*39.+2.8*cloud);
  vec3 nacre=mix(vec3(.973,.805,.604),vec3(.594,.267,.179),B.z);
  col=nacre*(.776+.137*rays+.073*band+.163*fleck);
  col+=vec3(.134,.207,.242)*smoothstep(.839,.973,B.y);
  col*=U.y;
  relief=.00084*rays+.00031*band;
 }
 face=microNormal(P,norm,relief);
 float direct=sat(dot(key,face));
 col=bayLight(col*(.472+.384*direct+.203*top));
`

const leafGrowth=contact+`
 attribute vec4 shoot;
 attribute vec4 ribbon;
 attribute vec3 variety;
`
const sway=`
 float u=p.y,v=p.x;
 vec2 root=shoot.xz;
 float h=shoot.w;
 float ripple=.92*t+root.x*1.55-2.79*root.y;
 float eddy=1.63*t+3.714*root.x+4.11*root.y+variety.y*1.37;
 vec2 tide=vec2(.17+.219*sin(ripple)+.087*cos(eddy),.157*cos(ripple*.89)+.073*sin(eddy));
 vec2 delta=snout.xz-root;
 float reach=length(delta);
 float bite=snout.w*(1.-smoothstep(.082,.289,reach));
 vec2 lean=ribbon.xy*ribbon.w;
 vec2 surge=lean*.75+tide;
 surge=mix(surge,delta/max(.068,reach)*.79+lean*.27,bite);
 float bend=dot(surge,surge);
 vec2 shift=.25*lean*u+surge*u*u;
 float turn=variety.y*6.2832+u*(2.37*variety.x-1.18)+.27*u*sin(eddy);
 vec2 side=vec2(cos(turn),sin(turn));
 float tip=smoothstep(.778,1.,u);
 float paddle=variety.z;
 float blade=mix(.756+.24*sin(2.5*u)-.22*tip,.19+.82*smoothstep(.21,.8,u)-.31*tip,paddle);
 blade*=1.-(.951-.704*variety.y)*smoothstep(.928,1.,u);
 float clearing=clamp((snout.y-.009-shoot.y)/h,.057,.738);
 float height=mix(u*(1.-.193*bend*u*u),clearing*u*(1.33-.33*u),bite);
 p.xz=root+h*shift+side*v*ribbon.z*blade;
 p.y=shoot.y+h*(height+.009*v*tip*sin(37.*variety.y)*(1.-bite));
 // The blades on the rim can bow in from outside the root footprint.
 // Apply the final contact at the displaced tip, under the oral disc.
 if(snout.w>.001){
  vec2 lip=(p.xz-snout.xz)*vec2(1.11,.838);
  float press=snout.w*(1.-smoothstep(.117,.213,length(lip)))*smoothstep(.0,.12,u);
  float overlap=p.y-max(shoot.y+.009,snout.y-.006-.011*variety.x);
  p.y-=.5*press*(overlap+sqrt(overlap*overlap+.000089));
 }
 vec2 axis=vec2(-side.y,side.x)+side*v*.35;
 norm=normalize(vec3(axis.x,-dot(axis,.25*lean+2.*u*surge),axis.y));
 shade=meadowShade(p);
 B=variety; U=vec2(v,u);
 L=p;
`
const blades=`
 float v=U.x,u=U.y;
 vec2 uv=vec2(.49+.423*sin(24.*B.y)+v*.042,u*.69+B.y*.28);
 vec3 tissue=texture(microReef,vec2(.514)+.472*uv).rgb;
 float detail=1.-smoothstep(.21,1.16,fwidth(v));
 float vein=1.-smoothstep(.014,.118,abs(v));
 float edge=smoothstep(.687,.994,abs(v));
 float line=.5+.5*cos(28.2*v+1.17*B.x);
 float strand=.5+.5*cos(59.*u-abs(v)*5.);
 vec3 hue=mix(vec3(.038,.277,.183),vec3(.416,.604,.155),B.x);
 hue=mix(hue,vec3(.064,.473,.214),B.z*.34);
 float worn=smoothstep(.704,.963,u)*smoothstep(.756,.899,B.y);
 hue=mix(hue,vec3(.678,.497,.155),.74*worn);
 hue=mix(vec3(.596,.639,.327),hue,smoothstep(.0,.23,u+.08*B.y));
 hue*=.57+vec3(.959,.936,1.617)*tissue;
 float glint=pow(1.-sat(-dot(norm,rd)),2.46);
 vec3 sunRay=normalize(vec3(-.319,.883,.31));
 float transmission=sat(-dot(norm,sunRay));
 float sparkle=pow(sat(dot(reflect(rd,norm),sunRay)),18.);
 float exposure=smoothstep(.03,.96,u);
 float illumination=.648+.277*sat(dot(norm,sunRay))+.37*transmission;
 hue*=illumination*(.328+.754*exposure);
 hue+=vec3(.146,.215,.094)*detail*(.373*vein+.187*line+.153*strand*B.z+.78*edge)*exposure;
 hue+=vec3(.362,.524,.396)*(.259*glint+.235*sparkle)*(.35+.65*exposure);
 col=bayLight(hue);
`

// Open stretches in the lawn curve around the feeding strip. Scars are
// also sampled by the sand so each gap has a pale trough and dark edges.
function scar(x,z){
 const wobble=.041*sin(8*x+.67*z)+.021*cos(4.9*z+17*x)
 function cut(cx,cz,w,h,slope){
  const t=(x-cx)/w
  const q=(z-cz+slope*t+.127*sin(t*2.39)+wobble)/h
  return 1-smooth(.51,1.08,t*t+q*q)
 }
 return max(cut(-2.33,-1.32,1.67,.209,-.09),cut(1.81,-2.867,1.986,.256,.087),
  cut(-.412,-1.894,.967,.114,.307),cut(-3.85,-3.61,2.056,.382,-.19))
}
function growth(x,z){
 const swell=.235*sin(1.833*x+1.207*z)+.222*cos(3.79*z-.639*x)
 const lobe=.132*sin(4.76*x+1.86*z)+.119*cos(6.903*z-3.63*x)+.077*sin(11.1*x+7.6*z)
 const pass=(1-smooth(3.44,4.86,abs(x)))*(1-smooth(.38,1.19,abs(z+2.14)))
 const bed=max(.58+swell+lobe,.873+.254*lobe-(1-pass))
 const edge=smooth(.067,.69,-z)*smooth(8.39,7.24,-z)*smooth(8.12,7.19,abs(x))
 return clamp(bed)*edge*(1-scar(x,z))
}
function substrateY(x,z){
 const flat=max(smooth(4.55,6.27,abs(x)),smooth(3.7,5.48,-z),smooth(-.89,-.18,z))
 const swell=.042*sin(1.731*x+1.36*z)+.037*cos(3.74*z-.874*x)
 return .12+flat*(.062+swell+.019*cos(4.351*x+2.67*z)+.013*sin(7.71*z+.36*x))
}

// Seat both the stones and the shoots on the actual triangles. Keep the
// same diagonal as ocean.grid so roots do not float between samples.
function bottom(k,random){
 const sand=k.grid(nx,nz,(u,v)=>{
  const x=width*(u-.5),z=-depth*v
  return k.V(x,substrateY(x,z),z)
 })
 const p=sand.attributes.position
 const contact=new Float32Array(p.count).fill(1)
 function sample(x,z,mask=false){
  const u=nx*(.5+x/width),v=-z*nz/depth
  const i=min(nx-1,floor(u)),j=min(nz-1,floor(v)),offset=i+j*(nx+1)
  const a=u-i,b=v-j
  const at=n=>mask?contact[n]:p.getY(n)
  return (1-max(a,b))*at(offset)+min(a,b)*at(offset+nx+2)+abs(a-b)*at(offset+(a>b?1:nx+1))
 }
 function shadow(x,z,w,d){
  const u=nx*(.5+x/width),v=-z*nz/depth,rx=w*nx/width,rz=d*nz/depth
  for(let j=max(0,floor(v-1.5*rz));j<=min(nz,v+1.5*rz);j++)
   for(let i=max(0,floor(u-1.5*rx));i<=min(nx,u+1.5*rx);i++){
    const r=((i-u)/rx)**2+((j-v)/rz)**2,key=i+j*(nx+1)
    contact[key]=min(contact[key],.287+.713*smooth(.386,1.98,r))
   }
 }
 const xyz=[],dye=[],ao=[],faces=[]
 // Distort welded geodesic shells in three dimensions. Adjacent stones
 // have different tilt and lobe scale, including the buried lower halves.
 const forms=[0,1,2,4].map(detail=>{
  const raw=new T.IcosahedronGeometry(1,detail)
  raw.deleteAttribute('normal')
  raw.deleteAttribute('uv')
  return mergeVertices(raw)
 })
 function limestone(x,y,z,w,h,d,seed,color,level){
  const g=forms[level],points=g.attributes.position,start=dye.length
  const c=cos(seed),s=sin(seed)
  w=min(w,(8.25-abs(x))*.91)
  d=min(d,-z*.91,(8.55+z)*.91)
  for(let i=0;i<points.count;i++){
   const u=points.getX(i),v=points.getY(i),b=points.getZ(i)
   const lobe=sin(3.08*u-2.37*v+seed)*cos(4.53*b+v+seed)
   const crag=cos(7.36*b+4.23*v-seed)*sin(6.76*u-3.03*b+seed)
   const pit=.5+.5*sin(12.19*v+6.08*u+seed)*cos(14.11*b-3.45*u)
   const radius=.903+.103*lobe+.053*crag-.048*pit
   const dx=radius*(u*c+b*s)+.136*v*s,dz=radius*(b*c-u*s)+.11*v*c
   const rise=v*radius+.175*(c*dx-.61*s*dz)+.039*crag
   xyz.push(x+w*dx,y+rise*(rise<0?min(.85*y,h):h),z+d*dz)
   ao.push(.59+.385*smooth(-.28,.84,rise)+.112*lobe-.072*pit)
   dye.push(color)
  }
  for(const i of g.index.array)faces.push(start+i)
 }
 function stone(x,z,w,d,h,chip=false){
  const seed=random()*tau,base=sample(x,z)
  const tint=random(),mottle=random()
  const color=[.534+.283*tint,.519+.208*tint,.418+.193*mottle]
  if(!chip)shadow(x,z,w,d)
  limestone(x,base,z,w,h,d,seed,color,chip?0:3)
  if(chip)return
  const rear=z< -8
  // Overlapping lobes connect the main boulder to the floor. On the
  // highest groups a second, offset cap grows out of the shoulder.
  const side=(x>6?-1:x< -6?1:Math.sign(cos(seed)))
  const dx=x+.548*w*side,dz=z+.52*d
  const lower=Math.min(.327,h*.572)
  limestone(dx,sample(dx,dz)+.044,dz,.583*w,lower,.638*d,seed+1.86,color,1)
  if(rear&&h>.624){
   limestone(x-.146*w*side,base+.462*h,z,.771*w,.578*h,d*.823,seed-.806,
    [.637+.184*mottle,.596+.167*tint,.534],2)
  }
 }
 // The low, uneven banks leave sand and grass visible between outcrops.
 // Keep the highest shoulders in the rear 90 cm, clear of the swim path.
 const banks=[
  [-7.084,.949,.574],[-6.467,.741,.37],[-5.612,.937,.759],[-5.031,.807,.597],
  [-3.759,1.116,.247],[-2.173,.916,.734],[-1.691,.746,.491],
  [-.518,1.047,.246],[.627,1.169,.469],[1.103,.851,.623],[1.95,.908,.316],
  [3.678,1.168,.546],[4.437,1.193,.796],[5.514,1.154,.397],[7.028,1.172,.626]
 ]
 for(let j=0;j<banks.length;j++){
  const [x,w,h]=banks[j],rise=h+.108*random()
  stone(x,-8.091,w*(.946+.101*random()),.429,rise)
  stone(x+.165,-7.717,.548+.312*random(),.633,.213+.286*random())
  if((j-7)%3)stone(x-.32,-7.239,.298+.346*random(),.389,.16+.198*random())
 }
 for(const side of [-1,1])for(let i=0;i<8;i++){
  const z=-.976-.894*i
  stone(7.661*side,z,.57,.664,.225+.339*random())
  if(i!==3&&i!==6)stone((7.114-.338*random())*side,z-.161,.481,.595,.106+.279*random())
 }
 for(let i=0;i<127;i++){
  const x=15.74*(random()-.5),z=-.172-7.87*random()
  if(abs(x)<4.56&&z> -3.71&&z<-.87)continue
  const r=.046+.196*random()**2
  stone(x,z,r,.69*r,.52*r,true)
 }
 k.add(sand,(x,y,z)=>[growth(x,z),scar(x,z),0],0,(x,y,z,i)=>contact[i])
 // Match the exact front row of the triangulated sand, even at the
 // crests, and carry it down behind the steel sill clear of the pane.
 const skirt=k.grid(nx,2,(u,v)=>{
  const i=Math.round(u*nx)
  return k.V(p.getX(i),.03+(p.getY(i)-.03)*v,v===1?0:-.004)
 })
 k.add(skirt,(x,y,z,i)=>[0,0,p.getY(i%(nx+1))-y],0,(x,y,z,i)=>.697+.303*floor(i/(nx+1))/2)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setIndex(faces)
 g.computeVertexNormals()
 k.add(g,(x,y,z,i)=>dye[i],1,(x,y,z,i)=>ao[i])

 // Ribbed, half-buried valves in the channels. Offset their two sides
 // in height so a few coloured growing edges stand proud of the sand.
 for(let i=0;i<179;i++){
  const x=14.2*(random()-.5),z=-.143-6.23*random()
  if(growth(x,z)>.595||sample(x,z,true)<.78)continue
  const r=.011+.041*random()**2,a=tau*random(),color=random()
  if(abs(x)<4.47&&z<-.93&&z> -3.61)continue
  const shell=k.grid(16,4,(u,v)=>{
   const ray=(u-.5)*1.99,fold=cos(16*PI*u)
   const span=r*(.919+.059*fold)*(.134+.866*v)
   const px=x+span*sin(a+ray),pz=z+span*cos(a+ray)
   const dome=(.31+.036*fold)*sin(PI*v)*sin(PI*u)+.043*v
   return k.V(px,sample(px,pz)+r*(dome-.084*abs(2*u-1)-.046),pz)
  })
  k.add(shell,(x,y,z,i)=>[i%17/16,floor(i/17)/4,color],2,(x,y,z,i)=>.56+.457*sin(PI*(i%17)/16))
 }
 return sample
}

function meadow(k,shader,random,sample,near){
 // A single narrow ribbon is expanded from the root of each leaf in the
 // vertex shader. Use ordinary meshes to keep these out of fish picking.
 const steps=near?[0,.219,.423,.642,.821,.957,1]:[0,.31,.63,.911,1]
 const g=k.grid(1,steps.length-1,(u,v)=>{
  const y=steps[Math.round(v*(steps.length-1))]
  return k.V(2*u-1,y,0)
 })
 k.add(g,[0,0,0])
 const o=k.flush(null,false,shader)
 const blades=new T.InstancedBufferGeometry().copy(o.geometry)
 const shoot=[],ribbon=[],variety=[]
 const span=near?.091:.081
 for(let j=0;j<(near?3.83:4.03)/span;j++)for(let i=0;i<15.63/span;i++){
  const x=-7.84+(i+.92*random())*span
  const z=-(near?.156:3.986)-(j+.93*random())*span
  const density=growth(x,z)
  if(random()>density||sample(x,z,true)<.43)continue
  const meadow=smooth(4.53,5.73,abs(x))+smooth(3.81,4.82,-z)+smooth(-.88,-.39,z)
  const tall=clamp(meadow)
  const hue=clamp(.461+.223*cos(x*3.2+z*1.42)+.137*sin(z*8.07)+.437*(random()-.5))
  const broad=Number(random()<.117+.147*sin(3.7*x-1.32*z))
  const size=(.174+.057*random()+.154*tall)*(.817+.183*density)
  const count=3+floor(3*random())
  const angle=random()*tau
  for(let l=0;l<count;l++){
   const a=angle+l*2.4+.338*random()
   const px=x+.012*cos(a),pz=z+.012*sin(a)
   const h=min((-pz-.029)/.83,max(.121,size*(.794+.206*random())*(broad?.717:1)))
   const w=(.0061+.0051*random()+.0023*tall)*(broad?1.43:1)
   const lean=.114+.449*random()
   shoot.push(px,sample(px,pz)-.005,pz,h)
   ribbon.push(cos(a),sin(a),w,lean)
   variety.push(clamp(hue+.293*(random()-.5)),random(),broad)
  }
 }
 blades.setAttribute('shoot',new T.InstancedBufferAttribute(new Float32Array(shoot),4))
 blades.setAttribute('ribbon',new T.InstancedBufferAttribute(new Float32Array(ribbon),4))
 blades.setAttribute('variety',new T.InstancedBufferAttribute(new Float32Array(variety),3))
 blades.instanceCount=shoot.length/4
 blades.boundingBox=new T.Box3(k.V(-8.25,0,near?-4.5:-depth),k.V(8.25,.86,near?0:-3.49))
 blades.boundingSphere=blades.boundingBox.getBoundingSphere(new T.Sphere())
 o.geometry=blades
 return o
}

// A small, one-channel footprint map avoids a transparent shadow quad
// per shoot. The roots are fixed even when the animal bends the tips.
function rootShadows(near,far){
 const w=768,h=384,shade=new Uint8Array(w*h)
 for(const o of [near,far]){
  const {shoot}=o.geometry.attributes
  for(let i=0;i<shoot.count;i++){
   const x=w*(.5+shoot.getX(i)/width)-.5,y=-h*shoot.getZ(i)/depth-.5
   for(let a=floor(y)-2;a<=y+2.5;a++)for(let b=floor(x)-2;b<=x+2.5;b++){
    const v=1-.153*((a-y)**2+(b-x)**2)
    if(v>0)shade[a*w+b]=min(255,shade[a*w+b]+122*v*v)
   }
  }
 }
 const map=new T.DataTexture(shade,w,h,T.RedFormat)
 map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter
 map.generateMipmaps=true
 map.needsUpdate=true
 return map
}

export function seagrassBed({k,material},graze,body){
 let seed=198706
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const empty=()=>({value:new T.Vector4(0,50,0,0)})
 const uniforms={snout:graze||empty(),swimmer:body||empty()}
 const axes='varying vec3 rockAxis;',rootMap={value:null}
 const sample=bottom(k,random)
 const floor=k.flush(null,false,material(substrate,'rockAxis=normal;shade=meadowShade(p);',
  {},{...uniforms,rootMap},marineGLSL+sunlight+axes+'uniform sampler2D rootMap;',contact+axes))
 const shader=material(blades,sway,{},uniforms,sunlight,leafGrowth)
 const near=meadow(k,shader,random,sample,true),far=meadow(k,shader,random,sample,false)
 rootMap.value=rootShadows(near,far)
 return {floor,near,far}
}
