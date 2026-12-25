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

// Reach, close on the sand and fold the arm back to the maxillipeds.
// The target is the tip of the fixed finger, followed by the pitch of
// the palm, its forward tilt and the opening angle of the hinged finger.
const cycle=[
 [.152,.936,-.921,1.078,.173,.468],
 [.287,1.008,-1.019,.928,.125,.327],
 [.492,.891,-1.138,1.103,.174,.394],
 [.562,.611,-1.207,1.661,.139,.49],
 [.697,.342,-1.224,2.324,.18,.417],
 [.808,.084,-1.174,2.893,.11,.396],
 [.832,.012,-1.116,3.012,.087,.018],
 [.751,.213,-1.067,2.52,.151,.012],
 [.472,.432,-.997,1.984,.115,.016],
 [.259,.608,-.751,1.496,.197,.023],
 [.112,.728,-.417,1.452,.239,.032],
 [.214,.923,-.762,.958,.238,.346]
]
const poses=[cycle.at(-1),...cycle,cycle[0],cycle[1]]
const upper=.737,lower=.587,grip=.57,hingeX=.023,hingeY=.274
const shoulder=side=>new T.Vector3(side*.271,.712,-.338)
function feeding(){
 const roots=[shoulder(-1),shoulder(1)]
 const matrix=Array.from({length:8},()=>new T.Matrix4())
 const rotation=new T.Matrix4(),recenter=new T.Matrix4()
 const axis=new T.Vector3(),across=new T.Vector3(),back=new T.Vector3()
 const elbow=new T.Vector3(),wrist=new T.Vector3(),bend=new T.Vector3()
 function align(m,a,b){
  axis.subVectors(b,a).normalize()
  across.set(axis.y,-axis.x,0).normalize()
  back.crossVectors(across,axis)
  m.makeBasis(across,axis,back).setPosition(a)
 }
 function pose(t,i){
  for(const side of [-1,1]){
   const j=side<0?0:4,root=roots[j/4]
   const clock=t/(16.43+.871*i)+.319*i+(side<0?.377:0)
   const u=clock-Math.floor(clock)
   const [x,y,z,pitch,tilt,angle]=section(poses,(1+cycle.length*u)/(poses.length-1))
   axis.set(-side*sin(pitch)*cos(tilt),cos(pitch)*cos(tilt),-sin(tilt))
   const near=side<0?max(0,1-y):0
   wrist.set((x-.084*near)*side,y,z+.177*near).addScaledVector(axis,-grip)
   across.set(cos(pitch),side*sin(pitch),0)
   back.crossVectors(across,axis)
   matrix[j+2].makeBasis(across,axis,back).setPosition(wrist)
   rotation.makeRotationZ(-side*max(0,angle))
   // Rotation about the actual socket keeps the opposing teeth aligned.
   recenter.makeTranslation(-side*hingeX,-hingeY,0)
   matrix[j+3].makeTranslation(side*hingeX,hingeY,0).multiply(rotation).multiply(recenter)
    .premultiply(matrix[j+2])

   // Solve the two rigid links in the plane of the outward-facing elbow.
   axis.subVectors(wrist,root)
   const length=axis.length(),along=(upper**2-lower**2+length**2)/(2*length)
   axis.normalize()
   bend.set(.779*side,1.14,-.615)
   bend.addScaledVector(axis,-bend.dot(axis)).normalize()
   elbow.copy(root).addScaledVector(axis,along).addScaledVector(bend,Math.sqrt(max(0,upper**2-along**2)))
   align(matrix[j],root,elbow)
   align(matrix[j+1],elbow,wrist)
  }
 }
 return {matrix,pose}
}

