import * as T from 'three'
import {anatomy,section} from './anatomy.js'
import {shapes} from './marine-forms.js'

const {sin,cos,PI,abs,max,min,atan2}=Math
const amber=[.741,.306,.143],rust=[.565,.232,.143],cream=[.812,.673,.536]
const pink=[.814,.402,.244],joint=[.241,.122,.094],horn=[.198,.125,.098]
const bed=.245
const colony=[
 // centre x, depth, scale, yaw, walking amplitude
 [16.18,11.42,1.02,-.39,.194],
 [18.74,9.34,.759,1.27,.089],
 [13.47,10.21,.684,.41,.109]
]

// Four pairs of long walking legs grow from the sides, behind the two
// forward chelipeds. Foot positions are reused by the moving contact shadows.
function spider(k){
 const {V,roll}=k,{sweep,surface}=anatomy(k),{oval}=shapes(k)
 const feet=[]
 // Pear-shaped shield, widest behind the gastric region.
 const rows=[
  [-.323,.026,.877,.786],[-.269,.132,.918,.702],[-.19,.211,.976,.661],
  [-.074,.29,1.03,.626],[.062,.346,1.056,.632],[.184,.322,1.036,.664],
  [.281,.236,.973,.683],[.342,.108,.912,.762],[.349,.003,.86,.821]
 ]
 function shield(u,a){
  const [z,w,hi,lo]=section(rows,u),c=cos(a),s=sin(a)
  const bump=.009*sin(79*z+11*s)*sin(25*s)+.016*cos(12*s)*sin(10*u)
    -.009*Math.exp(-((z+.103+.11*s*s)**2)/.00022)+.018*cos(s*8)*sin(PI*u)
  const y=lo+(hi-lo)*(.36+(c<0?.36*c:.64*Math.pow(c,.71)))+bump*max(0,c)
  return V(w*s,y,z)
 }
 surface(42,38,shield,(x,y)=>y<.751?cream:amber,1)
 function spur(p,v,r,color,id){
  const end=p.clone().add(v),mid=p.clone().lerp(end,.34)
  sweep([[...p,r],[...mid,.69*r],[...end,.0004]],color,id,5,1)
 }
 for(let i=0;i<88;i++){
  const a=roll(-1.51,1.51),u=roll(.114,.877),p=shield(u,a)
  const r=roll(.008,.021)
  p.y-=.006
  spur(p,V(r*sin(a)*1.58,r*roll(1.32,3.09),r*(u-.47)*1.9),r,i%4?pink:cream,1)
 }
 // Taper each rigid segment into a pale calcified socket. The middle
 // is gently bowed and carries a line of small lateral spurs.
 function segment(a,b,r,id,tip=false,spines=0){
  const at=(f,w)=>{
   const p=a.clone().lerp(b,f)
   p.y+=r*.29*sin(PI*f)
   return [...p,w*r,w*r*.865]
  }
  const tint=(x,y,z,i)=>{
   const j=i%7
   if(tip)return j>=4?horn:pink
   return [joint,rust,pink,amber,rust,pink,joint][j]
  }
  sweep([at(-.028,.29),at(.041,.94),at(.174,1.03),at(.496,.85),
   at(.811,tip?.31:.74),at(.964,tip?.113:.87),at(1.012,tip?.009:.52)],tint,id,9,1)
  if(!tip)oval(...b,r*.83,r*.79,r*.84,pink,id,0,8)
  for(let i=0;i<spines;i++){
   const p=a.clone().lerp(b,.119+.731*i/spines),s=Math.sign(p.x)
   spur(p,V(s*r*.74,r*1.73,-r*.61),r*.332,cream,id)
  }
 }
 for(const side of [-1,1]){
  const P=(x,y,z)=>V(side*x,y,z)
  // Twin rostral spines, dark pedunculate eyes, and a small moving
  // cluster of mouthparts below the antennules.
  spur(P(.041,.876,-.249),P(.027,.075,-.196),.037,pink,1)
  segment(P(.089,.842,-.219),P(.164,.882,-.313),.038,1)
  oval(...P(.169,.885,-.327),.026,.024,.025,[.027,.021,.019],10,0,12)
  oval(...P(.177,.894,-.348),.005,.005,.005,[.897,.911,.929],10,0,7)
  for(let i=0;i<5;i++){
   const x=.021+.021*i
   sweep([[...P(x,.82,-.272),.019],[...P(x*1.16,.754,-.319),.016],
    [...P(.55*x,.674,-.289),.007]],i%2?rust:cream,9,6)
  }
  for(const d of [-1,1])sweep([[...P(.084,.811,-.285),.009],
   [...P(.108,.8,-.412),.005],[...P(.146+d*.053,.828+d*.023,-.542),.001]],cream,9,5)
  for(let i=0;i<4;i++){
   const id=3+i,z=-.157+.109*i
   const reach=[1.47,1.658,1.569,1.154][i]+side*.037*sin(2.3*i+.4)
   const depth=[-.772,-.134,.511,1.076][i]+side*.061*cos(2.1*i)
   const a=P(.134,.728,z),b=P(.341,.75,z*1.42)
   const knee=P(.632*reach,1.417-.096*i+.058*side*cos(1.57*i),.598*depth)
   const heel=P(.933*reach,.833-.051*i+.056*side*sin(i*1.1),.842*depth)
   const ankle=P(reach,.269,.971*depth),tip=P(reach-.065,.003,depth)
   segment(a,b,.075,id)
   segment(b,knee,.059-.003*i,id,false,7)
   segment(knee,heel,.047-.002*i,id,false,3)
   segment(heel,ankle,.037-.002*i,id)
   segment(ankle,tip,.025,id,true)
   spur(knee,P(.044,.081,-.023),.033,pink,id)
   feet.push({b,knee,heel,tip,id})
  }
  // One claw is raised higher. Fixed and moving fingers oppose each
  // other across the open gap, with small teeth on their inner edges.
  const drop=side===1?0:.34
  const a=P(.128,.725,-.131),b=P(.275,.696,-.316)
  const elbow=P(.763,1.152-drop*.41,-.664),wrist=P(.641,.853-drop,-.986)
  segment(a,b,.074,7)
  segment(b,elbow,.066,7,false,8)
  segment(elbow,wrist,.054,7,false,4)
  const palm=P(.466,1.131-drop,-1.09)
  sweep([[...wrist,.035,.035],[...P(.582,.912-drop,-1.02),.069,.061],
   [...P(.51,1.036-drop,-1.06),.084,.068],[...palm,.052,.056]],pink,7,12,3)
  for(const dir of [-1,1]){
   const id=dir===1?8:7
   const at=u=>P(.464-.154*u+dir*(.05+.042*sin(u*3.34)),1.111+.236*u-drop,-1.089-.072*u)
   sweep([0,.22,.53,.836,1].map((u,i)=>[...at(u),[.047,.039,.027,.017,.002][i]]),
    (x,y,z,i)=>i%9>=6?horn:amber,id,8)
   for(let i=0;i<5;i++)spur(at(.19+.128*i),P(-dir*(.053-.005*i),.002,0),.013,cream,id)
  }
 }
 return feet
}

