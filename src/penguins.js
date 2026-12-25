import * as T from 'three'
import {polarLighting,polarSky,polarLight} from './polar-night.js'

const {PI,sin,cos,abs,atan2}=Math
const turn=2*PI,level=1.85
export const divePeriod=16,splashAt=4.4

// A continuous silhouette from rump to crown, including the bulge of the
// throat. The per-section colour channels retain the angle round the body
// for a clean feather edge independent of tessellation.
const kinds=['penguin','king-penguin','adelie','king-chick']
function penguinBody({grid,add,V},kind){
 const king=kind===1,adelie=kind===2,young=kind===3
 const body=[
 // y, centre, front-to-back radius, breadth
  [.056,-.078,.014,.044],[.084,-.052,.095,.118],[.159,-.035,.162,.15],
  [.261,-.016,.198,.17],[.376,-.001,.203,.169],[.478,.006,.197,.153],
  [.588,.016,.175,.13],[.686,.03,.135,.11],[.75,.046,.105,.096],
  [.794,.057,.101,.097],[.862,.068,.12,.108],[.914,.067,.116,.098],
  [.965,.06,.086,.078],[.993,.056,.043,.041],[1,.054,.001,.001]
 ]
 // King adults have a slender neck, a chick a fuller coat of down.
 for(const p of body){
  const y=p[0]
  const gain=king?(y<.63?.88:y<.81?.79:.89):adelie?(y<.68?1.08:1.04):young?(y<.82?1.31:1.23):1
  p[2]*=gain;p[3]*=gain
  if(king&&y>.47&&y<.75)p[0]-=.024
  if(young)p[0]+=.049*sin(y*PI)
 }
 const row=(v,j)=>{
  const a=v*(body.length-1),i=Math.min(body.length-2,Math.floor(a)),u=a-i
  const p=n=>body[Math.min(body.length-1,Math.max(0,i+n))][j]
  const b=p(0),c=p(1),m=(c-p(-1))*.5,n=(p(2)-b)*.5
  return b+u*(m+u*(3*(c-b)-n-2*m+u*(2*(b-c)+m+n)))
 }
 const dark=[.032,.043,.067],web=king||young?[.171,.158,.144]:adelie?[.862,.526,.38]:[.968,.383,.079]
 const reach=king?.202:adelie?.103:young?.106:.155
 const cheek=young?.112:king?.075:adelie?.089:.085
 const eye=young?.917:.899,base=young?.154:king?.133:.15,radius=young?.012:.0106
 add(grid(36,39,(u,v)=>{
  const a=turn*u,c=cos(a),s=sin(a),y=row(v,0)
  const fuzz=young?.0051*sin(a*17+v*111)*sin(a*11-v*193):0
  return V(row(v,1)+c*(row(v,2)+fuzz),y,s*(row(v,3)+fuzz))
 }),(x,y,z,i)=>[cos(turn*(i%37)/36),sin(turn*(i%37)/36),y],1)
 function oval(x,y,z,w,h,d,c,id){
  add(new T.SphereGeometry(1,12,7).scale(w,h,d).translate(x,y,z),c,id)
 }
 for(const side of [-1,1]){
  add(grid(16,10,(u,v)=>{
   const r=Math.pow(1-v,.61),s=sin(u*turn)
   const y=(young?.895:.873)-(king?.048:.014)*v-.013*v**7+side*(.0009+r*(side===1?.017:.011))
   return V(base+reach*v,y+s*r*(side===1?.020:.011),.046*cos(turn*u)*r)
  }),(x,y,z,i)=>{
   const high=sin(turn*(i%17)/16)
   if(young||adelie)return side>0?dark:[.236,.136,.115]
   if(side>0&&(king||high>.37))return dark
   return king?[.91,.34,.12]:[1,.396,.061]
  },2)
  oval(.128,eye,side*cheek,radius*1.46,radius*1.33,.009,adelie?[.941,.951,.962]:[.229,.169,.103],3)
  oval(.129,eye,side*(cheek+.003),radius,radius,.0089,[.008,.013,.016],3)
  oval(.133,eye+.004,side*(cheek+.011),.0022,.0022,.0015,[.79,.93,1],3)
  // Rounded shoulder with a long trailing edge and a tapered blade.
  const shoulder=young?.147:king?.093:.111
  add(grid(16,18,(u,v)=>{
   const a=u*turn,h=sin(PI*v)**.66
   const w=(.053+.053*h)*(1-v)**.55*Math.min(1,Math.sqrt(v*9))
   return V(.034-.195*v+.063*sin(v*PI)+w*cos(a),.629-(young?.323:.434)*v,
    side*(shoulder-.029*(1-v)**16+.119*v+.046*h+.031*(1-v)**.61*sin(a)))
  }),(x,y,z,i)=>young?[.249,.186,.146]:sin(turn*(i%17)/16)<-.11||cos(turn*(i%17)/16)<-.97?[.842,.871,.886]:dark,4)
  // Web and three jointed toes per foot. The entire foot folds flat
  // against the belly on entry into the water.
  add(grid(12,7,(u,v)=>{
   const r=.031+.023*v+.006*sin(PI*v)
   return V(-.047+.009*v+.96*r*cos(turn*u),.024+.114*v,side*(.082+r*.712*sin(turn*u)))
  }),dark,5)
  for(let i=-1;i<=1;i++){
   const toe=(v,j)=>V(-.061+(.198-.019*abs(j))*v,.015+.026*(1-v)**3+.005*sin(PI*v),
    side*.087+(.011+.05*v)*j)
   if(i<1)add(grid(6,4,(u,v)=>toe(v*(1-.13*sin(PI*u)),i+u)),web,5)
   add(grid(6,4,(u,v)=>{
    const a=toe(v,i)
    a.z+=.013*(1-.3*v)*cos(turn*u);a.y+=.014*sin(turn*u)*(1-.6*v)
    return a
   }),web,5)
   add(grid(5,2,(u,v)=>toe(1+.128*v,i).add(V(0,.006*sin(v*PI)+.008*cos(turn*u)*(1-v),.009*sin(turn*u)*(1-v)))),dark,5)
  }
 }
 for(let i=-2;i<=2;i++){
  add(grid(6,3,(u,v)=>V(-.104-(young?.123:.203)*v,.176-.134*v+.029*cos(turn*u)*(1-v),i*.032+.038*sin(turn*u)*(1-.87*v))),dark,6)
 }
}

