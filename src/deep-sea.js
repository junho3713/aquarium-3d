import {flow} from './habitat-motion.js'
import {blackSmokers} from './marine-detail.js'
import * as T from 'three'
import {kit} from './landscapes.js'
import {isopod,carapace,isopodPath,steps,medusa,jellySkin,pulse} from './deep-fauna.js'
import {deepSquidSkin,deepJet} from './giant-squid.js'
import {angler,anglerMotion,anglerSkin} from './angler.js'
import {lureShrimp,shrimpMotion,shrimpSkin} from './lure-shrimp.js'
import {LureVisit,lureView} from './lure-visit.js'
import {twilight,twilightViews} from './twilight.js'

const {PI,sin,cos,pow,min,max,hypot}=Math, turn=2*PI

// A virtual camera below the canyon lip. Its scene has its own light
// falloff, so the tunnel, surface caustics and shoals can stay asleep.
export const deepViews={
 abyss:[0,-.234,-4,1],
 angler:[-.67,.069,-3.4,2.094],
 'lure-shrimp':lureView,
 isopod:[.827,-1.421,-2.96,4.6],
 medusa:[1.06,.465,-4.02,2.32],
 vents:[2.53,-.36,-5.8,1.54],
 ...twilightViews
}

const route=['abyss','barreleye','vampire-squid','lantern-school','lanternfish','medusa','angler','lure-shrimp','isopod','vents']
export const nextDeepView=id=>route[(route.indexOf(id)+1)%route.length]

const cells=76
const bottom=(x,z)=>-2.19+.043*sin(2.32*x+.25*z)*cos(4.16*z)+.071*sin(z+.34*x)

// The smallest pieces of gravel are narrower than a grid cell. Place
// them on the triangulated surface, including its diagonal, not the wave.
function groundAt(g,x,z){
 const u=(.5+x/20)*cells,v=(.5+z/20)*cells
 const a=Math.floor(u),b=Math.floor(v),s=u-a,t=v-b
 const i=b*(cells+1)+a,p=g.attributes.position
 const corner=s>t?p.getY(i+1):p.getY(i+cells+1)
 return p.getY(i)*(1-max(s,t))+corner*Math.abs(s-t)+p.getY(i+cells+2)*min(s,t)
}

// Bake the pool of shade beneath each boulder once, including the
// elongated shadow away from the port-side lamp. One texel is 3 cm.
function shadows(){
 const size=512,pixels=new Uint8Array(size*size).fill(255)
 const texture=new T.DataTexture(pixels,size,size,T.RedFormat)
 texture.minFilter=texture.magFilter=T.LinearFilter
 texture.needsUpdate=true
 function cast(x,z,r,h){
  const l=(1.37*r+.73*h)*32,w=(1.48*r+.012)*32
  const a=(x+8+.27*h)*32-.5,b=(z+10-.19*h)*32-.5
  const radius=max(l,w)
  for(let j=max(0,Math.floor(b-radius));j<=min(size-1,b+radius);j++){
   for(let i=max(0,Math.floor(a-radius));i<=min(size-1,a+radius);i++){
    const dx=i-a,dz=j-b
    const fall=max(0,1-((.8*dx-.6*dz)/l)**2-((.6*dx+.8*dz)/w)**2)
    pixels[j*size+i]=min(pixels[j*size+i],255*(1-.86*fall**1.45))
   }
  }
 }
 return {texture,cast}
}

// Three separate fault scarps leave a notch behind the angler. The first
// two sit below the squid's orbit. Only the distant ridge rises above it.
function scarps(k){
 const {grid,add,V}=k
 const ledges=[[0,0],[.23,-.19],[.28,.04],[.36,-.07],[.39,-.31],[.46,-.13],
  [.53,-.19],[.67,.08],[.71,-.23],[.88,.04],[.94,-.13],[1,.33],[.91,.91],[.72,1.41]]
 for(let layer=0;layer<3;layer++){
  add(grid(168,ledges.length-1,(u,v)=>{
   const a=u*turn,[rise,lip]=ledges[Math.round(v*(ledges.length-1))]
   const b=a+2.26*layer+.078*rise
   const fault=.6*sin(4*b)+.28*cos(7*b-.82)+.31*sin(11*b-.57)+.17*cos(23*b)
   const crack=.167*sin(30*b+v*4)+.072*cos(63*b-v*11)
   const h=[1.67,2.23,4.24][layer]+[.98,1.26,2.18][layer]*fault
   const r=[8.62,11.44,16.29][layer]+.53*sin(3*a-.72*layer)+lip+crack-.31*fault
   return V(r*cos(a),-2.615+rise*(h+crack),r*sin(a))
  }),[.134,.179,.222],4)
 }
}