const joints=`
 uniform vec2 feet[8];
 uniform float phase;
`
const gait=`
 float part=U.x;
 float a=t+phase;
 if(part>=3.&&part<=6.){
  vec2 stepOffset=feet[int(part)-3+(p.x>0.?4:0)];
  float reach=smoothstep(.34,1.06,abs(p.x));
  // Load passes from the fixed foot through the elbow to the shoulder.
  p.x+=reach*stepOffset.x*(1.-.48*smoothstep(.26,1.31,p.y));
  p.y+=reach*stepOffset.y;
 }else if(part==7.||part==8.){
  float s=sign(p.x);
  float reachWeight=smoothstep(.32,1.06,-p.z);
  float lift=.061*sin(.83*a+1.31*s)-.14*(1.-cos(phase+.63*s));
  p.y+=lift*reachWeight;
  p.x+=s*.094*sin(.35*a+phase+1.2*s)*reachWeight;
  if(part==8.)p.x+=s*.037*sin(1.58*a+2.5*s)*smoothstep(1.095,1.36,p.y+(s<0.?.34:0.));
 }else if(part==9.){
  p.y+=.026*sin(2.7*a+p.x*7.)*smoothstep(.29,.54,-p.z);
  p.x+=.009*sin(5.8*a+p.x*21.)*smoothstep(.28,.36,-p.z);
 }
 p.y+=.009*sin(a*1.21)*smoothstep(.39,.71,p.y);
`
const shell=`
 // Mineral staining, pale patches and pinprick pits in rest space.
 // Keep the pigment pattern on the cuticle when the animal steps.
 vec2 q=L.xy+L.z*vec2(.681,-.516)+phase;
 vec2 v=L.zy+L.x*vec2(-.58,.433)-phase;
 float id=floor(U.x+.5);
 float bloom=fb(q*7.2+.57*fb(v*9.));
 vec3 scan=habitatTex(vec2(1.,1.),v*.96+bloom*.032);
 float flakes=fb(v*23.+vec2(bloom,scan.g)*1.09);
 float edge=smoothstep(.522,.665,.68*bloom+.32*flakes);
 float freckles=smoothstep(.617,.76,flakes);
 float grain=n(q*377.);
 float pits=smoothstep(.672,.821,n(q*135.+flakes));
 float worn=smoothstep(.12,.6,B.r);
 vec3 base=B*mix(vec3(.562,.493,.435),vec3(1.08,.974,.913),smoothstep(.24,.6,bloom));
 base=mix(base,vec3(.873,.772,.649),worn*sat(.69*edge+.72*freckles));
 base*=.763+.24*scan+.134*grain+.122*flakes-.147*pits;
 vec3 detail=microNormal(P,norm,.0021*flakes+.0016*grain+.003*scan.g-.001*pits);
 float light=sat(dot(detail,normalize(vec3(.31,.93,-.29))));
 float gloss=pow(sat(dot(reflect(rd,detail),normalize(vec3(.13,.933,-.37)))),18.);
 float ca=caustic(P,1.89);
 float cavity=(1.-smoothstep(.15,.49,length(L.xz)))*(1.-smoothstep(.671,.86,L.y));
 col=base*(vec3(.471,.512,.653)+.432*light+.152*top+.192*ca);
 col*=1.-.48*cavity;
 col+=vec3(.238,.411,.624)*(.364*gloss+.163*pow(sat(1.+dot(rd,norm)),2.81));
 if(id==10.)col=B+.64*gloss;
 vec3 attenuation=exp(-vec3(.059,.034,.012)*max(.0,d-2.8));
 col=mix(vec3(.008,.163,.395),col,attenuation);
 col=mix(col,vec3(.019,.194,.416),.055+.185*smoothstep(4.4,9.1,d));
`