// Pose an individual in one draw. Gentle neck movement remains possible
// while walking. Underwater the shoulder sweep follows each power stroke.
const joints=`
 uniform vec4 birdPose;
 uniform vec4 bodyPose;
 varying float aboveWater;
 mat2 hinge(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
`
const deform=`
 float swim=birdPose.x;
 float side=sign(p.z),kind=bodyPose.w;
 if(floor(U.x+.5)==4.){
  float reach=clamp((.61-p.y)*2.4,0.,1.);
  mat2 lift=hinge(-side*(swim*.967+birdPose.y));
  mat2 strokeTurn=hinge(side*swim*bodyPose.y*(.36+.465*reach));
  vec3 root=vec3(.034,.613,side*(kind>2.5?.147:kind==1.?.093:.111));
  p-=root;p.yz=lift*p.yz;norm.yz=lift*norm.yz;
  p.xz=strokeTurn*p.xz;norm.xz=strokeTurn*norm.xz;p+=root;
 }else if(floor(U.x+.5)==5.){
  mat2 foot=hinge(-1.36*swim);
  p.xy=foot*(p.xy-vec2(-.026,.073))+vec2(-.026,.073);
  norm.xy=foot*norm.xy;
  p.y+=max(0.,side*birdPose.w)*.065;
  p.x+=side*birdPose.w*.051;
 }else if(floor(U.x+.5)==6.){
  mat2 tail=hinge(.89*swim);
  p.xy=tail*(p.xy-vec2(-.104,.176))+vec2(-.104,.176);
  norm.xy=tail*norm.xy;
 }else{
  float amount=smoothstep(.615,.821,p.y);
  // In water the beak points along the spine. Rotating the entire
  // neck around the skull previously produced a deep kink in the throat.
  mat2 nod=hinge(amount*(swim*1.375+bodyPose.z));
  mat2 gaze=hinge(amount*birdPose.z);
  vec3 local=p-vec3(.062,.873,0.);
  vec2 turned=nod*local.xy;
  float bend=smoothstep(.803,.873,p.y);
  local.xy=mix(local.xy,turned,mix(1.,bend,swim));
  local.xz=gaze*local.xz;
  norm.xy=mix(norm.xy,nod*norm.xy,mix(1.,bend,swim));
  norm.xz=gaze*norm.xz;
  p=local+vec3(.062-.064*swim*amount,.873+.031*swim*amount,0.);
  p.x*=1.-swim*.111*(1.-amount);
 }
 p.y-=.46;
 aboveWater=bodyPose.x+dot(vec3(modelMatrix[0].y,modelMatrix[1].y,modelMatrix[2].y),p)-1.85;
`
const detail=`
 uniform sampler2D plumage;
 vec3 detailAt(vec2 tile,vec2 q){
  vec2 mirror=1.-abs(mod(q,2.)-1.);
  return texture(plumage,tile*.5+.012+mirror*.476).rgb;
 }
`
const feathers=`
 float species=BIRD_KIND;
 float grain=n(L.xy*vec2(337.,157.)+L.z*vec2(151.,302.));
 float part=floor(U.x+.5);
 // Follow the plumage around the body, with shorter feathers
 // on the face. The shader samples the undeformed skin at all poses.
 float sideArc=part==1.?atan(B.y,B.x)*.151:L.x;
 vec2 tract=vec2(sideArc*3.46,2.63*(1.-L.y)+.34*sideArc);
 tract+=.021*vec2(sin(L.y*24.),sin(sideArc*32.));
 vec3 backPlume=detailAt(vec2(0.),tract);
 vec3 breastPlume=detailAt(vec2(1.,0.),tract*1.18);
 float cover=part==1.||part==4.?1.:0.;
 float groove=mix(valueOf(backPlume),valueOf(breastPlume),smoothstep(.12,.55,B.x));
 norm=microNormal(P,norm,groove*.0019*cover);
 float gloss=pow(sat(1.+dot(norm,rd)),3.);
 // Tint holds angular coordinates on the body. Fragment varyings
 // have interpolation error even on triangles with a constant ID.
 vec3 albedo=B;
 if(floor(U.x+.5)==1.){
  float h=L.y+.008*(grain-.5)+.012*(groove-.45);
  float edge=.106+.049*sin(12.*h)+.994*smoothstep(.642,.751,h)+.089*(grain-.5);
  float chest=smoothstep(edge-.032,edge+.032,B.x);
  // Broad white cap running from one temple to the other behind the eyes.
  float cap=smoothstep(.896,.918,h)*(1.-smoothstep(.033,.044,abs(L.x-.034-.37*(h-.945))));
  float fleece=fb(vec2(L.y*285.,(L.z+L.x*.37)*758.));
  vec3 white=vec3(.924,.951,.967),coat=vec3(.024,.033,.048);
  if(species==1.){
   float throat=smoothstep(.374,.733,h);
   vec3 bib=mix(white,vec3(1.,.534,.069),throat*throat);
   float patchDist=length(vec2((L.x-.017-.248*(h-.806))/.052,(h-.824)/.077));
   float ear=(1.-smoothstep(.84,1.01,patchDist))*(1.-smoothstep(.4,.78,B.x));
   coat+=vec3(.119,.143,.175)*(1.-smoothstep(.46,.737,h));
   albedo=mix(mix(coat,bib,chest),vec3(1.,.616,.038),ear);
  }else if(species==3.){
   albedo=mix(vec3(.176,.102,.073),vec3(.569,.413,.284),fleece);
   albedo*=1.-.48*smoothstep(.788,.96,h);
  }else{
   albedo=mix(coat,white,max(chest,species<.5?cap:0.));
  }
  albedo*=.956+.092*fleece;
  if(species==3.)albedo*=.61+1.65*valueOf(backPlume);
 }
 if(cover>.5&&species!=3.){
  float whitePart=smoothstep(.31,.75,valueOf(albedo));
  albedo+=mix((backPlume-vec3(.092,.096,.113))*.282,(breastPlume-.79)*.64,whitePart);
  albedo=max(albedo,vec3(.014,.022,.029));
 }
 vec3 key=normalize(vec3(-.2,.91,.44));
 float shine=pow(sat(dot(norm,normalize(key-rd))),floor(U.x+.5)==3.?37.:19.);
 col=albedo*(.538+.418*sat(dot(norm,key))+.072*grain+.124*top);
 col+=vec3(.38,.56,.75)*(.156*gloss+.121*shine);
 col*=.77+.23*smoothstep(.052,.33,L.y);
 float fuzz=pow(sat(1.+dot(rd,norm)),2.6);
 col+=vec3(.148,.176,.203)*fuzz*(.41+.62*top)*(.62+.48*grain);
 if(species==3.)col+=vec3(.188,.139,.077)*grain*fuzz;
 if(aboveWater<0.){
  col*=vec3(.619,.933,1.)*(.84+.42*caustic(P,2.));
  col=mix(col,vec3(.008,.456,.575),.033+.173*smoothstep(3.8,8.,d));
 }
`