// Local +Y runs along each link. This keeps the propodus and its fixed
// finger one continuous piece and the dactyl seated in a rounded socket.
function claw(k,side,id,spur){
 const {V,tint}=k,{surface,sweep}=anatomy(k),{oval}=shapes(k)
 const P=(x,y,z=0)=>V(side*x,y,z)
 const rows=[
  [0,-.023,.013,.016],[.001,.006,.029,.032],[.004,.052,.038,.033],
  [.003,.138,.048,.041],[-.003,.203,.061,.046],[-.006,.241,.064,.045],
  [-.013,.269,.058,.042],[-.025,.292,.041,.034],[-.036,.316,.029,.027],
  [-.041,.389,.023,.021],[-.041,.46,.017,.015],[-.031,.518,.012,.011],
  [-.016,.553,.007,.006],[-.005,grip,.001,.001]
 ]
 const movable=[
  [hingeX,.252,.017,.018],[hingeX,hingeY,.032,.033],[.034,.311,.03,.024],
  [.042,.383,.021,.019],[.042,.449,.017,.015],[.033,.511,.012,.011],
  [.018,.552,.007,.006],[.005,grip-.002,.001,.001]
 ]
 for(const [profile,tag] of [[rows,id],[movable,id+1]]){
  const sign=tag===id?-1:1
  surface((profile.length-1)*3,12,(u,a)=>{
   const [x,y,w,d]=section(profile,u)
   return P(x+w*cos(a),y,d*sin(a)-.011*sin(PI*y/grip))
  },(x,y,z)=>{
   if(y>.508)return y>.544?horn:joint
   if(y<.028)return joint
   if(y>.276)return side*sign*x<.03?cream:tint(pink,.871)
   return y<.101?rust:pink
  },tag)
  // Uneven calcified teeth sit on the concave cutting edges.
  for(let i=0;i<7;i++){
   const y=.324+i*.026+(tag===id?.012:0)
   const r=.0092-.00056*i,w=.026-.0009*i
   spur(P(sign*w,y,-.009),P(-sign*.018,.005,.001),r,cream,tag)
  }
 }
 // Sclerotised oval hinge plate on each side of the joint.
 for(const sign of [-1,1])oval(...P(hingeX,hingeY,-.011+.031*sign),.017,.015,.005,rust,id+1,0,10)
 // Two fine ridges continue the seam over the palm.
 for(const sign of [-1,1])sweep([[...P(.016,.072,sign*.028-.004),.002],
  [...P(.026,.156,sign*.034-.008),.0038],[...P(.04,.232,sign*.029-.011),.003],
  [...P(.033,.265,sign*.024-.011),.0004]],pink,id,6,2)
}

