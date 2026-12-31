import {PlaneGeometry,Vector3,Vector4} from 'three'
import {headPose,PivotFeed} from './pivot-feed.js'
import {copepod} from './copepod.js'
import {holdfast} from './holdfast.js'
import {greatSeahorse} from './seahorse.js'
import {spongeBase} from './sponge-base.js'
import {nudibranch} from './nudibranch.js'

const {sin,cos,PI,pow,atan2,exp,abs,min,max}=Math,tau=2*PI
export const caseX=9.68,caseY=.93,caseD=20.38
export const closeCases={seahorse:'seahorses',nudibranch:'sponge-reef'}
// The coil is the local origin of each animal. The third coordinate
// is depth measured back from the face of the window.
const grips=[
 [-.088,.479,.203,.244,.17],[.137,.514,.284,.21,PI-.23],
 [-.757,.293,.39,.191,-.28],[.844,.33,.337,.208,PI+.27],
 [-.405,.711,.625,.175,.42],[.566,.654,.631,.183,PI+.52]
]
// Each grazing circuit is entirely within the flat crown of its own
// sponge. The projected contact shadow rotates with the same tangent.
const crowns=[[0,.389,.209,.089],[-.627,.554,.29,.071],[.622,.342,.274,.084]]
export function grazer(time,i=0,out=new Float64Array(4)){
 const [x,y,z]=crowns[i],a=.038*time+i*2.4-.65
 out[0]=x+.078*sin(a)
 out[1]=y
 out[2]=-z+.048*cos(a)
 out[3]=atan2(.048*sin(a),.078*cos(a))
 return out
}
export function macroPoint(id,t,out=new Float64Array(4)){
 if(id==='seahorse'){
  const [x,y,z,h]=grips[0]
  out[0]=x;out[1]=y+.426*h;out[2]=-z
 }else{
  grazer(t,0,out)
  out[1]+=.012
 }
 return out
}

const aim=new Vector3()
export function feedingPoint(feed,t,out,fixed=false){
 const [x,y,depth,h,yaw]=grips[0]
 const p=feed.sample(t).frame(aim,fixed)
 out[0]=x+h*(cos(yaw)*p.x+sin(yaw)*p.z)
 out[1]=y+h*p.y
 out[2]=-depth+h*(cos(yaw)*p.z-sin(yaw)*p.x)
 return out
}

const localFrame='varying vec3 stoneAxis;'
const fragment=localFrame+`
 uniform sampler2D microReef;
 uniform float grassBed;
 uniform vec4 crawlers[3];
 uniform vec4 mantle;
 vec3 sampleTile(vec2 tile,vec2 p){
  vec2 q=1.-abs(mod(p,2.)-1.);
  return texture(microReef,.5*tile+.013+.474*q).rgb;
 }
`
const bend=`
 stoneAxis=normal;
 if(uv.x>2.5&&uv.x<3.5){
  float drift=.71*t+p.z*3.1-5.8*p.y;
  p.x+=uv.y*uv.y*(.037*sin(drift)+.024*sin(drift*.64-1.2));
  p.z+=.017*uv.y*uv.y*cos(drift);
  norm.y-=.095*norm.x*uv.y*uv.y*cos(drift);
 }`