const rock=`
 vec2 q=L.zy+L.x*vec2(.73,-.42);
 float g=fb(q*3.63),fleck=n(q*113.);
 float snow=smoothstep(.52,.79,top+.42*(g-.52));
 float stripe=fb(q*vec2(1.87,13.6)+g*1.41);
 vec3 ice=mix(vec3(.236,.599,.732),vec3(.861,.954,1.),.095+.438*g+.39*top);
 ice+=vec3(.073,.074,.073)*smoothstep(.63,.76,stripe);
 if(floor(U.x+.5)==2.){
  // Infinite angular backdrop. Only the remote coast is on this
  // layer. The ice, rocks, waves and animals retain full parallax.
  float u=atan(rd.z,rd.x)+.0886,v=rd.y;
  vec2 uv=vec2(.5+.501*u,.972-1.48*v);
  uv.x=1.-abs(mod(uv.x,2.)-1.);
  float horizon=smoothstep(-.025,.1,v);
  vec3 coast=texture(iceFields,clamp(uv,.002,.998)).rgb;
  float cloud=fb(vec2(u*3.8+t*.006,v*22.4));
  vec3 skyBlue=vec3(.112,.367,.619)+.17*cloud;
  col=mix(vec3(.53,.747,.829),coast,horizon);
  col=mix(col,skyBlue,smoothstep(.537,.769,v));
  if(mood.y>.001){
   vec2 angles=vec2(u,asin(clamp(v,-1.,1.)));
   col=mix(col,moonlit(col,angles,uv),mood.y);
  }
 }else if(floor(U.x+.5)==3.){
  float fracture=fb(q*vec2(6.4,1.1)+.74*stripe);
  vec3 frost=detailAt(vec2(1.),q*.743);
  ice*=.43+.666*frost;
  col=ice*(.76+.175*U.y+.065*fleck+.125*top)*(.88+.21*fracture);
  col=mix(col,vec3(.93,.976,1.),.77*smoothstep(.49,.84,top+stripe*.31));
 }else{
  float ledge =smoothstep(.31,.59,g+stripe*.23-.111);
  vec3 granite=detailAt(vec2(0.,1.),q*.847+.244*g);
  vec3 stone=mix(B,granite,.726)*(.51+.598*ledge+.125*fleck+.22*stripe)*(.659+.515*top);
  stone*=.8+.4*fb(q*.748);
  float wet=exp(-abs(L.y-1.85)*5.19);
  stone+=vec3(.123,.154,.18)*wet*pow(sat(1.+dot(rd,norm)),2.1);
  col=mix(stone,vec3(.851,.938,.984)*(.907+.126*fleck+.07*g),snow*smoothstep(1.91,2.37,L.y));
  col*=.76+.24*U.y;
  col*=.73+.39*fb(q*vec2(7.,27.)+g*2.);
  col+=vec3(.089,.136,.147)*pow(sat(dot(reflect(rd,norm),normalize(vec3(.5,.82,-.2)))),10.);
 }
 if(L.y<1.85){
  float ripple=caustic(P,2.15);
  float ray=fb(vec2(q.x*.94+L.y*.34+.061*t,L.y*.116));
  float shaft=pow(sat(ray+.044),3.);
  float h=smoothstep(-.63,1.96,L.y);
  vec3 waterTint=mix(vec3(.007,.162,.321),vec3(.024,.612,.751),h);
  col*=vec3(.22,.722,.891)*(.62+.46*h+.81*ripple);
  col=mix(col,waterTint,.245+.414*smoothstep(30.5,33.12,L.x));
  col+=vec3(.052,.265,.298)*(ripple+shaft);
 }else if(mood.y>.001&&floor(U.x+.5)!=2.){
  float az=atan(L.z+18.95,L.x-26.45);
  float iceEdge=pow(sat(1.+dot(rd,norm)),2.41);
  vec3 wash=polarWash(az,g,iceEdge);
  float catchLight=.047+.203*top+.069*iceEdge;
  vec3 lit=col*vec3(.996,.84,.657)+wash*catchLight*(.59+.71*col);
  col=mix(col,lit,mood.y);
 }
`
const surface=`
 vec2 rip=wave(L.xz*1.69)+.2*wave(L.xz*8.1);
 float glint=pow(sat(1.-abs(rip.x-rd.y*.49)*8.),5.);
 float bend=fb(L.xz*vec2(8.,4.8)+rip*4.2);
 col=mix(vec3(.116,.552,.647),vec3(.818,.971,1.),.34*bend+.56*glint+.29*U.x);
 alpha=.255+.46*glint+.285*U.x;
 if(mood.y>.001){
  float az=atan(rd.z,rd.x)+.0886+.486*rip.y;
  vec3 glass=polarWash(az,bend,glint);
  vec3 lit=col*vec3(.862,.678,.523)+glass*(.644+.31*bend+.181*glint);
  col=mix(col,lit,mood.y);
 }
`
const tide=`
 p.y+=.014*sin(8.8*p.x+2.65*t+1.84*p.z)+.019*sin(4.7*p.z-t*2.31+.55*p.x);
`
function shore(k,material){
 const {V,grid,add,box,blob,roll,flush,tint}=k
 const slate=[.276,.314,.352],snow=[.826,.927,.985],charcoal=[.163,.192,.219]
 const middle=-18.95
 box(35.75,.01,middle,10.995,.12,20.04,slate)
 box(35.75,7.11,middle,11,.08,20.04,snow,2)
 box(41.19,3.55,middle,.084,7.16,20.04,snow,2)
 for(const z of [-28.95,-8.95])box(35.75,3.55,z,11,7.16,.06,snow,2)
 // A distant line of fractured glacier ice. The low saddle in the
 // centre leaves clear space behind the penguins on the upper terrace.
 for(let i=0;i<38;i++){
  const z=middle-10+i*.54,edge=Math.min(1,abs(z-middle)*.118)
  const x=roll(39,40.33),h=2.86+edge*(.69+.92*sin(z*.92))+roll(-.18,.51)
  const lean=roll(-.43,.6),r=roll(.46,.94),tilt=roll(-.33,.33)
  add(grid(12,7,(u,v)=>{
   const w=1-.19*v-.79*Math.pow(v,23),a=turn*u
   const ragged=w*r*(1+.061*cos(a*7+z)+.039*sin(v*13-z*4+a))
   return V(x+cos(a)*ragged+lean*v,1.12+(h-1.12)*v+tilt*cos(a)*w,z+sin(a)*ragged)
  }),snow,3,(x,y)=>.45+.23*(y-1.8))
  blob(x-.63,2.25,z,1.16,roll(.32,.71),.83,snow,3,1)
 }
 // A central diving point and two receding headlands. Keep the ledges
 // underfoot flat, and break up their exposed edges with wet outcrops.
 function terrace(front,back,z,width,y,raised){
  box((front+back)/2,y/2,z,back-front,y,width,slate)
  const count=Math.ceil(width*2.8)
  for(let i=0;i<count;i++){
   const az=z+width*((i+.5)/count-.5)
   const r=roll(.23,.62),h=roll(.199,.492)
   blob(front+.136,y-h*(raised?.87:.984),az,roll(.203,.31),h,r,tint(slate,roll(.59,1.17)),1,2)
   if(!raised)blob(front+.13,.714,az,.29,roll(.78,1.184),r*1.21,tint(slate,roll(.66,1.12)),1,1)
   if(abs(az-z)>.44*width)blob(front+.23,y-.064,az,.367,roll(.115,.269),.39,slate,1,2)
  }
  for(const side of [-1,1])for(let x=front+.18;x<back;x+=.44){
   blob(x,y*.44,z+side*width*.485,.53,y*.53,.4,tint(slate,roll(.67,1.12)),1,2)
  }
 }
 terrace(36.4,41.18,middle,19.99,2.02,false)
 terrace(33.29,37.85,middle,7.86,2.14,false)
 terrace(34.36,37.75,middle,5.48,2.64,true)
 for(const side of [-1,1]){
  const z=middle+side*6.41
  terrace(35.28,38.8,z,4.89,2.26,false)
  for(let i=0;i<21;i++){
   const off=roll(.05,9.96)
   // The rocks rise towards the two ends of the pool.
   const x=38.57-.72*off*.107
   const h=roll(.19,.48)+.044*off
   blob(x,2.47,middle+side*off,roll(.68,1.24),h,roll(.44,1.02),i%4?slate:snow,i%4?1:3,2)
  }
  for(let i=0;i<15;i++){
   const x=30.89+i*.59,z=middle+side*9.83
   blob(x,.89,z,.745,1.17,.43,slate,1,1)
   blob(x,1.93,z,.731,.69+.073*i,.568,snow,3,2)
  }
  for(let i=0;i<12;i++){
   const x=roll(36.16,37.28),z=middle+side*roll(3.19,9.29)
   blob(x,2.36,z,.66,roll(.11,.44),.58,tint(i%2?slate:charcoal,roll(.65,1.09)),1,1)
  }
 }
 for(let i=0;i<230;i++){
  const x=roll(30.44,35.64),z=roll(-28.8,-9.16),r=roll(.018,.19)
  blob(x,.087,z,r*1.31,r*.65,r,tint(slate,roll(.52,1.54)),1,0)
 }
 const lamps=polarLighting(true)
 flush(null,false,material(rock,'',{},lamps,detail+'uniform sampler2D iceFields;'+polarSky))
 add(grid(42,116,(u,v)=>V(30.264+10.88*u,level,-28.922+19.944*v)),snow,0)
 add(grid(116,1,(u,v)=>V(30.264,level+.026*(v-.5),-28.922+19.944*u)),snow,1)
 const water=flush(null,false,material(surface,tide,{transparent:true,depthWrite:false,forceSinglePass:true},lamps,polarLight))
 water.renderOrder=2
}