// Four pairs of long walking legs grow from the sides, behind the two
// forward chelipeds. Foot positions are reused by the moving contact shadows.
function spider(k){
 const {V,roll,tint}=k,{sweep,surface}=anatomy(k),{oval}=shapes(k)
 const feet=[]
 // A pair of branchial lobes flanks the heart and gastric bosses.
 const rows=[
  [-.323,.026,.877,.786],[-.269,.132,.918,.702],[-.19,.211,.976,.661],
  [-.074,.29,1.03,.626],[.062,.346,1.056,.632],[.184,.322,1.036,.664],
  [.281,.236,.973,.683],[.342,.108,.912,.762],[.349,.003,.86,.821]
 ]
 function shield(u,a){
  const [z,w,hi,lo]=section(rows,u),c=cos(a),s=sin(a)
  const r=w*(1+.024*sin(51*z)*cos(5*s)+.016*sin(33*s)*cos(7*z))
  const bump=.005*sin(79*z+11*s)*sin(25*s)+.008*cos(12*s)*sin(10*u)
   -.017*Math.exp(-((z+.116+.066*s*s)**2)/.0004)+.034*cos(s*9)*sin(PI*u)
   -.016*Math.exp(-((abs(s)-.393-.44*z)**2)/.00183)
  const y=lo+(hi-lo)*(.36+(c<0?.36*c:.64*Math.pow(c,.71)))+bump*max(0,c)
  return V(r*s,y,z)
 }
 surface(54,48,shield,(x,y,z)=>y<.751?cream:(abs(x)>.29||z<-.232?rust:amber),1)
 function spur(p,v,r,color,id){
  const end=p.clone().add(v),mid=p.clone().lerp(end,.41)
  mid.y+=r*.108
  sweep([[...p,r],[...mid,.635*r],[...end,.00037]],color,id,6,1)
 }
 // Low rounded tubercles with scattered sharper grazing spines.
 for(let i=0;i<111;i++){
  const a=roll(-1.42,1.42),u=roll(.114,.877),p=shield(u,a)
  const r=roll(.006,.019)
  p.y-=.005
  const pale=i%7?pink:cream
  if(i%3)oval(...p,r,r*1.09,r*.932,pale,1,-a,6)
  else spur(p,V(r*sin(a)*1.24,r*roll(1.46,2.64),r*(u-.47)*1.98),r,pale,1)
 }
 // An articulated hinge has a dark ligament in the centre, partly
 // covered by the flared ends of the adjoining chitinous segments.
 function segment(a,b,r,id,tip=false,spines=0){
  const at=(f,w)=>{
   const p=a.clone().lerp(b,f)
   p.y+=r*.281*sin(PI*f)
   if(tip)p.x+=Math.sign(a.x)*.018*sin(PI*f)
   return [...p,w*r,w*r*.898]
  }
  const widths=tip?[[0,.571],[.071,.927],[.224,.879],[.627,.607],[.872,.236],[1.012,.022]]:
   [[0,.531],[.041,.843],[.102,.994],[.213,.935],[.473,.803],[.737,.732],
    [.848,.78],[.915,.942],[.961,.827],[1,.528]]
  const palette=tip?[joint,rust,pink,rust,horn,horn]:
   [joint,rust,pink,amber,rust,amber,pink,rust,tint(rust,.742),joint]
  sweep(widths.map(pair=>at(...pair)),(_x,_y,_z,i)=>palette[i%widths.length],id,11,1)
  if(!tip)oval(...b,r*.749,r*.714,r*.76,tint(rust,.813),id,0,10)
  for(let i=0;i<spines;i++){
   const p=a.clone().lerp(b,.127+.711*i/spines)
   const dir=b.clone().sub(a).normalize(),perp=V(0,1,-.41)
   perp.addScaledVector(dir,-dir.dot(perp)).normalize()
   p.addScaledVector(perp,.61*r)
   spur(p,perp.multiplyScalar(r*roll(.54,.94)).addScaledVector(dir,r*.262),
    r*.236,i%3?pink:cream,id)
  }
 }
 for(const side of [-1,1]){
  const P=(x,y,z)=>V(side*x,y,z)
  const rim=[]
  for(let j=0;j<=19;j++){
   const p=shield(.123+.798*j/19,1.416*side)
   rim.push([...p,.009+.004*sin(j)])
   if(j%2===0)spur(p,P(.034,.017,.016*(j/10-1)),.013,pink,1)
  }
  sweep(rim,rust,1,7,2)
  // The small compound eyes protrude just beyond the paired horns.
  spur(P(.037,.882,-.249),P(.019,.056,-.168),.029,pink,1)
  sweep([[...P(.084,.843,-.235),.027],[...P(.119,.865,-.287),.017],
   [...P(.143,.866,-.318),.012],[...P(.154,.872,-.335),.016],
   [...P(.158,.874,-.343),.012]],(_x,_y,z)=>z<-.322?cream:rust,1,10,2)
  oval(...P(.16,.875,-.347),.0146,.0121,.0144,[.056,.034,.018],10,.12*side,14)
  spur(P(.097,.872,-.264),P(.034,.043,-.062),.021,pink,1)
  for(let i=0;i<5;i++){
   const x=.021+.021*i
   sweep([[...P(x,.82,-.272),.019],[...P(x*1.16,.754,-.319),.016],
    [...P(.55*x,.674,-.289),.007]],i%2?rust:cream,9,6)
  }
  for(const d of [-1,1])sweep([[...P(.084,.811,-.285),.007],
   [...P(.108,.8,-.412),.004],[...P(.146+d*.053,.828+d*.023,-.542),.0006]],cream,9,5)
  for(let i=0;i<4;i++){
   const id=3+i,z=-.157+.109*i
   const reach=[1.47,1.658,1.569,1.154][i]+side*.037*sin(2.3*i+.4)
   const depth=[-.772,-.134,.511,1.076][i]+side*.061*cos(2.1*i)
   const a=P(.134,.728,z),b=P(.341,.75,z*1.42)
   const knee=P(.632*reach,1.417-.096*i+.058*side*cos(1.57*i),.598*depth)
   const heel=P(.933*reach,.833-.051*i+.056*side*sin(i*1.1),.842*depth)
   const ankle=P(reach,.269,.971*depth),tip=P(reach-.065,.003,depth)
   segment(a,b,.073,id)
   segment(b,knee,.055-.003*i,id,false,6)
   segment(knee,heel,.044-.002*i,id,false,3)
   segment(heel,ankle,.034-.002*i,id)
   segment(ankle,tip,.023,id,true)
   feet.push({b,knee,heel,tip,id})
  }
  const id=side<0?11:15
  segment(P(.128,.725,-.131),shoulder(side),.065,1)
  segment(V(),V(0,upper,0),.056,id,false,6)
  segment(V(),V(0,lower,0),.046,id+1,false,3)
  claw(k,side,id+2,spur)
 }
 return feet
}