// Accretion ridges grow unevenly around the fluid outlet. Roll the rim
// into a deep throat instead of capping each chimney with a flat disc.
function chimney(k,x,z,height,width,phase,small=false){
 const {grid,add,V}=k
 const n=small?11:34,rings=small?8:28
 const mouth=[[.998,.291],[1.009,.216],[.979,.157],[.848,.12],[.8,.001]]
 function wall(a,h,r=1-.64*h){
  const seam=.122*sin(5*a+h*3+phase)+.072*sin(9*a+7*h)+.045*cos(14*a-17*h)
  const ribs=.064*sin(23*h+2*sin(3*a+phase))+.046*cos(42*h+3*a)
  const rumple=seam+ribs+.031*sin(12*a+39*h)
  const rad=width*r*(1+rumple+max(0,.46-h)*.68)
  const lean=width*sin(PI*h)
  const crown=(.092*sin(3*a+phase)+.064*cos(6*a+.31)+.046*sin(11*a))*r/.36
  return V(x+rad*cos(a)+lean*.3*sin(4*h+phase),
   -2.36+height*h+width*crown*h,z+rad*sin(a)+lean*.19*cos(2*h+phase))
 }
 add(grid(n,rings+mouth.length,(u,v)=>{
  const i=Math.round(v*(rings+mouth.length)),a=turn*u
  return i>rings?wall(a,...mouth[i-rings-1]):wall(a,i/rings)
 }),(x,y,z,i)=>{
  const ring=Math.floor(i/(n+1))
  if(ring>=rings+3)return [.033,.034,.041]
  if(ring>=rings)return [.584,.529,.398]
  return [.249,.215,.184]
 },2,(x,y,z,i)=>Math.floor(i/(n+1))>=rings+3?.17:.91)
 return wall
}

