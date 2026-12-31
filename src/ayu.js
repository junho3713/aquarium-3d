import {Matrix4,Mesh,Object3D,Sphere,Vector3,Vector4} from 'three'
import {section,anatomy} from './anatomy.js'
import {leapSchool} from './ayu-leap.js'

const {PI,cos,sin,abs,sqrt,min,max,exp,hypot,atan2,floor}=Math
const tau=PI*2

// Plecoglossus altivelis. The olive mantle slopes smoothly to the chin.
// From snout to peduncle: station, dorsal and ventral edges, half-beam.
const body=[
 [.5,-.009,-.014,.002],[.496,.001,-.024,.015],[.48,.011,-.031,.029],
 [.454,.024,-.036,.041],[.421,.042,-.04,.048],[.38,.058,-.048,.052],
 [.338,.069,-.055,.054],[.302,.075,-.061,.057],[.243,.082,-.066,.059],
 [.154,.089,-.071,.059],[.058,.092,-.072,.055],[-.026,.086,-.07,.049],
 [-.112,.074,-.061,.041],[-.197,.058,-.048,.032],[-.27,.045,-.034,.022],
 [-.322,.04,-.029,.015],[-.355,.041,-.03,.01],[-.378,.023,-.017,.005],
 [-.389,.005,.001,.0005]
]
const eyeX=.421,eyeY=.0085,eyeWidth=.0176,eyeHeight=.0164
const gill=y=>.307+4.68*(y-.006)**2
const mouth=x=>-.012-.015*(.5-x)/.078-.0013*sin(PI*(.5-x)/.078)
function beam(x,y,c,w){
 const seam=exp(-(((x-gill(y))/.009)**2))
 const radius=hypot(x-eyeX,y-eyeY)
 const orbital=exp(-(((radius-.019)/.0046)**2))
 const jaw=exp(-(((y-mouth(x))/.0052)**2))*ease(.397,.46,x)
 const cheek=exp(-(((x-.349)/.029)**2+((y+.005)/.028)**2))
 return w*sqrt(max(0,1-c*c))*(1+.06*c*c+.057*seam+.049*orbital-.067*jaw+.065*cheek)
}
function cheek(x,y){
 let a=0,b=1
 for(let i=0;i<14;i++){
  const mid=(a+b)*.5
  if(section(body,mid)[0]>x)a=mid
  else b=mid
 }
 const [,hi,lo,w]=section(body,(a+b)*.5)
 return beam(x,y,(2*y-hi-lo)/(hi-lo),w)
}