// A short ballistic spray above the surface and the bubble plume beneath
// are a single draw, using the same clock as the take-off animation.
function spray(k,material){
 const {add,roll,flush}=k
 for(let i=0;i<150;i++){
  const r=roll(.007,.031),a=roll(0,turn)
  add(new T.IcosahedronGeometry(r,0),[cos(a),sin(a),roll(.33,1.)],i<54?1:2,roll(0,.147))
 }
 const o=flush(null,false,material(`
  float rim=pow(sat(1.+dot(rd,norm)),1.7);
  col=vec3(.792,.949,1.)+.21*rim;
  alpha=.42+.36*rim;
 `,`
  float dt=mod(t +${divePeriod-splashAt},${divePeriod.toFixed(1)})-U.y;
  float height=U.x<1.5?dt*(B.z*3.51-4.905*dt):dt*(.811*dt-1.67)*B.z;
  float r=.045+dt*B.z*(U.x<1.5?1.142:.317);
  if(dt<0.||(U.x<1.5&&height<0.)||(U.x>1.5&&height>0.))p*=0.;
  p+=vec3(r*B.x,height,r*B.y);
 `,{transparent:true,depthWrite:false,forceSinglePass:true}))
 o.position.set(32.59,level,-18.95)
 o.renderOrder=3
 o.frustumCulled=false
 return o
}

