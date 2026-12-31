import {Matrix4,Mesh,Object3D,Sphere,Vector3,Vector4} from 'three'
import {section,anatomy} from './anatomy.js'
import {leapSchool} from './ayu-leap.js'

const {PI,cos,sin,abs,sqrt,min,max,exp,hypot,atan2,floor}=Math
const tau=PI*2

// Lateral measurements on the 2172 x 724 ayu study. Each station is
// (column, crown, underside, half-width) in the undeformed pose. The
// jaw, shoulders and narrow tail stock have different cross sections.
const span=2105
const X=px=>.5-(px-38)/span,Y=py=>(408-py)/span
const body=[
 [38,408,423,4],[43,398,431,18],[53,390,447,33],[72,376,464,48],
 [109,352,479,72],[145,333,489,86],[180,317,496,99],[218,302,504,107],
 [262,286,510,112],[313,269,517,115],[371,254,524,117],[422,244,530,120],
 [508,231,540,124],[636,223,546,126],[787,220,546,120],[880,220,542,114],
 [1040,239,531,98],[1190,261,523,84],[1294,270,521,76],[1389,280,504,66],
 [1480,289,486,55],[1608,312,469,38],[1720,322,466,32],[1787,320,473,23],
 [1839,342,449,11],[1863,380,412,2]
].map(([px,hi,lo,w])=>[X(px),Y(hi),Y(lo),w/span])
const eyeX=X(180),eyeY=Y(388),eyeWidth=37/span,eyeHeight=36/span
const gill=y=>X(392)+6.1*(y+.007)**2+.071*(y+.007)
const mouth=x=>Y(427)-.293*(X(52)-x)+.0027*sin(PI*(X(52)-x)/.085)
function beam(x,y,c,w){
 const seam=exp(-(((x-gill(y))/.008)**2))
 const radius=hypot(x-eyeX,y-eyeY)
 const orbital=exp(-(((radius-.019)/.0046)**2))
 const jaw=exp(-(((y-mouth(x))/.0038)**2))*ease(.4,.46,x)
 const cheek=exp(-(((x-.352)/.027)**2+((y+.009)/.029)**2))
 const muzzle=exp(-(((x-.47)/.028)**2))
 return w*sqrt(max(0,1-c*c))*(1+.12*c*c+.067*seam+.038*orbital-.106*jaw+.073*cheek+.105*muzzle*c)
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
 const n=hero?85:26,m=hero?32:14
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
 function fan(type,count,landmarks,side=1){
  const rows=landmarks.map(([x,y,z,a,b,d])=>[X(x),Y(y),z/span,X(a),Y(b),d/span])
  const n=hero?count*3:Math.max(5,Math.ceil(count*.79)),m=hero?6:3
  const g=grid(n,m,(u,v)=>{
   const [x,y,z,a,b,d]=section(rows,u)
   const rib=sin(u*count*PI)**2
   const f=v*(1-.014*rib*v**5)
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
   // Relief of the operculum and lips. Each ridge sinks back into the
   // curved cheek at both ends rather than terminating in a round cap.
   for(const band of [-1,0,1]){
    const rows=[]
    for(let i=0;i<=16;i++){
     const u=i/16,x=X(53+172*u),y=mouth(x)+band*(.00135+.00133*sin(PI*u))
     const w=(band===0?.00061:.00163)*(.11+.89*sin(PI*u)**.48)
     rows.push([x,y,side*(cheek(x,y)-.00053),w])
    }
    sweep(rows,band===0?[.304,.184,.133]:band<0?[.75,.605,.521]:[.652,.513,.372],2,6,1)
   }
   const rows=[]
   for(let i=0;i<=18;i++){
    const u=i/18,y=Y(329+168*u),x=gill(y)+.002
    rows.push([x,y,side*cheek(x,y),.00006+.00109*sin(PI*u)])
   }
   sweep(rows,[.573,.56,.445],2,6,1)
  }
  // Each fin has a measured root below the surface and a free web.
  // Positive z values are mirrored on the far side of the animal.
  fan(6,12,[
   [392,462,76,607,450,151],[399,467,81,637,464,163],
   [407,478,78,637,524,180],[418,486,66,623,571,174],
   [433,495,52,581,581,151],[459,499,44,502,555,115]
  ],side)
  fan(7,8,[
   [879,518,28,1053,671,98],[897,516,32,1076,656,101],
   [916,521,28,1107,586,94],[942,517,27,1100,539,63]
  ],side)
 }
 fan(3,11,[
  [835,248,0,1021,42,0],[878,251,0,1057,35,0],[913,255,0,1108,85,0],
  [963,261,0,1178,169,0],[1014,263,0,1219,230,0],[1071,271,0,1190,243,0]
 ])
 fan(4,15,[
  [1260,496,0,1410,655,0],[1310,490,0,1444,660,0],
  [1360,481,0,1471,619,0],[1430,462,0,1516,555,0],
  [1510,448,0,1592,507,0],[1564,448,0,1613,478,0]
 ])
 // Short central rays and two swept lobes. The insert overlaps the
 // narrowing peduncle so it stays joined during the strongest stroke.
 fan(5,18,[
  [1733,339,0,2059,189,0],[1768,344,0,2106,185,0],
  [1800,356,0,2092,238,0],[1813,365,0,2051,329,0],
  [1820,382,0,2009,382,0],[1824,394,0,1995,404,0],
  [1817,410,0,2024,445,0],[1803,420,0,2099,519,0],
  [1786,439,0,2137,617,0],[1767,449,0,2112,632,0],
  [1737,452,0,2034,612,0]
 ])
 fan(8,4,[
  [1463,311,0,1495,283,0],[1485,308,0,1545,252,0],
  [1514,317,0,1581,256,0],[1571,328,0,1609,299,0]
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
  float spread=B.y*B.y*(1.-.64*effort);
  float beat=4.7*t+9.07*ayuTone+B.z*.63-.93*B.y+.081*B.x;
  float flick=sin(beat);
  p.z+=B.z*spread*(.017+.029*flick);
  p.x+=spread*(.009+.016*flick);
  p.y+=.014*spread*cos(beat);
 }else if(part==0.||part==2.){
  float gy=p.y+.007;
  float operculum=1.-smoothstep(.004,.029,abs(p.x-.332-6.1*gy*gy-.071*gy));
  float breath=.5+.5*sin(5.69*t+7.3*ayuTone);
  p.z+=sign(p.z)*.0021*operculum*breath*smoothstep(.01,.04,abs(p.z));
  float jaw=smoothstep(.391,.493,p.x)*(1.-smoothstep(-.01,.002,p.y+.293*(.493-p.x)));
  p.y-=jaw*.002*(1.-breath);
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
 // Rest-space registration keeps the scales fixed to each cross section
 // as it bends. Both cheeks have the same landmarks and separate normals.
 vec2 pixel=vec2(38.+2105.*(.5-L.x),408.-2105.*L.y);
 vec2 size=vec2(2172.,724.);
 vec2 uv=pixel/size;
 vec2 dx=dFdx(uv),dy=dFdy(uv);
 vec3 paint=textureGrad(ayuStudy,uv,dx,dy).rgb;
 float grit=n(L.xy*401.+L.z*vec2(109.,47.)+ayuTone);
 float cloud=fb(L.xy*27.+L.z*vec2(8.,23.)+ayuTone);
 vec3 bounce=reflect(rd,norm);
 float sky=smoothstep(.04,.84,bounce.y);
 float rim=pow(1.-sat(-dot(rd,norm)),3.);
 float flash=pow(sat(dot(bounce,sun)),61.);
 float wet=.43;
 if(part==0.){
  float y=B.x;
  float belly=1.-smoothstep(-.96,-.4,y);
  float flank=1.-smoothstep(.67,.976,abs(y));
  float head=smoothstep(.319,.408,L.x);
  float tail=smoothstep(1715.,1865.,pixel.x);
  // Remove the flat fin in the study from beneath the articulated web.
  // At the belly and crown project body colour over the curved surface.
  float root=smoothstep(437.,464.,pixel.y)*smoothstep(390.,431.,pixel.x)*(1.-smoothstep(620.,650.,pixel.x));
  float pelvic=smoothstep(504.,531.,pixel.y)*smoothstep(862.,914.,pixel.x)*(1.-smoothstep(1080.,1137.,pixel.x));
  if(root+pelvic>0.){
   vec2 under=vec2(pixel.x+32.,436.+.3*(pixel.y-458.))/size;
   vec3 plate=textureGrad(ayuStudy,under,dx,dy).rgb;
   paint=mix(paint,mix(plate,vec3(.746,.749,.659),.47),max(root,pelvic));
  }
  float value=dot(paint,vec3(.28,.61,.11));
  // Control the studio light in the lateral study before applying the
  // moving stream reflection. Retain the very fine guanine highlights.
  vec3 silver=paint*vec3(.931,1.,1.041);
  float shoulder=smoothstep(.04,.64,y);
  silver*=1.-.24*shoulder*(1.-head);
  silver+=vec3(.029,.044,.043)*(1.-head);
  vec3 back=mix(vec3(.061,.146,.148),vec3(.242,.266,.129),.46*cloud+.21*ayuTone);
  back*=.69+.34*grit+.31*value;
  float band=smoothstep(.37,.975,y+.046*(cloud-.5));
  col=mix(silver,back,band);
  col=mix(col,vec3(.795,.811,.766)*(.91+.11*grit+.06*cloud),belly*(1.-.8*head)*(1.-tail));
  // Replace any rim samples outside the silhouette with local tissue.
  float border=(1.-flank)*(1.-smoothstep(.15,.276,value));
  col=mix(col,mix(vec3(.709,.673,.579),back,smoothstep(-.26,.63,y)),border);
  // Over the peduncle, fade the round section into the bases of the
  // caudal rays, keeping pigmentation continuous across the two meshes.
  float fork=smoothstep(1754.,1861.,pixel.x+19.*grit+17.*abs(y));
  col=mix(col,paint*vec3(1.,.986,.946)+vec3(.051,.064,.049),fork);
  col*=.963+.077*grit;
  float mark=smoothstep(.11,.334,paint.g-paint.b)*smoothstep(.19,.251,L.x);
  col=mix(col,mix(col,vec3(value),.48),mark*(1.-ayuTone));
  // Rows of scales catch a broken, rolling band of reflected sky.
  vec2 facets=vec2((L.x+.17*L.y)*164.,(L.y-.044*L.x)*198.);
  float detail=1.-smoothstep(.61,1.63,max(fwidth(facets.x),fwidth(facets.y)));
  facets.x+=.5*mod(floor(facets.y),2.);
  vec2 q=fract(facets)-.5;
  float crescent=(1.-smoothstep(.0,.24,abs(q.x+.24-.99*q.y*q.y)))*(1.-smoothstep(.27,.49,abs(q.y)));
  float seed=n(floor(facets)+ayuTone);
  float scale=detail*(1.-head)*flank*(1.-tail);
  float ripple=fb(3.2*bounce.xz+vec2(4.1*L.x,.147*t));
  float window=bounce.y-.55+.22*(ripple-.5)+.177*scale*(seed-.5);
  float gleam=exp(-18.*window*window);
  col+=vec3(.702,.883,.987)*(.229*gleam+.079*sky)*(.59+.72*ripple)*(1.-.55*head)*(1.-.75*tail);
  col+=vec3(.276,.307,.28)*scale*crescent*(.14+.83*gleam)*(seed-.38);
  float gy=L.y+.007;
  float joint=L.x-.332-6.1*gy*gy-.071*gy;
  col*=1.-.24*exp(-361.*abs(joint))*(1.-smoothstep(.037,.056,abs(gy)));
  float socket=length((pixel-vec2(416.,483.))/vec2(53.,22.));
  col*=1.-.27*exp(-1.81*socket*socket);
  float lip=abs(L.y+.009+.293*(.493-L.x)-.0027*sin(3.14159*(.493-L.x)/.085));
  col*=1.-.28*smoothstep(.403,.45,L.x)*(1.-smoothstep(.0004,.00173,lip));
  col*=1.-.27*exp(-3.9*abs(length((L.xy-vec2(.43254,.0095))/vec2(.01758,.0171))-1.06));
 }else if(part==1.){
  vec2 disk=B.xy;
  float r=length(disk);
  float look=.024*sin(1.38*t+ayuTone);
  vec3 iris=textureGrad(ayuStudy,uv+vec2(.0167*look,0.),dx,dy).rgb;
  col=mix(iris*vec3(.85,.901,.882),paint,smoothstep(.72,1.02,r));
  col=mix(col,vec3(.009,.014,.023),1.-smoothstep(.336,.505,length(disk+vec2(look,.02))));
  col+=vec3(.167,.239,.294)*sky*smoothstep(.09,.95,disk.y);
  col+=vec3(.692,.747,.89)*(1.-smoothstep(.021,.133,length(disk-vec2(.19,.32))));
  wet=.66;
 }else if(part==2.){
  col=mix(paint,B,.47)*(.89+.19*grit);
 }else{
  float rayIndex=B.x+.028*grit;
  float beam=abs(fract(rayIndex+.5)-.5);
  float blur=clamp(.46*fwidth(rayIndex),.016,.41);
  float rib=(1.-smoothstep(.013,.12+blur,beam))*(1.-1.96*blur);
  float root=1.-smoothstep(.09,.88,B.y);
  float value=dot(paint,vec3(.23,.62,.15));
  float strand=smoothstep(.205,.69,value);
  float film=exp(-9.*pow(abs(bounce.y-.61),2.));
  // In the shadow between rays the water is visible through the web.
  col=mix(vec3(.172,.224,.218),paint,.81)+vec3(.107,.144,.128);
  col+=vec3(.124,.164,.173)*(.47*rib+film*(.39+.57*strand));
  alpha=clamp(.325+.228*root+.404*strand+.083*rib,.326,.976);
  if(part==5.){
   col=mix(col,paint*vec3(1.,.964,.91),.57*root);
   alpha+=.20*root;
  }else if(part==6.||part==7.){
   col*=.83+.14*smoothstep(.14,.77,B.y);
   alpha*=.86;
  }else if(part==8.){
   col=mix(paint,vec3(.241,.265,.172),.36);
   col+=vec3(.412,.173,.027)*smoothstep(.727,.991,B.y);
   alpha=.91;
  }
  wet=.209;
 }
 col*=vec3(.767,.812,.827)+vec3(.18,.162,.116)*facing+.084*top+.129*caustic(P,1.47);
 col+=vec3(.79,.913,1.)*wet*(.37*flash+.17*rim);
 col=mix(col,vec3(.061,.277,.276),.135*smoothstep(1.67,6.25,d));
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
  {station:{value:station},current:{value:current}},'uniform sampler2D ayuStudy; varying float ayuTone;',uniforms)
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