function model(k,hero,j){
 const {V,grid}=k
 const add=(g,tint,type)=>k.add(g,tint,type,j)
 const {surface,sweep}=anatomy({V,add,grid})
 const n=hero?72:26,m=hero?30:14
 const trunk=surface(n,m,(u,a)=>{
  const [x,hi,lo,w]=section(body,u),c=cos(a)
  const y=.5*(hi+lo+c*(hi-lo))
  return V(x,y,Math.sign(sin(a))*beam(x,y,c,w))
 },(x,y,z,i)=>[cos(tau*floor(i/(n+1))/m),0,0],0)
 const cap=Array.from(trunk.index.array)
 for(let i=1;i<m-1;i++){
  const a=i*(n+1),b=a+n+1
  cap.push(0,a,b,n,n+b,n+a)
 }
 trunk.setIndex(cap)

 // The rays lead from an embedded base to a scalloped membrane.
 // Store their fractional index and the distance along each ray.
 function web(type,count,rows,side=1){
  const n=hero?count*3:Math.max(5,Math.ceil(count*.79)),m=hero?6:3
  const g=grid(n,m,(u,v)=>{
   const [x,y,z,a,b,d]=section(rows,u)
   const rib=sin(u*count*PI)**2
   const f=v*(1-.031*rib*v**5)
   const curl=(type===5?.003:.009)*sin(PI*v)*sin(PI*u)+rib*.00081*v
   return V(x+f*(a-x),y+(b-y)*f,side*(z+f*(d-z)+curl))
  })
  add(g,(x,y,z,i)=>[i%(n+1)*count/n,floor(i/(n+1))/m,side],type)
 }
 for(const side of [-1,1]){
  // A thin socket rim rises out of the curved cheek. The centre is a
  // convex cornea, with the iris painted in its tangent coordinates.
  const r=hero?8:3,sectors=hero?24:10
  const eye=surface(r,sectors,(u,a)=>{
   const radius=1.116*(1-u*.995)
   const x=eyeX+eyeWidth*radius*cos(a),y=eyeY+eyeHeight*radius*sin(a)
   const rise=.0012+.0083*sqrt(max(0,1-radius*radius))
    +.0017*exp(-(((radius-.961)/.091)**2))-.00105*radius**13
   return V(x,y,side*(cheek(x,y)+rise))
  },(x,y)=>[(x-eyeX)/eyeWidth,(y-eyeY)/eyeHeight,side],1)
  const pupil=Array.from(eye.index.array)
  for(let i=1;i<sectors-1;i++)pupil.push(r,r+i*(r+1),r+(i+1)*(r+1))
  eye.setIndex(pupil)
  if(hero){
   // A projecting upper lip, narrow lower lip and opercular flange.
   for(const band of [-1,0,1]){
    const rows=[]
    for(let i=0;i<=15;i++){
     const u=i/15,x=.498-.076*u,y=mouth(x)+band*(.0011+.00063*sin(PI*u))
     const w=(band===0?.00083:.00114)*(.23+.77*sin(PI*u)**.46)
     rows.push([x,y,side*cheek(x,y),w])
    }
    sweep(rows,band===0?[.255,.181,.157]:band<0?[.71,.569,.487]:[.526,.395,.303],2,5,1)
   }
   const rows=[]
   for(let i=0;i<=17;i++){
    const u=i/17,y=.054-.099*u,x=gill(y)+.0027
    rows.push([x,y,side*cheek(x,y),.00018+.00111*sin(PI*u)])
   }
   sweep(rows,[.567,.593,.466],2,6,1)
  }
  // A short fan folded against the flank at speed, with the ventral
  // rays sweeping aft. Root stations sit beneath the gill flap.
  web(6,12,[
   [.304,-.013,.041,.205,-.012,.076],[.302,-.019,.043,.19,-.029,.086],
   [.303,-.025,.042,.193,-.058,.09],[.307,-.032,.039,.209,-.078,.086],
   [.314,-.038,.032,.257,-.068,.069],[.317,-.042,.027,.293,-.054,.054]
  ],side)
  web(7,8,[
   [.063,-.062,.012,-.042,-.104,.057],[.044,-.063,.012,-.063,-.114,.052],
   [.027,-.064,.009,-.071,-.098,.038],[.012,-.063,.006,-.046,-.085,.019]
  ],side)
 }

 web(3,11,[
  [.111,.077,0,.021,.168,0],[.082,.081,0,-.004,.182,0],
  [.045,.08,0,-.034,.166,0],[.012,.078,0,-.054,.139,0],
  [-.012,.074,0,-.065,.113,0],[-.036,.07,0,-.068,.089,0]
 ])
 web(4,15,[
  [-.137,-.045,0,-.207,-.101,0],[-.161,-.046,0,-.225,-.099,0],
  [-.19,-.042,0,-.243,-.082,0],[-.218,-.036,0,-.266,-.063,0],
  [-.255,-.027,0,-.281,-.05,0],[-.27,-.024,0,-.29,-.033,0]
 ])
 web(5,18,[
  [-.312,.029,0,-.461,.107,0],[-.337,.025,0,-.493,.114,0],
  [-.356,.018,0,-.483,.085,0],[-.364,.012,0,-.457,.041,0],
  [-.371,.004,0,-.419,.006,0],[-.363,-.009,0,-.454,-.037,0],
  [-.352,-.017,0,-.486,-.084,0],[-.337,-.022,0,-.497,-.106,0],
  [-.31,-.021,0,-.468,-.098,0]
 ])
 // Smooth, fleshy adipose fin with the orange confined to its rim.
 web(8,4,[
  [-.187,.049,0,-.201,.059,0],[-.207,.052,0,-.225,.073,0],
  [-.227,.044,0,-.248,.072,0],[-.244,.041,0,-.254,.054,0]
 ])
}

