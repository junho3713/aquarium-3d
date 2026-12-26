import * as T from 'three'
import {sculpt,tau} from './brook-kit.js'
const {sin,cos,PI}=Math
const sky=[
 'texture(forestSky,uv).rgb*vec3(1.08,1.08,.98)',
 `mix(vec3(.863,.969,.957),vec3(.121,.675,.948),smoothstep(.12,.92,h))
   +.63*vec3(.958,.906,.713)*pow(sat(1.-length(vec2(uv.x-.342,.593*uv.y-.164))),22.)
   +vec3(.285)*smoothstep(.513,.825,fb(vec2(q.x*5.,h*2.73)+.009*t))`,
 'vec3(.031,.123,.206)',
 `mix(vec3(.297,.422,.593),vec3(.017,.061,.194),smoothstep(.18,.88,h))
   +vec3(.618,.835,1.)*smoothstep(.962,.999,n(floor(uv*vec2(394.,191.))))*(1.-smoothstep(.19,.39,length(fract(uv*vec2(394.,191.))-.5)))`,
 'texture(cedarShade,uv).rgb*vec3(1.33,1.089,.837)'
]
const seas=['.128,.378,.301','.016,.562,.644','.014,.191,.318','.059,.342,.528','.184,.309,.213']
const bed=[[.426,.322,.197],[.913,.827,.626],[.263,.332,.329],[.521,.68,.727],[.562,.436,.283]]
const slate=[[.263,.21,.139],[.591,.542,.462],[.175,.225,.258],[.78,.889,.947],[.283,.327,.217]]
const bark=[.267,.157,.081]
function backdrop({k,material,level},i){
 const {grid,add,flush}=k
 add(grid(1,1,(u,v)=>[14.18*(u-.5),5.4*v,-8.42]),[0,0,0])
 for(const s of [-1,1])add(grid(1,1,(u,v)=>[s*7.087,5.4*v,-8.43*u]),[0,0,0])
 add(grid(1,1,(u,v)=>[14.19*(u-.5),5.39,-8.43*v]),[0,0,0])
 flush(null,false,material(`
  vec3 ray=normalize(L-vec3(0.,eastLevel,5.6));
  vec2 q=vec2(atan(ray.x,-ray.z),asin(ray.y));
  float h=clamp(q.y*${i===3?2.93:2.41},0.,1.);
  vec2 uv=clamp(vec2(.5+q.x*.44,.938-1.449*q.y),.004,.996);
  vec3 horizon=${sky[i]};
  ${i===3?`
  float arch=.312+sin(q.x*6.+.271*t)*.117+sin(q.x*16.-t*.117)*.096;
  float beam=fb(vec2(q.x*94.+.521*t,h*1.32));
  float band=exp(-6.*abs(h-arch-.062*beam))*smoothstep(.13,.43,h);
  horizon+=mix(vec3(.047,.944,.639),vec3(.443,.243,.71),smoothstep(.38,.95,h))*band*(.33+1.53*beam);
  horizon+=vec3(.139,.404,.527)*exp(-.73*abs(h-arch))*beam*.49;`:''}
  ${i===1?`
  float island=.024+.187*fb(vec2(q.x*16.7,3.5))*smoothstep(.007,.324,abs(q.x+.117));
  horizon=mix(vec3(.18,.529,.54)+.128*fb(q*47.),horizon,smoothstep(island-.009,island+.007,h));`:''}
  vec3 sea=vec3(${seas[i]});
  float layer=sat(1.+q.y*12./eastLevel);
  float streak=fb(vec2(33.*q.x+q.y*7.+t*.063,q.y*4.)+.311*fb(q*12.));
  float shaft=pow(sat(.157+streak),4.);
  vec3 blue=sea*(.31+.847*layer+.263*streak)+vec3(.394,.78,.843)*min(.92,shaft)*(.024+.294*layer);
  ${i===2?`
  blue+=vec3(.036,.214,.241)*pow(layer,4.);
  horizon=blue;`:''}
  col=mix(blue,horizon,smoothstep(eastLevel-.017,eastLevel+.011,L.y));
 `,'',{}, {eastLevel:level},'uniform float eastLevel;'+(i===0?'uniform sampler2D forestSky;':i===4?'uniform sampler2D cedarShade;':'')))
}

