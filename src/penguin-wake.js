import {BufferAttribute,BufferGeometry,PlaneGeometry} from 'three'
import {diveAt,divePeriod,level,splashAt} from './penguin-path.js'

const {sin,cos,min,PI}=Math,tau=2*PI
const emergeAt=12.485
const entry=diveAt(splashAt),exit=diveAt(emergeAt)
const xz=p=>'vec2('+p.x.toFixed(4)+','+p.z.toFixed(4)+')'

// The bill reaches the surface a fraction of a second before the breast.
// Put the expanding disturbance on the moving pool surface itself.
export const wakeSurface=`
 if(U.x<.5&&L.x>30.61&&L.x<34.63&&abs(L.z+18.95)<2.){
  float clock=mod(t,${divePeriod.toFixed(1)});
  bool exitPool=clock>10.;
  float age=clock-(exitPool?${emergeAt}:${splashAt})+.112;
  if(age>0.&&age<2.57){
   vec2 delta=L.xz-(exitPool?${xz(exit)}:${xz(entry)});
   float noise=n(delta*12.+rip*1.43);
   float r=length(delta*vec2(.959,1.)+.065*rip)+.038*(noise-.5);
   float edge=r-.124-age*(exitPool?.84:.973)/(1.+.165*age);
   float envelope=smoothstep(0.,.102,age)*(1.-smoothstep(.24,2.57,age));
   float arc=exp(-abs(edge+.103)*6.42)*(1.-smoothstep(.081,.242,edge));
   float ridge=.5+.5*cos(edge*36.+3.6*noise);
   float foam=smoothstep(.19,.94,noise+.37*rip.y);
   foam*=smoothstep(.092,.153,r)*(1.-smoothstep(.169,.331+.231*age,r));
   foam*=1.-smoothstep(.14,1.28,age);
   float froth=envelope*(foam*.826+arc*ridge*.81);
   col=mix(col,vec3(.836,.985,1.),sat(froth));
   alpha=mix(alpha,.938,sat(froth));
  }
 }
`

// Each release has its own birth time. This includes air slipping off
// the feathers, whose origins are sampled from the actual dive at build
// time. There is no previous-frame state to reconstruct after a seek.
const film='varying vec4 film;'
const motion=film+`
 attribute vec4 packet;
 uniform float wakeTime;
 // Match the two waves in the pool's tide shader.
 float tideAt(vec2 xz,float time){
  return .014*sin(8.8*xz.x+2.65*time+1.84*xz.y)+.019*sin(4.7*xz.y-2.31*time+.55*xz.x);
 }
`
const move=`
 float age=wakeTime-packet.z;
 float u=age/packet.w;
 film=vec4(0.);
 if((u>0.&&u<1.)||(U.x>3.5&&u>-.13&&u<1.13)){
  if(U.x>3.5){
   // A short scalloped sheet curls out from the breast and breaks up.
   float h=packet.y;
   float spread=.126+age*U.y*(.49+.49*h);
   p.xz+=B.xy*spread;
   p.y+=tideAt(p.xz,t)-.018+h*(.021+B.z*4.*u*(1.-u));
   film=vec4(packet.xy,smoothstep(0.,.18,u)*(1.-smoothstep(.36,.92,u)),u);
  }else{
   float fade=smoothstep(0.,.054,u)*(1.-smoothstep(.64,1.,u));
   vec2 q=packet.xy;
   float radius=U.y;
   if(U.x>2.5){
    // Ballistic spray. Stretch the reflected bead a little along its
    // projected velocity instead of stretching every drop vertically.
    float lift=tideAt(p.xz,t-age);
    float land=tideAt(p.xz+B.xz*packet.w,t-age+packet.w);
    p+=age*B;
    p.y+=mix(lift,land,u)-4.905*age*age;
    vec2 drift=(mat3(modelViewMatrix)*(B-vec3(0.,9.81*age,0.))).xy;
    q+=.084*drift*dot(q,drift);
   }else{
    float twist=17.4*age+83.*packet.z;
    if(U.x<1.5){
     p.xz+=B.xz*(1.-exp(-3.85*age));
     p.y+=B.y*age;
    }else{
     // Air caught at impact first follows the plunging bird down.
     p.xz+=age*B.xz*(1.-.46*u);
     p.y-=B.y*age*(1.-u);
    }
    p.xz+=.011*u*vec2(sin(twist),cos(twist*.832));
    fade*=smoothstep(.008,.048,${level}+tideAt(p.xz,t)-p.y);
    q.y*=.897+.063*sin(twist);
    q.x+=.104*q.y*cos(twist);
   }
   // Antialias a subpixel sphere in the gallery's wide view. Completely
   // extinguish its opacity as the physical size falls below the cutoff.
   float zView=max(.1,-(modelViewMatrix*vec4(p,1.)).z);
   float scale=450.*projectionMatrix[1][1]/zView;
   float size=max(radius,min(.014,.96/scale));
   p+=vec3(q*size,0.)*mat3(modelViewMatrix);
   film=vec4(packet.xy,fade*smoothstep(.051,.861,radius*scale),u);
  }
 }
`
const sparkle=`
 if(picking>.5||film.z<=0.)discard;
 if(U.x>3.5){
  float h=film.y;
  float holes=n(L.xz*11.+vec2(31.*cos(film.x),31.*sin(film.x))+h*5.);
  float fringe=smoothstep(.66,.986,h);
  float foam=smoothstep(.53,.867,holes);
  col=mix(vec3(.248,.726,.844),vec3(.938,.987,1.),.156+.5*fringe+.38*foam);
  alpha=film.z*(.138+.393*fringe+.389*foam)*smoothstep(.0,.16,h);
  alpha*=1.-smoothstep(.488,.78,holes*.68+film.w*.57);
 }else{
  // View-facing round lens with a dark core, a blue underside and a
  // narrow silver reflection. The highlight stays on the curved rim.
  vec2 xy=film.xy;
  float rr=dot(xy,xy);
  float edge=clamp(fwidth(rr),.031,.467);
  float disc=1.-smoothstep(1.-edge,1.,rr);
  vec3 lens=vec3(xy,sqrt(max(0.,1.-rr)));
  float silver=smoothstep(.18,.935,rr);
  float shine=pow(sat(dot(lens,vec3(-.382,.584,.716))),18.);
  float light=sat(.43+xy.y*.48);
  float sky=U.x>2.5?.31:.11;
  col=mix(vec3(.039,.273,.382),vec3(.804,.962,1.),sat(sky+.54*silver+.49*light));
  col+=vec3(.498,.467,.391)*shine;
  alpha=film.z*disc*(.249+.347*silver+.402*shine+.197*light);
 }
`