const uniforms=`
 uniform mat4 station[5];
 uniform vec4 current[5];
 varying float ayuTone;
`
const swim=`
 int member=int(U.y+.5);
 vec4 gait=current[member];
 ayuTone=gait.w;
 float part=floor(U.x+.5);
 float effort=gait.y;
 if(part==6.||part==7.){
  float spread=B.y*B.y*(1.-.68*effort);
  float flick=sin(5.97*t+9.07*ayuTone+B.z*.63);
  p.z+=B.z*spread*(.012+.023*flick);
  p.y+=.013*spread*cos(4.68*t+ayuTone);
 }else if(part==0.||part==2.){
  float operculum=1.-smoothstep(.004,.03,abs(p.x-.31-4.68*(p.y-.006)*(p.y-.006)));
  p.z+=sign(p.z)*.00139*operculum*(.64+.36*sin(5.69*t+7.3*ayuTone));
 }else if(part==5.){
  p.z+=.019*B.y*B.y*sin(gait.x-3.847)*(.23+.77*effort);
 }else if(part==3.){
  p.y-=.017*effort*B.y;
  p.x-=.013*effort*B.y;
 }
 // The wave intensifies behind the dorsal fin. Transport the local
 // cross-section and its normal together through the moving curve.
 float q=max(0.,.316-p.x),waveAngle=gait.x+7.48*p.x;
 float amp=.014+.143*sqrt(effort);
 float deflect=amp*q*q*sin(waveAngle)+gait.z*q*q;
 float slope=amp*q*(-2.*sin(waveAngle)+7.48*q*cos(waveAngle))-2.*gait.z*q;
 mat2 turn=mat2(1.,slope,-slope,1.)*inversesqrt(1.+slope*slope);
 p.xz=vec2(p.x,deflect)+turn*vec2(0.,p.z);
 p.x+=amp*amp*q*q*q*(.4+2.6*q*q);
 norm.xz=turn*norm.xz;
 mat4 pose=station[member];
 p=(pose*vec4(p,1.)).xyz;
 norm=mat3(pose)*norm;
`
const skin=`
 float part=floor(U.x+.5);
 // Independent planes of pigment keep the nose, back and rolling
 // flanks from developing long streaks when the fish banks.
 vec2 skinUV=L.xy+ayuTone*7.91;
 float grit=.63*n(skinUV*328.)+.37*n(L.xz*369.+ayuTone);
 float cloud=.65*fb(skinUV*36.)+.35*fb(28.*L.xz-ayuTone);
 float rim=pow(sat(1.+dot(rd,norm)),2.4);
 vec3 bounce=reflect(rd,norm);
 float glint=pow(sat(dot(bounce,sun)),49.);
 float sky=smoothstep(.06,.79,bounce.y);
 vec3 olive=mix(vec3(.047,.101,.108),vec3(.241,.264,.136),.42*cloud+.29*ayuTone);
 float wet=.33;
 if(part==0.){
  float y=B.x+.052*(cloud-.5);
  float head=smoothstep(.29,.34,L.x);
  float tail=1.-smoothstep(-.369,-.273,L.x);
  float lateral=.009-.014*exp(-31.*(L.x-.091)*(L.x-.091))+.013*L.x;
  float belly=1.-smoothstep(-.89,-.17,y);
  float back=smoothstep(.027,.692,y+.031*grit);
  vec3 silver=mix(vec3(.365,.435,.437),vec3(.596,.648,.587),.29*cloud+.44*ayuTone);
  silver+=vec3(.215,.214,.164)*belly;
  silver=mix(silver,vec3(.724,.752,.688),smoothstep(.5,.88,-y));
  col=mix(silver,olive,back);
  col*=1.-.26*smoothstep(.61,.98,y);
  // Offset, overlapping crescents fade to an averaged sheen at shoal scale.
  vec2 cell=vec2((L.x+.083*L.y)*141.,(L.y-lateral)*178.);
  float aa=1.-smoothstep(.49,1.47,max(fwidth(cell.x),fwidth(cell.y)));
  cell.x+=.5*mod(floor(cell.y),2.);
  float seed=n(floor(cell)+vec2(93.*ayuTone,.0));
  vec2 flake=fract(cell)-.5;
  float edge=flake.x-.73*flake.y*flake.y+.214+.092*(seed-.5);
  float scaleLip=1.-smoothstep(.039,.174,abs(edge));
  float wink=smoothstep(.67,.93,seed)*(1.-smoothstep(.04,.32,abs(edge)))
    *(1.-smoothstep(.12,.49,abs(flake.y)));
  float scales=(1.-head)*aa*(1.-.66*belly);
  col*=.79+.213*cloud+.192*grit;
  col*=1.+scales*(.112*(seed-.5)-.157*scaleLip+.064*flake.x);
  float trace=(1.-smoothstep(.0006,.002,abs(L.y-lateral)))*(1.-head);
  col*=1.-trace*(.083+.12*grit);
  float ripple=fb(3.*bounce.xz+vec2(4.*L.x,.1*t));
  float longFlash=exp(-18.*pow(abs(bounce.y-.49+.18*(ripple-.5)),2.));
  float flank=exp(-20.*pow(abs(y-.247+.114*(cloud-.5)),2.));
  col+=vec3(.73,.89,1.)*(.31*longFlash+.17*flank+.186*sky)
       *(.47+.68*ripple+.25*wink*scales)*(1.-.41*back);
  col+=vec3(.094,.114,.122)*wink*scales*(.23+.61*sky);
  float striation=.5+.5*sin(326.*(L.y-lateral)+2.*cloud);
  col+=vec3(.054,.057,.042)*striation*(1.-head)*(1.-back);

  // The gold patch diffuses through the silver below the shoulder.
  vec2 mark=(L.xy-vec2(.25+.016*(ayuTone-.5)+.094*L.y,.009))/vec2(.013,.032);
  float r=length(mark)+.37*(cloud-.53)+.16*(grit-.5);
  float spot=(1.-smoothstep(.42,1.39,r))*(.48+.24*ayuTone);
  col=mix(col,vec3(.967,.779,.215)*(.68+.22*grit+.25*cloud),spot);
  col=mix(col,vec3(.733,.559,.161),tail*(.31+.44*grit));
  float gill=L.x-.307-4.68*(L.y-.006)*(L.y-.006);
  float mask=1.-smoothstep(.035,.063,abs(L.y-.006));
  float seam=mask*(1.-smoothstep(.0007,.0044,abs(gill)));
  float cover=exp(-19.*abs(L.x-.356)-25.*abs(L.y+.007));
  float cheek=exp(-23.*abs(L.x-.388)-84.*abs(L.y+.018));
  col=mix(col,vec3(.442,.266,.189),cheek*(.51+.37*cloud));
  float bone=abs(gill-.037+.28*L.y+4.1*L.y*L.y);
  float filaments=fb(vec2(105.*(gill+.25*L.y),45.*L.y));
  col=mix(col,vec3(.704,.503,.346),cover*(.15+.39*filaments));
  col+=vec3(.233,.251,.257)*cover*filaments*sky;
  col+=vec3(.245,.243,.221)*mask*exp(-137.*abs(bone-.006))*(.24+sky);
  col*=1.-.39*seam-.21*mask*exp(-145.*bone);
  vec2 eye=(L.xy-vec2(.421,.0085))/vec2(.0176,.0164);
  col*=1.-.36*exp(-3.9*abs(length(eye)-1.03));
  float mouth=-.012-.015*(.5-L.x)/.078-.0013*sin(3.14159*(.5-L.x)/.078);
  float lip=smoothstep(.418,.451,L.x)*(1.-smoothstep(.0006,.0018,abs(L.y-mouth)));
  float nare=length((L.xy-vec2(.461,.005))/vec2(.0036,.0018));
  col*=1.-.47*lip-.41*(1.-smoothstep(.42,1.28,nare));
  col=mix(col,vec3(.761,.547,.466),smoothstep(.443,.49,L.x)*exp(-105.*abs(L.y-mouth))*.76);
 }else if(part==1.){
  vec2 disk=B.xy-vec2(.06+.023*sin(1.3*t+ayuTone),-.025+.021*cos(2.13*t));
  float iris=length(disk),radius=length(B.xy);
  float fibre=sin(62.*atan(disk.y,disk.x+.0001)+2.77*grit);
  vec3 ring=mix(vec3(.181,.189,.136),vec3(.818,.806,.658),.48-.47*B.y);
  ring*=.73+.132*fibre+.22*grit;
  col=mix(vec3(.013,.019,.017),ring,smoothstep(.54,.632,iris)*(1.-smoothstep(.849,.975,radius)));
  col=mix(col,olive,smoothstep(.94,1.12,radius));
  col+=vec3(.107,.161,.199)*sky;
  col+=vec3(.51,.616,.697)*(1.-smoothstep(.058,.201,length(disk-vec2(.198,.34))));
  wet=.89;
 }else if(part==2.){
  col=B*(.711+.29*grit+.21*cloud);
 }else{
  float f=B.x+.032*grit;
  float a=abs(fract(f+.5)-.5);
  float blur=clamp(.4*fwidth(f),.019,.42);
  float ray=(1.-smoothstep(.024,.122+blur,a))*(1.-1.67*blur);
  float branches=(1.-smoothstep(.022,.16+blur,abs(fract(2.*f+.5)-.5)))*smoothstep(.44,.9,B.y);
  float hem=smoothstep(.87,.999,B.y);
  float root=1.-smoothstep(.17,.78,B.y);
  float paired=part==6.||part==7.?1.:0.;
  vec3 smoke=mix(vec3(.102,.146,.153),vec3(.369,.423,.391),cloud);
  vec3 honey=vec3(.793,.611,.169);
  col=mix(smoke,honey,root*(part==5.?.85:.19)+paired*.08);
  float film=exp(-10.*pow(abs(bounce.y-.62),2.));
  col+=vec3(.237,.264,.278)*(.66*ray+.33*branches+.31*hem+.25*grit);
  col+=vec3(.21,.252,.27)*film*(.44+.56*ray+.49*paired);
  col+=vec3(.067,.089,.099)*sky;
  alpha=clamp(.52+.22*root+.16*ray+.072*hem-.12*paired,.39,.98);
  if(part==8.){
   col=mix(olive+vec3(.124,.117,.072),vec3(.964,.577,.121),smoothstep(.7,.97,B.y)*.91);
   alpha=.91;
  }
  wet=.182;
 }
 float direct=sat(dot(norm,sun));
 col*=vec3(.691,.736,.76)+vec3(.241,.215,.181)*direct+.11*top+.183*caustic(P,1.47);
 col+=vec3(.823,.947,1.)*wet*(.397*glint+.154*rim);
 col=mix(col,vec3(.061,.277,.276),.148*smoothstep(1.67,6.25,d));
`