const basin=`
 float id=floor(U.x+.5);
 float ca=caustic(P,2.25);
 float height=sat(L.y/4.6);
 vec2 q=L.xy+vec2(.71,.37)*L.z;
 float grain=n(q*235.);
 float pores=fb(q*3.38);
 if(id==3.){
  float u=L.x+L.y*.35-L.z*.42;
  float glow=exp(-.077*(L.x-15.)*(L.x-15.));
  float shaft=pow(sat(.36*n(vec2(6.31*u+.07*t,L.y*.16))+.76*n(vec2(u*1.51-.08*t,.085*L.y))),3.);
  float bank=smoothstep(2.21,4.28,abs(L.x-16.22));
  col=mix(vec3(.005,.025,.089),vec3(.008,.265,.571),.21+.784*height);
  col+=vec3(.017,.236,.431)*(.37*glow+.72*shaft)*(.23+height);
  col*=.683+.196*pores+.18*glow-.254*bank;
 }else if(id==2.){
  vec2 wavelet=wave(L.xz*1.96);
  float folds=fb(L.xz*vec2(3.71,7.9)+wavelet*3.55);
  col=vec3(.045,.314,.598)*(.416+.59*folds+.29*ca);
 }else if(id==1.){
  vec2 sand=L.xz;
  vec3 fines=habitatTex(vec2(1.,1.),sand*.62);
  float patchiness=fb(sand*1.81+.17*pores);
  float grit=n(sand*184.);
  float glint=smoothstep(.805,.956,grit);
  float shellBits=smoothstep(.56,.78,n(sand*46.9+.6*grit));
  float gritShade=.521+.286*patchiness+.227*grit+.169*ca+.085*glint;
  col=B*(.74+fines*.52)*gritShade;
  col+=vec3(.142,.124,.116)*shellBits*patchiness;
  float openSand=smoothstep(7.03,10.8,-L.z)*(1.-smoothstep(2.74,4.16,abs(L.x-16.22)));
  col*=.51+.49*openSand;
  col=mix(col,vec3(.024,.211,.446),.274*(1.-openSand));
 }else{
  vec3 scan=habitatTex(vec2(1.,1.),q*.57);
  float stratum=fb(q*vec2(3.27,16.8)+pores*1.45);
  float light=.51+.43*top+.21*ca;
  col=B*(.54+scan*.93)*(.59+.42*stratum+.298*grain)*light*U.y;
  col+=vec3(.024,.102,.204)*smoothstep(.46,.78,pores)*top;
  col=mix(col,vec3(.009,.117,.282),.37*smoothstep(4.2,9.6,d));
 }
`