const shade=`
 float id=floor(U.x+.5);
 float back=smoothstep(.26,1.08,-L.z);
 float sunlit=.15+.85*smoothstep(.0,1.16,L.y);
 float haze=fb(vec2(L.x*2.5+L.y*.67+L.z*.812+.046*t,L.y*1.09-.02*t));
 float light=caustic(P,1.54);
 vec3 sea=mix(vec3(.028,.126,.219),vec3(.029,.218,.232),grassBed);
 vec3 shallow=mix(vec3(.139,.524,.638),vec3(.207,.626,.492),grassBed);
 vec3 waterColor=mix(sea,shallow,sunlit*(.17+.92*haze));
 if(id==5.){
  vec2 surfacePt=L.xz+vec2(.45*sign(L.x),-1.)*max(0.,1.201-L.y);
  vec2 ripple=wave(3.16*surfacePt);
  float shaft=fb(vec2(L.x*7.85+L.y*2.37+L.z*.877+.083*t,L.y*.23+.044*t));
  col=waterColor*(.53+sunlit*.59)*(.91+.15*light);
  col+=vec3(.168,.246,.221)*pow(sat(shaft+.093),5.)*sunlit;
  col*=1.-.19*smoothstep(.88,1.27,abs(L.x));
  float reflected=fb(surfacePt*vec2(4.77,12.61)+ripple*2.24);
  vec3 surface=waterColor*(.24+1.63*reflected)+vec3(.41,.57,.52)*pow(sat(.11+reflected),6.);
  col=mix(col,surface,smoothstep(1.162,1.202,L.y));
 }else{
  vec2 p=L.xz+vec2(.307,.784)*L.y;
  vec2 q=L.xy+vec2(.08,.04)*L.z;
  vec3 rock=sampleTile(vec2(0,1),q*3.42);
  vec3 mat=B;
  float mask=1.;
  if(id==0.){
   mat*=sampleTile(vec2(0),p*3.97+.052*fb(p*5.));
   mask=U.y;
   if(mantle.w>0.){
    vec2 q=L.xz-mantle.xy;
    q.y+=q.x*mantle.z;
    vec2 pen=q/vec2(.184,.091);
    mask*=1.-mantle.w*(.58*exp(-dot(pen,pen))+.42*exp(-.29*dot(pen,pen)));
   }
  }else if(id==1.){
   vec3 sidewall=sampleTile(vec2(0,1),L.zy*4.32);
   // Blend local projections in the same space as the stone coordinates.
   vec3 axes=pow(abs(stoneAxis),vec3(3.1));
   axes/=max(.001,axes.x+axes.y+axes.z);
   vec3 alga=rock*axes.z+sidewall*axes.x+sampleTile(vec2(0,1),L.xz*4.03)*axes.y;
   mat*=(.053+1.21*alga)*(.39+.75*U.y);
  }else if(id==2.){
   vec3 pores=mix(sampleTile(vec2(1,0),q*4.17),sampleTile(vec2(1,0),p*4.9),smoothstep(.21,.87,top));
   mat*=mix(pores,vec3(.217,.082,.061),.18)*U.y;
  }else if(id==3.){
   vec2 vein=vec2(B.x*.29,U.y*.94);
   vec3 blade=sampleTile(vec2(1),vein);
   mat=blade*vec3(.87,1.11,.84)*B.g*mix(.34,1.31,smoothstep(.02,1.15,U.y));
   mat+=vec3(.052,.084,.038)*U.y;
   mat*=1.-.25*exp(-47.*abs(B.x-.5));
  }else if(id==4.){
   mat*=.68+.56*fb(q*86.)+rock*.28;
   mask=U.y;
  }else if(id==6.){
   // A broad, irregular patch of living sponge over pink coralline rock.
   float clouds=fb(p*24.+L.x*1.7);
   float flatness=smoothstep(.23,.81,abs(norm.y));
   rock=mix(rock,sampleTile(vec2(0,1),L.zy*4.32),smoothstep(.39,.85,abs(stoneAxis.x)));
   vec3 alga=mix(rock,sampleTile(vec2(0,1),p*5.3),flatness);
   vec3 pore=mix(sampleTile(vec2(1,0),q*4.17),sampleTile(vec2(1,0),p*6.6),flatness);
   mat*=mix(alga,pore,smoothstep(.39,.64,clouds+.082*alga.r))*(.69+.34*clouds)*U.y;
   for(int i=0;i<3;i++){
    vec4 a=crawlers[i];vec2 delta=L.xz-a.xy;
    vec2 rot=vec2(dot(delta,a.zw),dot(delta,vec2(-a.w,a.z)));
    rot/=vec2(.038,.013);
    mask*=1.-.68*exp(-dot(rot,rot))-.24*exp(-dot(rot,rot)*.23);
   }
  }else if(id==7.){
   mat*=sampleTile(vec2(0),L.xy*3.97)*(.39+.31*smoothstep(.0,.071,L.y));
  }
  // Texture relief is stable on the objects when the light moves.
  float ht=dot(mat,vec3(.31,.59,.1));
  vec3 ax=dFdx(P),ay=dFdy(P);
  vec3 dx=cross(ay,norm),dy=cross(norm,ax);
  float den=dot(ax,dx);
  vec3 slope=(dFdx(ht)*dx+dFdy(ht)*dy)*sign(den)/max(1.e-10,abs(den));
  vec3 normalW=normalize(norm-.00116*slope*inversesqrt(1.+.000004*dot(slope,slope)));
  vec3 key=normalize(vec3(-.41,.87,.31));
  float diffuse=.37+.58*max(0.,dot(key,normalW))+.22*top;
  float rim=pow(1.-abs(dot(rd,normalW)),3.);
  col=mat*mask*(diffuse+rim*.21)*(.82+light*.29+.18*haze);
  col*=vec3(.846,1.02,1.07);
  col+=vec3(.016,.037,.042)+rim*vec3(.034,.085,.116);
  col=mix(col,waterColor,.72*back+.13*smoothstep(1.,4.,d));
  if(id==6.)col*=1.24;
  col*=.71+.29*smoothstep(.023,.18,L.y);
  if(id<.5||id==7.)col*=1.22;
 }
`

