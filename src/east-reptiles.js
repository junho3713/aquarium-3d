import {body,foil,eye,eyeLight,stroke,crease,shade,ink} from './east-sculpt.js'
const {PI,sin,cos,sqrt,abs,pow}=Math
const green=[.238,.32,.269],bone=[.797,.757,.573]
const neck=[
 [-.651,.019,.001,.001],[-.602,.014,.012,.009],[-.527,.007,.022,.021],
 [-.459,.007,.036,.049],[-.384,.006,.061,.087],[-.291,.008,.085,.11],
 [-.204,.009,.092,.117],[-.129,.008,.086,.102],[-.059,.007,.065,.079],
 [.011,.01,.041,.045],[.101,.024,.03,.031],[.201,.048,.023,.023],
 [.313,.079,.021,.018],[.4,.099,.017,.016],[.481,.105,.016,.015],
 [.537,.099,.015,.014],[.558,.096,.019,.019],[.579,.097,.024,.021],
 [.6,.096,.02,.02],[.626,.094,.013,.015],[.647,.093,.011,.012],
 [.658,.093,.009,.009],[.663,.093,.001,.001]
]
function elasmosaur(k){
 const cheek=body(k,neck,green,0,4,36)
 for(const s of [-1,1]){
  eye(k,s,.599,.103,cheek,.0049,green,[.491,.332,.169])
  crease(k,s,cheek,[[.568,.091,.1],[.589,.089,.55],[.615,.088,1],
   [.637,.089,.94],[.655,.09,.88],[.662,.092,.3]],.0027,ink,7)
  k.oval(.637,.1,s*.009,.003,.0014,.0013,ink,7,-.2)
  for(let j=0;j<14;j++){
   const x=.607+.00375*j,y=.089+.002*sin(j*.43-1.46)
   k.line([[x,y+.0025,s*cheek(x,y+.0025),.85],[x-.0007,y-.0013,s*(.0012+cheek(x,y)),.03]],.00084,bone,7,5)
  }
  for(const hind of [false,true]){
   const x=hind?-.382:-.084,l=hind?.853:1
   foil(k,s,[[x+.037,x-.052,.053,-.017,.026,0],[x+.028,x-.057,.1,-.029,.021,.003],
    [x+.015,x-.08,.15*l,-.037,.015,.006],[x-.011,x-.109,.222*l,-.042,.013,.009],
    [x-.055,x-.134,.278*l,-.048,.011,.01],[x-.103,x-.153,.322*l,-.05,.007,.009],
    [x-.144,x-.169,.349*l,-.047,.005,.005],[x-.178,x-.179,.358*l,-.04,.0003,0]],green,hind?2:1)
  }
 }
}

export const elasmo={
 shape:elasmosaur,
 motion:`
  float swing=1.816*age;
  if(part==1.||part==2.){
   float rootY=-.023,rootZ=part==1.?.085:.072;
   float rate=.615*sin(swing-part*.88-.62*U.y);
   p.x+=.047*U.y*cos(swing-part*.88);
   ${stroke}
  }
  float cranial=smoothstep(-.04,.649,p.x);
  float distal=smoothstep(.403,.647,-p.x);
  p.z+=.079*sin(.916*age-3.8*p.x)*cranial+.035*distal*cos(swing+4.*p.x);
  p.y+=.044*cranial*sin(1.22*age-4.3*p.x);
  norm.x+=cranial*(.3*norm.z*cos(.916*age-3.8*p.x)+.19*norm.y*cos(1.22*age-4.3*p.x));
 `,
 skin:`
  if(part<3.){
   float f=fb(vec2(L.x-L.z,L.y+L.z*.7)*9.7);
   float mantle=smoothstep(-.71,.11,U.y+.56*mottling-.26);
   if(part>0.)mantle=smoothstep(-.06,-.025,L.y);
   col=mix(vec3(.768,.716,.553),vec3(.123,.209,.226),mantle);
   float maze=smoothstep(.56,.66,f+.31*(mottling-.42));
   col+=mantle*vec3(.218,.213,.137)*maze;
   col=mix(col,dermis*vec3(.64,.827,.884),.27*mantle);
   col*=.646+.245*mottling+.125*dust+.412*tone;
  }
  ${eyeLight}
 `
}