function seabed(k,cast){
 const {blob,grid,add,roll,pick,rod,V}=k
 const basalt=[[.159,.187,.208],[.224,.23,.241],[.171,.148,.144],[.31,.254,.212]]
 const bed=add(grid(cells,cells,(u,v)=>{
  const x=20*(u-.5),z=20*(v-.5)
  return V(x,bottom(x,z),z)
 }),[.364,.343,.312],3)
 scarps(k)
 for(let i=0;i<64;i++){
  const a=turn*i/64,r=roll(6.62,8.42),w=roll(.47,1.41)
  const h=roll(.47,1.74)*(.91+.31*sin(a*9)+.29*cos(a*4))
  const x=r*cos(a),z=r*sin(a)
  blob(x,-2.45,z,w,h,.74*w,pick(basalt),0,1)
  cast(x,z,w,h)
 }
 for(let i=0;i<425;i++){
  const x=roll(-7,7),z=roll(-8,3),r=.023+.413*pow(k.rnd(),5)
  const h=r*roll(.29,.84)
  blob(x,groundAt(bed,x,z)-.05*h,z,r*1.19,h,.82*r,pick(basalt),0,r>.133?1:0)
  cast(x,z,r,h)
 }
 // A cracked basalt shelf with a level centre for the walking cycle.
 blob(.76,-1.992,-3.05,1.12,.449,.658,basalt[0])
 cast(.74,-2.96,1.04,.69)
 const shelf=[[0,0],[.47,0],[.72,0],[.868,.009],[.958,-.021],[1,-.092],
  [.956,-.123],[.99,-.138],[1.02,-.228],[.982,-.246],[1.04,-.263],[1.1,-.5],[1.13,-.803]]
 add(grid(68,shelf.length-1,(u,v)=>{
  const a=turn*u,[r,h]=shelf[Math.round(v*(shelf.length-1))]
  const strata=.142*sin(3*a)+.085*sin(7*a+.3)+.059*sin(14*a+v)+.046*cos(31*a+v*3)
  const noise=Math.max(0,r-.74)*(.58*strata+.148*cos(16*a+v*11))
  return V(.74+r*cos(a)*(1+strata),-1.463+h+noise,-2.96+.628*r*sin(a)*(1+strata))
 }),(x,y,z,i)=>[6,9].includes(Math.floor(i/69))?basalt[2]:basalt[1])
 // Loose shell chips and angular talus break up the shelf edge.
 for(let i=0;i<164;i++){
  const angle=turn*k.rnd()
  const edge=1+.142*sin(3*angle)+.085*sin(7*angle+.3)+.059*sin(14*angle+.2)+.046*cos(31*angle+.6)
  const rho=roll(.68,.881)*edge
  const x=.74+rho*cos(angle),z=-2.96+.62*rho*sin(angle)
  if(hypot((x-.723)/.676,(z+2.96)/.409)<1)continue
  const w=roll(.009,.057)*(.47+.53*cos(angle*7)**2)
  blob(x,-1.463,z,w*1.42,w*.71,w,i%9?pick(basalt):[.693,.617,.509],0,0)
 }
 for(const [x,z,height,w] of vents){
  const wall=chimney(k,x,z,height,w,x)
  cast(x,z,w*1.42,height)
  for(let j=0;j<6;j++){
   const a=turn*j/6+roll(-.39,.39),r=w*roll(.52,1.26)
   const size=w*roll(.19,.43)
   chimney(k,x+r*cos(a),z+r*sin(a),height*roll(.32,.82),size,a,true)
  }
  // Brittle sulphide ledges break up the conical outline.
  for(let j=0;j<23;j++){
   const a=roll(0,turn),v=roll(.18,.89),size=w*roll(.105,.32)
   const p=wall(a,v,1-.64*v-.27*size/w)
   blob(...p,size,.57*size,.93*size,pick(basalt),2,0)
  }
 }
 for(const [x,z] of [[-1.39,-3.04],[1.91,-4.13],[.095,-4.22],[-2.66,-5.3],[3.18,-4.32]]){
  cast(x,z,.37,.81)
  for(let i=0;i<23;i++){
   const root=V(x+roll(-.32,.32),-2.32,z+roll(-.23,.23))
   const p=root.clone().add(V(roll(-.29,.29),roll(.47,1.06),roll(-.14,.14)))
   const mid=root.clone().lerp(p,.68);mid.x-=.069
   const w=roll(.013,.029)
   rod(root,mid,w,[.541,.457,.306],0,w*.94,6)
   rod(mid,p,w*.94,[.794,.724,.581],0,w*.74,6)
   // Short, red folded plumes emerge from a pale tube.
   const h=roll(.048,.132),bend=roll(-.038,.061),a=roll(0,turn)
   add(grid(12,5,(u,v)=>{
    const angle=u*turn+a
    const width=w*(.51+.83*sin(PI*.811*v)-.33*v)*(.786+.29*sin(6*angle+3*v))
    return V(p.x+bend*v+width*cos(angle),p.y+h*v*(.84+.177*sin(5*angle+a)),
     p.z+.018*sin(a)*v+.68*width*sin(angle))
   }),(x,y,z,j)=>j<13?[.426,.062,.041]:j%2?[.776,.158,.084]:[.529,.067,.041],1)
  }
 }
}
const vents=[[2.6,-5.86,2.41,.62],[1.93,-5.29,1.57,.438],[3.15,-5.1,1.85,.46],
 [-3.58,-6.31,2.03,.55],[-2.98,-6.19,1.23,.42]]
