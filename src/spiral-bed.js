import {DataTexture,LinearFilter,RedFormat} from 'three'
import {marineGLSL,sandGLSL} from './coastal-surface.js'

const {sin,cos,PI,round,ceil,max,min,abs,exp}=Math,tau=PI*2
const bell=x=>Math.exp(-x*x)
const ease=x=>{const q=min(1,max(0,x));return q*q*(3-2*q)}
const length=4.42,depth=2.12

// A small local contact field sits under the rubble on the sand. Keep
// this independent of the moving shadows and sun patch in the tunnel.
function contactMap(){
 const w=256,h=128,data=new Uint8Array(w*h)
 function mark(x,z,rx,rz,density){
  const u=(x/length+.5)*w-.5,v=-z/depth*h-.5
  const a=w*rx/length,b=h*rz/depth
  for(let j=max(0,ceil(v-b));j<=min(h-1,v+b);j++){
   for(let i=max(0,ceil(u-a));i<=min(w-1,u+a);i++){
    const cover=1-((i-u)/a)**2-((j-v)/b)**2
    if(cover>0)data[i+w*j]=max(data[i+w*j],round(255*density*cover*cover))
   }
  }
 }
 const texture=new DataTexture(data,w,h,RedFormat)
 texture.magFilter=texture.minFilter=LinearFilter
 texture.needsUpdate=true
 return {mark,texture}
}

const declare=`
 varying vec3 bedEye,bedNormal;
`
const drift=declare+`
 vec3 lilyCurrent(vec3 p){
  float a=.69*t+1.91*p.x+1.09*p.z-2.5*p.y;
  return vec3(.019*sin(a)+.008*sin(.58*t+5.8*p.y),
   .004*cos(1.43*a+.52*p.z),.011*cos(.88*a+3.28*p.x));
 }
`
const bend=`
 if(uv.x>3.5&&uv.x<6.5){
  // The stem, cup, arms and pinnules all sample the same flow. Their
  // joint weights agree, even when several branches share a root.
  p+=uv.y*uv.y*lilyCurrent(p);
 }
 bedEye=((modelMatrix*vec4(p,1.)).xyz-cameraPosition)*mat3(modelMatrix);
 bedNormal=norm;
`
const sediment=`
 vec3 bedN=normalize(bedNormal);
 if(dot(bedN,bedEye)>0.)bedN=-bedN;
 float tag=U.x;
 float age=bedWarmth;
 vec2 st=L.xy+L.z*vec2(.61,-.77);
 float silt=n(st*26.);
 float pore=n(st*179.);
 float cloud=fb(st*4.61+.22*silt);
 float glints=min(1.31,caustic(P,1.68));
 float occlusion=U.y;
 float scatter=0.;
 float spec=.027;
 vec3 pigment=B;
 if(tag<1.5){
  vec2 sand=L.xz;
  float ridge=32.4*sand.y+10.*sand.x+1.51*sin(4.6*sand.x-3.2*sand.y)+2.3*cloud;
  vec3 lime=carbonate(sand*1.53+.007*silt+.011*sin(ridge));
  float grain=texture(randomMap,sand*1.17).g;
  float dark=texture(bedContact,vec2(sand.x/4.42+.5,-sand.y/2.12)).r;
  pigment*=vec3(.385)+1.13*lime;
  pigment*=.81+.14*grain+.11*cloud+.084*silt-.05*cos(ridge);
  bedN=microNormal(L,bedN,.0026*valueOf(lime)+.00092*grain-.0013*cos(ridge));
  occlusion*=1.-.64*dark;
  spec=.014;
 }else if(tag<2.5){
  vec3 patchColor=surfaceScan(vec2(0.),L*1.46+cloud*.039,bedN);
  float pitting=valueOf(patchColor);
  float seam=85.*L.y+6.51*L.x+4.24*L.z+6.1*cloud;
  float flake=pow(max(0.,cos(seam)),5.);
  float hollows=smoothstep(.36,.81,1.-pitting+.41*(silt-.5));
  pigment*=.39+1.09*patchColor;
  pigment*=1.07-.15*flake-.146*hollows+.196*(cloud-.5);
  float cover=smoothstep(.59,.77,cloud+.17*silt+.071*bedN.y);
  vec3 film=marineTex(vec2(1.),st*1.4+.034*cloud);
  pigment=mix(pigment,film*vec3(.49,.57,.44),.56*cover);
  bedN=microNormal(L,bedN,.0044*pitting-.0013*hollows+.00096*pore-.00089*flake);
 }else if(tag<3.5){
  pigment*=.86+.14*silt+.13*pore;
  spec=.17;
 }else if(tag<6.5){
  float band=.5+.5*sin(394.*L.y+75.*L.x+63.*L.z);
  pigment*=.86+.19*silt+.116*band;
  occlusion=.69+.31*U.y;
  scatter=tag<4.5?.059:tag<5.5?.133:.245;
 }else{
  pigment*=.71+.24*silt+.226*pore;
  scatter=.11;
 }
 float day=max(0.,dot(bedN,normalize(vec3(-.54,.824,.193))));
 float fill=max(0.,dot(bedN,normalize(vec3(.6,.35,.66))));
 float open=.5+.5*bedN.y;
 float rim=pow(max(0.,1.-abs(dot(normalize(bedEye),bedN))),2.);
 float sparkle=pow(sat(dot(reflect(normalize(bedEye),bedN),normalize(vec3(-.54,.824,.193)))),32.);
 float edge=1.-.21*smoothstep(1.75,2.2,abs(L.x))-.26*smoothstep(1.41,2.17,-L.z);
 vec3 color=mix(vec3(.68,.874,1.05),vec3(1.,.978,.912),age);
 vec3 lamp=vec3(.372,.436,.513)*(.66+.38*open)+vec3(.42,.398,.371)*day+.15*fill;
 lamp+=glints*(.087+.284*day+.096*open);
 col=occlusion*edge*color*(pigment*(lamp+scatter*(1.+rim))+spec*(.33*rim+sparkle));
`

