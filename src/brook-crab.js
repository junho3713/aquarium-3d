import {colony,closeSurface,portrait,tau} from './brook-kit.js'
import {section} from './anatomy.js'

const {sin,cos,abs,hypot,exp}=Math
const banks=[[-.986,-.79],[1.184,-.934],[3.523,-1.61],[-3.549,-1.1],[1.423,-1.68]]
const lengths=[.135,.115,.109,.138,.12]
const cuticle=[.33,.164,.093],bone=[.71,.493,.295],joint=[.157,.077,.042]
const black=[.021,.018,.013],palm=[.48,.206,.099]

// Project a continuous transverse rim around the branchial lobes. The
// frontal margin recedes at the two orbits and overhangs the mouthparts.
function shield({surface,V},close){
 const rings=[[.001,.073],[.55,.082],[.84,.101],[.94,.148],[.992,.191],
  [1,.2],[.966,.208],[.826,.231],[.62,.246],[.31,.254],[.001,.257]]
 const round=x=>Math.sign(x)*abs(x)**.736
 const n=close?30:10,m=close?76:24
 const profile=Array.from({length:n+1},(_,i)=>section(rings,i/n))
 surface(n,m,(u,a)=>{
  const [r,y]=profile[Math.round(n*u)]
  let x=r*round(cos(a)),z=r*round(sin(a))
  const front=Math.max(0,x)
  const orbit=exp(-((abs(z)-.57)**2*120))*front**4
  const crown=Math.max(0,(y-.18)/.077)
  const saddle=exp(-((abs(z)-.42+.2*x)**2*129))*.011
  const nape=exp(-((x+.27-.49*z*z)**2*146))*.009
  const brow=.007*front**5*cos(14*z)
  return V(.195*x-.009-.018*orbit+.009*front**5*cos(8*z),
   y-.018*orbit+brow-(saddle+nape)*crown+.0025*cos(20*z)*crown,
   .253*z*(1+.092*x-.089*x*x))
 },cuticle,0)
}

function face({oval,sweep,line},close,s){
 const sides=close?10:5,steps=close?2:1
 // The cornea is set into a socket with a lower ledge, not perched on
 // top of the animal. Mouth shields meet down the middle under the brow.
 sweep([[.128,.162,.12*s,.025],[.157,.183,.13*s,.023],
  [.181,.197,.147*s,.016],[.189,.199,.154*s,.009]],cuticle,11,sides,steps)
 oval(.187,.2,.151*s,.016,.014,.016,black,2,0,close?16:7,close?10:4)
 line([[.156,.204,.094*s,.66],[.178,.183,.123*s],[.179,.18,.154*s],
  [.16,.186,.186*s,.42]],.012,cuticle,11,sides,steps)
 oval(.173,.146,.035*s,.024,.044,.036,cuticle,11,.21,close?14:7,close?9:4)
 line([[.17,.114,.021*s],[.19,.144,.048*s,.93],[.192,.174,.041*s,.46]],.014,palm,11,sides,steps)
 line([[.182,.159,.081*s],[.21,.175,.079*s,.64],[.222,.198,.103*s,.09]],.005,bone,11,4,steps)
 if(close){
  line([[.187,.17,.082*s],[.226,.184,.102*s,.64],[.252,.219,.138*s,.09]],.0026,bone,11,4,2)
  line([[.186,.123,.034*s],[.197,.133,.016*s,.93],[.201,.159,.025*s,.7],
   [.18,.176,.061*s,.2]],.011,palm,11,6,2)
  line([[.181,.169,.015*s],[.208,.184,.009*s,.51],[.229,.187,.033*s,.16]],.005,cuticle,11,5,2)
 }
}

// Four different footprints. The stiff upper segment, a high elbow, a
// flattened penultimate segment and a recurved tip share each leg's ID.
const footprints=[
 [.073,.17,.34,.24,.476,.243,.528],
 [.008,.05,.377,.068,.512,.053,.582],
 [-.056,-.102,.36,-.154,.491,-.181,.554],
 [-.113,-.224,.306,-.289,.391,-.354,.421]
]
function legs({sweep,oval},close,s){
 for(const [i,[root,knee,width,wrist,reach,toe,span]] of footprints.entries()){
  const tag=3+i*2+(s>0?1:0),h=.196-.012*i+.012*sin(i*2.2)
  const w=width*s,d=reach*s,r=.029-.0014*i
  const rows=[[root,.122,.173*s,.014],[.55*root+.45*knee,.14,.241*s,r,r*.84],
   [knee*.94,h-.014,w*.94,r*1.14,r*.72],[knee,h,w,.019],
   [knee+.28*(wrist-knee),h-.023,w+(d-w)*.29,r*.87,r*.73],
   [knee+.51*(wrist-knee),h-.052,w+(d-w)*.55,.014],
   [knee+.71*(wrist-knee),h*.59,w+(d-w)*.77,r*.69,r*.55],
   [wrist,.061,d,.012],[wrist+.48*(toe-wrist),.035,(reach*.42+span*.58)*s,.009],
   [toe,.007,span*s,.0038],[toe+.004,.0002,(span+.002)*s,.0003]]
  if(close)rows.splice(3,1,[knee,h,w,.017],[knee+.005,h+.002,w+.009*s,.022],
   [knee+.1*(wrist-knee),h-.004,w+.018*s,.018])
  sweep(rows,(x,y,z)=>[abs(y-h),abs(y-h+.052),abs(y-.06)],tag,close?9:5,close?2:1)
  if(close){
   oval(knee,h,w,.019,.018,.017,joint,tag,0,8,5)
   oval(wrist,.06,d,.012,.011,.011,joint,tag,0,8,5)
  }
 }
}