const leather=[.307,.323,.226],ochre=[.548,.477,.313]
function carapace(k,river){
 // The soft marginal skirt and its underside turn around the same rim.
 const length=river?.343:.349,width=river?.262:.294
 k.surface(42,80,(u,a)=>{
  const t=PI*u,r=sin(t),x=cos(a)*r,z=sin(a)*r
  const flange=river?1-.042*cos(8*a)*r**9:1+.036*cos(12*a)*r**8
  const rib=pow(.5+.5*cos(7*PI*z),12)
  const y=u<.5?(river?.097*pow(cos(t),2.62):(.124+.013*rib)*pow(cos(t),1.48)):
   -(river?.061:.081)*pow(abs(cos(t)),1.41)
  return k.V(x*length-.075,.019+y+.012*x+(river?.008:.005)*sin(7*a)*r**6,
   width*z*(1+.105*x)*flange)
 },(x,y,z)=>{
  const belly=y<.017+.028*x
  return belly?(river?[.798,.69,.501]:[.622,.541,.402]):river?leather:[.242,.28,.256]
 },3)
}
function turtle(k,river){
 carapace(k,river)
 const c=river?ochre:leather
 const cheek=body(k,river?[
  [.117,.002,.051,.063,.056],[.216,.004,.04,.056,.045],[.295,.018,.036,.043,.04],
  [.353,.033,.044,.061,.048],[.387,.038,.047,.066,.047],[.42,.037,.042,.059,.04],
  [.446,.036,.031,.043,.034],[.462,.044,.022,.027,.027],[.474,.05,.015,.017,.017],
  [.506,.057,.013,.014,.012],[.514,.059,.012,.012,.011],[.516,.059,.001,.001,.001]
 ]:[
  [.09,-.013,.058,.091,.06],[.202,.002,.056,.076,.058],[.269,.013,.051,.064,.059],
  [.308,.024,.076,.077,.068],[.359,.03,.093,.094,.073],[.403,.036,.081,.087,.066],
  [.442,.038,.055,.065,.058],[.478,.036,.035,.042,.047],[.497,.026,.028,.026,.034],
  [.507,.009,.022,.014,.025],[.511,-.006,.001,.001,.001]
 ],c,0,5,40)
 k.sweep([[-.298,0,0,.053,.084],[-.413,-.008,0,.028,.043],[-.49,-.024,.008,.002]],c,0,12,6)
 for(const s of [-1,1]){
  eye(k,s,river?.415:.401,river?.055:.063,cheek,river?.00871:.0119,c,[.392,.283,.103],river?.81:.925)
  const line=river?[[.368,.012,.05],[.395,.017,.74],[.421,.022,.93],[.449,.024,.87],[.464,.024,.13]]:
   [[.339,.013,.1],[.387,.011,.94],[.425,.012,1],[.451,.023,1],[.48,.016,1],[.496,.002,1],[.509,-.006,.1]]
  crease(k,s,cheek,line,river?.00161:.00249,shade(c,.229))
  crease(k,s,cheek,line.map(([x,y,w])=>[x,y-.006*w,w]),river?.0025:.0032,shade(c,1.02))
  k.oval(river?.514:.479,.061,s*(river?.0062:.027),.0038,.003,.0044,ink,7)
  if(river){
   for(const hind of [false,true]){
    const x=hind?-.246:.159,d=hind?-1:1,tag=hind?2:1
    k.sweep([[x,-.008,s*.12,.043,.056],[x+.039*d,-.033,s*.188,.039,.049],
     [x+.084*d,-.064,s*.244,.031,.031],[x+.064*d,-.085,s*.28,.022,.038]],c,tag,16,5)
    const web=(u,v)=>{
     const w=(v-.5)*(1+u),t=.088+.012*cos(v*8*PI)
     return [x+d*(.066-.047*u+.079*w),-.08-.035*u+.009*w*w,s*(.264+u*t)]
    }
    k.add(k.grid(7,32,web),c,tag)
    for(let j=0;j<5;j++){
     const v=j/4,end=web(1,v)
     k.line([[...web(0,v),1.34],web(.59,v),[...end,.44]],.009,c,tag,7,3)
     if(j>1)k.line([end,[end[0]+.007*d,end[1]-.006,end[2]+s*.022,.05]],.0046,bone,tag)
    }
   }
  }else{
   foil(k,s,[[.234,.078,.115,-.026,.037,0],[.274,.097,.22,-.022,.03,.006],
    [.271,.113,.301,-.019,.024,.004],[.247,.073,.414,-.031,.022,.013],
    [.171,.021,.534,-.067,.018,.016],[.069,-.038,.63,-.11,.012,.015],
    [-.038,-.09,.704,-.139,.008,.007],[-.116,-.12,.728,-.157,.001,0]],leather,1)
   foil(k,s,[[-.175,-.334,.098,-.033,.039],[-.25,-.412,.167,-.049,.027],
    [-.311,-.461,.221,-.064,.021],[-.399,-.487,.261,-.073,.016],
    [-.466,-.469,.277,-.081,.001]],leather,2)
  }
 }
}