const sandLevel=(x,z)=>.058+.017*sin(5*x+z*8)+.005*cos(13*z-7*x)+.003*sin(37*x+z*26)
function tank(k,grass){
 const {grid,add,V,blob,roll}=k
 const white=[1,1,1]
 const bays=grass?[[-.72,-.34,.25],[-.029,-.285,.245],[.816,-.36,.279]]:
  crowns.map(([x,,z])=>[x,-z,.283])
 add(grid(52,21,(u,v)=>{
  const x=2.51*(u-.5),z=-1.074*v
  return [x,sandLevel(x,z),z]
 }),grass?[.94,1,.884]:[.746,.875,.935],0,(x,y,z)=>{
  let shade=.93
  for(const [cx,cz,r] of bays)shade*=1-.87*exp(-((x-cx)**2+(z-cz)**2)/(1.42*r*r))
  return shade
 })
 // Continue the front surface down into the lower rubber gasket.
 add(grid(52,1,(u,v)=>{
  const x=2.51*(u-.5)
  return [x,v?sandLevel(x,0):-.01,0]
 }),[.83,.82,.79],7)
 add(new PlaneGeometry(2.51,1.241).translate(0,.6,-1.068),white,5)
 for(const sign of [-1,1])add(new PlaneGeometry(1.074,1.241).rotateY(sign*PI/2).translate(sign*1.253,.6,-.536),white,5)
 add(new PlaneGeometry(2.51,1.074).rotateX(PI/2).translate(0,1.201,-.536),white,5)
 for(const side of [-1,1]){
  for(let i=0;i<7;i++){
   const depth=-.165-.109*i
   const h=(grass?.12:.23)+.058*i+roll(-.068,.13)
   const tint=grass?[.63,.81,.551]:[.933,.762,1.018]
   blob(side*roll(1.074,1.156),.058,depth,.107,h,.137,tint,1,3)
  }
 }
 for(let i=0;i<28;i++){
  const x=roll(-1.17,1.17),y=roll(.095,.26)+(abs(x)>.92?.18:.0)
  blob(x,.04,-roll(.602,.862),roll(.104,.228),y,.147,grass?[.65,.83,.61]:[.985,.83,1.03],1,3)
 }
 for(let i=0;i<132;i++){
  const x=roll(-1.18,1.18),z=roll(-.49,-.046),r=roll(.005,.022)
  const y=sandLevel(x,z)-.002
  blob(x,y,z,r,r*roll(.39,.81),r*.79,k.pick([[1.62,1.56,1.25],[.66,.69,.58],[.817,.67,.66]]),1,0)
 }
}