const joints=`
 uniform vec2 feet[8];
 uniform mat4 chelae[8];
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
 }else if(part>=11.){
  mat4 joint=chelae[int(part)-11];
  p=(joint*vec4(p,1.)).xyz;
  norm=mat3(joint)*norm;
 }else if(part==9.){
  p.y+=.026*sin(2.7*a+p.x*7.)*smoothstep(.29,.54,-p.z);
  p.x+=.009*sin(5.8*a+p.x*21.)*smoothstep(.28,.36,-p.z);
 }
 p.y+=.009*sin(a*1.21)*smoothstep(.39,.71,p.y);
`
const shell=`
 // Mineral staining, pale patches and pinprick pits in rest space.
 // Keep the pigment pattern on the cuticle when the animal steps.
 float id=floor(U.x+.5);
 float offset=phase+step(10.5,id)*.531*id;
 vec2 q=L.xy+L.z*vec2(.681,-.516)+offset;
 vec2 v=L.zy+L.x*vec2(-.58,.433)-offset;
 float bloom=fb(q*8.1+.46*fb(v*9.83));
 vec3 scan=habitatTex(vec2(1.,1.),v*1.29+bloom*.053);
 float flakes=fb(v*32.+vec2(bloom,scan.g)*1.51);
 float edge=smoothstep(.564,.624,.627*bloom+.373*flakes);
 float freckles=smoothstep(.651,.749,n(q*113.+flakes));
 float grain=n(q*377.);
 float pits=smoothstep(.658,.817,n(v*167.+flakes));
 float worn=smoothstep(.12,.6,B.r);
 vec3 base=B*mix(vec3(.596,.522,.442),vec3(1.08,.92,.862),smoothstep(.19,.641,bloom));
 base=mix(base,vec3(.891,.803,.693),worn*sat(.682*edge+.409*freckles));
 base*=.661+.359*scan+.178*grain+.155*flakes-.218*pits;
 vec3 detail=microNormal(P,norm,.0024*flakes+.00089*grain+.0037*scan.g-.0014*pits);
 float light=sat(dot(detail,normalize(vec3(.31,.93,-.29))));
 float gloss=pow(sat(dot(reflect(rd,detail),normalize(vec3(.13,.933,-.37)))),18.);
 float ca=caustic(P,1.89);
 float cavity=(1.-smoothstep(.15,.49,length(L.xz)))*(1.-smoothstep(.671,.86,L.y))*(1.-step(10.5,id));
 col=base*(vec3(.471,.512,.653)+.432*light+.152*top+.192*ca);
 col*=1.-.48*cavity;
 col+=vec3(.238,.411,.624)*(.096*gloss+.112*pow(sat(1.+dot(rd,norm)),2.81));
 if(id==10.)col=B*(.543+.57*light+.213*grain)+vec3(.19,.28,.347)*gloss*gloss;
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
  // Windrows of small shell chips between the relief stones. Offset
  // the soft shadow from their worn lip, then filter at a distance.
  vec2 cell=sand*mat2(13.8,-5.7,5.7,13.8);
  vec4 seed=ns(floor(cell));
  vec2 o=fract(cell)-.5+.352*(seed.xy-.5);
  vec2 axis=normalize(seed.zw-.5+vec2(.0001));
  vec2 chip=vec2(dot(o,axis),dot(o,vec2(-axis.y,axis.x))*(1.1+seed.x));
  float radius=(.052+.184*seed.y)*smoothstep(.478,.721,.54*patchiness+.46*seed.w);
  float dist=length(chip)+.039*(grit-.5);
  float aa=max(.021,fwidth(dist));
  float amount=smoothstep(.014,.069,radius)*(1.-smoothstep(.112,.426,aa));
  float lip=1.-smoothstep(radius-aa,radius+aa,dist);
  float contact=1.-smoothstep(radius*.81,radius+.123,length(chip+vec2(.033,-.029)));
  col*=1.-.414*contact*amount;
  vec3 chalk=mix(vec3(.096,.169,.211),vec3(.756,.865,.913),seed.x);
  col=mix(col,chalk*(.771+.271*grit-.76*chip.y),lip*amount);
  float openSand=smoothstep(7.03,10.8,-L.z)*(1.-smoothstep(2.74,4.16,abs(L.x-16.22)));
  col*=.51+.49*openSand;
  col=mix(col,vec3(.024,.211,.446),.274*(1.-openSand));
 }else if(id==4.){
  vec2 stone=L.xz+L.y*vec2(.39,-.632);
  float vein=fb(stone*29.7+pores);
  float glaze=smoothstep(.631,.742,vein+.116*grain);
  vec3 mineral=mix(B,vec3(.708,.721,.681),.52*glaze);
  float base=smoothstep(.244,.271,L.y);
  col=mineral*U.y*(.622+.26*vein+.188*grain)*(.444+.419*top+.153*ca)*(.556+.444*base);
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
 function rock(x,y,d,w,h,b,color,detail=2,tag=0){
  const p=blob(x,y,-d,w,h,b,color,tag,detail).attributes.position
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
   const aspect=.941+.249*cos(145*u+7*v)
   rock(u,.247,v,1.218*aspect*r,(.618+.113*sin(v*29.1))*r,.671*r/aspect,
    tint(pick(gravel),1+.174*cos(19.3*u)),r>.065?1:0,4)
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
 // Contact darkens beneath the fingertips during a pickup. Reuse the
 // same pose uniforms and shadow batch as the walking feet.
 for(const id of [13,14,17,18])patch(0,0,1,1,id,.478)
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
  const arm=feeding()
  const data={feet:{value:offsets},phase:{value:phase},chelae:{value:arm.matrix}}
  const skin=material(shell,gait,{},data,'uniform float phase;',joints)
  const shadow=material(`
   col=vec3(.003,.047,.103);
   alpha=B.z*(1.-smoothstep(.078,1.,length(B.xy)));
  `,`
   if(U.x>=11.){
    vec3 tip=(chelae[int(U.x)-11]*vec4(0.,.551,0.,1.)).xyz;
    p.xz=tip.xz+vec2(-.129,.107)*tip.y+B.xy*(.068+.219*tip.y);
    B.z*=1.-smoothstep(.015,.317,tip.y);
   }else if(U.x>=3.){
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
   arm.pose(t,i)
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