// The large individual and five smaller bands share the current but
// react to the surge at different times. Each station starts midstream.
// Each band has one true length and one pick ID, with five individual poses.
const featured=[1.19,1.163,-2.672]
const bands=[
 [.25,featured],
 [.173,[-5.27,1.162,-3.586],[-6.22,1.23,-3.119],[-5.752,1.205,-3.794],
  [-4.805,1.187,-3.151],[-4.34,1.163,-3.764]],
 [.207,[-2.892,1.181,-3.42],[-3.85,1.188,-3.234],[-3.388,1.189,-3.81],
  [-2.415,1.161,-3.659],[-1.923,1.19,-3.05]],
 [.159,[-.481,1.127,-3.288],[-1.456,1.161,-3.864],[-.984,1.147,-3.538],
  [-.023,1.127,-3.765],[.44,1.157,-3.496]],
 [.194,[2.955,1.184,-3.18],[1.995,1.192,-3.292],[2.473,1.169,-3.929],
  [3.431,1.176,-3.306],[3.901,1.151,-3.557]],
 [.18,[5.299,1.182,-3.174],[4.36,1.165,-3.531],[4.829,1.163,-3.936],
  [5.766,1.179,-3.679],[6.227,1.237,-3.212]]
]

function ease(a,b,t){
 const q=Math.max(0,Math.min(1,(t-a)/(b-a)))
 return q*q*(3-2*q)
}