function eelgrass(k){
 const {roll,grid,add}=k
 function blade(x,z,height,bend){
  const lean=roll(-.061,.061),angle=roll(0,PI),w=roll(.005,.018),hue=roll(.63,1.32)
  add(grid(3,12,(u,v)=>{
   const a=angle+2.4*sin(3.12*v+angle),r=w*(u*2-1)*(1-.86*pow(v,19))
   const arc=v*v*bend+.036*sin(v*7+angle)*v
   return [x+arc+r*cos(a),.035+v*height-.021*v*v*abs(bend),z+lean*v+r*sin(a)]
  }),(_x,_y,_z,i)=>[(i%4)/3,hue,0],3,(_x,_y,_z,i)=>Math.floor(i/4)/12)
 }
 for(let i=0;i<37;i++){
  const x=roll(-1.04,1.04),z=roll(-.91,-.56),height=roll(.445,1.129)
  for(let j=0;j<8;j++)blade(x+roll(-.041,.041),z,height*roll(.46,1),roll(-.17,.18))
 }
 for(let i=0;i<18;i++){
  const x=(i%2?1:-1)*roll(.292,1.13),z=roll(-.453,-.18)
  for(let j=0;j<6;j++)blade(x,z,roll(.19,abs(x)>.942?.79:.323),roll(-.112,.109))
 }
}

// A branching holdfast crosses the coil along its axis. It turns up
// *behind* the animal so the strand cannot clip through its belly.
function meadow({group,k,material,residents,motion},feed){
 const {grid,blob}=k
 eelgrass(k)
 const horse=greatSeahorse({grid,material})
 for(const [i,[x,y,depth,h,yaw]] of grips.entries()){
  const z=-depth,o=horse({tone:[.09,.57,.85,.22,.48,.99][i],phase:2.29*i+.37})
  o.position.set(x,y,z)
  o.rotation.y=yaw
  o.scale.setScalar(h)
  group.add(o)
  residents.push({o,model:'seahorse',length:h,featured:!i})
  const m=o.material.uniforms
  if(i)motion.push(t=>headPose(t,m.seaPhase.value,m.seaHead.value,m.seaLean.value))
  else{
   m.t=feed.time
   m.seaHead.value=feed.head
   m.seaLean.value=feed.lean
   m.seaBite.value=feed.bite
   const prey=copepod({grid,material})
   prey.renderOrder=1
   o.add(prey)
   // Compile with the tank once, then skip the hidden plankton entirely.
   let primed=false
   prey.onAfterRender=()=>{primed=true}
   motion.push(t=>{
    feed.sample(t)
    prey.visible=!primed||feed.size>.00001
    if(!prey.visible)return
    prey.position.copy(feed.food)
    prey.scale.setScalar(max(.000001,feed.size))
    prey.rotation.set(.19*feed.kick,feed.yaw,feed.pitch,'YZX')
    prey.material.uniforms.copeTime.value=feed.time.value
    prey.material.uniforms.copeKick.value=feed.kick
   })
  }
  const root=holdfast(k,i,grips[i])
  blob(root.x,.015,root.z,.135,.153,.111,[1,.94,.648],1,3)
 }
}

export function cups(k,x,y,z,n){
 const {add,grid,roll,tint}=k
 const rings=[[0,.74],[.37,1],[.81,.81],[.969,.715],[1,.631],[.986,.517],[.91,.467],[.67,.31],[.527,0]]
 for(let i=0;i<n;i++){
  const a=2.4*i,r=.027*Math.sqrt(i),u=x+r*cos(a),w=z+r*sin(a)
  const size=roll(.014,.027),h=roll(.051,.117)+size,tilt=roll(-.036,.036)
  add(grid(13,8,(p,q)=>{
   const [t,b]=rings[Math.round(q*8)],bore=size*b*(1+.091*sin(p*3*tau+i))
   const hole=h+.008*cos(p*tau+i)+.003*sin(p*3*tau)
   return [u+tilt*t*t+bore*cos(p*tau),y+t*hole,w+.023*sin(a)*t*t+bore*sin(p*tau)]
  }),tint([1.19,1.52,1.11],roll(.84,1.15)),2,(_x,_y,_z,j)=>[.55,.87,1.03,1.28,1.54,1.21,.614,.279,.067][Math.floor(j/14)])
 }
}

