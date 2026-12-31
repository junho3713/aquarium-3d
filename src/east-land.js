import {iceField,chalkReef,iceShade,iceDrift,polarSky,reefShade} from './east-shelf.js'
import {berth,floeShade} from './walrus-rest.js'
import {sandbar,coralBeach,mangroves,mudflat,islandSky,beachShade,coastalSurface,tidalShade,breeze} from './intertidal.js'
import {garden,gardenBed,gardenSurface,cherrySurface,gardenCurrent,shoreProfile} from './pond-garden.js'
import {silverSchool} from './cretaceous-shoal.js'
import {isletShoal} from './islet-shoal.js'
import {isletCoral,isletCoralShade,shoreShadow,sandStars,shellBed} from './islet-coral.js'
import {trimBuriedStones} from './pond-culling.js'
import {passingShade} from './hermit-shelter.js'
import * as T from 'three'
import {tau} from './brook-kit.js'
const {sin,cos}=Math
const sky=[
 'texture(forestSky,uv).rgb*vec3(1.08,1.08,.98)',
 `mix(vec3(.863,.969,.957),vec3(.121,.675,.948),smoothstep(.12,.92,h))
   +.63*vec3(.958,.906,.713)*pow(sat(1.-length(vec2(uv.x-.342,.593*uv.y-.164))),22.)
   +vec3(.285)*smoothstep(.513,.825,fb(vec2(q.x*5.,h*2.73)+.009*t))`,
 'vec3(.031,.123,.206)',
 `mix(vec3(.297,.422,.593),vec3(.017,.061,.194),smoothstep(.18,.88,h))
   +vec3(.443,.586,.677)*smoothstep(.962,.999,n(floor(uv*vec2(394.,191.))))*(1.-smoothstep(.04,.21,length(fract(uv*vec2(394.,191.))-.5)))`,
 'mix(texture(cedarShade,uv).rgb*vec3(.922,.923,.948),vec3(.328,.522,.527),.223+.26*h)'
]
const seas=['.128,.378,.301','.016,.562,.644','.014,.191,.318','.059,.342,.528','.184,.309,.213']
const bed=[[.426,.322,.197],[.913,.827,.626],[.263,.332,.329],[.521,.68,.727],[.562,.436,.283]]
const slate=[[.263,.21,.139],[.591,.542,.462],[.175,.225,.258],[.78,.889,.947],[.283,.327,.217]]
// A stepped cliff profile leaves the central channel open. All ledges
// share the terrain mesh and stay outside the animals' turning radii.
function escarpment(k,x,y,z,rx,rz,height){
 const phase=x*3.617+z
 const ledges=7
 const peak=.25
 k.add(k.grid(20,17,(u,v)=>{
  const a=tau*u,s=sin(a),c=cos(a)
  const f=v*ledges+.127*c+.092*s
  const shelf=(Math.floor(f)+T.MathUtils.smoothstep(f%1,.61,.89))/ledges
  const split=.06*cos(7*a+phase)+.083*sin(5*a+phase)+.04*cos(11*a+.8*v)
  const lip=.816+.061*cos(3*a+phase)+.032*sin(8*a)
  const base=1.04-.53*shelf+.05*cos(11*v+phase)
  const r=(base+split)*(1-T.MathUtils.smoothstep(v,lip,1))
  const h=Math.min(v*1.08,.935)+peak*(.23*c-.32*s+.15*sin(a*4+phase)+.26*sin(2*a))*v*r
  return [x+rx*(c*r+.12*v*sin(phase)),y+height*h,z+s*r*rz]
 }),slate[2],8)
}
function backdrop({k,material,level},i,{span,height,depth}){
 const width=span-.42,h=height-.03,far=depth-.13
 const {grid,add,flush}=k
 add(grid(1,1,(u,v)=>[width*(u-.5),h*v,-far]),[0,0,0])
 for(const s of [-1,1])add(grid(1,1,(u,v)=>[s*(width/2-.003),h*v,-(far+.01)*u]),[0,0,0])
 add(grid(1,1,(u,v)=>[(width+.01)*(u-.5),h-.01,-(far+.01)*v]),[0,0,0])
 flush(null,false,material(`
  vec3 ray=normalize(L-vec3(0.,eastLevel,5.6));
  ${i===2?`
  // Extend the viewing ray into open water. Sampling at the actual
  // back, side and roof planes folds every shaft over their seams.
  if(!isOrthographic){
   vec3 eye=L-throughWater;
   ray=normalize(eye+20.*normalize(throughWater)-vec3(0.,eastLevel,5.6));
  }`:''}
  vec2 q=vec2(atan(ray.x,-ray.z),asin(ray.y));
  float h=clamp(q.y*${i===3?2.93:2.41},0.,1.);
  vec2 uv=clamp(vec2(.5+q.x*.44,.938-1.449*q.y),.004,.996);
  vec3 horizon=${sky[i]};
  ${i===3?`
  float arch=.48+sin(q.x*5.+.107*t)*.146+sin(q.x*13.-t*.054)*.066;
  float beam=fb(vec2(q.x*94.+.521*t,h*1.32));
  float band=exp(-6.*abs(h-arch-.062*beam))*smoothstep(.13,.43,h);
  horizon+=mix(vec3(.087,.754,.493),vec3(.443,.243,.71),smoothstep(.38,.95,h))*band*(.18+.85*beam);
  horizon+=vec3(.139,.404,.527)*exp(-.73*abs(h-arch))*beam*.23;
  horizon+=mood.y*band*beam*vec3(.204,.989,.636);`:''}
  ${i===1?islandSky:i===3?polarSky:''}
  vec3 sea=vec3(${seas[i]});
  float layer=sat(1.+q.y*12./eastLevel);
  float streak=fb(vec2(33.*q.x+q.y*7.+t*.063,q.y*4.)+.311*fb(q*12.));
  float shaft=pow(sat(.157+streak),4.);
  vec3 blue=sea*(.31+.847*layer+.263*streak)+vec3(.394,.78,.843)*min(.92,shaft)*(.024+.294*layer);
  ${i===2?`
  float fan=q.x+.386*q.y-.183*q.x*q.y;
  float shafts=fb(vec2(18.*fan+.072*t,2.9*q.y+.24*streak));
  float wash=fb(vec2(4.73*fan-.032*t,2.2*q.y+.43*shafts));
  float day=smoothstep(-.623,.163,q.y+.071*wash);
  blue=mix(vec3(.014,.063,.123),vec3(.053,.396,.492),day*day);
  blue+=vec3(.321,.584,.601)*day*(.46*shafts*shafts+.32*shaft)*(.31+.94*wash);
  blue+=vec3(.079,.192,.184)*pow(day,6.);
  blue*=.76+.24*smoothstep(-.29,.24,ray.x);
  // Two receding shelves behind the closer, solid limestone arch.
  float shelf=fb(vec2(11.32*q.x,1.37));
  float cleft=fb(vec2(43.*q.x,3.76*shelf));
  float crest=-.324+.181*shelf+.103*cleft+.038*sin(5.1*q.x+.41);
  float bank=1.-smoothstep(crest-.051,crest+.024,q.y);
  blue=mix(blue,vec3(.026,.159,.237)*(.81+.453*wash),.354*bank);
  float ridge=-.347+.228*shelf+.064*cleft+.029*sin(9.*q.x+3.1);
  blue=mix(blue,vec3(.016,.096,.152)*(.83+.49*streak),.392*(1.-smoothstep(ridge-.033,ridge+.011,q.y)));
  float channel=q.x+.26+.17*q.y;
  blue+=vec3(.019,.094,.122)*exp(-57.*channel*channel)*(.82+.73*mood.y);
  horizon=blue;`:''}
  ${i===1?`
  // Two soft ridges carry the light shafts below the gap in the beach.
  float reef=.412+.113*sin(q.x*35.)+.04*sin(q.x*77.)+.126*streak;
  reef+=.039*fb(vec2(q.x*141.,.137*L.y));
  float ridgeFar=1.-smoothstep(reef,reef+.053,layer);
  float ridgeNear=1.-smoothstep(.49*reef,.49*reef+.046,layer+.085*sin(q.x*26.));
  blue=mix(blue,vec3(.059,.483,.566)+.075*streak,.51*ridgeFar);
  blue=mix(blue,vec3(.046,.311,.385)+.14*streak,.48*ridgeNear);
  blue+=vec3(.037,.098,.112)*shaft*smoothstep(.21,.71,layer);`:''}
  col=mix(blue,horizon,smoothstep(eastLevel-.017,eastLevel+.011,L.y));
 `,i===2?'throughWater=((modelMatrix*vec4(p,1.)).xyz-cameraPosition)*mat3(modelMatrix);':'',{}, {eastLevel:level},
  'uniform float eastLevel;'+(i===0?'uniform sampler2D forestSky;':i===4?'uniform sampler2D cedarShade;':i===3?'uniform sampler2D fjordSky;':i===2?'varying vec3 throughWater;':''),
  i===2?'varying vec3 throughWater;':''))
}