export function spiralBed({k,group,material},ancient){
 const {V,add,grid,tint}=k,{mark,texture}=contactMap()
 let seed=ancient?47051:70163
 function rnd(){return (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296}
 const roll=(lo,hi)=>lo+(hi-lo)*rnd()
 const pick=a=>a[Math.floor(rnd()*a.length)]
 const stone=ancient?[[.537,.462,.341],[.543,.50,.418],[.441,.425,.315],[.468,.374,.328]]:
  [[.359,.369,.354],[.345,.302,.288],[.307,.361,.358],[.328,.369,.418]]
 const ash=ancient?[.796,.737,.595]:[.534,.569,.577]
 const phase=ancient?.83:4.1
 const bed=(x,z)=>.645+.009*sin(4.5*x+5.1*z+phase)+.008*cos(7.1*z-2.64*x)
  +.005*cos(31.5*z+9.94*x+sin(4.6*x-3.1*z))+.05*ease((abs(x)-1.21)/.9)+.032*ease((-z-1.43)/.63)

 function loop(n,m,sample,color,tag,weight=1){
  const g=grid(n,m,(u,v)=>sample(tau*u,v))
  const N=g.attributes.normal,a=V(),b=V()
  for(let i=0;i<N.count;i+=n+1){
   a.fromBufferAttribute(N,i).add(b.fromBufferAttribute(N,i+n)).normalize()
   N.setXYZ(i,...a);N.setXYZ(i+n,...a)
  }
  return add(g,color,tag,weight)
 }
 add(grid(68,36,(u,v)=>{
  const x=(length-.002)*(u-.5),z=-.002-(depth-.004)*v
  return V(x,bed(x,z),z)
 }),ash,1,(x,y,z)=>1-.23*ease((abs(x)-1.57)/.45)-.21*ease((-z-1.51)/.39))
 // At glass level the front and side edges of the sand are visible
 // down to the brass sill. Fold them down to the liner, using the
 // exact same samples as the rippled sheet to avoid showing its underside.
 function hem(n,fn){
  add(grid(n,1,(u,v)=>{
   const [x,z]=fn(u)
   return V(x,.6101+(bed(x,z)-.6101)*v,z)
  }),tint(ash,.79),1,(x,y,z,i)=>i>n?.845:.397)
 }
 hem(68,u=>[(length-.002)*(u-.5),-.002])
 for(const side of [-1,1])hem(36,u=>[side*(length-.002)/2,-.002-(depth-.004)*u])

 // Aged, broken bedding planes. Runs merge laterally instead of forming
 // a stack of identical boulders. Every free end dips below the sand.
 function ridge(side){
  const n=side?49:94
  const strata=[[.151,0],[.173,.147],[.147,.256],[.172,.358],[.156,.41],
   [.082,.44],[.129,.576],[.152,.664],[.061,.732],[.089,.86],
   [.053,.947],[.002,.986],[-.101,.916],[-.151,.65],[-.155,0]]
  const point=(i,j)=>{
   const u=i/n
   const [offset,h]=strata[j]
   const a=side?-.048-u*1.98:-2.14+4.28*u
   const b=a*4.31+side*2.43+phase
   const cut=sin(1.73*b+.38*h)+.61*sin(3.41*b-2.4*h)
   const slant=.072*sin(b-.58*h)+.047*cos(b*2.34+6.7*h)
   const crest=side?.245+.16*u+.104*sin(b+.4)+.043*cut:
    .208+.322*abs(a)/2.14+.148*cos(b-.54)+.081*cut
   const height=max(.11,crest)*(ancient?.92:1.36)
   const brim=ease(min(i,n-i)/(side?5:6))
   const crack=.054*max(0,cos(4.79*b+1.68*h))**4
   const wear=.012*cut+.017*cos(3.6*b-4.8*h)-crack*(1-offset/.21)
   const face=offset+wear*(offset<0?.39:1)
   const along=a+.014*sin(b-2*h)+.008*cos(7.6*b+5.1*h)
   const rise=.614+brim*h*(.093+height+slant+.016*cut)
   return side?V(side*(1.917-face),rise,along):V(along,rise,-1.899+face)
  }
  const base=pick(stone)
  add(grid(n,14,(u,v)=>point(round(u*n),round(14*v))),
   (x,y,z)=>tint(base,.97+.16*sin(y*11+3.1*x+2.4*z+phase)),2,
   (x,y,z,i)=>.56+.32*ease((y-.643)/.266)+.103*sin(2.19*Math.floor(i/(n+1))))
  for(let i=2;i<n;i+=4){
   const p=point(i,3)
   if(side)mark(p.x,p.z,.34,.287,.55)
   else mark(p.x,p.z,.267,.315,.48)
  }
  return (u,j=11)=>point(round(u*n),j)
 }
 const rear=ridge(0),left=ridge(-1),right=ridge(1)

 // Blocks eroded out of the faces and smaller rubble washed onto sand.
 function chip(x,y,z,w,h,d,n=12,m=6,color=pick(stone)){
  const tilt=roll(-.31,.31),start=roll(0,tau)
  loop(n,m,(a,v)=>{
   const t=.021+(PI-.042)*v
   const wave=.124*sin(a*3+start+.77*cos(t))+.069*cos(6*a-start+2.11*t)
   const r=sin(t)**.68*(.934+wave)
   const lift=-Math.sign(cos(t))*abs(cos(t))**.71+tilt*r*cos(a)+.38*wave
   // Flatten the lowest part of the rock into the sediment. Keep the
   // whole buried root above the tank floor, even at an inclined edge.
   const rise=h*lift/(y-.611)
   const base=rise<-.52?-.52-.47*(1-exp((rise+.52)*2.13)):rise
   return V(x+w*r*cos(a),y+(y-.611)*base,z+d*r*sin(a))
  },color,2,(xx,yy)=>.66+.29*max(-.94,min(1,(yy-y)/h)))
  mark(x+.24*h,z,1.57*w+.02,1.57*d+.02,.68)
 }
 for(const [bank,count] of [[left,6],[right,6],[rear,10]]){
  for(let j=0;j<count;j++){
   const p=bank((j+roll(.34,.66))/count,j%3===1?6:4)
   const h=min(roll(.043,.119),(p.y-.611)*.73)
   const w=roll(.08,.16),d=roll(.072,.125)
   chip(p.x,p.y,p.z,bank===rear?w:.114,h,bank===rear?.056:d)
  }
 }
 for(let j=0;j<17;j++){
  const x=roll(-1.54,1.54),z=-roll(1.27,1.57)
  const h=roll(.026,.087)
  chip(x,bed(x,z)-.003+h*.49,z,roll(.069,.184),h,roll(.046,.156))
 }
 const fragments=[[.921,.814,.638],[.683,.563,.432],[.834,.71,.474],[.769,.722,.676]]
 for(let i=0;i<17;i++){
  const x=roll(-1.718,1.718),z=roll(-1.416,-.211)
  for(let j=0;j<5;j++){
   const X=x+roll(-.168,.168),Z=z+roll(-.14,.137),r=roll(.011,.047)
   const h=r*roll(.36,.69)
   chip(X,bed(X,Z)+h*.16,Z,r,h,r*roll(.5,.9),6,3,j===1?pick(fragments):pick(stone))
  }
  const spin=roll(0,tau),r=roll(.039,.094),color=pick(fragments)
  // Fluted fragments of bivalve valves, sometimes with a broken lip.
  const arc=roll(1.1,2.26),convex=i%4!==1
  add(grid(17,3,(u,v)=>{
   const a=spin+arc*(u-.5),fold=cos(14*PI*u)
   const split=i%3===1?.22*bell((u-.71)/.058):0
   const radius=(.044+.956*v)*r*(1-.44*(u-.5)**2+.042*fold-split)
   const X=x+radius*cos(a),Z=z+radius*sin(a)
   const lift=convex?.255*sin(PI*v):.181*v*v
   return V(X,bed(X,Z)+r*(lift+.154*v-.09+.043*v*fold),Z)
  }),color,3,(_x,_y,_z,i)=>.48+.52*Math.floor(i/18)/3)
  mark(x+cos(spin)*r*.52,z+sin(spin)*r*.52,r,r*.89,.72)
 }

 // A sea lily has a column of ossicles, a plated cup and five paired
 // rays, each bearing two rows of finer feeding branches (pinnules).
 // Stalkless feather stars cling directly to the modern reef.
 function lily(root,size,depthScale,coat){
  const start=roll(0,tau)
  const stem=ancient?.472:.075
  const armLength=ancient?.505:.779
  const sway=roll(-.082,.062),seat=root.y-.024
  const anchored=(x,y,z)=>V(root.x+size*x,seat+size*y,root.z+size*z*depthScale)
  const column=t=>anchored(t*(.061+sway*t),t*stem,.028*sin(3.96*t+start)*t)
  const center=column(1)
  function weight(_x,y){return min(1,max(0,(y-root.y)/size))}
  const stemColor=tint(coat,.78)
  loop(7,12,(a,v)=>{
   const r=(.011+.014*(1-v)**4+.016*v**8)*size*(1+.107*cos(5*a))
   const p=column(v)
   return p.add(V(r*cos(a),0,r*sin(a)))
  },stemColor,4,weight)
  loop(10,6,(a,v)=>{
   const r=size*(.017+.041*sin(v*PI)**.836)*(1+.128*sin(5*a))
   return center.clone().add(V(r*cos(a),size*(.126*v-.042),r*sin(a)))
  },tint(coat,1.22),4,weight)
  for(let j=0;j<10;j++){
   const angle=start+j*PI*.2+roll(-.058,.058)
   const azimuth=angle+.243*(j%2?-1:1)
   const span=armLength*roll(.92,1.04)
   const bow=roll(.17,.34)*(ancient?1:1.24)
   const turn=roll(-.624,.422)
   const open=roll(.38,.79)
   const angleAt=t=>azimuth+(angle-azimuth)*ease(t/.34)+turn*t*t
   const shaft=t=>{
    const a=angleAt(t)
    const spread=.028+bow*sin(t*(PI-open))+.096*t
    const lift=.051+span*t-.097*t*t+.046*t*cos(t*5+angle)
    const fan=ancient?1:1.12
    const x=fan*spread*cos(a)-.17*t*t
    const z=fan*spread*sin(a)*depthScale
    return center.clone().add(V(size*x,size*lift,size*z))
   }
   const band=tint(coat,roll(.87,1.19))
   loop(4,11,(a,t)=>{
    const p=shaft(t),spin=angleAt(t)
    const r=size*(.012-.0093*t)
    return p.add(V(r*cos(a-spin),r*sin(a)*.36,r*sin(a-spin)))
   },band,5,weight)
   for(let i=1;i<=11;i++)for(const sign of [-1,1]){
    const t=(i-.49+sign*.153)/11
    const a=angleAt(t),p=shaft(t)
    const tangent=shaft(t+.009).sub(p).normalize()
    const len=size*(.024+.052*sin(PI*t)**.76)
    const outward=V(-sin(a),.14*sin(a+start),cos(a)*depthScale).multiplyScalar(sign*len)
    const across=V(cos(a),-.55,sin(a)).cross(outward).normalize()
    const feather=tint(band,1.16+.216*cos(15*t+angle))
    add(grid(1,2,(u,v)=>{
     const q=p.clone().addScaledVector(outward,v*(1-.28*v))
     q.addScaledVector(tangent,len*v*(.33+.48*v))
     q.addScaledVector(across,(u-.5)*size*(.0139-.012*v*v))
     return q
    }),feather,6,weight)
   }
  }
 }
 const honey=[.816,.497,.192],carmine=[.761,.248,.147],blush=[.85,.545,.392]
 if(ancient){
  lily(left(.21),.528,.81,honey)
  lily(left(.39),.302,.85,blush)
  lily(left(.73),.455,.85,carmine)
  lily(right(.335),.459,.84,carmine)
  lily(right(.63),.363,.88,honey)
  lily(rear(.27),.569,.49,blush)
  lily(rear(.78),.532,.48,honey)
 }else{
  lily(left(.48),.326,1,[.67,.312,.124])
  lily(right(.27),.38,1,[.754,.361,.204])
  lily(right(.79),.263,.89,[.432,.355,.526])
  lily(rear(.334),.394,.63,[.704,.473,.247])
 }
 // Small clusters of sessile sponges on the fore-edge of the shelf.
 // Each folds back into a recessed cavity rather than an open cylinder.
 const outcrops=ancient?[[left,.54],[rear,.68]]:[[left,.26],[left,.74],[rear,.16],[rear,.72],[right,.61],[right,.40]]
 for(const [bank,along] of outcrops){
  const p=bank(along,10),c=pick([[.674,.327,.211],[.692,.435,.26],[.564,.344,.369]])
  for(let i=0;i<4;i++){
   const a=roll(0,tau),h=roll(.04,.16),size=roll(.013,.032)
   const scarp=roll(.21,.52)
   loop(9,8,(b,v)=>{
    const tip=v>.75
    const q=tip?1-(v-.75)*2.37:v/.75
    const bend=q+q*q*scarp
    const lip=1+.21*sin(b*2+a)+.141*cos(b*3+q*3)+.12*cos(a+q*8)
    const r=size*lip*(tip?.52:.811+.317*sin(PI*q)-.27*q)
    return p.clone().add(V(.039*bend*cos(a)+r*cos(b),-.043+q*(h+.043)+size*.16*cos(b)*q,
     .038*bend*sin(a)+r*sin(b)))
   },tint(c,roll(.81,1.16)),7,(_x,_y,_z,i)=>[.33,.4,.61,.78,.91,.98,1,.21,.081][Math.floor(i/10)])
  }
 }

 // A second formation beyond the inhabited ledge, higher at the two
 // ends of the case. The ribbed cast sits partly buried in its face.
 for(const side of [-1,1]){
  const peak=ancient?1.67:1.89
  add(grid(36,12,(u,v)=>{
   const x=side*(.004+2.18*u),edge=ease((u-.154)*1.57)
   const top=peak+.112*sin(9*u+phase)+.07*cos(17*u+side)+.042*cos(51*u)
   const y=.63+v*(.22+edge*(top-.85))
   const seam=.014*sin(33*x+4*v)+.016*cos(24*v+2*x)
   return V(x,y,-2.062+edge*(.058+seam)-.048*v**19)
  }),stone[side+1],2,(x,y)=>.46+.41*ease(y-.61))
 }
 if(ancient){
  loop(7,84,(a,v)=>{
   const theta=12.8*v-.84,r=.018+.196*v*v
   const shell=(.009+.06*v*v)*(.92+.098*cos(v*PI*54))
   return V(-1.48+(r+shell*cos(a))*cos(theta),1.33+(r+shell*cos(a))*sin(theta),
    -2.006+.017*v+.811*shell*sin(a))
  },[.793,.677,.469],2,.95)
 }

 const shader=material(sediment,bend,{},{
  bedWarmth:{value:ancient?1:0},bedContact:{value:texture}
 },marineGLSL+sandGLSL+declare+'uniform sampler2D bedContact; uniform float bedWarmth;',drift)
 const mesh=k.flush(null,false,shader)
 if(mesh.parent!==group)group.add(mesh)
 return mesh
}