// Use the same terminal points and alternating gait as the leg shader.
// Each shade is a tiny quad in the existing gravel-shadow draw.
export function crabContacts(animals){
 const contacts=[]
 for(const {o,batch,model,length} of animals){
  if(model!=='river-crab')continue
  const i=contacts.length/8
  const {stride,travelX,travelZ,stepCycle}=batch.material.uniforms
  for(const [leg,[,,,,,x,z]] of footprints.entries())for(const s of [-1,1]){
   const phase=(leg+(s<0?1:0))%2*Math.PI
   contacts.push({o,length,sizes:[.033,.047],x:0,z:0,opacity:0,
    update(){
     const wave=stepCycle.value[i]+phase,weight=stride.value[i]
     const step=.052*weight*sin(wave)
     this.x=(x+.004-step*travelX.value[i])*length
     this.z=((z+.002)*s-step*travelZ.value[i])*length
     this.opacity=.62*(1-weight*Math.max(0,-cos(wave)))
    }
   })
  }
 }
 return contacts
}

function claw({sweep,oval},close,s){
 const large=s>0,scale=large?1:.73
 const sides=close?12:6,steps=close?3:1
 const turn=rows=>rows.map(([x,y,z,h,w=h])=>[x,.132+(y-.132)*scale,z*s,h*scale,w*scale])
 // The propodus curves into the immobile finger. The opposing dactyl
 // pivots inside the swelling of the palm and tapers to a hooked point.
 sweep(turn([[.063,.129,.139,.016],[.105,.116,.216,.037,.032],
  [.128,.099,.291,.043,.032],[.16,.123,.33,.029],[.201,.147,.331,.049,.042],
  [.22,.144,.325,.044],[.238,.13,.305,.029]]),cuticle,1,sides,steps)
 sweep(turn([[.223,.13,.317,.013],[.252,.125,.296,.05,.039],
  [.279,.122,.251,.068,.051],[.291,.118,.205,.067,.046],
  [.298,.101,.18,.052,.038],[.308,.082,.153,.032,.027],
  [.31,.075,.121,.022,.019],[.307,.074,.081,.012,.013],
  [.297,.081,.057,.006],[.294,.086,.052,.0015]]),palm,1,sides,steps)
 sweep(turn([[.281,.159,.219,.008],[.295,.169,.192,.026,.023],
  [.309,.166,.163,.025,.019],[.314,.151,.127,.018,.014],
  [.311,.135,.09,.012,.011],[.302,.116,.064,.007],
  [.296,.106,.057,.001]]),bone,12,sides,steps)
 if(close){
  for(const [z,y,r] of [[.078,.085,.004],[.099,.089,.006],[.123,.094,.009],[.139,.099,.007]]){
   oval(.309,.132+(y-.132)*scale,z*s,r,r*scale,r,bone,1,0,7,4)
  }
  oval(.312,.132+.003*scale,.131*s,.009,.009*scale,.011,bone,12,0,8,5)
  oval(.293,.132+.032*scale,.187*s,.02*scale,.023*scale,.021,joint,1,0,10,6)
 }
}
function crab(k,close=false){
 shield(k,close)
 for(const s of [-1,1]){
  legs(k,close,s)
  claw(k,close,s)
  face(k,close,s)
 }
}