export function bedHeight(x,z){
 const v=-z/8.41
 const relief=.029*sin(2.43*x+v*41.3)+.023*sin(5.92*x-31.2*v)
 return .253+relief*(.21+.79*T.MathUtils.smoothstep(-z,1.72,2.39))
}

export function landscape(context,i,area){
 const {k,level,material}=context
 const {grid,add,flush,roll}=k
 backdrop(context,i,area)
 const edge=area.span/2-.22,back=area.depth-.14
 // The wall cavity is wider than the actual seabed. Frame the sand
 // from above, keeping the full cavity for walkway visibility tests.
 context.deckBounds=[new T.Vector3(-edge+.012,0,-back+.012),new T.Vector3(edge-.012,area.height,-.012)]
 const depth=level.value
 const beach=i===1,ice=i===3,deep=i===2
 const rock=slate[i]
 const columns=92,terrain=add(grid(columns,62,(u,v)=>{
  const x=(u-.5)*2*edge,z=-back*v
  if(beach)return [x,sandbar(x,z,bedHeight(x,z)),z]
  if(i===4)return [x,gardenBed(x,z,bedHeight(x,z)),z]
  // Open water extends under the pack. A low moraine leaves enough
  // clearance for the narwhal even where its tusk describes a wide arc.
  if(ice){
   const ridge=T.MathUtils.smoothstep(-z,5.98+.16*cos(x*2),7.93)
   const toe=.146+.091*sin(2.31*x+z)+.062*cos(4.61*x-2.23*z)
   return [x,bedHeight(x,z)+ridge*toe,z]
  }
  const bank=T.MathUtils.smoothstep(v,.596+.026*sin(1.93*x),.832+.036*sin(2.68*x))
  const beachHeight=deep?.32:depth+.064
  return [x,bedHeight(x,z)+bank*(beachHeight-.25+.066*sin(x*3)),z]
 }),bed[i],0)
 const shade=beach&&shoreShadow(terrain,columns)
 for(let j=0;j<175;j++){
  const x=roll(-edge+.09,edge-.09),z=roll(-back+.5,-.41)
  if((Math.abs(x)<4.14&&z> -4.74)||((i===4||beach)&&z< -4.79))continue
  const a=roll(.059,.584),h=roll(.082,.28)
  k.blob(x,.22,z,a,ice&&z> -5.43?h*.58:h,a*.743,rock,1,deep&&a<.34?0:1)
  if(beach)shade(x,z,a,a*.743)
 }
 if(deep){
  chalkReef(k)
  for(let j=0;j<17;j++){
   const x=(j-8)*1.54,flank=Math.abs(x)/edge
   // Keep the eroded arch clear down to the bed, including the wide
   // feet of the neighbouring columns on either side of its span.
   if(x> -8&&x< -2.93)continue
   escarpment(k,x,.04,-13.98,roll(1.02,1.72),.786,roll(.73,1.46)+flank**2*roll(1.27,2.24))
  }
  for(const s of [-1,1])for(let j=0;j<9;j++){
   escarpment(k,s*roll(11.82,12.29),.06,-1.61-j*1.4,.94,roll(1.1,1.79),roll(.71,4.74))
  }
 }
 if(i===0){
  for(let j=0;j<23;j++){
   const x=roll(-6.914,6.914),z=roll(-7.787,-6.01)
   k.blob(x,depth-.152,z,.576,roll(.246,.493),.51,rock,1,2)
  }
  mangroves(k)
  for(const [center,z] of [[2.86,-2.36],[-3.4,-2.89]]){
   for(let j=0;j<37;j++){
    const a=2.4*j,r=roll(.51,.852),h=roll(.062,.216)
    k.blob(center+1.46*r*cos(a),.318+h,z+r*sin(a),roll(.103,.378),h*1.36,.277,rock,1,1)
   }
   add(grid(29,20,(u,v)=>{
    const dx=(u-.5)*2.76,dz=(v-.5)*2.04
    return [center+dx,mudflat(dx,dz),z+dz]
   }),bed[i],0)
  }
 }
 const shelves=beach&&coralBeach(k)
 if(ice){
  // A level haul-out shelf with a broken ice edge and soft contact shadow.
  add(grid(48,26,(u,v)=>{
   const a=2*Math.PI*u,s=v*1.52
   const r=Math.min(1,s)*(1.39+.035*sin(9*a)+.063*cos(7*a))*(1-T.MathUtils.smoothstep(s,.945,1.52))
   const rim=T.MathUtils.smoothstep(s,.81,1.294)
   const y=berth.y-.137*berth.size+rim*(.021*cos(16*r+3*a)*r-.886-.093*sin(4*a)*r)
   return [berth.x+1.19*r*cos(a),y,berth.z+1.149*r*sin(a)]
  }),slate[3],6,(x,y,z)=>{
   const u=x-berth.x,v=z-berth.z
   const d=Math.hypot((.616*u-.788*v)/1.084,(.788*u+.616*v)/.494)
   return 1-.63*T.MathUtils.smoothstep(y,2.71,2.89)*(1-T.MathUtils.smoothstep(d,.33,1.12))
  })
  iceField(k)
 }
 if(beach){
  isletCoral(k,shelves,shade)
  const flats=shoreProfile(terrain,columns)
  context.sandHeight=flats.height
  sandStars(k,flats)
  shellBed(k,flats)
 }
 if(i===4)context.pondHeight=garden(k,terrain,columns)
 const land=flush(null,false,material(`
  if(abs(L.x)>${edge+.005}||L.z< -${back+.004})discard;
  float type=floor(U.x+.1);
  float speck=n(136.*L.xz+L.y*vec2(122.,42.));
  float lit=sat(dot(norm,normalize(vec3(-.483,.81,.316))));
  ${i===4?cherrySurface:''}{
  float noiseA=fb(L.xy*4.7+L.z*vec2(2.3,4.5));
  float grain=${i!==2?'n':'fb'}(L.xz*47.+L.y*${i===4?'12.':'vec2(12.,-21.)'});
  float sub=1.-smoothstep(eastLevel-.05,eastLevel+.012,L.y);
  float patina=${i===4||ice?'n':'fb'}(L.xz*1.721+L.y*${i===4?'1.179':'vec2(.917,-1.179)'});
  col=B*(.586+.322*top+.17*lit+.19*noiseA);
  ${context.shadows.length?`
   // Centimetre-scale fragments and pinholes on the actual bed. Fade
   // them before they become pixels in the wide view through the glass.
   vec2 bed=L.xz+${i===4?'vec2(.47,.86)':'vec2(.47,-.693)'}*L.y;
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
     vec4 mineral=ns(q*3.91);
     float pores=mineral.r*.71+n(q*8.27)*.29;
     float clay=fb(q*.56);
     float delta=pores*.412+clay*.569-.49;
     float glint=.261*smoothstep(.71,.868,pores)*smoothstep(.49,.719,clay);
     vec3 grit=mix(vec3(.249,.179,.112),vec3(.836,.784,.636),seed.y);
     vec3 soil=col*(1.+delta)+glint;
     soil*=1.-.43*stones*(1.-smoothstep(.83,1.63,length(r+vec2(.063,-.037))/size));
     soil=mix(soil,grit*(.86+.34*r.x/size),.76*pebble);
     ${beach?`
     // Resolve the finer carbonate grit only on the close sand flats.
     float fine=1.-smoothstep(.00037,.00138,length(fwidth(bed)));
     if(fine>0.&&L.y<.56){
      vec2 fleck=ns(bed*831.).rg;
      float mica=smoothstep(.81,.976,fleck.y)*smoothstep(.54,.81,fleck.x);
      soil*=1.+fine*(.299*(fleck.x-.5)+.132*(fleck.y-.5));
      soil+=vec3(.251,.223,.16)*mica*fine;
     }`:''}
     ${i===0?`
     // Reuse the fine sand sample to darken wet silt and catch a few
     // glints from grains without adding a texture lookup on the bank.
     if(L.y>1.49){
      float puddle=smoothstep(.51,.713,.52*noiseA+.31*grain+.17*speck);
      float chips=smoothstep(.711,.849,mineral.g*.72+mineral.b*.28);
      soil*=.816+.324*mineral.b-.288*puddle;
      soil+=vec3(.059,.081,.091)*puddle*smoothstep(.34,.79,speck);
      soil+=vec3(.172,.149,.116)*chips*(.39+.74*grain);
     }`:''}
     col=mix(col,soil,nearBed);
    }
    for(int j=0;j<${context.shadows.length};j++){
     vec4 footprint=bedShadows[j];
     vec2 offset=(L.xz-footprint.xy)/footprint.z;
     ${context.axes?`
     float r2=dot(offset,offset);
     if(r2<1.86){
      vec4 axis=bedAxes[j];
      vec2 local=mat2(axis.x,axis.y,-axis.y,axis.x)*offset;
      if(axis.z<0.){
       vec2 belly=local*vec2(.69,1.82);
       vec2 foot=vec2(local.x-.427,abs(local.y)-.559);
       float height=axis.w;
       float shade=.49*(1.-smoothstep(.0,1.+.69*height,dot(belly,belly)));
       shade+=.51*(1.-smoothstep(.0,.091,dot(foot,foot)))*(1.-smoothstep(.0,.17,height));
       col*=1.-shade*(1.-.69*height);
      }else{
       // Project the nearest walking toe into local body lengths. Work
       // only inside the animal footprint instead of scanning every leg.
       local*=.513;
       ${beach?`
       float retreat=1.-footprint.w;
       vec2 opening=local*(1.-.35*retreat)-vec2(.10*retreat+.049,-.032);
       vec2 lip=vec2(.84*opening.x+.53*opening.y,-.53*opening.x+.84*opening.y);
       lip*=vec2(1.55,.84);
       col*=1.-.69*nearBed*(1.-smoothstep(.0,.013,dot(lip,lip)));
       `:''}
       float leg=clamp(floor((${beach?'.279':'.238'}-local.x)/${beach?'.453':'.196'}+.5),0.,${beach?'1.':'3.'});
       float pair=sign(local.y)*(1.-2.*mod(leg,2.));
       float lift=max(0.,pair*(axis.z-1.));
       local.x-=pair*axis.w;
       float toe=(${beach?'.391':'.463'}-.014*abs(leg-1.5))*1.113;
       vec2 delta=vec2(local.x-${beach?'.279':'.238'}+leg*${beach?'.453':'.196'},abs(local.y)-toe+.043*lift);
       float fade=1.-smoothstep(.024,.732,lift);
       float foot=1.-smoothstep(.0,.0019+.003*lift,dot(delta,delta));
       ${beach?'fade*=footprint.w;':''}
       col*=1.-.55*${beach?'':'footprint.w*'}(1.-smoothstep(.0,1.27,r2));
       col*=1.-.56*foot*fade*nearBed;
      }
     }`:context.contacts?`
     float range2=dot(offset,offset);
     if(range2<1.56){
      col*=1.-.59*footprint.w*(1.-smoothstep(.0,1.,range2));
      for(int k=0;k<4;k++){
       vec4 pad=webContacts[4*j+k];
       vec2 delta=(L.xz-pad.xy)/pad.z;
       col*=1.-.457*pad.w*(1.-smoothstep(.0,1.,dot(delta,delta)));
      }
     }`:'col*=1.-.56*footprint.w*(1.-smoothstep(.0,1.,dot(offset,offset)));'}
    }
   `:''}
  }else if(type==1.){
   col*=.413+.486*noiseA+.347*grain+.207*speck;
   col=mix(col,vec3(.176,.297,.114)*(.83+.46*speck),smoothstep(.574,.814,patina)*.58*top);
  }else if(type==2.){
   ${beach?isletCoralShade:'col*=1.44*(.69+.38*U.y+.144*speck);'}
  }
  else if(type==3.)col*=.461+.617*fb(vec2(28.*(L.x-L.z),L.y*2.7))+.324*speck;
  else if(type==4.)col*=.44+.824*noiseA+.263*speck;
  else if(type==5.)col*=.71+.341*grain+.251*speck;
  else if(type==6.){
   col=mix(vec3(.046,.304,.486),B,sat(top*.794+.353*noiseA+.153*speck));
   col+=vec3(.103,.184,.217)*smoothstep(.61,.724,grain);
   float frost=smoothstep(-.12,.26,L.y-eastLevel+.128*(patina-.5));
   float seam=sin(L.y*38.+L.x*2.46+2.7*noiseA+L.z*3.71);
   col=mix(col,vec3(.779,.91,.96)*(.647+.364*top+.192*patina),frost*.69);
   col*=U.y*(1.-.092*pow(sat(seam),5.));
   ${ice?`if(L.y>eastLevel){${floeShade}}`:''}
  }else if(type==7.)col=B*1.28;
  ${beach?`else if(type==16.){
   col=B*(.397+.416*lit+.21*top+.13*noiseA+.097*speck);
   col*=.95+.052*sin(92.*U.y+noiseA*4.);
  }`:''}
  else if(type==8.){
   float fault=L.y+.149*L.x+.138*L.z+.11*noiseA;
   float band=sin(18.*fault+1.4*sin(fault*5.1));
   col*=.45+.45*noiseA+.48*grain+.13*band;
   col+=vec3(.167,.209,.171)*smoothstep(.44,.936,top)*(.324+patina);
   col=mix(col,vec3(.04,.23,.334),smoothstep(7.,15.,-L.z)*.49);
  }
  ${i<3?`
  if(type==0.||type==1.||type==3.||type==8.){
   // Sample the existing limestone / sediment scan in axes that
   // still have area on the near-vertical banks and root surfaces.
   vec2 ground=L.xz+vec2(.217,-.613)*L.y;
   vec2 wood=vec2(L.x+.797*L.z,L.y);
   vec2 uv=type==3.?wood*vec2(1.43,.379):ground*.551;
   vec3 sediment=habitatTex(vec2(1.),uv+.042*patina);
   float rockTone=valueOf(sediment);
   ${beach?'col*=(type==0.? .911+.198*rockTone : .681+.739*rockTone);':'col*=.681+.739*rockTone;'}
   if(type==1.||type==8.)col=mix(col,sediment*(.416+.512*lit),.231);
  }`:''}
  ${i<2?coastalSurface:''}
  ${i===0?tidalShade:beach?beachShade:deep?reefShade:ice?iceShade:gardenSurface}
  ${context.shelter?'if((type==0.||type==16.)&&L.y<.56&&L.z> -5.8){'+passingShade+'}':''}
  float raysA=caustic(P,1.829);
  col*=mix(1.,.759+.53*raysA,sub);
  col*=.73+.27*smoothstep(.13,.434,L.y);
  col=mix(col,col*vec3(.748,.968,1.033),sub);
  col=mix(col,vec3(${seas[i]}),sub*(type==2.?.091:.049+${beach?'.236':'.357'}*smoothstep(2.,9.7,d)));
  ${i<4?`col+=mood.y*vec3(.061,.119,.149)*(.23+.57*lit+.43*top)*(.63+.64*noiseA);`:''}
  }
 `,ice?iceDrift:i<2?breeze:i===4?gardenCurrent:'',{}, {eastLevel:level,bedShadows:{value:context.shadows},
  ...(context.axes?{bedAxes:{value:context.axes}}:{}),
  ...(context.contacts?{webContacts:{value:context.contacts}}:{}),
  ...(ice?{ivoryTips:{value:context.haul.tips}}:{}),
  ...(context.shelter?{pupShadows:{value:context.shelter.shadows}}:{}),
  ...(beach?{rayShadows:{value:context.rayShadows},siftMark:{value:context.siftMark}}:{})},'uniform float eastLevel;'+
  (beach?'uniform vec4 rayShadows[2],siftMark;':'')+
  (context.shelter?'uniform vec4 pupShadows['+context.shelter.shadows.length+'];':'')+
  (context.axes?'uniform vec4 bedAxes['+context.axes.length+'];':'')+
  (context.contacts?'uniform vec4 webContacts['+context.contacts.length+'];':'')+
  (ice?'uniform sampler2D plumage;uniform vec4 ivoryTips[2];':'')+
  (context.shadows.length?'uniform vec4 bedShadows['+context.shadows.length+'];':'')))
 land.name=['Mangrove creek','Coral island shore','Chalk canyon','Arctic fjord','Golden pond garden'][i]
 if(i===4||beach||i===0)trimBuriedStones(land.geometry,terrain,columns)
 if(beach)isletShoal(context)
 if(deep)silverSchool(context)
}