export function shelled(river){
 return {
  shape:k=>turtle(k,river),
  motion:`
   if(part==1.||part==2.){
    float rootY=-.024,rootZ=.16;
    float rate=${river?'(.37*sin(3.07*age+3.14*part+1.57*sign(p.z)))':'(part==1.?.481:.24)*sin(1.96*age-part*.96-.95*U.y)'};
    ${stroke}
   }
   float head=smoothstep(.19,.384,p.x);
   p.y+=.024*head*cos(.98*age);
   p.z+=.028*head*sin(.71*age);
  `,
  skin:`
   if(part==3.){
    vec2 st=L.xz*vec2(1.,1.24);
    float r=length(st+vec2(.075,0.));
    float line=smoothstep(.284,.367,r);
    col*=.636+.28*mottling+.121*dust+.15*line+.287*tone;
    ${river?`
     float spot=fb(49.*st+mottling*.71);
     col+=vec3(.16,.129,.072)*smoothstep(.59,.744,spot);
     col*=1.-.33*smoothstep(.703,.771,mottling);
     col+=vec3(.053,.048,.039)*smoothstep(.5,.65,tone);
    `:`
     float rib=pow(.5+.5*cos(3.14159*7.*L.z/.294),9.);
     float groove=sin(102.*(L.x-.133*abs(L.z)+.007*mottling));
     col+=vec3(.118,.119,.085)*(rib+.26*groove+.97*line);
    `}
   }else if(part<3.){
    col=mix(col,dermis,.593);
    col*=.667+.214*mottling+.128*dust+.307*tone;
    ${river?`
     float stripe=L.y-.049-.284*(L.x-.414)+.003*mottling;
     col*=1.-.293*exp(-pow(abs(stripe)*135.,2.))*smoothstep(.25,.353,L.x);
     col+=vec3(.152,.114,.085)*exp(-pow(abs(stripe+.011)*154.,2.))*smoothstep(.22,.383,L.x);
    `:''}
    float throat=sin(265.*(L.x+.311*L.y+.007*mottling));
    if(part==0.&&L.x>.17&&L.x<.33)col*=1.+.067*throat;
    if(part==0.)col=mix(col,vec3(.717,.648,.469),.66*smoothstep(-.03,.036,-L.y));
   }
   ${eyeLight}
  `
 }
}
