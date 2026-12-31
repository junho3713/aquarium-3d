import {colony,closeSurface,portrait,tau} from './brook-kit.js'

const {sin,cos}=Math
const centres=[.481,-.26,-.817,1.724,2.746,3.984,-3.149,-4.26]
const legX=[.308,-.127,-.596],legZ=[.254,.786,.639]
const size=.067
// Match the two travelling waves in creekSurface. The waterfall term
// has decayed to less than half a millimetre at the near bank.
export const waterY=(x,z,t)=>1.65+.008*sin(4.6*x-3.61*z-1.8*t)+.004*cos(6.31*z+1.8*x+.95*t)
const beat=i=>5.32+.13*(i%5)
const phase=(t,i)=>t*beat(i)+2.837*i
const course=i=>i%2?-1:1
// Modulate distance, not heading. The middle legs push back at peak
// forward speed. Recovery almost stops the drift without reversing it.
function glide(t,i){
 return t*(.789+.031*(i%4))+i*2.14+.124*sin(phase(t,i))
}
export function striderPose(t,out,i=0){
 const a=glide(t,i),x=centres[i]+.17*sin(a),z=-.971-.246*(i%4)+course(i)*.142*cos(a)
 return out.set(x,waterY(x,z,t),z)
}

// Heights are stored in body units for the leg shader. The same six
// contact points feed the menisci in the existing weather pass.
export function paddle(t,o,i,feet,lift,swing,wakes){
 const a=glide(t,i),row=phase(t,i),pull=-.184*sin(row)
 const turn=course(i),rudder=turn*(.031+.024*cos(row))
 const yaw=Math.atan2(turn*.142*sin(a),.17*cos(a)),s=sin(yaw),c=cos(yaw)
 const at=striderPose(t,o.position,i)
 o.rotation.y=yaw
 swing[i]=pull
 swing[8+i]=rudder
 for(let j=0;j<6;j++){
  const k=j>>1,side=j%2?1:-1,index=6*i+j
  const u=legX[k]+(k===1?pull:k===2?side*rudder:0),v=side*legZ[k]
  const x=at.x+size*(u*c+v*s),z=at.z+size*(v*c-u*s)
  const y=waterY(x,z,t)
  lift[index]=(y-at.y)/size
  feet[4*index]=x
  feet[4*index+1]=y
  feet[4*index+2]=z
  feet[4*index+3]=k===1?.76+.24*cos(row):k===0?.46:.84
 }
 // Sample the last power stroke directly, so a ripple stays behind
 // when the insect glides on or the observer seeks to a new time.
 const age=row/tau-Math.floor(row/tau),then=t-age*tau/beat(i)
 const b=glide(then,i),angle=Math.atan2(turn*.142*sin(b),.17*cos(b))
 for(let j=0;j<2;j++){
  const index=(2*i+j)*4,u=legX[1],v=j?legZ[1]:-legZ[1]
  wakes[index]=centres[i]+.17*sin(b)+size*(u*cos(angle)+v*sin(angle))
  wakes[index+1]=-.971-.246*(i%4)+turn*.142*cos(b)+size*(v*cos(angle)-u*sin(angle))
  wakes[index+2]=age
  wakes[index+3]=.078+.009*(i%3)
 }
}

