import {colony,portrait,closeSurface,tau,seatOnRocks} from './brook-kit.js'
import {riverCrabs} from './brook-crab.js'
import {Quaternion,Vector3} from 'three'

const {sin,cos,PI}=Math
const ink=[.034,.022,.013]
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
// Semisulcospira. The mantle flares up into the last whorl. Turn
// coordinate B.y follows a single helical suture, even at the seam.
function snail({sweep,line,oval,surface,V},close=false){
 const n=close?18:8,steps=close?3:1
 const flesh=[.322,.303,.204],lip=[.638,.527,.346]
 sweep([[-.332,.021,0,.003,.009],[-.275,.033,0,.039,.063],
  [-.153,.037,0,.053,.097],[.03,.051,0,.064,.125],[.194,.053,0,.063,.108],
  [.299,.045,0,.052,.094],[.357,.031,0,.033,.06],[.371,.023,0,.003,.013]],flesh,0,n,steps)
 // A low, extensible snout, and the dark soft collar closing the aperture.
 sweep([[.011,.101,0,.032,.051],[.103,.145,0,.102,.113],
  [.183,.142,0,.09,.125],[.245,.12,0,.075,.097],[.304,.105,0,.056,.079],
  [.345,.076,0,.046,.068],[.387,.053,0,.022,.039],[.39,.051,0,.005,.022]],flesh,0,n,steps)
 for(const s of [-1,1]){
  line([[.272,.129,s*.052],[.308,.159,s*.088,.79],[.355,.173,s*.121,.53],
   [.428,.209,s*.162,.34],[.507,.266+s*.041,s*.202,.124]],.0183,flesh,3,close?8:5,steps)
  oval(.305,.147,s*.093,.008,.009,.008,ink,2,0,close?9:5,close?6:3)
  line([[-.274,.04,s*.05,.29],[-.135,.053,s*.09,.8],[.031,.066,s*.119],
   [.18,.059,s*.104,.95],[.29,.05,s*.094,.61],[.36,.038,s*.047,.11]],.0086,lip,4,close?7:4,steps)
 }
 // The low mesh retains the rounded body whorl. Fine cords, chips and
 // growth lines are shaded along that same surface at both resolutions.
 const axial=close?110:36,around=close?28:12
 surface(axial,around,(u,a)=>{
  const turn=3.38*u+2.22*u*u+a/tau
  const suture=(.5+.5*cos(tau*turn))**6
  const tip=1-.86*Math.pow(Math.max(0,(u-.964)/.036),2)
  const flare=Math.sqrt(Math.min(1,.012+5.24*u))
  const radius=(.226-.203*u)*flare*tip*(1-.131*suture)
  const h=radius*cos(a),w=radius*sin(a)
  // The opening folds towards the foot on the underside of the shell.
  const toe=(1-u)**7
  return V(.214-.745*u+.486*h-.06*toe*cos(a),.215+.418*u+.874*h-.058*toe,w)
 },(x,y,z,i)=>{
  const u=(i%(axial+1))/axial,a=Math.floor(i/(axial+1))/around
  return [u,3.38*u+2.22*u*u+a,cos(tau*a)]
 },1)
}