const shellSkin=`
 float a=abs(L.z);
 // Blend separate pigment projections across the curved sides and top.
 float mineral=.53*fb(19.*L.xz+individual)+.47*fb(27.*L.yz+L.x*11.);
 float grain=(n(L.xy*284.)+n(L.yz*238.)+n(L.xz*351.))*.333;
 float variation=.33*grain+.28*n(155.*L.xy-49.*L.z)+.39*mineral;
 float cool=step(2.5,individual);
 vec3 carapace=mix(vec3(.113,.051,.031),vec3(.355,.167,.083),mineral);
 carapace=mix(carapace,vec3(.076,.129,.126)*(.74+.52*mineral),cool);
 vec3 amber=mix(vec3(.361,.144,.065),vec3(.674,.412,.209),variation+.089*individual);
 float light=smoothstep(.064,.238,L.y);
 wet=.36;
 if(part==0.){
  float border=1.-smoothstep(.002,.008,abs(L.y-.199));
  float side=smoothstep(.112,.202,L.y);
  col=mix(amber*.71,carapace,side);
  float back=1.-smoothstep(-.137,.087,L.x);
  float seam=abs(a-.098+.25*L.x);
  float notch=abs(L.x+.06-1.62*a*a);
  float channels=exp(-128.*min(notch,seam))*(1.-back)*smoothstep(.204,.241,L.y);
  col*=1.-.62*channels-.3*border;
  col+=vec3(.16,.109,.056)*border;
  wet=.59;
 }else if(part==2.){
  col=vec3(.018,.016,.013)+vec3(.058,.052,.033)*grain;
  col+=vec3(.14,.181,.182)*smoothstep(.35,.89,shineDir.y);
  wet=1.19;
 }else if(part==11.){
  col=B*(.66+.34*light);
 }else if(part==1.||part==12.){
  float fingers=1.-smoothstep(.097,.207,a);
  float tips=1.-smoothstep(.061,.09,a);
  float depth=smoothstep(.182,.282,L.x);
  vec3 red=mix(vec3(.57,.18,.071),amber,.25+.54*cool);
  col=mix(carapace,red,.31+.69*depth);
  col=mix(col,vec3(.828,.684,.481),fingers*.89+.059*grain);
  col=mix(col,vec3(.137,.065,.026),.78*tips);
  col*=.76+.31*smoothstep(.077,.185,L.y);
  wet=.51;
 }else{
  float gap=min(min(B.x,B.y),B.z);
  float elbow=.54+.46*smoothstep(.002,.013,gap);
  float end=1.-smoothstep(.003,.055,L.y);
  col=mix(amber,carapace,.19+.17*mineral)*elbow;
  col+=vec3(.157,.091,.048)*exp(-332.*abs(gap-.008));
  col=mix(col,vec3(.195,.088,.033),end);
  col*=.63+.37*smoothstep(.181,.335,a);
 }
 if(part!=2.){
  col*=.66+.46*variation+.22*grain;
  col+=vec3(.192,.151,.091)*smoothstep(.634,.751,variation);
  float canopy=fb(7.9*shineDir.xz+L.xz*.84);
  float sky=smoothstep(.21,.91,shineDir.y)*smoothstep(.21,.74,canopy);
  float flash=pow(sat(dot(shineDir,vec3(.288,.826,-.483))),27.);
  col+=vec3(.196,.236,.259)*sky+vec3(.326,.371,.379)*flash*(.27+canopy);
  col*=.59+.41*smoothstep(.0,.121,L.y);
 }
`
const walk=`
 int id=int(individual);
 float side=sign(p.z);
 if(part>=3.&&part<11.){
  float wave=stepCycle[id]+3.14159265*mod(part+floor((part-3.)*.5),2.);
  float down=1.-smoothstep(.002,.176,p.y);
  float foot=down*stride[id];
  p.xz-=vec2(travelX[id],travelZ[id])*.052*foot*sin(wave);
  p.y+=.037*foot*pow(max(0.,-cos(wave)),2.);
 }else if(part==1.||part==12.){
  float inspect=smoothstep(.47,.94,sin(age*1.29+side*2.1))*(1.-stride[id]);
  if(part==12.){
   float h=side>0.?.163:.156;
   float hinge=side*(-.062+.218*inspect+.041*sin(age*3.18+side*2.41));
   mat2 rotate=mat2(cos(hinge),sin(hinge),-sin(hinge),cos(hinge));
   vec2 pivot=vec2(h,.196*side);
   p.yz=pivot+rotate*(p.yz-pivot);
   norm.yz=rotate*norm.yz;
  }
  float lift=.023*inspect+.004*sin(2.14*age+side);
  p.y+=lift*smoothstep(.104,.276,p.x);
 }
`

export function riverCrabs(context,targets){
 const {brook}=context
 const beach=banks.map(([x,z])=>brook.bottomDweller('river-crab',x,.41,z,-1.04))
 const channel=()=>new Float32Array(beach.length)
 const stride=channel(),stepCycle=channel(),travelX=channel(),travelZ=channel()
 const crabs=colony(context,'river-crab',lengths,crab,(t,o,i,size)=>{
  const animal=beach[i]
  brook.groundPose(animal,o)
  stride[i]=animal.effort
  if(!animal.effort)return
  // Measure actual travel along this scuttle in local body space. Both
  // the direction of the planted foot and the beat reverse with motion.
  const x=o.position.x-animal.from.x,z=o.position.z-animal.from.z
  const length=hypot(x,z),yaw=o.rotation.y
  stepCycle[i]=tau*length/(.232*size)
  travelX[i]=(x*cos(yaw)-z*sin(yaw))/Math.max(.00001,length)
  travelZ[i]=(z*cos(yaw)+x*sin(yaw))/Math.max(.00001,length)
 },shellSkin,walk,null,{stride:{value:stride},stepCycle:{value:stepCycle},
  travelX:{value:travelX},travelZ:{value:travelZ}})
 closeSurface(context,crabs,crab)
 portrait(context,targets,crabs,[1.406,.135,.235],[-.99,.437,-.681],{
  track:(t,out)=>{out.copy(crabs.o.position);out.y+=.022}
 })
}