function strider({oval,line,sweep},close){
 const bronze=[.164,.105,.052],ink=[.047,.037,.026],sand=[.774,.652,.391]
 const n=close?12:6,m=close?8:4,r=close?8:4,steps=close?2:1
 sweep([[-.451,.096,0,.001],[-.389,.096,0,.018,.021],[-.234,.099,0,.025,.036],
  [-.087,.102,0,.026,.041],[-.026,.109,0,.038,.046],[.066,.112,0,.041,.053],
  [.149,.117,0,.049,.052],[.205,.116,0,.028,.03],[.246,.115,0,.042,.04],
  [.286,.112,0,.033,.031],[.317,.1,0,.004]],bronze,0,close?20:8,steps)
 // The folded rostrum, the pale sides of the thorax and the longitudinal
 // seam between the two overlapping forewings remain visible on approach.
 line([[.307,.104,0],[.292,.077,0],[.234,.06,0,.82],[.155,.059,0,.18]],.01,ink,0,r,steps)
 for(const s of [-1,1]){
  oval(.252,.127,s*.035,.025,.024,.019,ink,2,.08,n,m)
  line([[.287,.119,.021*s],[.368,.148,.066*s,.77],[.445,.171,.127*s,.57],
   [.516,.164,.211*s,.38],[.567,.155,.248*s,.07]],.007,ink,3,r,steps)
  line([[.197,.123,.032*s,.14],[.149,.122,.051*s],[.063,.116,.052*s],
   [-.062,.107,.044*s,.81],[-.209,.101,.038*s,.49],[-.367,.097,.024*s,.04]],.009,sand,0,r,steps)
  if(close){
   sweep([[-.411,.103,.006*s,.002],[-.319,.118,.011*s,.005,.016],
    [-.115,.133,.014*s,.009,.023],[-.042,.141,.022*s,.012,.023],
    [.06,.148,.031*s,.009,.014],[.113,.154,.016*s,.002]],
    [.097,.069,.033],0,10,3)
   line([[-.396,.11,.006*s,.1],[-.228,.135,.022*s,.71],[-.046,.15,.031*s],[.07,.155,.031*s,.11]],.0024,sand,0,5,3)
   oval(.141,.148,.012*s,.056,.018,.033,bronze,0,.037,14,8)
   for(let i=0;i<6;i++){
    const h=.05*(i+1)
    line([[-h,.112,.04*s,.2],[-h-.013,.093,(.042-h*.04)*s,.67],[-h-.023,.079,.011*s,.08]],.004,ink,0,5)
   }
  }
  for(let j=0;j<3;j++){
   const x=.17-.168*j,z=legZ[j],u=legX[j]
   const tag=4+j*2+(s>0?1:0)
   // Short forelegs grasp prey. Long middle oars and a trailing
   // pair of rudders rest on the surface from ankle to toe.
   const knee=[x+[.123,.042,-.178][j],j===0?.136:.172,z*.54*s,.73]
   line([[x,.102,.027*s],[x+.011,.103,.089*s,.84],knee,
    [knee[0]-.003,knee[1]-.006,knee[2]+.018*s,.62],
    [u+.024,.024,(z-.069)*s,.423],[u,.006,z*s,.39],
    [u-.031,.004,(z+.053)*s,.25],[u-.047,.014,(z+.077)*s,.03]],.013,ink,tag,r,steps)
   if(close){
    oval(x,.099,.054*s,.023,.018,.024,bronze,tag,.02,10,7)
    oval(knee[0],knee[1],knee[2],.011,.012,.013,bronze,tag,0,10,6)
   }
  }
 }
}
const cuticle=`
 float seam=.5+.5*cos(223.*L.x+L.z*16.);
 wet=.34;
 col*=.66+.38*dust+.21*mottling;
 if(part==0.){
  col*=.86+.18*seam;
  col+=vec3(.109,.13,.144)*edgeLight;
  float wing=step(L.x,.088)*smoothstep(.113,.132,L.y);
  col=mix(col,col*vec3(.56,.79,.91),wing);
  col+=vec3(.022,.032,.033)*wing*mottling;
  wet=.61;
 }
 if(part==2.){
  col*=.24+.37*dust;
  wet=.97;
 }
`
const stroke=`
 if(part>=4.){
  int leg=int(part)-4;
  int pairIndex=leg/2;
  float reach=pairIndex==0?.254:(pairIndex==1?.786:.639);
  float extension=clamp((abs(p.z)-.06)/(reach-.06),0.,1.);
  if(pairIndex==1)p.x+=oarPull[int(individual)]*extension;
  if(pairIndex==2)p.x+=sign(p.z)*oarPull[8+int(individual)]*extension;
  p.y+=footLift[6*int(individual)+leg]*extension;
 }else if(part==3.)p.z+=.021*sin(age*4.7+p.z)*smoothstep(.3,.56,p.x);
`

export function waterStriders(context,targets){
 const feet=context.striderFeet=new Float32Array(48*4)
 const wakes=context.striderWakes=new Float32Array(16*4)
 const lift=new Float32Array(48),swing=new Float32Array(16)
 const walker=colony({...context,animatedReach:1.06},'strider',centres.map(()=>size),strider,
  (t,o,i)=>paddle(t,o,i,feet,lift,swing,wakes),cuticle,stroke,null,
  {footLift:{value:lift},oarPull:{value:swing}})
 closeSurface(context,walker,strider)
 portrait(context,targets,walker,[1.89,.139,.194],[.481,1.65,-.97],{track:striderPose,still:[1.91,.371,.781]})
}
