import * as T from 'three'
import {anatomy,section} from './anatomy.js'
import {shapes} from './marine-forms.js'

const {sin,cos,PI,abs,max,min,atan2}=Math
const amber=[.826,.268,.116],rust=[.694,.157,.076],cream=[.976,.807,.647]
const pink=[.939,.465,.253],joint=[.234,.099,.077],horn=[.266,.135,.087]
const bed=.245
const colony=[
 // centre x, depth, scale, yaw, walking amplitude
 [16.18,11.49,1.02,.16,.218],
 [18.73,9.31,.759,.701,.089],
 [13.495,10.39,.684,-.696,.128]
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
  const bump=.008*sin(79*z+11*s)*sin(25*s)+.016*cos(12*s)*sin(10*u)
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
   return [joint,cream,pink,amber,rust,cream,joint][j]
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
   const reach=[1.47,1.658,1.569,1.154][i],depth=[-.772,-.134,.511,1.076][i]
   const a=P(.134,.728,z),b=P(.341,.75,z*1.42)
   const knee=P(.632*reach,1.417-.096*i+.035*side,.598*depth)
   const heel=P(.933*reach,.833-.051*i,.842*depth)
   const ankle=P(reach,.269,.971*depth),tip=P(reach-.065,.003,depth)
   segment(a,b,.075,id)
   segment(b,knee,.059-.003*i,id,false,7)
   segment(knee,heel,.047-.002*i,id,false,3)
   segment(heel,ankle,.037-.002*i,id)
   segment(ankle,tip,.025,id,true)
   spur(knee,P(.044,.081,-.023),.033,pink,id)
   feet.push({tip,id})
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
  float lift=.038*sin(.83*a+1.31*s);
  p.y+=lift*smoothstep(.32,1.06,-p.z);
  if(part==8.)p.x+=s*.037*sin(1.58*a+2.5*s)*smoothstep(1.095,1.36,p.y+(s<0.?.34:0.));
 }else if(part==9.){
  p.y+=.026*sin(2.7*a+p.x*7.)*smoothstep(.29,.54,-p.z);
  p.x+=.009*sin(5.8*a+p.x*21.)*smoothstep(.28,.36,-p.z);
 }
 p.y+=.009*sin(a*1.21)*smoothstep(.39,.71,p.y);
`
const shell=`
 vec2 q=L.xy+L.z*vec2(.681,-.516);
 float grain=n(q*377.);
 float layers=fb(q*18.+.31*grain);
 float scar=smoothstep(.555,.697,layers);
 float white=smoothstep(.47,.632,fb(q*35.+.89*layers));
 vec3 base=mix(B,B*vec3(.84,.632,.64),scar);
 base=mix(base,vec3(.997,.864,.808),.69*white+.19*scar);
 base*=.819+.281*grain;
 float light=sat(dot(norm,normalize(vec3(.31,.93,-.29))));
 float gloss=pow(sat(dot(reflect(rd,norm),normalize(vec3(.13,.933,-.37)))),14.);
 float ca=caustic(P,1.89);
 col=base*(vec3(.466,.578,.732)+.352*light+.132*top+.285*ca);
 col+=vec3(.246,.386,.561)*(.377*gloss+.147*pow(sat(1.+dot(rd,norm)),2.81));
 if(floor(U.x+.5)==10.)col=B+.64*gloss;
 col=mix(col,vec3(.014,.238,.514),.071+.278*smoothstep(2.,10.,d));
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
  col=mix(vec3(.007,.042,.118),vec3(.008,.328,.613),.28+.67*height);
  col+=vec3(.016,.261,.407)*(.33*glow+.61*shaft)*(.28+height);
  col*=.69+.225*pores+.18*glow;
 }else if(id==2.){
  vec2 wavelet=wave(L.xz*1.96);
  float folds=fb(L.xz*vec2(3.71,7.9)+wavelet*3.55);
  col=vec3(.071,.463,.714)*(.424+.58*folds+.366*ca);
 }else if(id==1.){
  vec2 sand=L.xz;
  float ripple=sin(sand.y*29.+.61*sand.x+pores*6.);
  float grit=n(sand*184.);
  float glint=smoothstep(.793,.962,grit);
  col=B*(.574+.368*pores+.084*ripple+.201*grit+.274*ca+.089*glint);
  col*=.57+.43*smoothstep(7.2,11.,-L.z);
 }else{
  vec3 scan=habitatTex(vec2(1.,1.),q*.57);
  float stratum=fb(q*vec2(3.27,16.8)+pores*1.45);
  float light=.55+.39*top+.28*ca;
  col=B*(.54+scan*.93)*(.59+.42*stratum+.298*grain)*light*U.y;
  col+=vec3(.028,.139,.246)*smoothstep(.46,.78,pores)*top;
  col=mix(col,vec3(.017,.118,.234),.21*smoothstep(4.2,9.6,d));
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
  const x=11.95+.413*i,h=.75+.66*cos(x*1.57)+roll(.087,.614)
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
 function patch(x,z,w,b,id){
  k.add(new T.PlaneGeometry(2,2).rotateX(-PI/2).scale(w,1,b).translate(x,.003,z),
   (a,y,c)=>[(a-x)/w,(c-z)/b,0],id)
 }
 patch(0,0,.695,.584,0)
 for(const {tip,id} of feet)patch(tip.x,tip.z,.146,.085,id)
}

export function buildTrench({k,material,group,residents,motion,animal,school}){
 trench(k,material)
 const feet=spider(k)
 let body,shade
 for(const [i,[x,d,scale,yaw,amplitude]] of colony.entries()){
  const phase=i*2.2
  const offsets=feet.map(()=>new T.Vector2())
  const data={feet:{value:offsets},phase:{value:phase}}
  const skin=material(shell,gait,{},data,'',joints)
  const shadow=material(`
   col=vec3(.002,.042,.091);
   alpha=.641*(1.-smoothstep(.046,1.,length(B.xy)));
  `,`
   if(U.x>=3.)p.x+=feet[int(U.x)-3+(p.x>0.?4:0)].x;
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
 for(let i=0;i<8;i++){
  const row=i%3,o=animal(school[2],k.roll(.38,.594),16.21,2.75,9.77)
  motion.push(t=>{
   const u=t*.251+.81*i,a=u-.163*sin(2*u),rx=3.32-.192*row,rz=1.26-.241*row
   o.position.set(16.21+rx*sin(a),2.58+.345*row+.23*cos(a+i),-9.86+rz*cos(a))
   o.rotation.set(.089*sin(a),atan2(rz*sin(a),rx*cos(a)),.083*cos(a+i),'YZX')
  })
 }
}