function palms(k){
 const {line,add,grid}=sculpt(k)
 for(const [x,y,z,s] of [[-5.45,4.17,-6.82,1],[-3.98,3.76,-7.36,1],[5.26,4.41,-6.65,-1]]){
  line([[x-.72*s,1.915,z,1.37],[x-.512*s,2.736,z+.086],[x-.223*s,y-.465,z],[x,y,z,.61]],.102,bark,3,10,5)
  for(let l=0;l<12;l++){
   const a=2.4*l,span=1.3+.69*cos(l*.91)
   const point=(u,v)=>{
    const w=sin(PI*u)**.62*(v-.5)*.531
    return [x+span*u*cos(a)-w*sin(a),y+.539*sin(u*2.71)-u*u*(.42+.365*cos(l))-.71*Math.abs(w),z+sin(a)*span*u+w*cos(a)]
   }
   for(let j=0;j<19;j++)for(const side of [-1,1]){
    add(grid(2,2,(u,v)=>point(Math.min(.999,(j+u*.81)/21+.069*v),.5+.5*side*v)),
     [.148+.057*sin(l),.357+.098*cos(l*3),.108],4)
   }
   line([0,.24,.48,.71,.94].map(u=>[...point(u,.5),1-u]),.031,[.386,.492,.167],3,5,3)
  }
 }
}
function mangroves(k){
 const {line,grid}=sculpt(k)
 for(const [x,z,size] of [[-5.5,-3.414,1.17],[-4.26,-6.25,1],[-2.2,-7.64,.7],[.391,-6.92,.93],[3.714,-6.01,1],[5.61,-3.458,1.14]]){
  const lean=.472*sin(x)
  line([[x,2.23,z],[x+lean*.4,3.2,z,.94],[x+lean,4.59,z,.73],[x+lean*1.4,5.39,z,.54]],.172*size,bark,3,11,4)
  for(let j=0;j<10;j++){
   const a=j*2.399+x,d=cos(a)*1.357*size*k.roll(.79,1.34),b=sin(a)*.97*size
   line([[x+lean*.36,2.54+j*.071,z,1],[x+.46*d,2.31+.37*cos(a),z+.61*b,.86],[x+.892*d,1.79+.264*sin(a),z+b,.62],
    [x+d,1.038,z+b*1.21,.411],[x+d*1.21,.184,z+b*1.31,.29]],.093*size,bark,3,7,3)
  }
  for(let j=0;j<6;j++){
   const dx=cos(j*2.4)*1.234
   line([[x+lean*.6,3.342,z],[x+lean+dx*.45,4.04,z-.264,.59],[x+lean+dx,4.367,z-.524,.17]],.086,bark,3,7,3)
   const crown=4.635+.37*sin(j*2.44+x)
   for(let c=0;c<13;c++){
    const X=x+lean+dx+k.roll(-.831,.831),Y=crown+k.roll(-.417,.4),Z=z-.56+k.roll(-.58,.676)
    k.blob(X,Y,Z,.48,.281,.38,[.103,.276+.123*sin(j+c),.059],4,0)
    for(let m=0;m<7;m++){
     const a=m*2.39,ox=X+.419*cos(a),oz=Z+.401*sin(a)
     k.add(grid(2,2,(u,v)=>[ox+.31*cos(a)*v-(u-.5)*.157*sin(a),Y-.128*v+.138*sin(v*PI)-.06*Math.abs(u-.5),oz+.31*sin(a)*v+(u-.5)*.157*cos(a)]),[.212,.358+.175*cos(c+m),.046],4)
    }
   }
  }
 }
 line([[-4.36,3.472,-4.63],[-3.28,3.445,-3.504,.75],[-1.64,3.143,-2.714,.39],[-.511,2.867,-2.346,.05]],.086,bark,3,8,5)
 for(let j=0;j<27;j++){
  const u=j/27
  const leaf=k.add(new T.SphereGeometry(1,7,4).scale(.194,.013,.071).rotateY(j*2.39).rotateZ(.67*sin(j))
    .translate(-3.21+2.415*u,3.456-.473*u,-3.438+1.141*u),[.316,.516+.096*cos(j),.067],4)
  leaf.computeVertexNormals()
 }
}
function garden(k){
 const {line,oval}=sculpt(k)
 for(const s of [-1,1]){
  const x=5.51*s,z=-5.773
  line([[x,1.455,z,1.44],[x-.182*s,2.56,z],[x+.132*s,3.29,z+.294,.78],[x-1.213*s,4.16,z,.28]],.207,bark,3,10,5)
  for(let j=0;j<12;j++){
   const u=j/12,X=x-s*(3.676*u-.858),Y=3.634+.872*u+.334*sin(j*3.73),Z=z+.961*cos(j)
   line([[x,2.969,z],[x*.49+X*.51,Y-.163,Z,.645],[X,Y,Z,.16]],.091,bark,3,7,4)
   for(let b=0;b<17;b++)k.blob(X+k.roll(-.64,.64),Y+k.roll(-.193,.21),Z+k.roll(-.429,.453),
    .274,.173,.313,[.991,.631+.197*k.rnd(),.744+.087*k.rnd()],5,0)
  }
  const lx=s*3.452
  k.box(lx,2.474,-5.433,.172,1.121,.161,slate[4],1)
  k.box(lx,2.955,-5.433,.571,.177,.554,slate[4],1)
  k.box(lx,3.207,-5.433,.394,.342,.395,[1,.682,.261],7)
  for(const a of [-1,1])for(const b of [-1,1])k.box(lx+a*.208,3.217,-5.433+b*.214,.057,.391,.058,bark,3)
  for(let j=0;j<5;j++)k.box(lx,3.398+j*.056,-5.433,.841-.15*j,.062,.841-.15*j,slate[4],1)
  oval(lx,3.713,-5.433,.082,.104,.082,slate[4],1)
 }
 // A shallow arched footbridge behind the pond.
 for(let i=0;i<36;i++){
  const x=(i-17.5)*.18,y=2.754-.064*x*x
  k.box(x,y,-6.358,.182,.139,1.187,[.543,.133,.051],3)
  if(i%4===1)k.box(x,y+.26,-5.827,.074,.539,.077,[.617,.127,.058],3)
 }
 for(const y of [2.981,3.272])line(Array.from({length:9},(_,i)=>{const x=.791*(i-4);return [x,y-.064*x*x,-5.82]}),.039,[.72,.15,.053],3,8,3)
 for(let j=0;j<39;j++){
  const x=(j%2?-1:1)*k.roll(2.15,6.52)
  oval(x,1.822+k.roll(.0,.016),k.roll(-4.61,-1.498),.167,.012,.173,[.234,.461,.071],4,0,11,4)
 }
}
export function bedHeight(x,z){
 const v=-z/8.41
 const relief=.029*sin(2.43*x+v*41.3)+.023*sin(5.92*x-31.2*v)
 return .253+relief*(.21+.79*T.MathUtils.smoothstep(-z,1.72,2.39))
}