function trench(k,material){
 const {box,blob,roll,pick,tint,flush}=k
 const sand=[.548,.731,.863],basalt=[.072,.109,.163]
 box(16.22,bed-.104,-9.93,8.92,.208,6.76,sand,1)
 box(16.22,4.547,-9.93,8.92,.037,6.76,sand,2)
 for(const x of [11.781,20.659])box(x,2.26,-9.93,.04,4.52,6.76,sand,3)
 box(16.22,2.26,-6.581,8.92,4.52,.05,sand,3)
 function rock(x,y,d,w,h,b,color,detail=2){
  const p=blob(x,y,-d,w,h,b,color,0,detail).attributes.position
  for(let i=0;i<p.count;i++)p.setXYZ(i,max(11.81,min(20.63,p.getX(i))),
   max(.04,p.getY(i)),max(-13.29,min(-6.62,p.getZ(i))))
 }
 // Uneven basalt shelves around the edge, with a clear sandy basin.
 for(let i=0;i<22;i++){
  const x=11.95+.413*i,h=.84+.55*cos(x*1.57)+roll(.087,.614)+.73*abs(i/10.5-1)
  rock(x,.15,6.89,.89,h,.691,tint(basalt,roll(.64,1.46)),3)
  rock(x,.23,7.42,.61,.56*h,.45,tint(basalt,roll(.71,1.29)))
 }
 for(let i=0;i<11;i++){
  const d=7.68+.516*i
  for(const side of [-1,1]){
   const left=side>0
   const x=16.22+side*4.326
   const h=left?1.485+.59*cos(d*1.64):.716+.43*sin(d*2.28)
   rock(x,.21,d,left?.479:.39,h,.68,tint(basalt,roll(.64,1.46)),3)
   rock(x-.166*side,.16,d+.17,.352,.49*h,.426,tint(basalt,roll(.69,1.48)))
  }
 }
 rock(19.964,.19,12.35,.69,1.16,.88,basalt,3)
 rock(19.267,.24,12.83,.647,.618,.575,tint(basalt,1.37),3)
 rock(12.23,.23,12.59,.516,.38,.638,tint(basalt,1.19))
 const gravel=[[.609,.681,.741],[.854,.878,.865],[.296,.408,.563],[.144,.196,.235],[.634,.589,.524]]
 for(let j=0;j<34;j++){
  const edge=j<13
  const x=edge?16.22+(j%2?3.87:-3.87):roll(12.37,20.09)
  const d=roll(7.63,13.12)
  for(let i=0;i<14;i++){
   const r=roll(.013,edge?.134:.062),u=x+roll(-.55,.55),v=d+roll(-.39,.39)
   if(u<11.9||u>20.55||v>13.19)continue
   rock(u,.247,v,1.15*r,.67*r,.782*r,pick(gravel),r>.086?1:0)
  }
 }
 flush(null,false,material(basin))
}

function shadows(k,feet){
 function patch(x,z,w,b,id,strength){
  k.add(new T.PlaneGeometry(2,2).rotateX(-PI/2).scale(w,1,b).translate(x,.003,z),
   (a,y,c)=>[(a-x)/w,(c-z)/b,strength],id)
 }
 // A soft projected silhouette joins each dark contact point back to
 // the wider penumbra under the body. The footprint follows the stance.
 function cast(a,b,id,root,tip){
  const dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz)
  k.add(k.grid(2,1,(u,v)=>{
   const p=a.clone().lerp(b,v)
   const width=(u*2-1)*(.076+.102*p.y)
   return k.V(p.x-.129*p.y-dz*width/len,.003,p.z+.107*p.y+dx*width/len)
  }),(x,y,z,i)=>[i%3-1,0,.268],id,(x,y,z,i)=>i<3?root:tip)
 }
 patch(-.106,.089,.867,.692,0,.587)
 patch(-.089,.076,.531,.412,0,.515)
 for(const {b,knee,heel,tip,id} of feet){
  cast(b,knee,id,0,.39)
  cast(knee,heel,id,.39,.77)
  cast(heel,tip,id,.77,1)
  patch(tip.x,tip.z,.153,.105,id,.862)
 }
}