const ease=(a,b,t)=>{
 const u=Math.min(1,Math.max(0,(t-a)/(b-a)))
 return u*u*(3-2*u)
}

export function buildPenguins({k,material,group,residents,motion}){
 const {V,flush,add}=k
 shore(k,material)
 const plume=spray(k,material)
 const shade=material(`
  col=vec3(.033,.061,.104);
  alpha=.549*(1.-smoothstep(.02,1.,length(B.xy)));
 `,'',{transparent:true,depthWrite:false,forceSinglePass:true})
 add(new T.PlaneGeometry(.77,.502).rotateX(-PI*.5),(x,y,z)=>[x/.385,z/.251,0])
 const shadow=flush(null,false,shade)
 let usedShadow=false
 const models=[]
 function bird(size,phase,ledge,kind=0){
  const pose=new T.Vector4(),body=new T.Vector4()
  const skin=material(feathers.replace('BIRD_KIND',kind+'.'),deform,{defines:{POLAR_BIRD:1}},{birdPose:{value:pose},bodyPose:{value:body}},detail+'varying float aboveWater;',joints)
  if(!models[kind])penguinBody(k,kind)
  const o=models[kind]?new T.Mesh(models[kind],skin):flush(null,false,skin)
  if(models[kind])group.add(o)
  else models[kind]=o.geometry
  // Shader centres the model on its sternum. Enclose a full flipper stroke.
  o.geometry.boundingSphere=new T.Sphere(V(0,0,0),.83)
  o.scale.setScalar(size)
  residents.push({o,model:kinds[kind],length:size})
  let patch
  if(ledge){
   patch=usedShadow?shadow.clone():shadow;usedShadow=true
   group.add(patch)
  }
  return (t,x,y,z,yaw,tilt,swim,step=0,bank=0,nod=0)=>{
   const a=t+phase,stroke=sin(a*9.1+.81*sin(a*2.1)),rest=1-swim
   const turn=.52*sin(a*1.24)+.26*sin(a*2.32)
   const swoop=rest*(.081*sin(a*1.16)+.17*abs(step))+swim*.19*stroke
   pose.set(swim,swoop,rest*turn,step)
   body.set(y,stroke,rest*(.115*sin(a*2.16)-.036+nod)+swim*.046*sin(a*3.),kind)
   o.position.set(x,y,z)
   o.rotation.set(bank+.098*step,yaw,tilt,'YZX')
   if(patch){
    patch.visible=x>33.27&&y>ledge
    patch.position.set(x,ledge+.002,z)
    patch.rotation.y=yaw
   }
  }
 }
 // The king family faces inward. Gentoo pairs greet each other, and
 // Adélies alternate between short shuffling walks and watching the pool.
 const colony=[
  [33.73,-21.46,2.14,.99,-1.89,0,1],
  [33.75,-20.61,2.14,.944,2.02,0,1],
  [33.52,-21.02,2.14,.47,2.32,.058,3],
  [34.87,-20.02,2.64,.682,-2.75,.416,2],
  [34.82,-17.96,2.64,.721,2.1,.556,2],
  [33.72,-17.11,2.14,.82,-1.81,0,0],
  [33.66,-16.23,2.14,.771,1.93,0,0],
  [35.85,-25.61,2.26,.69,2.28,.661,2],
  [35.74,-24.23,2.26,.78,-2.1,0,0],
  [35.75,-23.28,2.26,.93,-2.5,0,1],
  [35.74,-13.77,2.26,.714,2.34,.461,2],
  [35.81,-12.44,2.26,.941,-2.11,0,1],
  [35.83,-11.49,2.26,.862,1.82,0,0]
 ]
 colony.forEach(([x,z,y,h,yaw,travel,kind],i)=>{
  const place=bird(h,i*2.54,y,kind)
  motion.push(t=>{
   const a=t*.68+i,walk=travel?sin(t*10+i)*abs(cos(a)):0
   const turn=travel>.1?-PI+1.32*Math.tanh(4*cos(a)):yaw+.127*sin(a)
   const greeting=i===5||i===6?Math.pow(Math.max(0,cos(t*.418+i*.35)),14):0
   const nuzzle=i<2?Math.pow(Math.max(0,cos(t*.59+i*1.5)),6):0
   const tilt=.026*sin(2*a)-.047-.19*greeting-.106*nuzzle
   const nod=-.626*greeting-.578*nuzzle+(kind===3?.297:0)
   place(t,x+.027*walk,y+h*.46+.017*abs(walk)-.029*greeting,z+travel*sin(a),turn,tilt,0,walk,0,nod)
  })
 })
 // A winding course with two wide turns and occasional climbs to the surface.
 const path=new T.CatmullRomCurve3([
  [30.94,1.07,-13.03],[30.98,1.373,-15.88],[30.88,.83,-18.4],[30.96,1.21,-22.74],
  [31.28,.858,-25.32],[32.36,1.43,-27.31],[33.87,1.23,-26.81],
  [33.64,.77,-24.39],[31.81,.706,-22.6],[31.7,1.234,-19.78],[31.74,.724,-16.94],
  [32.16,1.28,-15.01],[33.46,.893,-13.28],[33.85,1.425,-11.45],[32.61,1.28,-10.44],[31.42,.68,-11.15]
 ].map(p=>V(...p)),true)
 const pt=V(),delta=V(),ahead=V()
 for(let i=0;i<7;i++){
  const kind=[0,2,0,1,2,0,0][i]
  const place=bird(kind===1?.97:kind===2?.692:.796+i*.009,2.76*i,0,kind)
  motion.push(t=>{
   const u=(t*.058+i/7+.007*sin(t*1.24+i)+.009*sin(t*.36+i*2.37))%1
   path.getPointAt(u,pt)
   path.getTangentAt(u,delta)
   path.getTangentAt((u+.016)%1,ahead)
   const roll=.121*sin(3*t+i)+.59*(ahead.x*delta.z-ahead.z*delta.x)
   place(t,pt.x,pt.y,pt.z,atan2(-delta.z,delta.x),Math.asin(delta.y)-PI/2,1,0,roll)
  })
 }
 const diver=bird(.851,.8,2.14)
 // The same bird returns to its launch point. No despawn or hidden reset.
 // Keyframes are in seconds, x, y, z, heading, pitch and swimming pose.
 const keys=[
  [0,33.89,2.531,-18.95,PI,-.064,0],
  [2,33.89,2.531,-18.95,PI,-.264,0],
  [3.46,33.55,2.531,-18.95,PI,-.339,0],
  [3.74,33.46,2.51,-18.95,PI,-.525,.13],
  [3.96,33.14,2.713,-18.95,PI,-1.17,.63],
  [4.19,32.849,2.464,-18.95,PI,-2.142,.973],
  [splashAt,32.59,level,-18.95,PI,-2.589,1],
  [4.77,32.522,.908,-19.214,PI*.585,-2.016,1],
  [5.4,32.65,.714,-20.124,PI*.468,-1.51,1],
  [6.8,32.606,1.212,-22.116,.13,-1.161,1],
  [7.58,32.676,1.315,-21.288,-1.513,-1.692,1],
  [9.55,32.543,.774,-17.327,-1.583,-1.546,1],
  [10.39,32.518,.914,-16.53,-2.97,-1.401,1],
  [11.36,32.653,.856,-17.644,-4.65,-1.735,1],
  [12.19,32.548,1.14,-18.831,-5.261,-.771,1],
  [12.52,32.695,1.939,-18.95,-6.28,-.604,.92],
  [12.81,33.053,2.642,-18.95,-6.28,-.643,.61],
  [13.11,33.543,2.77,-18.95,-6.28,-.453,.26],
  [13.36,33.798,2.531,-18.95,-6.28,-.327,0],
  [14.41,33.89,2.531,-18.95,-5.58,-.14,0],
  [15.84,33.89,2.531,-18.95,-PI,-.064,0],
  [divePeriod,33.89,2.531,-18.95,-PI,-.064,0]
 ]
 motion.push(t=>{
  const at=t%divePeriod
  plume.visible=at>=splashAt&&at<splashAt+2.28
  const i=keys.findIndex(p=>p[0]>at),p=keys[i-1],q=keys[i]
  const a=keys[i-2]||p,b=keys[i+1]||q,dt=q[0]-p[0],u=(at-p[0])/dt
  const sample=j=>{
   const m=q[j]===p[j]?0:dt*(q[j]-a[j])/(q[0]-a[0])
   const n=q[j]===p[j]?0:dt*(b[j]-p[j])/(b[0]-p[0])
   return p[j]+u*(m+u*(3*(q[j]-p[j])-n-2*m+u*(2*(p[j]-q[j])+m+n)))
  }
  const step=sin(at*11)*Math.max(ease(2,2.36,at)-ease(3.25,3.62,at),ease(13.74,14.23,at)-ease(15.24,15.85,at))
  diver(t,sample(1),sample(2)+.015*abs(step),sample(3),sample(4),sample(5),sample(6),step)
 })
}