// Four vertices per bead share its pool-space release position and
// velocity. The sheet and all three kinds of beads use the same draw.
function beads(k,kind,drops){
 const g=new BufferGeometry(),origin=[],normal=[],packet=[],index=[]
 for(const {x,y,z,start,life} of drops){
  const j=origin.length/3
  for(let i=0;i<4;i++){
   origin.push(x,y,z)
   normal.push(0,0,1)
   packet.push(i%2?1:-1,i<2?-1:1,start,life)
  }
  index.push(j,j+1,j+3,j,j+3,j+2)
 }
 g.setAttribute('position',new BufferAttribute(new Float32Array(origin),3))
 g.setAttribute('normal',new BufferAttribute(new Float32Array(normal),3))
 g.setAttribute('packet',new BufferAttribute(new Float32Array(packet),4))
 g.setIndex(index)
 k.add(g,(x,y,z,i)=>drops[i>>2].velocity,kind,(x,y,z,i)=>drops[i>>2].r)
}

function sheet(k,point,time,power){
 const g=new PlaneGeometry(1,1,96,4)
 const {position:p,uv}=g.attributes,packet=[]
 for(let i=0;i<p.count;i++){
  const angle=uv.getX(i)*tau
  p.setXYZ(i,point.x,level,point.z)
  packet.push(angle,uv.getY(i),time-.094+.027*sin(5*angle),.362*power)
 }
 g.setAttribute('packet',new BufferAttribute(new Float32Array(packet),4))
 k.add(g,(x,y,z,i)=>{
  const a=packet[4*i],tooth=.5+.5*sin(13*a+1.71*cos(8*a))
  const peak=.114+.033*cos(7*a)+.079*tooth**3+.027*sin(23*a)
  return [cos(a),sin(a),power*peak]
 },4,(x,y,z,i)=>power*(.71+.186*sin(6*packet[i*4])))
}

export function penguinWake(k,material){
 let seed=415
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const trail=[],plume=[],spray=[]
 for(let i=0;i<157;i++){
  const start=splashAt+.201+7.6*rand()**1.37
  const pose=diveAt(start),{yaw,tilt}=pose
  const side=i%2?1:-1
  const u=rand(),z=side*(.061+.067*rand())*.851
  const x=(-.166+.034*u)*.851,y=(-.026-.267*u)*.851
  const forward=x*cos(tilt)-y*sin(tilt)
  const speed=.11+.177*rand()
  const vy=.156+.154*rand()
  const rise=pose.y+x*sin(tilt)+y*cos(tilt)
  const life=min(.57+1.18*rand(),(level-rise)/vy)
  if(life<.23)continue
  trail.push({start,life,r:.0023+.0056*rand()**2,
   x:pose.x+forward*cos(yaw)+z*sin(yaw),y:rise,z:pose.z-forward*sin(yaw)+z*cos(yaw),
   velocity:[speed*cos(yaw)+z*.29,vy,-speed*sin(yaw)+z*.13]})
 }
 for(const [point,time,power] of [[entry,splashAt,1],[exit,emergeAt,.735]]){
  sheet(k,point,time,power)
  for(let i=0;i<92*power;i++){
   const a=tau*(rand()+i*.618),x=cos(a),z=sin(a)
   const size=rand()**2
   const up=(.76+2.26*rand())*power
   const reach=power*(.336+.871*rand())
   spray.push({x:point.x+.146*x,y:level,z:point.z+.146*z,
    velocity:[x*reach,up,z*reach],r:.0029+.0091*size,
    start:time-.078+.235*rand(),life:up/4.905})
   const r=.062+.101*rand()
   plume.push({x:point.x+x*r,y:level-.019,z:point.z+z*r,
    velocity:[.177*x-.127,(.43+1.454*rand())*power,.182*z-.114],
    start:time-.082+.293*rand(),life:(.72+1.187*rand())*power,r:.0029+.0083*rand()**2})
  }
 }
 beads(k,1,trail)
 beads(k,2,plume)
 beads(k,3,spray)
 const wakeTime={value:0}
 const mat=material(sparkle,move,{transparent:true,depthWrite:false,forceSinglePass:true},{wakeTime},film,motion)
 const o=k.flush(null,false,mat)
 o.renderOrder=3
 o.geometry.computeBoundingSphere()
 o.geometry.boundingSphere.radius+=1.12
 return t=>{
  const at=wakeTime.value=(t%divePeriod+divePeriod)%divePeriod
  o.visible=at>splashAt-.13&&at<emergeAt+1.72
 }
}