export function landscape(context,i){
 const {k,level,material}=context
 const {grid,add,flush,roll}=k
 backdrop(context,i)
 const depth=level.value
 const beach=i===1,ice=i===3,deep=i===2
 const rock=slate[i]
 add(grid(92,62,(u,v)=>{
  const x=(u-.5)*14.15,z=-8.41*v
  // Recess the foot of the Arctic shelf along the narwhal's rear
  // turn. Keep the above-water ice and the walrus ledge in place.
  const channel=ice?.104*(1-T.MathUtils.smoothstep(Math.abs(x),2.75,4.66)):0
  const bank=T.MathUtils.smoothstep(v,.596+channel+.026*sin(1.93*x),.832+.036*sin(2.68*x))
  const shoal=deep?.32:beach?depth+.711+.197*sin(x+.51):depth+.064
  return [x,bedHeight(x,z)+bank*(shoal-.25+.066*sin(x*3)),z]
 }),bed[i],0)
 for(let j=0;j<175;j++){
  const x=roll(-6.99,6.99),z=roll(-7.91,-.41)
  if(Math.abs(x)<4.14&&z> -4.74)continue
  const a=roll(.059,.584),h=roll(.082,.28)
  k.blob(x,.22,z,a,h,a*.743,rock,1,1)
 }
 for(let j=0;j<25;j++){
  const x=roll(-6.914,6.914),z=roll(-7.787,-6.01)
  if(beach)continue
  if(deep){
   k.blob(x,roll(.16,.47),Math.min(z,-7.416),roll(.48,1.324),roll(.394,2.46),.521,rock,1,2)
  }else if(ice){
   add(new T.IcosahedronGeometry(1,1).scale(.891,roll(.383,1.194),.884).rotateZ(roll(-.4,.4)).translate(x,depth-.042,z),rock,6)
  }else k.blob(x,depth-.152,z,.576,roll(.246,.493),.51,rock,1,2)
 }
 if(i===0){
  mangroves(k)
  for(const [center,z] of [[2.86,-2.36],[-3.4,-2.89]]){
   for(let j=0;j<37;j++){
    const a=2.4*j,r=roll(.51,.852),h=roll(.062,.216)
    k.blob(center+1.46*r*cos(a),.318+h,z+r*sin(a),roll(.103,.378),h*1.36,.277,rock,1,1)
   }
   add(grid(29,20,(u,v)=>{
    const dx=(u-.5)*2.76,dz=(v-.5)*2.04
    const r=Math.hypot(dx/1.371,dz)+.091*sin(u*14+v*26)*T.MathUtils.smoothstep(Math.hypot(dx,dz),.62,.97)
    const h=1-T.MathUtils.smoothstep(r,.648,.998)
    return [center+dx,.215+1.567*h+.003*sin(18*u+13*v),z+dz]
   }),bed[i],0)
  }
 }
 if(beach)palms(k)
 if(ice){
  // A level haul-out shelf with a broken ice edge and soft contact shadow.
  add(grid(48,18,(u,v)=>{
   const a=2*Math.PI*u,r=v*(1.39+.035*sin(9*a)+.063*cos(7*a))
   const y=2.901+.009*cos(16*r+3*a)*v-.841*T.MathUtils.smoothstep(v,.738,1)
   return [4.03+1.17*r*cos(a),y,-4.78+.959*r*sin(a)]
  }),slate[3],6,(x,y,z)=>{
   const u=x-4.03,v=z+4.78
   const d=Math.hypot((.616*u-.788*v)/1.084,(.788*u+.616*v)/.494)
   return .37+.63*T.MathUtils.smoothstep(d,.33,1.12)
  })
  for(let j=0;j<15;j++){
   // The adult beluga's fluke sweeps outboard on the left-hand bend.
   const x=(j%2?-1:1)*roll(j%2?5.376:5.923,6.674)
   add(new T.IcosahedronGeometry(1,0).scale(1.159,1.063,.946).translate(x,2.623,roll(-6.146,-2.471)),rock,6)
  }
 }
 if(deep||beach){
  for(let j=0;j<31;j++){
   const x=(j%2?-1:1)*roll(deep?6.137:4.29,6.79),z=roll(-5.734,-2.54),h=roll(.211,deep?2.314:1.124)
   k.blob(x,.36,z,.639,h,.631,rock,1,2)
   if(beach)k.colony(x,.39+h*.83,z,roll(.37,.716),j%5===0)
  }
 }
 if(beach){
  for(const s of [-1,1])for(let j=0;j<14;j++){
   const x=s*roll(3.864,6.61),z=roll(-2.34,-.69),h=roll(.136,.514)
   k.blob(x,.24,z,.517,h,.358,rock,1,1)
   k.colony(x,.226+h*.772,z,roll(.318,.783),j%3===1)
  }
 }
 if(i===4)garden(k)
 if(i===4||i===0){
  const {line}=sculpt(k)
  for(let j=0;j<99;j++){
   const x=(j%2?-1:1)*roll(i===4?5.09:3.977,6.67),z=roll(-4.89,-.49)
   const height=roll(.18,.83)
   for(let blade=0;blade<5;blade++){
    const h=height*roll(.56,1.37),lean=roll(-.34,.34),w=roll(.018,.037)
    line([[x,.19,z,.72],[x-lean*.19,.26+h*.25,z+.03],
     [x+lean*.35,.29+h*.69,z-.066,.77],[x+lean,.25+h,z+.128,.042]],w,[.201,roll(.29,.61),.094],4,4,1)
   }
  }
 }
 flush(null,false,material(`
  if(abs(L.x)>7.085||L.z< -8.414)discard;
  float noiseA=fb(L.xy*4.7+L.z*vec2(2.3,4.5));
  float speck=n(136.*L.xz+L.y*vec2(122.,42.));
  float grain=fb(L.xz*47.+L.y*12.);
  float lit=sat(dot(norm,normalize(vec3(-.483,.81,.316))));
  float sub=1.-smoothstep(eastLevel-.05,eastLevel+.012,L.y);
  float patina=fb(L.xz*1.721+L.y*1.179);
  float type=floor(U.x+.1);
  col=B*(.586+.322*top+.17*lit+.19*noiseA);
  ${context.shadows.length?`
   // Centimetre-scale fragments and pinholes on the actual bed. Fade
   // them before they become pixels in the wide view through the glass.
   vec2 bed=L.xz+vec2(.47,.86)*L.y;
   float nearBed=1.-smoothstep(.0011,.007,length(fwidth(bed)));
  `:''}
  if(type==0.){
   float ripples=sin(28.*L.z+7.*patina+L.x*4.);
   col*=.755+.28*grain+.187*speck+.07*ripples;
   ${context.shadows.length?`
    if(nearBed>.001){
     vec2 q=mat2(.764,.645,-.645,.764)*bed*61.;
     vec2 coord=floor(q);
     vec4 seed=ns(coord);
     vec2 r=(fract(q)-.224-.552*seed.xy)*vec2(1.,1.+.979*seed.z);
     float size=.043+.153*seed.w;
     float edge=length(r)/size;
     float stones=smoothstep(.538,.841,seed.x+.31*patina);
     float pebble=stones*(1.-smoothstep(.59,1.25,edge));
     float pores=n(q*3.91)*.71+n(q*8.27)*.29;
     float clay=fb(q*.56);
     float delta=pores*.412+clay*.569-.49;
     float glint=.261*smoothstep(.71,.868,pores)*smoothstep(.49,.719,clay);
     vec3 grit=mix(vec3(.249,.179,.112),vec3(.836,.784,.636),seed.y);
     vec3 soil=col*(1.+delta)+glint;
     soil*=1.-.43*stones*(1.-smoothstep(.83,1.63,length(r+vec2(.063,-.037))/size));
     soil=mix(soil,grit*(.86+.34*r.x/size),.76*pebble);
     col=mix(col,soil,nearBed);
    }
    for(int j=0;j<${context.shadows.length};j++){
     vec4 footprint=bedShadows[j];
     vec2 offset=(L.xz-footprint.xy)/footprint.z;
     col*=1.-.56*footprint.w*(1.-smoothstep(.0,1.,dot(offset,offset)));
    }
   `:''}
  }else if(type==1.){
   col*=.413+.486*noiseA+.347*grain+.207*speck;
   col=mix(col,vec3(.176,.297,.114)*(.83+.46*speck),smoothstep(.574,.814,patina)*.58*top);
  }else if(type==2.)col*=1.44*(.69+.38*U.y+.144*speck);
  else if(type==3.)col*=.461+.617*fb(vec2(28.*(L.x-L.z),L.y*2.7))+.324*speck;
  else if(type==4.)col*=.44+.824*noiseA+.263*speck;
  else if(type==5.)col*=.71+.341*grain+.251*speck;
  else if(type==6.){
   col=mix(vec3(.046,.304,.486),B,sat(top*.794+.353*noiseA+.153*speck));
   col+=vec3(.103,.184,.217)*smoothstep(.61,.724,grain);
   col*=U.y;
  }else if(type==7.)col=B*1.28;
  float raysA=caustic(P,1.829);
  col*=mix(1.,.759+.53*raysA,sub);
  col*=.73+.27*smoothstep(.13,.434,L.y);
  col=mix(col,col*vec3(.748,.968,1.033),sub);
  col=mix(col,vec3(${seas[i]}),sub*(type==2.?.091:.049+.357*smoothstep(2.,9.7,d)));
 `,'',{}, {eastLevel:level,bedShadows:{value:context.shadows}},'uniform float eastLevel;'+
  (context.shadows.length?'uniform vec4 bedShadows['+context.shadows.length+'];':'')))
}