const snailSkin=`
 if(part==1.){
  float worn=smoothstep(.802,.993,B.x);
  float spiral=6.2831853*B.y;
  float joinLine=pow(.5+.5*cos(spiral),6.);
  float rings=cos(spiral*7.+.46*mottling+.16*dust);
  float stripe=cos(spiral*3.+.24*mottling);
  // Recover the angle from the helix. Fade hairline growth marks as
  // the animal recedes so they never turn into a crawling pattern.
  float angle=spiral-6.2831853*B.x*(3.38+2.22*B.x);
  float lines=sin(116.*angle+13.*B.x+3.6*mottling)*(1.-smoothstep(.011,.036,fwidth(angle)));
  vec3 umber=mix(vec3(.234,.119,.062),vec3(.353,.284,.109),.52+.45*sin(individual*3.6));
  vec3 horn=mix(umber,vec3(.061,.041,.032),.302+.156*stripe+.131*rings);
  float ridge=smoothstep(.72,.97,cos(spiral-.932))*(1.-worn);
  horn+=vec3(.121,.078,.026)*ridge*(.42+.58*mottling);
  col=mix(horn,vec3(.598,.467,.298),worn*(.52+ .33*mottling));
  col*=.667+.424*mottling+.343*dust+.087*lines-.42*joinLine;
  col+=vec3(.097,.082,.062)*smoothstep(.725,.931,dust);
  col+=vec3(.077,.069,.061)*smoothstep(.916,1.,rings)*(.25+.75*mottling);
  float window=smoothstep(.11,.718,shineDir.y)*smoothstep(.26,.75,fb(shineDir.xz*2.46+L.xy*1.6));
  col+=vec3(.167,.206,.209)*window*(1.-.83*joinLine)*(.81+.21*lines);
  col*=.38+.62*smoothstep(.038,.226,L.y);
  wet=.69-.42*worn;
 }else if(part==3.){
  float tip=smoothstep(.306,.51,L.x);
  col=mix(B,vec3(.652,.558,.331),tip)*(.62+.54*dust+.23*mottling);
  wet=.34;
 }else if(part!=2.){
  float noise=.43*dust+.31*n(L.xz*164.-L.y*121.)+.26*n(L.yz*197.+L.x*96.);
  float stipple=smoothstep(.579,.768,noise);
  col=B*(.519+.611*mottling+.16*noise)+vec3(.322,.246,.141)*stipple;
  col*=.44+.56*smoothstep(.005,.073,L.y);
  if(part==4.)col*=.91+.21*sin(113.*L.x+1.4*mottling);
  wet=.47;
 }
`
const feelers=`
 if(part==3.){
  float tip=smoothstep(.298,.505,p.x);
  float wave=1.19*age+2.16*sign(p.z)-tip;
  p.y+=tip*(.043*sin(wave)+.017*cos(.37*age));
  p.z+=tip*(.049*cos(.83*wave)+.033*sin(.45*age));
  p.x-=.026*tip*abs(sin(wave));
 }
`
// Crown centres and the span of the walkable part of each boulder.
const stones=[[-.278,-1.62,.107,.073],[.446,-1.353,.107,.09],[4.067,-1.13,.069,.071],
 [-4.771,-1.101,.087,.09],[5.71,-.553,.107,.09]]
// Measure the local supporting plane once, spanning the length and
// width of the sole rather than the normal of a single small facet.
function grazingSites(ground){
 const probes=[],up=new Vector3(0,1,0)
 const sites=Array.from({length:stones.length*3},(_,i)=>{
  const [cx,cz,rx,rz]=stones[Math.floor(i/3)],a=tau*(i%3)/3
  const x=cx+rx*cos(a),z=cz+rz*sin(a)
  const sample=(dx,dz)=>{
   const point=[x+dx,.41,z+dz]
   probes.push(point)
   return point
  }
  return {x,z,center:sample(0,0),left:sample(-.019,0),right:sample(.019,0),
   back:sample(0,-.013),front:sample(0,.013)}
 })
 seatOnRocks(ground,probes)
 return sites.map(({x,z,center,left,right,back,front})=>{
  const dx=(right[1]-left[1])/.038,dz=(front[1]-back[1])/.026
  const tilt=new Quaternion().setFromUnitVectors(up,new Vector3(-dx,1,-dz).normalize())
  return {x,y:center[1]-.00029,z,dx,dz,tilt}
 })
}
const sites=[[-2.729,-.784],[2.688,-.576],[-1.132,-1.552],[1.7,-1.944],[-3.236,-1.781]]
export function brookBed(context,targets,ground){
 const {brook}=context
 riverCrabs(context,targets)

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
 const places=grazingSites(ground)
 const grazers=places.map(({x,y,z},i)=>brook.bottomDweller('river-snail',x,y,z,i?-.38+2.4*i:-.31))
 const lengths=places.map((_,i)=>i?.056+.01*cos(i):.078)
 const snails=colony(context,'river-snail',lengths,snail,(t,o,i)=>{
  brook.groundPose(grazers[i],o)
  const {x,z,dx,dz,tilt}=places[i],p=o.position
  p.y+=dx*(p.x-x)+dz*(p.z-z)
  o.quaternion.premultiply(tilt)
 },snailSkin,feelers)
 closeSurface(context,snails,snail)
 const {x,y,z}=places[0]
 portrait(context,targets,snails,[2.32,.118,.133],[x+.005,y+.027,z],{
  track:(t,out)=>out.set(-.021,.34,0).multiplyScalar(snails.length)
   .applyQuaternion(snails.o.quaternion).add(snails.o.position)
 })
}