// A fast advance and a longer coast, both at rest through the joins.
// The extra term broadens the recovery so its peak stays at 1.5 rather
// than pushing a fish downstream too quickly in the middle of a glide.
const unit=x=>max(0,Math.min(1,x))
const advance=u=>u*u*u*(10+u*(6*u-15))
function coast(v){
 const q=v*(1-v)
 return advance(v)+12*q*q*q*(1-2*v)
}
function track(a,out,at,seed,velocity){
 const lap=floor(a/16),s=a-16*lap
 // The current reaches neighbouring fish together. Vary the timing and
 // strength of the response per surge and individual, even after seeking.
 // Both envelopes, including the early tail stroke, vanish at 9.44 and 16 s.
 const small=s>9.44,event=2*lap+(small?1:0)
 const swell=sin(2.416*event+.129*at[0])
 const reaction=sin(1.783*event+.214*seed)
 const start=(small?10.29:2.98)+.387*swell+.122*reaction
 const power=cos(2.819*event+.314*at[0])
 const drive=small ? .49+.168*power+.122*reaction : .879+.078*power+.043*reaction
 const rise=(small?1.106:1.283)-.039*swell,release=small?3.98:4.474
 const u=unit((s-start)/rise),v=unit((s-start-rise-.06)/release)
 const glide=coast(v),dash=drive*(advance(u)-glide)
 const surge=at===featured?.402:.219
 // The current brings the middle of each band towards the window at
 // different times. Leave space above the framing rocks and behind
 // the two diving chubs. Include the cross-current in the heading.
 const side=abs(at[0])
 const edge=side>5.2,divers=abs(side-2.74)<.82
 const near=edge?1.838:divers?1.75:1.08+.18*sin(seed)
 // A changing eddy sometimes turns a band back early. The shoulders
 // of the shoal swing across the flow while the outer fish stay inside
 // the rocks. Preserve the close-up subject's own space at the centre.
 const shift=.081*a+.412*at[0],tide=.056*a+.251*at[0]+.43*sin(seed)
 const spread=min(.211,max(0,5.36-side)*.13,max(0,abs(at[0]-featured[0])-.83)*.14)
 const swing=.123*a+.817*at[0]+.24*sin(seed)+.4*sin(tide)
 const front=.5+.5*cos(swing)
 const cut=(edge||divers)?.073:.221
 const bank=at[2]+.337*(1+sin(shift))
 const shallows=-near-cut*(1-cos(tide))
 const sway=at===featured?.104:.052
 const x=.391*a-.68,x2=.689*a+seed,y=.673*a+seed,y2=1.02*a+1.2
 const z=.462*a,z2=.98*a+.66+seed
 out.set(
  at[0]+spread*cos(shift)+.182*sin(x)+sway*cos(x2)-surge*dash,
  at[1]+.024*sin(y)+.012*sin(y2)+.021*dash,
  bank+(shallows-bank)*front+.061*sin(z)+.038*sin(z2)-.069*dash
 )
 if(!velocity)return 0
 // Analytic derivatives of the same path used by the tracking lens.
 const p=u*(1-u),q=v*(1-v)
 const speed=drive*(30*p*p/rise-q*q*(66-168*q)/release)
 const across=-.5*sin(swing)*(.123+.4*.056*cos(tide))
 const water=.337*.081*cos(shift)*(1-front)-cut*.056*sin(tide)*front
 velocity.set(
  -.081*spread*sin(shift)+.182*.391*cos(x)-sway*.689*sin(x2)-surge*speed,
  .024*.673*cos(y)+.012*1.02*cos(y2)+.021*speed,
  (shallows-bank)*across+water+.061*.462*cos(z)+.038*.98*cos(z2)-.069*speed
 )
 // A power stroke leads the dart. Its added phase gently unwinds in
 // the longer glide, preserving continuous tail motion across surges.
 return drive*(small?1.59:2.08)*(advance(unit((s-start+.091)/rise))-glide)
}