// Light returns from the suspended silt between the lens and the ridge.
// Keep the same angular falloff on rock and open water to lose the far seam.
const deepWater=`
 vec3 backscatter(vec3 direction){
  vec2 drift=vec2(.016,-.009)*t;
  vec2 q=direction.xy+direction.z*vec2(.427,.165);
  float turbidity=.71+.28*n(q*4.8+drift)+.12*n(q*14.2+drift.yx);
  float key=pow(sat(dot(direction,normalize(vec3(-.41,.37,-1.)))),6.);
  float fill=pow(sat(dot(direction,normalize(vec3(.48,.13,-1.)))),15.);
  float overhead=smoothstep(-.48,.91,direction.y);
  vec3 dark=vec3(.001,.013,.027)+vec3(.002,.036,.061)*overhead;
  float haze=pow(sat(dot(direction,normalize(vec3(.38,.65,1.)))),4.);
  float glow=pow(sat(dot(direction,normalize(vec3(-1.,.09,.37)))),7.);
  return dark+turbidity*(vec3(.003,.101,.154)*key+vec3(.006,.072,.102)*fill+
   vec3(.001,.081,.133)*haze+vec3(.002,.063,.082)*glow);
 }
`
const mineral=`
 vec2 q=vec2(L.x+.293*L.z+.436*L.y,L.z+.96*L.y-.244*L.x);
 vec2 uv=vec2(L.x-.258*L.z+.36*L.y,L.z-.266*L.x+.842*L.y);
 float m=.51*n(q*2.34)+.316*n(uv*7.44)+.174*n(q*18.3);
 vec3 stone=habitatTex(vec2(1.),uv*.761+.082*m);
 vec3 gravel=habitatTex(vec2(1.),mat2(1.81,.46,-.46,1.81)*q+.13*m);
 float sediment=smoothstep(.29,.71,m)*smoothstep(.07,.96,top);
 vec3 rock=mix(stone,gravel,sediment);
 float hue=valueOf(rock);
 float grit=n(q*125.);
 float veins=smoothstep(.55,.81,m+.27*(hue-.25));
 vec3 Nw=microNormal(P,norm,.017*hue+.019*m+.0019*grit+.012*veins);
 vec3 key=normalize(vec3(-.54,.76,.39));
 vec3 side=normalize(vec3(.79,.53,-.29));
 float beam=sat(dot(Nw,key));
 float glint=pow(sat(dot(reflect(rd,Nw),key)),19.);
 float rim=sat(dot(Nw,side));
 vec2 centre=(P.xz-vec2(.64,-3.05))*vec2(.84,1.03);
 float pool=1./(1.+1.81*dot(centre,centre));
 float right=exp(-.279*dot(P.xz-vec2(2.48,-5.54),P.xz-vec2(2.48,-5.54)));
 float left=exp(-.44*dot(P.xz-vec2(-3.35,-6.26),P.xz-vec2(-3.35,-6.26)));
 float vent=right+.73*left;
 float lit=pool+.89*vent;
 vec3 pigment=mix(B,rock,.42)*(.62+.52*m+.21*grit)*(.49+.92*hue);
 vec3 cold=vec3(.15,.318,.425)*(.25+.42*beam+.441*rim+.32*top);
 vec3 lamp=vec3(.92,1.,1.062)*lit*(.22+.89*beam);
 col=pigment*(cold+lamp);
 col+=vec3(.122,.217,.265)*glint*(.29+lit)*(.48+.56*grit);
 if(U.x<.5){
  col*=.16+.97*U.y;
  vec2 offset=P.xz-crawl(t).xz;
  float a=angleAt(t);
  vec2 leg=mat2(cos(a),sin(a),-sin(a),cos(a))*offset;
  vec2 shade=leg/vec2(.315,.174);
  vec2 penumbra=leg/vec2(.439,.237);
  float contact=.74*exp(-.89*dot(shade,shade))+.48*exp(-1.07*dot(penumbra,penumbra));
  col*=1.-min(contact,.936)*smoothstep(-1.57,-1.465,P.y);
 }else if(U.x<1.5){
  col=B*vec3(.98,.913,.853)*(.29+.64*beam+.32*lit)*(.63+.69*hue);
 }else if(U.x<2.5){
  float oxide=smoothstep(.23,.86,hue+.52*m);
  float crust=smoothstep(.61,.97,top*.29+hue*.68+m*.51);
  vec3 chimney=mix(B*.64,vec3(.413,.219,.098),oxide);
  chimney=mix(chimney,vec3(.69,.624,.478),crust);
  col=chimney*(cold+lamp)*(.46+.77*hue+.34*grit)*U.y;
  col+=vec3(.144,.192,.217)*glint*(.57+oxide);
 }else if(U.x<3.5){
  float ao=texture(bedShade,(L.xz+vec2(8.,10.))/16.).r;
  col*=ao*(.61+.41*grit+.31*sediment);
 }else{
  float stripe=sin(27.*P.y+.96*P.x+6.*m);
  col*=.47+.33*veins+.19*stripe;
 }
 // Selective absorption leaves just a cool rim on the fault beyond
 // the lamp pools. The luminous red branchiae remain local accents.
 vec3 through=exp(-vec3(.246,.139,.108)*max(0.,d-3.24));
 vec3 scatter=backscatter(rd);
 col*=vec3(1.043,1.114,1.181);
 col+=vec3(.002,.015,.024)*(.58+beam);
 col=mix(scatter,col,through);
 col+=vec3(.014,.039,.061)*rim*(.24+.63*lit)*through.b;
 col*=vec3(1.)+vec3(.91,.49,.156)*mood.y;
`

