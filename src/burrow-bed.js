import {Mesh,Vector3,Vector4} from 'three'
import {marineGLSL} from './coastal-surface.js'
import {sculpture} from './reef-relief.js'

const {PI,sin,cos,sqrt,hypot,max,abs}=Math
const notch=(x,z)=>Math.min(1,max(0,(hypot(x/(x<0?.209:.103),z/.064)-.76)*1.71))
const bed=(x,z)=>notch(x,z)*(.0021*sin(x*126+z*79)+.0013*cos(197*z-18*x)-.0012)

// Cut an arched passage beneath a shelf of reef limestone. The
// overhang is open inside and the animals can actually shelter there.
export function burrowBed(){
 let seed=90273
 const random=()=>(seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296
 const {ring,finish,count}=sculpture()
 const rock=[.42,.403,.324]
 ring(76,31,0,[.74,.667,.518],(a,u)=>{
  const r=u<.8?.003+u*1.235:1-.65*(u-.8)
  const x=.237*r*cos(a),z=.172*r*sin(a)
  const y=bed(x,z)-.052*max(0,(r-.68)*3)**2-.48*max(0,u-.805)*4.6
  return [x,y,z,max(.43,.94+y*3)]
 },-1)
 // A flattened barrel roof. The lower half has a rounded recess,
 // tapering to a dark wall behind the shrimpgoby's tail.
 ring(72,18,1,rock,(a,u)=>{
  const side=sin(a),bottom=max(0,-cos(a))
  const z=.085*side*(1+.04*cos(7*a+8*u))
  const x=-.195+.143*u+u*u*(.005*sin(a*6)+.006*cos(11*a)-.078*z)
  const relief=.0034*sin(a*9+u*14)+.0024*cos(25*a-5*u)
  const inner=Math.sqrt(max(0,1-(z/.054)**2))
  const y=.041+.039*cos(a)+bottom*(.054*inner-.013)+relief
  return [x,y,z,.79+.16*u-.37*bottom]
 },1)
 function stone(x,y,z,r,h,w,color,tone){
  const phase=random()*6.283
  ring(13,7,1,color,(a,u)=>{
   const q=(.028+sin(PI*u))*(.94+.11*cos(3*a+phase)+.066*sin(5*a+5*u+phase))
   return [x+r*q*cos(a)+.18*r*(u-.5),y+h*(cos(u*PI)+.071*sin(3*a-u*5)*q),
    z+w*q*sin(a),tone*(1-.42*u)]
  },-1)
 }
 for(const side of [-1,1]){
  for(let j=0;j<18;j++){
   const z=side*(.065+.032*random()),h=.026+.02*random()
   stone(-.095+.047*random(),.007+.034*random(),z,.01+.023*random(),h,
    .018*random()+.008,rock,.82+.25*random())
  }
  stone(-.176,.015,side*.023,.018,.096,.077,rock,.48)
 }
 for(let j=0;j<18;j++){
  const x=-.13+.078*random(),z=(random()-.5)*.13
  stone(x,.08-.012*random(),z,.025+.016*random(),.018+.019*random(),.025,rock,.91)
 }
 for(let j=0;j<29;j++){
  const x=.33*(random()-.5),z=-.085-.037*random()
  stone(x,.008,z,.018+.03*random(),.013+.036*random(),.016+.01*random(),rock,.76+random()*.34)
 }
 const far=count()
 for(let j=0;j<77;j++){
  const x=.254*random()-.112,z=.079*(random()>.57?1:-1)+.041*(random()-.5)
  if(z>0&&x>-.039&&x<.125&&random()<.85)continue
  const r=.001+.011*random()**2
  stone(x,bed(x,z),z,r,.82*r,.79*r,rock,.98+.4*random())
 }
 // Shell hash and carbonate sand. Larger fragments collect along
 // the buried rock margins, well clear of the feeding and walking lanes.
 for(let j=0;j<581;j++){
  const x=.236*(random()-.39),z=.172*(random()-.5)
  const r=(.00044+.0028*random()**2)*(.21+.79*notch(x,z))
  const color=random()<.68?[.94,.85,.699]:random()<.56?[.47,.361,.263]:[.71,.424,.293]
  const y=bed(x,z)-.09*r
  ring(5,3,2,color,(a,u)=>{
   const f=sin(PI*u)*(.76+.52*random())+.09
   return [x+r*f*cos(a),y+r*(u-.5)*1.36,z+.66*r*f*sin(a),.55+.51*u]
  })
 }
 // Thin, rounded blades of different ages, rooted between stones.
 for(let i=0;i<82;i++){
  const x=.058*(i%4)-.039+.043*(random()-.5)
  const z=-.075-.033*random()
  const dx=.068*(random()-.11),h=.018+.076*random()**2
  const leaf=random()<.5?[.338,.492,.244]:[.172,.426,.332]
  ring(5,7,3,leaf,(a,u)=>{
   const r=.0033*(.22+.74*sin(2.78*u))
   return [x+r*cos(a)+dx*u*u,.003+u*h,z+.00058*sin(a)+.008*cos(u*4+i),.32+.71*u]
  })
 }
 // Lightweight chips slide up the major claw and settle in an apron.
 for(let i=0;i<119;i++){
  const x=.009*(random()-.46),z=.012*(random()-.54)
  const h=.0022*max(0,1-hypot(x,z)*158)
  const r=.00029+.00069*random()
  const value=4+.9*random()
  ring(5,3,value,[.793,.697,.544],(a,u)=>{
   const f=r*(.063+sin(PI*u))*(.73+.49*random())
   return [x+cos(a)*f,h+(u-.5)*r*1.67+.00028,z+sin(a)*f,.47+.61*u]
  })
 }
 const g=finish()
 g.userData.far=far
 return g
}

const plume='uniform vec4 spoil;'
const rockUniforms=marineGLSL+`
 uniform vec4 guard;
 uniform vec4 digger;
 uniform float alarm;
 float contact(vec4 actor,vec2 p){
  vec2 q=p-actor.xy;
  vec2 dir=vec2(cos(actor.z),-sin(actor.z));
  vec2 uv=vec2(dot(q,dir),dot(q,vec2(-dir.y,dir.x)))/vec2(.035,.012)*actor.w;
  return .52*exp(-.61*dot(uv,uv))+.48*exp(-2.67*dot(uv,uv));
 }
`
const shift=`
 if(uv.x>3.9){
  float phase=uv.x-4.;
  p.y+=.0009*spoil.w*sin(16.*t+13.*phase);
  p.x+=.0011*spoil.w*cos(19.*t+16.*phase);
  p.y-=.007*(1.-smoothstep(.05,.29,spoil.w));
  p+=spoil.xyz;
 }else if(uv.x>2.5){
  p.x+=.0055*uv.y*uv.y*sin(1.42*t+p.x*53.);
 }
`
const sand=`
 vec2 q=L.xz+L.y*vec2(.19,.67);
 vec3 sandGrain=texture(randomMap,q*12.).rgb;
 float mineral=ns(q*1351.).x, fine=texture(randomMap,q*6.66).y;
 float stripe=fb(q*77.+mineral*.27);
 vec3 stone=surfaceScan(vec2(0.,1.),P*18.,norm);
 float shade=1.-smoothstep(-.076,-.012,L.x);
 float reef=step(.5,U.x)*(1.-step(1.5,U.x));
 float shelf=smoothstep(.021,.064,L.y);
 float grain=.2*mineral+.21*fine+.38*sandGrain.r;
 float shell=ns(q*383.).r;
 float height=.000131*grain+.00003*shell+reef*(.0015*stone.r+.00026*shell);
 vec3 nn=microNormal(P,norm,height);
 float shadow=contact(guard,L.xz)+contact(digger,L.xz);
 if(U.x<.5){
  float ripple=.5+.5*sin(556.*L.x+141.*L.z+7.*stripe);
  col*=.46+.41*stripe+.091*ripple+.331*grain+.11*shell;
  col+=.093*smoothstep(.61,.9,mineral+.18*fine);
  col+=vec3(.11,.095,.073)*(sandGrain.g-.5);
  col*=1.-vec3(.8,.776,.73)*min(1.,shadow);
  col*=.66+.34*smoothstep(-.085,-.04,L.z);
 }else if(U.x<1.5){
  float oxide=fb(q*43.+.32*shell);
  float crust=smoothstep(.6,.74,oxide+.12*mineral);
  col=mix(col,vec3(.51,.268,.202),crust*.72);
  col=mix(col,vec3(.257,.366,.204),.71*smoothstep(.41,.64,stripe));
  col*=.37+1.05*stone+.21*grain+.21*shell;
 }else{
  col*=.77+.521*grain;
  if(U.x>3.9)col*=.794+.19*fract(U.x);
 }
 float fill=.61+.16*max(0.,nn.y);
 float ca=min(1.33,caustic(P,1.42));
 col*=fill+sat(dot(nn,sun))*(.23+.23*ca);
 col*=mix(vec3(1.),vec3(.164,.235,.264),shade*(1.-shelf));
 col*=1.-.37*alarm;
`

export function burrowSand(material,alarm){
 const guard=new Vector4(),digger=new Vector4(),spoil=new Vector4()
 const mat=material(sand,shift,{},{
  guard:{value:guard},digger:{value:digger},spoil:{value:spoil},alarm
 },rockUniforms,plume)
 const batch=new Mesh(burrowBed(),mat)
 const axis=new Vector3(1,0,0)
 function body(out,actor,scale){
  const dir=axis.set(1,0,0).applyQuaternion(actor.rotation)
  out.set(actor.position.x,actor.position.z,Math.atan2(-dir.z,dir.x),scale)
 }
 function update(life){
  if(!life){
   guard.set(0,1,0,1)
   digger.set(0,1,0,1)
   spoil.set(0,0,0,0)
   return
  }
  body(guard,life.watchman,1)
  body(digger,life.shrimp,1.53)
  spoil.set(life.sand.x,.00005,life.sand.z,life.shrimp.stroke.z)
 }
 return {batch,update}
}