export function ayuPose(t,out=new Vector3()){
 track(t,out,featured,0)
 return out
}

function steer(t,o,at,seed,gait,velocity,life,agent){
 if(agent){
  life.pose(agent,o)
  o.updateMatrix()
  gait.set(agent.phase,Math.min(1,agent.v.length()*1.65),agent.bank,seed===0?.97:.37+.32*sin(seed))
  return
 }
 const a=t-(at===featured?0:at[0]*.252+.091*sin(seed*2.17))
 const kicks=track(a,o.position,at,seed,velocity)
 // Stay oriented relative to the downstream current, even in a glide.
 const upstream=.493-velocity.x
 const yaw=PI+atan2(velocity.z,upstream)
 const pitch=.836*atan2(velocity.y,hypot(upstream,velocity.z))
 const effort=ease(-.075,.432,-velocity.x)
 const roll=.084*sin(1.481*t+seed)-.789*velocity.z
 const cycle=t*(10.86+.713*cos(seed))+seed+.547*sin(2.073*t+seed)+tau*kicks
 o.rotation.set(roll,yaw,pitch,'YZX')
 o.updateMatrix()
 gait.set(cycle,effort,.416*velocity.z,seed===0?.97:.37+.32*sin(seed))
}

function ayuMaterial(material,station,current){
 return material(skin,swim,{transparent:true,forceSinglePass:true},
  {station:{value:station},current:{value:current}},'varying float ayuTone;',uniforms)
}
export function jumpingAyu(context){
 return leapSchool(context,model,(station,current)=>ayuMaterial(context.material,station,current))
}