// A small optical density field for the smokers. Each puff samples it at
// a different orientation; keep the jet dense and let the edges fray.
function plumeMap(){
 const size=64,pixels=new Uint8Array(size*size*2)
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const u=(x+.5)/32-1,v=(y+.5)/32-1
  const a=sin(7*u+4*v)+cos(8*v+u*4)+.46*sin(13*u-14*v)
  const b=.21*sin(25*v+2.1*a)+.15*cos(33*u+1.3*a)+.073*sin(62*v+41*u)
  const edge=max(0,1-u*u-v*v)
  const at=2*(x+y*size)
  pixels[at]=255*min(1,edge*max(0,edge+.24*a+b))
  pixels[at+1]=255*min(1,max(0,.21+.245*a+.52*b+.38*(1-edge)))
 }
 const map=new T.DataTexture(pixels,size,size,T.RGFormat)
 map.minFilter=map.magFilter=T.LinearFilter
 map.needsUpdate=true
 return map
}

// Render distant smoke before transparent jellyfish. The previous single
// buffer let smoke from the far bed paint over a nearer translucent bell.
function smokers(scene,k,t,scale){
 const points=[],data=[]
 for(const [x,z,h,w] of vents)for(let i=0;i<34;i++){
  points.push(x,h-2.37,z)
  data.push((i+k.rnd())/34,k.rnd(),w)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
 geo.setAttribute('phase',new T.Float32BufferAttribute(data,3))
 const mat=new T.ShaderMaterial({
  uniforms:{t,scale,smoke:{value:plumeMap()}},transparent:true,depthWrite:false,
  vertexShader:`
   uniform float t,scale;
   attribute vec3 phase;
   varying vec4 roll;
   void main(){
    float width=phase.z,seed=phase.y*31.4159;
    float u=fract(phase.x+t*(.131+.051*width));
    float twist=seed+.76*u*sin(seed*3.1);
    vec3 p=position;
    float bend=sin(.99*t+1.2*p.x-4.2*u);
    p.y+=u*(1.42+2.61*width);
    p.xz+=vec2(u*(.115+.76*u+.166*bend),.22*u*bend);
    p.xz+=(.024+.36*u)*width*vec2(sin(seed+5.*u),cos(8.*seed-3.*u));
    vec4 mv=modelViewMatrix*vec4(p,1.);
    float size=width*(236.+1104.*u)*(.88+.147*sin(seed));
    float fade=1.-smoothstep(.28,1.,u);
    roll=vec4(cos(twist),sin(twist),(.61-.36*u)*fade,phase.y);
    gl_PointSize=clamp(scale*size*projectionMatrix[1][1]/max(.7,-mv.z),1.,228.);
    gl_Position=projectionMatrix*mv;
   }`,
  fragmentShader:`
   uniform sampler2D smoke;
   varying vec4 roll;
   void main(){
    vec2 p=gl_PointCoord-.5;
    vec2 tex=mat2(roll.x,roll.y,-roll.y,roll.x)*p+.5;
    vec2 fog=texture(smoke,tex).rg;
    float scatter=fog.y*(.57+.23*roll.w-.35*p.x-.36*p.y);
    gl_FragColor=vec4(vec3(.012,.031,.047)+vec3(.157,.207,.218)*scatter,roll.z*fog.x);
   }`
 })
 const cloud=new T.Points(geo,mat)
 // The plume can rise well above its invisible emission points.
 cloud.frustumCulled=false
 cloud.renderOrder=-1
 scene.add(cloud)
}

function particles(scene,k,t,scale,visit){
 const {roll}=k,points=[],data=[]
 for(let i=0;i<1420;i++){
  points.push(roll(-9,9),roll(-4,6),roll(-11,5))
  data.push(0,roll(0,1),roll(.55,2.41))
 }
 points.push(0,0,0);data.push(1,0,1)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
 geo.setAttribute('phase',new T.Float32BufferAttribute(data,3))
 const mat=new T.ShaderMaterial({
  uniforms:{t,scale,lure:{value:visit.lamp},bulb:visit.bulb},transparent:true,depthWrite:false,
  vertexShader:`
   uniform float t,scale;
   uniform vec3 lure;
   uniform vec4 bulb;
   attribute vec3 phase;
   varying vec4 hue;
   void main(){
    vec3 p=position;
    float seed=phase.y,diam=phase.z;
    if(phase.x<.5){
     p.y=mod(p.y-(.028+.087*seed)*t,10.)-4.;
     p.x+=.31*sin(t*.39+seed*48.+p.y);
     p.z+=.156*sin(.34*t+seed*29.+p.x);
     float dist=length(p-cameraPosition);
     float nearLens=1.-smoothstep(.26,1.78,dist);
     float falloff=(1.-smoothstep(5.5,11.6,dist))*smoothstep(.31,.92,dist);
     float shimmer=.88+.12*cos(1.27*t+11.*seed);
     // A long lens resolves the subject, not every drifting flake in
     // front of it. Broaden and dim foreground scatter in the macro views.
     float detail=smoothstep(5.,12.,projectionMatrix[1][1]);
     falloff*=1.-detail*(.47+.49*nearLens);
     diam*=(3.93+9.71*nearLens)*(1.-.71*detail);
     hue=vec4(.68,.84,.92,(.156+.46*seed*seed)*falloff*shimmer*(1.-.86*nearLens));
    }else{
     p=lure;diam=172.+36.*(bulb.w-.9);
     hue=vec4(.284,.869,.96,.298*bulb.w);
    }
    vec4 mv=modelViewMatrix*vec4(p,1.);
    gl_PointSize=clamp(scale*diam*projectionMatrix[1][1]/max(.7,-mv.z),1.,255.);
    gl_Position=projectionMatrix*mv;
   }`,
  fragmentShader:`
   varying vec4 hue;
   void main(){
    vec2 d=gl_PointCoord-.5;
    float r=max(0.,1.-4.*dot(d,d));
    gl_FragColor=vec4(hue.rgb,hue.a*r*r*r);
   }`
 })
 const cloud=new T.Points(geo,mat)
 cloud.renderOrder=2;scene.add(cloud)
}

export function deepSea({grid,material,t,scale,squid}){
 const scene=new T.Scene(),mesh=(g,m)=>{const o=new T.Mesh(g,m);scene.add(o);return o}
 const k=kit({grid,mesh,material},null,7281)
 const residents=[]
 const register=(o,model,length)=>{
  residents.push({o,model,length,exhibit:true})
  return o
 }
 const sky=mesh(new T.SphereGeometry(32,32,18),material('col=backscatter(rd);','',
  {side:T.BackSide,depthWrite:false},{},deepWater))
 sky.renderOrder=-2
 const {cast,texture}=shadows()
 seabed(k,cast)
 blackSmokers(k)
 k.flush(null,false,material(mineral,'',{},{bedShade:{value:texture}},
  'uniform sampler2D bedShade;\n'+isopodPath+deepWater))
 const visit=new LureVisit()
 const illumination={t:visit.time,bulb:visit.bulb}
 const lamp='uniform vec4 bulb;'
 angler(k)
 const fish=register(k.flush(null,false,material(anglerSkin,anglerMotion,{},illumination,lamp,lamp)),'angler',1.43)
 lureShrimp(k)
 const shell=material(shrimpSkin,shrimpMotion,{transparent:true,forceSinglePass:true},
  {...illumination,kick:visit.kick,lampLocal:visit.lampLocal},lamp,'uniform float kick; uniform vec3 lampLocal;')
 const shrimp=register(k.flush(null,false,shell),'lure-shrimp',.211)
 shrimp.renderOrder=1
 isopod(k)
 const bug=register(k.flush(null,false,material(carapace,steps,{},{},'',isopodPath)),'isopod',.68)
 const mantle=mesh(squid[0],material(deepSquidSkin,deepJet,{},{},'','attribute vec3 rest; attribute vec3 restNormal;'))
 register(mantle,squid,10.1)
 mantle.scale.setScalar(10.1)
 medusa(k)
 const bell=k.flush(null,false,material(jellySkin,pulse,{transparent:true,depthWrite:false,forceSinglePass:true}))
 // Build a lower resolution copy once for the small members of the
 // colony. Each jelly keeps its own pose, pick ID and draw order.
 medusa(k,true)
 const small=k.flush(null,false,bell.material)
 for(const {geometry} of [bell,small]){
  // The free ends sweep past the rest pose during contraction.
  geometry.computeBoundingSphere()
  geometry.boundingSphere.radius=Math.max(geometry.boundingSphere.radius,.81)
 }
 const bells=[[1.06,.76,-4.08,1],[-3.28,.382,-5.6,1.16],[2.91,2.03,-6.81,.67],
  [-2.13,.85,-7.11,.65],[3.2,.59,-5.73,.64],[-2.05,1.62,-5.23,.67],[.642,.112,-7.21,.48],
  [3.66,.63,.81,1.52],[-2.42,1.34,3.18,.91],[.3,.33,4.51,.78]]
 const used=new Set()
 const colony=bells.map(([,,,r],i)=>{
  const template=r<.82?small:bell
  const o=used.has(template)?mesh(template.geometry,template.material):template
  used.add(template)
  o.scale.set(r,r*(.91+.23*cos(3.8*i)),r)
  o.rotation.y=2.724*i
  return register(o,'medusa',.714*r)
 })
 smokers(scene,k,t,scale)
 particles(scene,k,t,scale,visit)
 const drift=twilight({k,material,mesh,register})
 function animate(time){
  drift(time)
  visit.animate(time,fish,shrimp)
  const cruise=.081*flow(time,5,.54)-.182-.009*cos(1.95*time)
  mantle.position.set(9.6*sin(cruise),3.16+.262*sin(.47*time),-9.6*cos(cruise))
  mantle.rotation.set(.21,-cruise,.055*sin(.34*time),'YZX')
  // Keep the planted feet and the basalt shelf on the same clock.
  const crawl=.31*time
  bug.position.set(.723+.155*sin(crawl*.64),-1.463,-2.96+.049*cos(crawl))
  bug.rotation.y=-.54+.184*sin(crawl)
  for(let i=0;i<colony.length;i++){
   const o=colony[i],[x,y,z,r]=bells[i]
   const current=flow(time,12+i,.77)
   o.position.set(x+.176*sin(.31*current+i),y+.174*sin(.389*current+i*2)+.056*sin(time*(1.52+.61/r)+15*r-.71),z+.22*cos(.31*current-i))
   o.rotation.z=.226*sin(.31*current+i*3)
   o.rotation.x=.13*cos(.267*current+i*.86)
  }
 }
 return {scene,residents,animate,visit}
}
