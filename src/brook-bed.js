import {colony,portrait,closeSurface,tau,seatOnRocks} from './brook-kit.js'

const {sin,cos,PI}=Math
const ink=[.034,.022,.013],amber=[.783,.417,.161]
function crab({oval,line,sweep}){
 const shell=[.446,.185,.066],rust=[.613,.258,.083]
 sweep([[-.231,.14,0,.002,.098],[-.191,.152,0,.062,.203],[-.054,.174,0,.097,.273],
  [.114,.177,0,.084,.271],[.171,.174,0,.051,.224],[.196,.171,0,.002,.127]],shell,0,14,3)
 for(const s of [-1,1]){
  line([[.159,.201,.153*s],[.222,.242,.183*s]],.022,amber)
  oval(.222,.244,.184*s,.024,.023,.023,ink,2)
  for(let i=0;i<4;i++){
   const x=.107-.096*i
   const d=.111-.093*i
   const a=[x,.148,s*.191,.9],b=[x+d,.194-.018*i,s*(.361-.013*i),.86]
   const c=[x+d*1.31,.092,s*(.422-.007*i),.58]
   const foot=[x+d*1.82,0,s*(.483-.018*i),.05]
   const tag=3+2*i+(s===1?1:0)
   line([a,b],.036,shell,tag)
   line([b,c,foot],.029,rust,tag,6,2)
   oval(...b.slice(0,3),.03,.031,.03,amber,tag,0,7,4)
  }
  line([[.101,.135,.18*s],[.181,.12,.325*s],[.283,.148,.312*s]],.053,shell,1,8,2)
  oval(.313,.151,.286*s,.09,.064,.062,rust,1,-.16)
  line([[.341,.127,.274*s],[.388,.107,.229*s,.63],[.423,.108,.148*s,.04]],.036,amber,1,7,2)
  line([[.333,.175,.273*s],[.398,.168,.218*s,.74],[.425,.131,.151*s,.04]],.029,amber,1,7,2)
 }
}
const hardSkin=`
 if(part!=2.){
  col*=.575+.607*mottling+.347*dust;
  col+=vec3(.21,.146,.079)*smoothstep(.81,.88,dust);
  col*=.58+.42*smoothstep(.0,.13,L.y);
  wet=.422;
 }
`
const crabWalk=`
 float activity=stride[int(individual)];
 if(part>=3.){
  float wave=age*11.+floor((part-3.)*.5)*3.14+sign(p.z)*1.5;
  float stepSize=activity*(1.-smoothstep(.0,.166,p.y));
  p.y+=.071*stepSize*max(0.,cos(wave));
  p.z+=.068*stepSize*sin(wave);
 }else if(part==1.)p.y+=.031*sin(age*2.1+p.z*6.);
`
// Keep the thorax at y=.14 and the feet at zero: these are the bird's
// grasp point and the gravel contact used by the live hunting sequence.
function shrimp({oval,line,sweep},close=false){
 const shell=[.68,.643,.427],pale=[.857,.785,.526],amber=[.714,.452,.183]
 const steps=close?2:1,sides=close?6:4
 const body=[[-.407,.093,0,.017,.018],[-.358,.111,0,.031,.026],[-.276,.153,0,.044,.032],
  [-.211,.178,0,.059,.044],[-.148,.183,0,.071,.055],[-.091,.177,0,.075,.058],
  [-.042,.161,0,.076,.062],[.019,.15,0,.077,.066],[.103,.145,0,.078,.068],
  [.191,.145,0,.068,.058],[.232,.147,0,.048,.04],[.249,.149,0,.009,.026]]
 // Each abdominal plate overlaps the next at the rounded bend of the back.
 if(close){
  for(let i=6;i>=1;i--){
   const [x,y,z,h,w]=body[i]
   body.splice(i+1,0,[x+.009,y,z,h*.919,w*.912])
  }
 }
 sweep(body,shell,0,close?16:9,steps)
 sweep([[.15,.193,0,.024,.023],[.24,.202,0,.016,.008],[.317,.21,0,.009,.004],
  [.383,.235,0,.0003,.0003]],pale,4,sides,steps)
 if(close)for(let i=0;i<6;i++){
  const x=.212+.023*i,y=.216+.006*(i/5)**2
  line([[x,y-.006,0],[x+.007,y+.014-.001*i,0,.03]],.004,amber,4,4)
 }
 sweep([[-.501,.061,0,.001,.002],[-.428,.082,0,.008,.02],[-.374,.106,0,.017,.019]],shell,5,sides,steps)
 for(const s of [-1,1]){
  for(const j of [0,1]){
   sweep([[-.391,.099,.011*s,.008,.01],[-.429,.073,(.032+j*.021)*s,.008,.023],
    [-.475+j*.024,.054,(.044+j*.041)*s,.006,.024],[-.491+j*.027,.051,(.047+j*.05)*s,.001,.002]],shell,5,sides,steps)
  }
  line([[.179,.173,.028*s],[.212,.184,.057*s,.89],[.23,.19,.066*s,.78]],.02,shell,0,sides)
  oval(.231,.191,.067*s,.02,.02,.018,ink,2,0,close?12:7,close?8:4)
  for(let j=0;j<5;j++){
   const x=.171-j*.049,r=.104-.05*j,z=.116+.012*cos(2*j)
   const leg=[[x,.104,.036*s],[x+r*.32,.077,.069*s,.82],[x+r*.78,.087,z*s,.78],
    [x+r*1.24,.031,(z+.014)*s,.59],[x+r*1.48,.006,(z+.023)*s,.23]]
   line(leg,.0095,pale,1,sides,steps)
   if(close&&j<2){
    const [u,v,w]=leg[3]
    line([[u,v,w],[u+.018,.01,w,.83],[u+.038,.008,w,.1]],.0058,amber,1,4)
   }
   if(close||j%2===0){
    const u=-.04-.048*j
    line([[u,.13,.024*s],[u-.029,.092,.042*s,1.33],[u-.06,.069,.047*s,.08]],.009,shell,6,sides)
   }
  }
  for(const j of [0,1]){
   line([[.213,.146,.036*s],[.317,.167-j*.025,.077*s,.76],
    [.421,.196-j*.089,.116*s,.59],[.543,.22-j*.148,.174*s,.43],
    [.659,.202-j*.167,.29*s,.12]],.0048,pale,3,sides,steps)
  }
  if(close){
   line([[.227,.153,.028*s],[.304,.183,.036*s,.64],[.437,.231,.081*s,.4],
    [.49,.274,.104*s,.12]],.0039,pale,3,4,2)
   sweep([[.219,.157,.044*s,.011],[.282,.156,.069*s,.01,.016],
    [.329,.16,.073*s,.002]],shell,4,6,2)
  }
 }
}
const prawnSkin=`
 if(part==2.){
  col+=vec3(.094,.141,.127)*smoothstep(.021,.9,shineDir.y);
  col+=vec3(.61,.74,.67)*(1.-smoothstep(.001,.005,length(L.xy-vec2(.238,.198))));
  wet=1.12;
 }else{
  float amber=.5+.5*sin(4.31*individual);
  float glass=pow(sat(1.+dot(rd,norm)),1.3);
  float fleck=smoothstep(.61,.83,.67*dust+.33*mottling);
  vec3 cuticle=mix(vec3(.342,.456,.293),vec3(.548,.487,.307),amber);
  col=mix(cuticle,B,.21+.21*mottling+.17*dust);
  if(part==0.){
   float shell=1.-smoothstep(.002,.018,L.x);
   float bend=L.x+.61*abs(L.z)+.21*L.y;
   float rib=cos(99.*bend+1.1*sin(23.*L.x)+.53*mottling);
   float mask=sin(87.*(L.x+.054*cos(16.*L.y)+.36*abs(L.z))+.76*mottling);
   float bands=smoothstep(.758,.97,mix(mask,rib,shell));
   float gut=1.-smoothstep(.007,.038,abs(L.y-.157-.018*sin(-L.x*15.)+.16*abs(L.z)));
   col*=1.-.39*gut-.29*bands-.18*fleck;
   col+=vec3(.17,.174,.115)*smoothstep(.91,1.,-rib)*shell;
   col+=vec3(.284,.217,.097)*smoothstep(.748,.887,dust)*smoothstep(.131,.196,L.y);
   alpha=.68+.29*glass+.13*bands+.22*gut;
  }else if(part==1.||part==3.){
   float stripe=smoothstep(.68,.97,cos(116.*L.y+40.*abs(L.z)));
   col=mix(col,vec3(.802,.455,.119),stripe*.82);
   col*=.75+.24*dust;
  }else{
   col*=.81+.18*mottling-.31*fleck;
   alpha=.68+.31*glass;
  }
  col+=vec3(.251,.275,.207)*glass;
  wet=.63;
 }
`
const prawnMotion=`
 float run=stepDrive[int(individual)],flee=tailDrive[int(individual)];
 if(part==1.){
  float stepPhase=16.*age+p.x*59.+2.8*sign(p.z);
  float foot=1.-smoothstep(.0,.094,p.y);
  p.x+=(.006+.026*run)*foot*sin(stepPhase);
  p.y+=(.005+.022*run)*foot*max(.0,cos(stepPhase));
 }else if(part==3.){
  float tip=smoothstep(.234,.64,p.x);
  p.y+=.048*tip*sin(3.7*age+p.x*7.+sign(p.z));
  p.z+=.053*tip*sin(2.43*age+p.x*6.);
 }else if(part==6.){
  p.x+=.022*(1.-smoothstep(.064,.127,p.y))*sin(22.*age+39.*p.x);
 }
 if(p.x<-.118){
  float flick=(.091*sin(3.3*age)+flee*(.32+.17*sin(21.*age)))*smoothstep(.118,.426,-p.x);
  mat2 curl=mat2(cos(flick),sin(flick),-sin(flick),cos(flick));
  vec2 joint=vec2(-.118,.165);
  p.xy=joint+curl*(p.xy-joint);
  norm.xy=curl*norm.xy;
 }
`
function snail({oval,line,surface,V}){
 const horn=[.223,.214,.11]
 oval(0,.094,0,.345,.092,.152,horn)
 for(const s of [-1,1])line([[.25,.094,s*.064],[.374,.174,s*.101,.64],[.48,.209,s*.157,.06]],.024,horn,3,5,2)
 surface(64,10,(u,a)=>{
  const turn=5.12*tau*u,rad=.122*(1-u)+.009
  const r=rad*(1+cos(a))
  return V(.103-.676*u+sin(turn)*r,.304+.451*u+.97*cos(turn)*r+.64*rad*sin(a),cos(turn)*r-.97*rad*sin(a))
 },[.375,.288,.109],1)
}
const stones=[[-.278,-1.62],[.446,-1.353],[4.067,-1.12],[-4.771,-1.091],[5.71,-.553]]
const banks=[[-.986,-.79],[1.184,-.934],[3.523,-1.61],[-3.549,-1.1],[1.423,-1.68]]
const sites=[[-2.729,-.784],[2.688,-.576],[-1.132,-1.552],[1.7,-1.944],[-3.236,-1.781]]
export function brookBed(context,targets,ground){
 const {brook}=context
 const beach=banks.map(([x,z])=>brook.bottomDweller('river-crab',x,.41,z,-1.04))
 const stride={value:new Float32Array(banks.length)}
 const walking={...context,skinVertex:'uniform float stride[5];'}
 const crabs=colony(walking,'river-crab',[.135,.115,.109,.138,.12],crab,(t,o,i)=>{
  brook.groundPose(beach[i],o)
  stride.value[i]=beach[i].effort
 },hardSkin,crabWalk)
 crabs.o.material.uniforms.stride=stride
 portrait(context,targets,crabs,[1.406,.158,.244],[-.99,.437,-.681],{
  track:(t,out)=>{out.copy(crabs.o.position);out.y+=.026}
 })

 const sizes=Array.from({length:20},(_,i)=>.074+.011*cos(i*4.65))
 const group=sizes.map((size,i)=>{
  const [x,z]=sites[Math.floor(i/4)]
  return brook.bottomDweller('river-shrimp',x+.144*((i+1)%4-1.5),.41,z+.081*sin(i*2.25),-.12,size)
 })
 const stepDrive=new Float32Array(sizes.length),tailDrive=stepDrive.slice()
 const prawns=colony(context,'river-shrimp',sizes,shrimp,(t,o,i)=>{
  const a=group[i]
  brook.groundPose(a,o)
  stepDrive[i]=a.grip||a.flee?0:a.effort
  tailDrive[i]=!a.grip&&a.flee?a.effort:0
 },prawnSkin,prawnMotion,null,{stepDrive:{value:stepDrive},tailDrive:{value:tailDrive}})
 closeSurface(context,prawns,shrimp)
 prawns.o.material.transparent=true
 prawns.o.material.forceSinglePass=true
 portrait(context,targets,prawns,[1.67,.196,.224],[-2.762,.537,-.784],{
  track:(t,out)=>{out.copy(prawns.o.position);out.y+=.012}
 })
 const places=Array.from({length:15},(_,i)=>{
  const [x,z]=stones[Math.floor(i/3)],a=tau*(i%3)/3
  const u=x+.107*cos(a),v=z+.09*sin(a)
  return [u,.41,v]
 })
 seatOnRocks(ground,places)
 const grazers=places.map(([x,y,z])=>brook.bottomDweller('river-snail',x,y-.001,z,-.38))
 const snails=colony(context,'river-snail',places.map((_,i)=>.056+.01*cos(i)),snail,(t,o,i)=>{
  brook.groundPose(grazers[i],o)
 },hardSkin+`
 if(part==1.)col*=.82+.22*cos(164.*(L.x-.424*L.y)+mottling);
 `,'if(part==3.)p.y+=.019*sin(age*2.8);')
 const [x,y,z]=places[0]
 portrait(context,targets,snails,[2.32,.152,.242],[x,y+.015,z],{track:(t,out)=>{out.copy(snails.o.position);out.y+=.016}})
}
