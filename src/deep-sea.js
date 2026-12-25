import * as T from 'three'
import {kit} from './landscapes.js'
import {isopod,carapace,isopodPath,steps,medusa,jellySkin,pulse,jet,squidSkin} from './deep-fauna.js'
import {angler,anglerMotion,anglerSkin,esca} from './angler.js'

const {PI,sin,cos,pow}=Math, turn=2*PI

// A virtual camera below the canyon lip. Its scene has its own light
// falloff, so the tunnel, surface caustics and shoals can stay asleep.
export const deepViews={
 abyss:[0,-.234,-4,1],
 angler:[-.67,.069,-3.4,2.094],
 isopod:[.765,-1.352,-2.96,3.08],
 medusa:[1.06,.564,-4.02,2.14],
 vents:[2.53,-.36,-5.8,1.54]
}

function seabed(k){
 const {blob,grid,add,roll,pick,rod,V}=k
 const basalt=[[.154,.218,.243],[.22,.263,.29],[.135,.158,.244]]
 add(grid(94,94,(u,v)=>{
  const x=26*(u-.5),z=24*(v-.5)
  return V(x,-2.19+.068*sin(3*x+.2*z)*cos(7*z)+.074*sin(z+.34*x),z)
 }),[.199,.226,.261])
 for(let i=0;i<144;i++){
  const a=turn*i/144,r=roll(7,12),w=roll(.5,2.1)
  const h=roll(.8,3.12)+.73*sin(a*9)+.62*cos(a*4)
  blob(r*cos(a),-2.41,r*sin(a),w,h,w*.88,pick(basalt),0,2)
 }
 for(let i=0;i<172;i++){
  const x=roll(-7,7),z=roll(-8,3),r=.025+.51*pow(k.rnd(),3)
  blob(x,-2.16,z,r*1.3,r*.68,r,pick(basalt),0,1)
 }
 // A cracked basalt shelf with a level centre for the walking cycle.
 blob(.76,-1.992,-3.05,1.12,.449,.658,basalt[0])
 const shelf=[[0,0],[.47,0],[.72,0],[.868,.009],[.958,-.021],[1,-.092],
  [.956,-.123],[.99,-.138],[1.02,-.228],[.982,-.246],[1.04,-.263],[1.1,-.5],[1.13,-.803]]
 add(grid(68,shelf.length-1,(u,v)=>{
  const a=turn*u,[r,h]=shelf[Math.round(v*(shelf.length-1))]
  const strata=.142*sin(3*a)+.085*sin(7*a+.3)+.059*sin(14*a+v)+.046*cos(31*a+v*3)
  const noise=Math.max(0,r-.74)*(.58*strata+.148*cos(16*a+v*11))
  return V(.74+r*cos(a)*(1+strata),-1.463+h+noise,-2.96+.628*r*sin(a)*(1+strata))
 }),(x,y,z,i)=>[6,9].includes(Math.floor(i/69))?basalt[2]:basalt[1])
 // Loose shell chips and angular talus break up the shelf edge.
 for(let i=0;i<111;i++){
  const angle=turn*k.rnd(),rho=roll(.72,.94)
  const x=.74+rho*cos(angle),z=-2.96+.62*rho*sin(angle)
  const w=roll(.006,.069)*(.48+.52*cos(angle*7)**2)
  blob(x,-1.469,z,w*1.68,w*.7,w,i%9?pick(basalt):[.628,.548,.46],0,0)
 }
 for(const [x,z,height,w] of vents){
  add(grid(30,24,(u,v)=>{
   const a=turn*u,r=w*(1-.62*v+.096*sin(7*a+4*v)+.084*sin(16*v+sin(a*3))+.044*cos(13*a))
   return V(x+cos(a)*r+.18*w*sin(5*v+2*x)*sin(PI*v),-2.36+height*v+.086*sin(4*a+v)*v,z+sin(a)*r)
  }),(x,y)=>y>height-2.54?[.649,.437,.201]:[.247,.253,.232],2)
  for(let j=0;j<14;j++){
   const a=turn*j/14,r=w*(.36+.065*sin(8*a+x))
   blob(x+r*cos(a),height-2.45+.08*sin(4*a+1),z+r*sin(a),w*.151,roll(.066,.163),w*.152,[.573,.364,.174],2,1)
  }
  blob(x,height-2.36,z,.32*w,.021,.32*w,[.043,.038,.035],2)
 }
 for(const [x,z] of [[-1.39,-3.04],[1.91,-4.13],[.095,-4.22],[-2.66,-5.3],[3.18,-4.32]]){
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
const mineral=`
 vec2 q=vec2(L.x+.293*L.z+.436*L.y,L.z+.96*L.y-.244*L.x);
 float m=fb(q*2.34);
 vec2 uv=vec2(L.x-.258*L.z+.36*L.y,L.z-.266*L.x+.842*L.y);
 vec3 stone=habitatTex(vec2(1.),uv*.761+.082*m);
 vec3 gravel=habitatTex(vec2(1.),mat2(1.81,.46,-.46,1.81)*q+.13*m);
 float sediment=smoothstep(.19,.82,m)*smoothstep(.07,.96,top);
 vec3 rock=mix(stone,gravel,sediment);
 float hue=valueOf(rock);
 vec3 Nw=microNormal(P,norm,.022*hue+.026*m);
 float beam=sat(dot(Nw,normalize(vec3(-.65,.82,.27))));
 vec2 centre=P.xz-vec2(.534,-2.94);
 float pool=1./(1.+2.6*dot(centre,centre));
 float vent=exp(-.41*dot(P.xz-vec2(2.37,-5.76),P.xz-vec2(2.37,-5.76)));
 float lit=pool+.5*vent;
 vec3 pigment=mix(B*vec3(1.04,.902,.71),rock,.63);
 col=pigment*(.64+.61*m)*(.28+.8*hue);
 col*=vec3(.16,.289,.366)*(.32+.56*beam+.14*top)+vec3(.826,.978,1.)*lit*(.15+.53*beam);
 if(U.x<.5){
  vec2 offset=P.xz-crawl(t).xz;
  float a=angleAt(t);
  vec2 leg=mat2(cos(a),sin(a),-sin(a),cos(a))*offset;
  vec2 shade=leg/vec2(.315,.174);
  vec2 penumbra=leg/vec2(.439,.237);
  float contact=.74*exp(-.89*dot(shade,shade))+.48*exp(-1.07*dot(penumbra,penumbra));
  col*=1.-min(contact,.936)*smoothstep(-1.57,-1.465,P.y);
 }else if(U.x<1.5){
  col=B*vec3(.81,.702,.69)*(.35+.436*beam+.27*lit)*(.54+.73*hue);
 }else {
  float oxide=smoothstep(.53,.8,hue+.41*m);
  col+=vec3(.245,.108,.05)*oxide*(.38+top)*(.62+.38*vent);
  col*=.51+1.14*hue;
 }
 col*=vec3(1.18,1.42,1.61);
 col+=vec3(.004,.024,.043)*(.59+beam);
 float absorption=1.-exp(-.364*max(0.,d-3.03));
 col=mix(col,vec3(.002,.061,.092),absorption);
 col*=vec3(1.)+vec3(.91,.49,.156)*mood.y;
`

// One point buffer for marine snow, the lure corona and all vent plumes.
function particles(scene,k,t,scale,lure){
 const {roll}=k,points=[],data=[]
 for(let i=0;i<1420;i++){
  points.push(roll(-9,9),roll(-4,6),roll(-11,5))
  data.push(0,roll(0,1),roll(.55,2.41))
 }
 for(const [x,z,h] of vents)for(let i=0;i<60;i++){
  points.push(x,h-2.28,z)
  data.push(1,roll(0,1),roll(.61,1.21))
 }
 points.push(0,0,0);data.push(2,0,1)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
 geo.setAttribute('phase',new T.Float32BufferAttribute(data,3))
 const mat=new T.ShaderMaterial({
  uniforms:{t,scale,lure:{value:lure}},transparent:true,depthWrite:false,
  vertexShader:`
   uniform float t,scale;
   uniform vec3 lure;
   attribute vec3 phase;
   varying vec4 hue;
   void main(){
    vec3 p=position;
    float seed=phase.y,diam=phase.z;
    if(phase.x<.5){
     p.y=mod(p.y-.088*t,10.)-4.;
     p.x+=.31*sin(t*.54+seed*48.+p.y);
     float nearLens=1.-smoothstep(.2,1.83,abs(p.z));
     diam*=4.4+13.*nearLens;
     hue=vec4(.58,.864,1.,(.23+.34*seed)*(1.-.87*nearLens));
    }else if(phase.x<1.5){
     float u=fract(seed+t*.176);
     p.y+=u*3.16;
     p.xz+=u*vec2(.82,.02)+(.047+.54*u)*vec2(sin(298.*seed+u*7.),cos(179.*seed+u*4.));
     diam*=65.+325.*u;
     hue=vec4(.19,.29,.34,.43*(1.-u)*(1.-u));
    }else{
     p=lure;diam=205.+16.*sin(t*2.5);
     hue=vec4(.342,.872,1.,.386);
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
 const sky=mesh(new T.SphereGeometry(32,32,18),material(`
  float a=clamp(.49+.51*rd.y,0.,1.);
  float beam=fb(rd.xz*4.6/(rd.y+1.25)+vec2(.034*t,.06*t));
  float scatter=exp(-2.7*dot(rd.xy+vec2(.19,-.25),rd.xy+vec2(.19,-.25)));
  col=vec3(.001,.022,.046)+vec3(.006,.191,.275)*a*a*(.19+.8*beam)*(.34+.66*scatter);
  col+=vec3(.001,.024,.043)*scatter;
 `,'',{side:T.BackSide,depthWrite:false}))
 sky.renderOrder=-2
 seabed(k);k.flush(null,false,material(mineral,'',{},{},isopodPath))
 angler(k)
 const fish=register(k.flush(null,false,material(anglerSkin,anglerMotion)),'angler',1.43)
 isopod(k)
 const bug=register(k.flush(null,false,material(carapace,steps,{},{},'',isopodPath)),'isopod',.68)
 const mantle=mesh(squid[0],material(squidSkin,jet,{},{},'','attribute vec3 rest;'))
 register(mantle,squid,10.1)
 mantle.scale.setScalar(10.1)
 medusa(k)
 const bell=k.flush(null,false,material(jellySkin,pulse,{transparent:true,depthWrite:false,forceSinglePass:true}))
 // Build a lower resolution copy once for the small members of the
 // colony. Each jelly keeps its own pose, pick ID and draw order.
 medusa(k,true)
 const small=k.flush(null,false,bell.material)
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
 const lure=k.V()
 particles(scene,k,t,scale,lure)
 function animate(time){
  const a=time*.31
  const cruise=.081*time-.182-.009*cos(1.95*time)
  mantle.position.set(9.6*sin(cruise),3.16+.262*sin(.47*time),-9.6*cos(cruise))
  mantle.rotation.set(.21,-cruise,.055*sin(.34*time),'YZX')
  fish.position.set(-.592+.193*sin(a),.003+.104*sin(time*.72),-3.46+.15*cos(a))
  fish.rotation.set(.046*sin(a),-.696+.32*cos(.27*time),.081+.139*cos(a),'YZX')
  lure.set(esca[0]+.027*sin(.774*time),esca[1]+.017*cos(1.29*time),esca[2]+.072*sin(1.46*time)).applyQuaternion(fish.quaternion).add(fish.position)
  bug.position.set(.723+.155*sin(a*.64),-1.463,-2.96+.049*cos(a))
  bug.rotation.y=-.54+.184*sin(a)
  for(let i=0;i<colony.length;i++){
   const o=colony[i],[x,y,z,r]=bells[i]
   o.position.set(x+.176*sin(a+i),y+.174*sin(.389*time+i*2)+.056*sin(time*(1.52+.61/r)+15*r-.71),z+.22*cos(a-i))
   o.rotation.z=.226*sin(.31*time+i*3)
   o.rotation.x=.13*cos(.267*time+i*.86)
  }
 }
 return {scene,residents,animate}
}