// Fan-shaped colonies grow towards the side light. Preserve the
// continuity of each axis where new branches bud from a parent.
export function fan(k,x,z,h,color){
 const {V,grid,roll,add,tint}=k
 function grow(p,angle,r,level){
  const scale=h*(1+.047*level)*roll(.098,.164)
  const angle2=angle+roll(-.28,.29)
  const dir=V(sin(angle2),cos(angle2),roll(-.157,.157)).multiplyScalar(scale)
  const q=p.clone().add(dir)
  const a=dir.clone().normalize(),b=V(0,0,1).cross(a).normalize(),c=b.clone().cross(a)
  const curve=roll(-.24,.24)*scale,lum=roll(.86,1.12)
  const end=level?r*.747:0
  add(grid(5,4,(u,v)=>{
   const w=(end*v+(1-v)*r)*(1+.14*sin(3*tau*v+level))
   return p.clone().lerp(q,v).addScaledVector(b,w*cos(tau*u)+sin(PI*v)*curve).addScaledVector(c,w*sin(tau*u))
  }),tint(color,lum*(1.53-.143*level)),4,(_x,_y,_z,i)=>.8+.078*Math.floor(i/6))
  if(!level)return
  const next=Math.max(-.95,Math.min(.95,.68*angle2+(x<0?.088:-.088)))
  grow(q,next+roll(.083,.523),end,level-1)
  grow(q,next-roll(.166,.58),end,level-1)
  if(level>2&&level<5&&roll(0,1)>.56)grow(q,next+.042,end*.8,level-1)
 }
 grow(V(x,.032,z),x<0?.262:-.241,h*.014,6)
}

function plankton({k,material}){
 const {add,roll}=k
 for(let i=0;i<197;i++){
  const r=roll(.0005,.0022)
  const x=roll(-1.17,1.17),z=roll(-1.03,-.087)
  const g=new PlaneGeometry(2*r,2*r).translate(x,roll(.081,1.15),z)
  const st=g.attributes.uv
  add(g,(_x,_y,_z,j)=>[st.getX(j),st.getY(j),i],roll(.19,.43))
 }
 const mist=k.flush(null,false,material(`
  float r=length(B.xy-.5);
  alpha=(1.-smoothstep(.09,.5,r))*U.x*(.62+.38*cos(B.z*34.+.8*t));
  col=vec3(.933,1.,.836);
 `,`
  p.x+=.061*sin(t*.18+B.z);
  p.y+=.054*sin(t*.25+7.11*B.z);
 `,{transparent:true,forceSinglePass:true,depthWrite:false}))
 mist.renderOrder=2
}

function spongeGarden({k,group,material,residents,motion},crawlers){
 const {grid,blob,roll,colony}=k
 const create=nudibranch({grid,material})
 for(const [i,crown] of crowns.entries()){
  const length=crown[3]
  const o=create({phase:1.35*i,tone:i*.475})
  o.scale.setScalar(length)
  group.add(o)
  residents.push({o,model:'nudibranch',length,featured:!i})
  const pose=new Float64Array(4)
  motion.push(t=>{
   const [x,y,z,angle]=grazer(t,i,pose)
   o.rotation.y=angle
   o.position.set(x,y-.00021,z)
   crawlers[i].set(x,z,cos(angle),-sin(angle))
  })
  spongeBase(k,i,crown)
 }
 fan(k,-.934,-.639,.923,[.898,.446,.126])
 fan(k,-.723,-.766,.673,[.842,.168,.268])
 fan(k,.799,-.732,1.058,[.959,.214,.097])
 fan(k,.583,-.824,.791,[.953,.661,.312])
 for(let i=0;i<15;i++){
  const x=(i%2?1:-1)*roll(.173,1.071),z=roll(-.894,-.656)
  const h=roll(.27,.726)
  blob(x,.118,z,.147,h*.632,.136,[1.057,.97,.91],1,3)
  if(i%3===2)cups(k,x,h*.413+.092,z+.047,8)
  else colony(x,h*.417+.078,z,h*.59,true)
 }
}

export function finishTank(args,green,crawlers=crowns.map(()=>new Vector4()),shadow=new Vector4()){
 const extra={grassBed:{value:green},crawlers:{value:crawlers},mantle:{value:shadow}}
 args.k.flush(null,false,args.material(shade,bend,{},extra,fragment,localFrame))
 plankton(args)
}
export function microHabitat(side,feed){
 return args=>{
  const {group,k}=args
  group.position.set(side*caseX,caseY,-caseD)
  const grass=side>0
  const crawlers=crowns.map(()=>new Vector4())
  tank(k,grass)
  if(grass)meadow(args,feed??new PivotFeed())
  else spongeGarden(args,crawlers)
  finishTank(args,+grass,crawlers)
 }
}