// Retain the atlas detail and silhouette, but light this shoal with
// the cold overhead lamps of the trench, including its silver lateral line.
function silverSkin(material,pattern){
 return material(`
  vec4 skin=texture(pattern,U);
  if(B.r>.2){
   float aa=max(.084,fwidth(skin.a)*.68);
   alpha=smoothstep(.26-aa,.26+aa,skin.a);
   if(alpha<.06)discard;
  }
  float value=dot(skin.rgb,vec3(.273,.615,.112));
  float line=1.-smoothstep(.002,.017,abs(L.y-.015-.026*L.x));
  float shine=pow(sat(dot(reflect(rd,norm),normalize(vec3(.241,.911,-.33)))),12.);
  vec3 silver=mix(vec3(.659,.866,.991),vec3(.294,.461,.636),smoothstep(.013,.147,L.y));
  col=silver*value*(.813+.276*top+.287*caustic(P,1.81));
  col+=vec3(.522,.813,.966)*(.371*shine+.139*line*value);
  col=mix(col,vec3(.02,.167,.362),.09+.252*smoothstep(3.,10.,d));
 `,`
  float seed=length(modelMatrix[0].xyz)*73.;
  float phase=t*(7.2+.63*sin(seed))+seed;
  float u=max(.0,.375-p.x);
  float a=phase-5.5*u;
  p.z+=.149*(u*u+.031)*sin(a)+B.g*.047*sin(a);
  norm.x-=.149*(2.*u*sin(a)-5.5*u*u*cos(a))*norm.z;
 `,{alphaToCoverage:true},{pattern},'uniform sampler2D pattern;')
}

export function buildTrench({k,material,group,residents,motion,animal,school}){
 trench(k,material)
 const feet=spider(k)
 let body,shade
 for(const [i,[x,d,scale,yaw,amplitude]] of colony.entries()){
  const phase=i*2.2
  const offsets=feet.map(()=>new T.Vector2())
  const data={feet:{value:offsets},phase:{value:phase}}
  const skin=material(shell,gait,{},data,'uniform float phase;',joints)
  const shadow=material(`
   col=vec3(.003,.047,.103);
   alpha=B.z*(1.-smoothstep(.078,1.,length(B.xy)));
  `,`
   if(U.x>=3.){
    vec2 offset=feet[int(U.x)-3+(p.x>0.?4:0)];
    p.x+=offset.x*U.y;
    B.z*=1.-.62*U.y*smoothstep(.0,.069,offset.y);
   }
  `,{transparent:true,depthWrite:false,forceSinglePass:true},data,'',joints)
  if(!body){
   body=k.flush(null,false,skin)
   shadows(k,feet)
   shade=k.flush(null,false,shadow)
  }
  const o=i?new T.Mesh(body.geometry,skin):body
  const patch=i?new T.Mesh(shade.geometry,shadow):shade
  if(i)group.add(o,patch)
  o.scale.setScalar(scale);patch.scale.copy(o.scale)
  o.rotation.y=patch.rotation.y=yaw
  residents.push({o,model:'spider-crab',length:scale*3.32})
  // Alternating support groups keep each tip planted in the aquarium
  // coordinate frame between successive lifts, independent of frame rate.
  const stride=1.72+.16*i
  const shift=t=>amplitude*sin(.42*t+phase)
  motion.push(t=>{
   const dx=shift(t)
   o.position.set(x+cos(yaw)*dx,bed,-d-sin(yaw)*dx)
   patch.position.copy(o.position)
   for(let j=0;j<offsets.length;j++){
    const clock=t/stride+.5*((j+Math.floor(j/4))%2)+.03*(j%4)
    const u=clock-Math.floor(clock),start=t-u*stride
    const a=shift(start+stride*.36),b=shift(start+stride*1.36)
    const lift=max(0,(u-.704)/.296)
    const at=a+(b-a)*lift*lift*(3-2*lift)
    offsets[j].set((at-dx)/scale,.073*sin(PI*lift)**2)
   }
  })
 }
 // An elevated oval leaves room under the shoal for the raised claws.
 const silver=silverSkin(material,school[2][1].uniforms.pattern)
 for(let i=0;i<8;i++){
  const row=i%3,o=animal(school[2],k.roll(.38,.594),16.21,2.75,9.77)
  o.material=silver
  motion.push(t=>{
   const u=t*.251+.81*i,a=u-.163*sin(2*u),rx=3.32-.192*row,rz=1.26-.241*row
   o.position.set(16.21+rx*sin(a),2.58+.345*row+.23*cos(a+i),-9.86+rz*cos(a))
   o.rotation.set(.089*sin(a),atan2(rz*sin(a),rx*cos(a)),.083*cos(a+i),'YZX')
  })
 }
}
