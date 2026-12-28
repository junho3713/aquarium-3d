import {Matrix4,Mesh,Object3D,Sphere,Vector3,Vector4} from 'three'
import {section,anatomy} from './anatomy.js'
import {leapSchool} from './ayu-leap.js'

const {PI,cos,sin,abs,sqrt,min,max,exp,hypot,atan2,floor}=Math
const tau=PI*2

// Plecoglossus altivelis. The olive mantle slopes smoothly to the chin.
// From snout to peduncle: station, dorsal and ventral edges, half-beam.
const body=[
 [.5,.001,-.002,.001],[.493,.012,-.013,.015],[.475,.023,-.024,.029],
 [.451,.035,-.033,.039],[.421,.047,-.042,.044],[.38,.059,-.053,.049],
 [.338,.067,-.06,.052],[.302,.072,-.067,.053],[.243,.08,-.073,.057],
 [.154,.085,-.079,.058],[.058,.089,-.081,.056],[-.026,.087,-.077,.052],
 [-.112,.077,-.068,.043],[-.197,.059,-.052,.031],[-.27,.041,-.033,.02],
 [-.322,.031,-.024,.013],[-.355,.029,-.025,.009],[-.379,.012,-.009,.003],
 [-.388,.003,.001,.0005]
]
const eyeX=.421,eyeY=.018
const gill=y=>.315+4.12*(y-.003)**2
const mouth=x=>.0001-.022*(.5-x)/.093-.0036*sin(PI*(.5-x)/.093)
function beam(x,y,c,w){
 const seam=exp(-(((x-gill(y))/.012)**2))
 const rim=exp(-(((hypot(x-eyeX,y-eyeY)-.021)/.0068)**2))
 return w*sqrt(max(0,1-c*c))*(1+.051*c*c+.039*seam+.045*rim)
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
   const x=eyeX+.0209*radius*cos(a),y=eyeY+.0199*radius*sin(a)
   const rise=.0012+.0096*sqrt(max(0,1-radius*radius))
    +.0017*exp(-(((radius-.961)/.091)**2))-.00105*radius**13
   return V(x,y,side*(cheek(x,y)+rise))
  },(x,y)=>[(x-eyeX)/.0209,(y-eyeY)/.0199,side],1)
  const pupil=Array.from(eye.index.array)
  for(let i=1;i<sectors-1;i++)pupil.push(r,r+i*(r+1),r+(i+1)*(r+1))
  eye.setIndex(pupil)
  if(hero){
   // A projecting upper lip, narrow lower lip and opercular flange.
   for(const band of [-1,0,1]){
    const rows=[]
    for(let i=0;i<=15;i++){
     const u=i/15,x=.499-.091*u,y=mouth(x)+band*(.0013+.0012*sin(PI*u))
     const w=(band===0?.00128:.00194)*(.23+.77*sin(PI*u)**.46)
     rows.push([x,y,side*cheek(x,y),w])
    }
    sweep(rows,band===0?[.096,.082,.057]:band<0?[.697,.628,.453]:[.312,.291,.158],2,5,1)
   }
   const rows=[]
   for(let i=0;i<=17;i++){
    const u=i/17,y=.056-.104*u,x=gill(y)+.0027
    rows.push([x,y,side*cheek(x,y),.0003+.0021*sin(PI*u)])
   }
   sweep(rows,[.567,.593,.466],2,6,1)
  }
  // Pectoral and pelvic fins trail below the yellow shoulder patch.
  web(6,12,[
   [.316,-.012,.048,.169,-.037,.087],[.31,-.019,.048,.16,-.046,.09],
   [.307,-.025,.047,.187,-.06,.087],[.312,-.035,.042,.227,-.065,.079],
   [.318,-.042,.036,.282,-.054,.061]
  ],side)
  web(7,8,[
   [.047,-.07,.013,-.062,-.117,.06],[.032,-.074,.012,-.072,-.12,.052],
   [.017,-.075,.01,-.058,-.105,.042],[.011,-.075,.008,-.031,-.091,.028]
  ],side)
 }

 web(3,11,[
  [.071,.081,0,.011,.158,0],[.053,.081,0,-.018,.167,0],
  [.021,.081,0,-.053,.161,0],[-.024,.079,0,-.092,.143,0],
  [-.067,.077,0,-.12,.134,0],[-.094,.071,0,-.124,.099,0]
 ])
 web(4,15,[
  [-.156,-.052,0,-.223,-.098,0],[-.171,-.049,0,-.238,-.097,0],
  [-.198,-.045,0,-.254,-.077,0],[-.235,-.036,0,-.282,-.059,0],
  [-.275,-.026,0,-.306,-.045,0],[-.294,-.023,0,-.305,-.03,0]
 ])
 web(5,18,[
  [-.315,.025,0,-.463,.112,0],[-.338,.021,0,-.496,.122,0],
  [-.358,.014,0,-.487,.092,0],[-.367,.009,0,-.44,.041,0],
  [-.375,.001,0,-.421,.003,0],[-.366,-.007,0,-.445,-.039,0],
  [-.353,-.014,0,-.488,-.088,0],[-.341,-.017,0,-.491,-.11,0],
  [-.316,-.019,0,-.46,-.095,0]
 ])
 // The small adipose fin is fleshy and has no supporting rays.
 web(8,4,[
  [-.229,.041,0,-.248,.059,0],[-.241,.04,0,-.261,.07,0],
  [-.256,.037,0,-.278,.067,0],[-.269,.033,0,-.279,.046,0]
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
  p.z+=B.z*spread*(.009+.019*flick);
  p.y+=.009*spread*cos(4.68*t+ayuTone);
 }else if(part==0.||part==2.){
  float operculum=1.-smoothstep(.004,.03,abs(p.x-.318-4.12*p.y*p.y));
  p.z+=sign(p.z)*.00139*operculum*(.64+.36*sin(5.69*t+7.3*ayuTone));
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
 vec2 stripe=L.xy+L.z*vec2(.23,.66)+ayuTone*10.3;
 float grit=n(stripe*282.);
 float cloud=fb(stripe*27.);
 float rim=pow(sat(1.+dot(rd,norm)),2.4);
 vec3 bounce=reflect(rd,norm);
 float window=exp(-11.*(bounce.y-.46)*(bounce.y-.46));
 float glint=pow(sat(dot(bounce,sun)),39.);
 vec3 olive=mix(vec3(.062,.149,.141),vec3(.28,.327,.139),.23*cloud+.591*ayuTone);
 vec3 pearl=mix(vec3(.714,.817,.823),vec3(.868,.843,.702),.463*cloud+.31*ayuTone);
 float wet=.46;
 if(part==0.){
  float y=B.x+.04*(cloud-.52);
  float belly=1.-smoothstep(-.75,-.179,y);
  float head=smoothstep(.304,.38,L.x);
  float line=.006-.018*exp(-27.*(L.x-.112)*(L.x-.112))+.026*L.x;
  float lateral=abs(L.y-line);
  float shoulder=smoothstep(.093,.653,y+.033*(grit-.5));
  col=mix(pearl,olive,shoulder);
  col=mix(col,vec3(.934,.931,.833),belly*.541);
  col*=1.-.39*smoothstep(.653,.97,y);
  vec2 cell=vec2((L.x+.07*L.y)*148.,(L.y-line)*209.);
  float aa=1.-smoothstep(.39,1.29,max(fwidth(cell.x),fwidth(cell.y)));
  cell.x+=.5*mod(floor(cell.y),2.);
  float seed=n(floor(cell)+vec2(93.*ayuTone,.0));
  vec2 flake=fract(cell)-.5;
  float edge=flake.x-.46*flake.y*flake.y+.23+.096*(seed-.5);
  float scaleLip=1.-smoothstep(.031,.178,abs(edge));
  float wink=smoothstep(.75,.956,seed)*smoothstep(-.41,.39,flake.x);
  float scales=(1.-head)*aa*(1.-.56*belly);
  col*=.857+.136*cloud+.133*grit;
  col*=1.+scales*(.14*(seed-.5)-.155*scaleLip+.083*flake.x);
  float silver=.049+.287*window+.197*bounce.y+.44*glint;
  col+=vec3(.696,.872,1.)*silver*((.64+.42*wink*scales)*(1.-.61*shoulder)+.11*rim);
  float trace=(1.-smoothstep(.00071,.0028,lateral))*(1.-head);
  col*=1.-trace*(.093+.15*grit);
  col+=vec3(.151,.184,.136)*trace*wink;

  // A slanted saffron oval just behind the gill cover, strongest on
  // the larger, station-holding fish. Preserve the scales through it.
  vec2 mark=(L.xy-vec2(.244+.017*(ayuTone-.5)+.158*L.y,.011))/vec2(.023,.031);
  float spot=1.-smoothstep(.74,1.18,length(mark)+.203*(cloud-.53)+.086*(grit-.5));
  col=mix(col,vec3(.998,.756,.067)*(.743+.183*grit+.163*cloud),spot*(.568+.403*ayuTone));
  float gill=L.x-.315-4.12*(L.y-.003)*(L.y-.003);
  float seam=(1.-smoothstep(.045,.064,abs(L.y)))*(1.-smoothstep(.0006,.0045,abs(gill)));
  float cheek=exp(-12.*abs(L.x-.36)-57.*abs(L.y+.013));
  col=mix(col,vec3(.762,.676,.433),cheek*(.29+.314*cloud));
  col*=1.-.39*seam;
  float mouth=.0001-.022*(.5-L.x)/.093-.0036*sin(3.14159*(.5-L.x)/.093);
  float lip=smoothstep(.401,.42,L.x)*(1.-smoothstep(.0007,.0022,abs(L.y-mouth)));
  float nare=length((L.xy-vec2(.462,.013))/vec2(.0047,.0027));
  col*=1.-.607*lip-.574*(1.-smoothstep(.52,1.36,nare));
 }else if(part==1.){
  vec2 disk=B.xy-vec2(.061+.061*sin(1.3*t+ayuTone),-.046+.038*cos(2.13*t));
  float iris=length(disk),radius=length(B.xy);
  float fibre=sin(64.*atan(disk.y,disk.x+.0001)+2.77*grit);
  vec3 ring=mix(vec3(.419,.365,.158),vec3(.896,.881,.667),.54-.376*B.y);
  ring*=.79+.115*fibre+.207*grit;
  col=mix(vec3(.014,.027,.029),ring,smoothstep(.494,.622,iris)*(1.-smoothstep(.806,.953,radius)));
  col=mix(col,olive,smoothstep(.957,1.1,radius));
  col+=vec3(.111,.173,.197)*smoothstep(.37,.976,bounce.y);
  wet=1.36;
 }else if(part==2.){
  col=B*(.793+.316*grit);
 }else{
  float a=abs(fract(B.x+.5)-.5);
  float ray=1.-smoothstep(.036,.165,a);
  float hem=smoothstep(.87,.999,B.y);
  float base=1.-smoothstep(.16,.81,B.y);
  float paired=part==6.||part==7.?1.:0.;
  vec3 amber=mix(vec3(.561,.437,.168),vec3(.806,.723,.302),cloud);
  col=mix(olive,amber,.182+.341*paired+.364*base);
  if(part==3.)col*=.71-.29*B.y;
  if(part==5.)col=mix(col,amber,.46*(1.-hem));
  if(part==8.){
   col=mix(olive,vec3(.988,.461,.057),smoothstep(.42,.86,B.y));
   ray=.91;
  }
  col*=.698+.316*ray+.163*grit;
  col+=vec3(.109,.118,.089)*(ray+.37*hem);
  alpha=clamp(.49+.165*base+.304*ray+.121*hem-.078*paired,.385,1.);
  wet=.237;
 }
 float direct=sat(dot(norm,sun));
 col*=vec3(.713,.776,.803)+vec3(.278,.254,.196)*direct+.109*top+.192*caustic(P,1.47);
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
 return material(skin,swim,{alphaToCoverage:true},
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