// A shared low resolution mesh repeats the five bodies. Their uniforms
// are local to the first fish so its centre remains useful for picking.
export function ayuSchool({k,material,motion,residents,brook}){
 let hero,small
 const other=new Object3D(),inverse=new Matrix4()
 const velocity=new Vector3()
 for(const [i,[length,...places]] of bands.entries()){
  const station=Array.from({length:5},()=>new Matrix4())
  const current=Array.from({length:5},()=>new Vector4())
  const mat=ayuMaterial(material,station,current)
  let o
  if(i>1){
   o=new Mesh(small.geometry,mat)
   small.parent.add(o)
  }else{
   for(let j=0;j<places.length;j++)model(k,!i,j)
   o=k.flush(null,false,mat)
   // Reserve room for followers still in the bend when the leading
   // fish has already broken towards the bank.
   o.geometry.boundingSphere=new Sphere(new Vector3(),i?18.5:.596)
   if(i)small=o
  }
  const info={o,model:'ayu',length,featured:i===0}
  if(!i)hero=info
  residents.push(info)
  o.scale.setScalar(length)
  const agents=places.map(p=>brook?.swimmer('ayu',p,length,i))
  // Only the geometry is shared. Each shoal needs its own culling
  // volume when stragglers are still at the far end of the channel.
  if(i&&brook)o.boundingSphere=new Sphere(new Vector3(),0)
  function pose(t){
   steer(t,o,places[0],i*11.23,current[0],velocity,brook,agents[0])
   if(i){
    inverse.copy(o.matrix).invert()
    other.scale.setScalar(length)
    let span=0
    for(let j=1;j<places.length;j++){
     steer(t,other,places[j],i*11.23+2.39996*j,current[j],velocity,brook,agents[j])
     station[j].multiplyMatrices(inverse,other.matrix)
     span=Math.max(span,o.position.distanceTo(other.position))
    }
    if(brook)o.boundingSphere.radius=span/length+.61
   }
  }
  pose(0)
  motion.push(pose)
 }
 return hero
}
