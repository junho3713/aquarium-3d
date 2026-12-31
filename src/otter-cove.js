import {swimTime} from './swim-rhythm.js'
import {flow as currentTime,drift} from './habitat-motion.js'
import {detailSkin} from './habitat-detail.js'
import {coastalPines} from './bank-detail.js'
import * as T from 'three'
import {seaOtter,feedingPose} from './sea-otter.js'
import {OtterContact} from './otter-contact.js'
import {trimBuriedStones} from './pond-culling.js'

export const coveX=-18.4,coveD=36.5,waterline=1.273
const {sin,cos,PI,exp}=Math,tau=2*PI

// Coordinates are relative to the centre of the front window. Drift
// and the exact same orientation feed the swimmer, wake, and camera.
export function floatingOtter(time,second=false,out=new Float64Array(5)){
 time=swimTime(time,8,'passage')
 const seed=second?5:1,lead=currentTime(time,1,.75)
 const t=second?currentTime(time,5,.75)+10.91:lead
 const x=1.047+.913*sin(.194*lead-.7)+.186*drift(.071*lead,11)+.052*cos(.59*lead)
 if(second){
  // Drift beside the adult, then fan out towards a different resting
  // spot. Ease into each pause so the companion can float and feed.
  const phase=(.68*(time+10.91)+.32*t)/19.1
  const leg=Math.floor(phase),u=phase-leg
  const w=u*u*u*(10+u*(6*u-15)),away=leg%2?1-w:w
  const bank=Math.floor(leg/2),near=Math.ceil(leg/2)
  const depth=3.734+.198*cos(bank*2.117)
  const perch=1.134+.151*sin(near*2.482)
  const bow=1.54+1.277*sin(2.47*bank+.965)
  out[0]=-1.961+.282*x+.103*sin(.19*t)+bow*away**2
  out[2]=-(perch+(depth-perch)*away)+.043*sin(.32*t)
 }else{
  out[0]=x
  out[2]=-1.307-.268*cos(.32*t)-.218*drift(.087*t,2)
 }
 out[1]=waterline+.009*sin(1.883*t)+.004*sin(3.81*t+1.16)
 out[3]=second?.375+.35*cos(.191*t):-.107+.194*sin(.31*t)
 out[3]+=.16*drift(time*.126,seed)
 out[4]=-.026+.026*cos(1.883*t+.57)
 return out
}

// Frame the tips in angle space. When the adult turns past the pane its
// nearer foot can travel much farther across the image than its nose.
export function otterFrame(p,dx,dd,out={}){
 const c=cos(p[3]),s=sin(p[3])
 const rear=Math.atan2(dx+.839*c,dd-.839*s)
 const face=Math.atan2(dx-.526*c,dd+.526*s)
 const range=Math.hypot(dx,dd)
 out.yaw=.48*rear+.52*face
 out.halfWidth=Math.abs(Math.tan(.5*(rear-face)))+.101/range
 out.range=range
 return out
}
export function otterZoom(frame,aspect,fov){
 const x=.84*aspect/frame.halfWidth,y=frame.range/.427
 // Smooth the transition between a width limit and a height limit.
 const fit=.5*(x+y-Math.hypot(x-y,.34))
 return Math.min(4.87,fit*Math.tan(fov*PI/360))
}

export const otterShot=id=>id==='otter-close'||id==='otter-paws'
export function otterNext(id){
 if(id==='otter-close')return 'otter-paws'
 return id==='otter-paws'?'otters':'otter-close'
}
export function otterAction(id){
 if(id==='otter-close')return '앞발과 조개 가까이 ↗'
 return id==='otter-paws'?'수조 전체 보기':'조개 먹는 모습 ↗'
}

// Slide along the glass with the torso, not the clam. A bite should
// move the whiskers and both wrists inside a steady composition.
export function pawFrame(p,depth,height,out={}){
 const c=cos(p[3]),s=sin(p[3])
 const x=p[0]+.24*c+.039*s,z=p[2]-.24*s+.039*c
 out.x=p[0]-.39
 const dx=out.x-x,dz=coveD-depth-z,dy=p[1]+.117-height
 const planar=Math.hypot(dx,dz)
 out.yaw=Math.atan2(dx,dz)
 out.pitch=Math.atan2(dy,planar)
 out.range=Math.hypot(planar,dy)
 return out
}
export function pawZoom(frame,aspect,fov){
 return Math.min(10,2*frame.range*Math.tan(fov*PI/360)*Math.min(1/.702,aspect/.84))
}

const shore=`
 uniform sampler2D coveSky;
 vec3 coast(vec3 p){
  float roof=smoothstep(5.7,5.83,p.y)*(1.+p.z/8.5)*(1.-abs(p.x)/6.);
  vec2 uv=vec2(.512+.418*atan(p.x,2.68-p.z),.878-(p.y-1.273)*.144-.34*roof);
  return texture(coveSky,clamp(uv,.002,.998)).rgb;
 }
`
const horizon=`
 vec3 air=coast(L);
 vec3 sea=mix(vec3(.027,.108,.111),vec3(.115,.52,.533),smoothstep(.08,1.33,L.y));
 float shaft=fb(vec2(1.06*L.x+.347*L.z+.21*L.y,.13*L.y-.026*t));
 sea*=.72+.61*shaft;
 col=mix(sea,air,smoothstep(1.17,1.29,L.y));
`
const flow=`
 uniform vec4 adult,companion;
 uniform float covePhase;
 varying vec3 coveRay;
 varying vec2 coveSlope;
 vec2 bodyFrame(vec2 p,vec4 animal){
  vec2 d=p-animal.xy;
  return vec2(dot(d,animal.zw),dot(d,vec2(-animal.w,animal.z)));
 }
 uniform vec4 paddle;
 uniform vec4 pawContact,impact[2];
 // Body displacement travels with the coat. A passing paw disturbs
 // the shoulder's wake, but its rings travel away from the impact site.
 vec3 wake(vec2 p,vec4 animal,float phase,vec2 arm){
  vec2 v=bodyFrame(p,animal);
  float tick=t+covePhase+phase;
  vec2 ellipse=(v-vec2(.35*arm.x,.018*arm.y))*vec2(.42,1.);
  float sweep=sqrt(dot(ellipse,ellipse)+.00054);
  float a=36.*sweep-3.19*tick;
  float broad=(.014+.003*arm.y)*exp(-2.51*sweep);
  float ripple=broad*sin(a);
  float radial=36.*broad*cos(a)-2.51*ripple;
  vec2 slope=radial*ellipse*vec2(.383,.647)/sweep;
  return vec3(mat2(animal.zw,-animal.w,animal.z)*slope,ripple);
 }
`
const swell=`
 vec2 q=p.xz;
 float a=6.31*q.x+1.84*(t+covePhase),b=5.41*q.y+1.02*(t+covePhase);
 vec3 waves=wake(q,adult,0.,paddle.xy)+wake(q,companion,10.91,paddle.zw);
 if(pawContact.w>0.){
  vec2 delta=q-pawContact.xy;
  float push=pawContact.w*exp(-61.*dot(delta,delta));
  waves.z-=.012*push;
  waves.xy+=1.46*push*delta;
 }
 p.y+=.009*cos(a)*sin(b)+waves.z;
 coveSlope=vec2(.05679*sin(a)*sin(b),-.04869*cos(a)*cos(b))-waves.xy;
 coveRay=p-(cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix);
`
const glint=`
 vec2 uv=L.xz;
 vec3 gaze=normalize(coveRay);
 vec2 b=wave(uv*1.46)+.24*wave(uv*5.2+.03*(t+covePhase));
 // Resolve the narrow crest and following trough below the 8 cm water
 // grid spacing. No extra geometry or full-screen reflection pass.
 vec2 slope=coveSlope;
 float glimmer=0.;
 for(int j=0;j<2;j++){
  vec4 hit=impact[j];
  if(hit.w>0.){
   vec2 delta=uv-hit.xy;
   float d2=dot(delta,delta);
   if(d2<.87){
    float r=sqrt(d2+.000013);
    float x=r-hit.z+.009*b.y;
    float w=hit.w*(1.-smoothstep(.023,.137,abs(x+.033)));
    float ring=w*sin(81.*x);
    slope+=.31*ring*delta/r;
    glimmer+=w*(1.-smoothstep(.001,.017,abs(x)));
   }
  }
 }
 vec3 Nw=normalize(vec3(b.x*.178+.65*slope.x,1.,b.y*.235+.65*slope.y));
 vec3 ray=reflect(gaze,Nw);
 vec3 sky=coast(L+ray*7.42+vec3(.0,b.x*.73,.0));
 float glitter=pow(sat(dot(ray,normalize(vec3(-.38,.16,-1.)))),96.);
 float fresnel=.065+.89*pow(1.-sat(abs(dot(gaze,Nw))),3.21);
 vec3 ocean=mix(vec3(.009,.233,.213),vec3(.102,.422,.462),sat(-uv.y*.132));
 vec2 a=bodyFrame(uv,adult),c=bodyFrame(uv,companion);
 float da=length(vec2(a.x*.327,a.y)),dc=length(vec2(c.x*.341,c.y));
 float dark=exp(-7.*min(da,dc));
 // A broken meniscus catches the sky along the submerged shoulders.
 float edge=min(da,dc);
 float rim=1.-smoothstep(.0,.031,abs(edge-.158+.023*b.x+.014*b.y));
 float curl=(1.-smoothstep(.15,.372,edge))*smoothstep(.117,.157,edge);
 float gleam=smoothstep(-.034,.31,b.y+dot(slope,vec2(.81,-.48)));
 // Reflect a broken silhouette towards the eye, including the pale
 // head. Projection reverses on the far side of the cove and shortens
 // naturally as visitors look down from the gallery.
 vec2 reflection=ray.xz/max(.18,ray.y);
 vec2 r=bodyFrame(uv+.083*reflection+b*.056,adult);
 vec2 s=bodyFrame(uv+.074*reflection+b*.052,companion);
 float ra=length(r*vec2(.36,1.)),rc=length(s*vec2(.39,1.));
 float mirror=(1.-smoothstep(.083,.198,min(ra,rc)))*(.75+.44*b.y);
 vec2 head=bodyFrame(uv+.158*reflection,adult)-vec2(.377,-.008);
 vec2 pup=bodyFrame(uv+.144*reflection,companion)-vec2(.343,-.007);
 float pale=1.-smoothstep(.062,.155,min(length(head),length(pup))+.011*b.x);
 sky=mix(sky,vec3(.121,.074,.058),sat(mirror));
 sky=mix(sky,vec3(.57,.497,.386),.51*pale);
 col=mix(ocean,sky,fresnel)+vec3(1.,.853,.643)*glitter*(.33+.34*b.x);
 col*=1.-.711*dark;
 col+=vec3(.741,.861,.891)*(rim*(.11+.26*gleam)+.29*curl*gleam+.33*glimmer);
 alpha=sat(.26+.70*fresnel+.22*mirror+.16*dark+.52*glitter+.13*curl+.22*glimmer);
`

// Colour the base, intertidal rim and dry granite separately. Wet and dry
// surfaces share a continuous stone pattern, even at grazing angles.
const granite=`
 varying vec3 bayLight;
 uniform vec4 adult,companion;
 float shadeOf(vec2 p,vec4 a){
  vec2 q=p-a.xy;
  vec2 axis=vec2(dot(q,a.zw)*1.62,dot(q,vec2(-a.w,a.z))*3.28);
  return exp(-dot(axis,axis));
 }
`
const stone=`
 float part=floor(U.x+.5);
 // Keep the texture in the stone's local frame. A steep bank viewed
 // edge on used to collapse the projected granite into diagonal bands.
 vec2 grain=part==1.?vec2(L.z+.427*L.x,L.y+.279*L.x):L.xz+L.y*vec2(.32,1.72);
 vec3 scan=habitatTex(vec2(1.,1.),.845*grain);
 float grit=texture(randomMap,grain*.688).r;
 float rough=fb(grain*9.1);
 vec3 normalW=microNormal(P,norm,.017*valueOf(scan)+.004*grit+.008*rough);
 vec3 sunLocal=normalize(bayLight);
 float direct=sat(dot(normalW,sunLocal));
 float wet=1.-smoothstep(1.255,1.32,L.y+.026*rough);
 float nearSea=1.-smoothstep(.07,.24,abs(1.29-L.y));
 float ca=caustic(P,1.53);
 float glint=pow(sat(dot(reflect(rd,normalW),sunLocal)),19.);
 vec3 mist=vec3(.096,.384,.387);
 if(part==0.){
  float crest=sin(22.*L.z+5.*rough+1.46*L.x);
  col=B*(.73+.29*grit+.27*rough+.06*crest);
  float rim=smoothstep(3.1,5.8,abs(L.x))+.74*smoothstep(3.,8.,-L.z);
  float boat=shadeOf(L.xz-vec2(.52,-.34),adult)+shadeOf(L.xz-vec2(.52,-.34),companion);
  col*=1.-.47*boat-.35*sat(rim);
 }else if(part==1.){
  col=B*(.44+.52*rough+.29*grit+1.04*valueOf(scan));
  float shell=smoothstep(.49,.673,rough);
  col=mix(col,col*vec3(.492,.695,.334),shell*nearSea);
  float fault=sin(28.*L.y+8.*L.x+17.*rough);
  col*=1.-.17*smoothstep(.87,1.,fault);
 }else if(part==2.){
  col=B*(.71+.41*grit+.27*rough)+vec3(.247,.165,.084)*glint;
 }else{
  col=B*(.78+.36*grit+.26*rough);
 }
 col*=U.y*(vec3(.419,.492,.544)+vec3(1.13,.994,.827)*direct);
 col+=vec3(.542,.617,.652)*glint*(.029+.36*nearSea);
 col*=mix(vec3(1.),vec3(.557,.861,.895)*(.63+.93*ca),wet);
 col=mix(col,mist,wet*(.078+.233*smoothstep(2.,8.,-L.z)));
`
function floor(k){
 const {V,grid,add,roll,pick,blob}=k
 const bed=(x,z)=>.128+.042*sin(1.71*x+z)*cos(2.31*z)+.021*sin(6*z-x)+.018*cos(x*4-z*3)
 const terrain=add(grid(86,61,(u,w)=>V(12*u-6,bed(12*u-6,-8.5*w),-8.5*w)),[.694,.613,.486],0)
 const slate=[[.31,.282,.267],[.411,.391,.359],[.242,.233,.205],[.5,.435,.363]]
 for(let j=0;j<250;j++){
  const x=roll(-5.84,5.84),z=roll(-8.3,-.14),r=roll(.019,.093)
  blob(x,bed(x,z)+r*.12,z,r,r*.69,r*.91,pick(slate),1,0)
 }
 for(const dir of [-1,1]){
  for(let j=0;j<36;j++){
   const z=roll(-7.91,-.63)
   const x=dir*roll(j<15?3.95:4.9,5.96)
   const r=roll(.39,1.09),rise=.52+.57*(Math.abs(x)-3.75)+.22*cos(z*2.37)
   const h=rise*roll(.64,1.24)
   const g=blob(x,h*.31,z,r,h*.78,r*.84,pick(slate),1,2)
   const p=g.attributes.position
   for(let i=0;i<p.count;i++){
    const a=p.getX(i),b=p.getY(i),c=p.getZ(i)
    // Soften the high tips of the outcrops into wind-worn caps.
    const cap=Math.max(0,b-h*.766)
    const y=b-.294*cap+.053*sin(12*b+6*a+3*c)*(b/(h*1.83))
    p.setXYZ(i,Math.max(-6,Math.min(6,a)),y,Math.max(-8.49,Math.min(-.022,c)))
   }
   g.computeVertexNormals()
   // Limpets and little tide pools across the upper faces.
   if(j%3===0){
    for(let i=0;i<9;i++){
     const s=roll(.018,.046)
     let index=Math.floor(roll(0,p.count))
     for(let m=0;m<8&&p.getY(index)<.88;m++)index=Math.floor(roll(0,p.count))
     if(p.getY(index)>.98&&Math.abs(p.getX(index))<5.92&&p.getZ(index)<-.11)
      blob(p.getX(index),p.getY(index),p.getZ(index),s,s*.94,s,[.713,.635,.496],3,0)
    }
   }
  }
 }
 for(let j=0;j<23;j++){
  const x=roll(-5.62,5.64),r=roll(.34,.858)
  blob(x,.34,-7.44,r,.466+r*.353,r*.77,pick(slate),1,2)
 }
 // Giant kelp blades lie just under the surface on the sheltered side
 // of each rock. The central channel remains open.
 for(let i=0;i<74;i++){
  const x=(i%2?1:-1)*roll(2.89,4.57),z=roll(-6.34,-.87),h=roll(.441,1.184)
  const seed=roll(.0,tau),width=roll(.042,.108)
  for(let j=0;j<3;j++){
   const a=seed+2.16*j
   add(grid(4,11,(u,w)=>{
    const wave=sin(w*PI),s=(u-.5)*2,bend=.031*sin(13*w+seed)
    const lateral=s*width*wave*(1+.168*cos(14*w+u))
    const dx=cos(a)*lateral+sin(a)*w*.27+.117*sin(w*6+seed)
    const dz=sin(a)*lateral-cos(a)*w*.27
    return V(x+dx,w*h+.098+bend-.073*s*s*wave,z+dz)
   }),pick([[.291,.321,.065],[.245,.292,.089],[.413,.339,.064]]),2,(_x,y)=>.62+.381*y)
  }
 }
 return terrain
}

function tint(g,colour){
 const p=g.attributes.position,colors=new Float32Array(3*p.count)
 for(let i=0;i<p.count;i++)
  colors.set(typeof colour==='function'?colour(p.getX(i),p.getY(i),p.getZ(i),i):colour,i*3)
 return g.setAttribute('tint',new T.BufferAttribute(colors,3))
}

export function otterCove({group,k,material,motion,residents,otterClock}){
 group.position.set(coveX,0,-coveD)
 const {add,grid,V,flush}=k
 add(new T.PlaneGeometry(12,5.84).translate(0,2.92,-8.5),[1,1,1])
 for(const s of [-1,1])add(new T.PlaneGeometry(8.5,5.84).rotateY(PI/2).translate(s*6,2.92,-4.25),[1,1,1])
 add(new T.PlaneGeometry(12,8.5).rotateX(PI/2).translate(0,5.83,-4.25),[1,1,1])
 flush(null,false,material(horizon,'',{},{},shore))
 const adult=new T.Vector4(),companion=new T.Vector4(),paddle=new T.Vector4()
 const contact=new OtterContact(floatingOtter,waterline)
 motion.push(time=>contact.update(time+otterClock.offset))
 const ripple={adult:{value:adult},companion:{value:companion},covePhase:{value:0}}
 const terrain=floor(k)
 coastalPines(k)
 const shoreMesh=flush(null,false,material(detailSkin(stone),'bayLight=normalize(mat3(modelMatrix)*vec3(-.56,.81,.34));',
  {},ripple,granite,'varying vec3 bayLight;'))
 trimBuriedStones(shoreMesh.geometry,terrain,86)
 add(grid(142,98,(u,w)=>V(12*u-6,waterline,-8.5*w)),[1,1,1])
 flush(null,false,material(glint,swell,{transparent:true,depthWrite:false,forceSinglePass:true},
  {...ripple,paddle:{value:paddle},pawContact:{value:contact.paw},impact:{value:contact.rings}},shore+flow,flow)).renderOrder=3

 const [body,skin]=seaOtter({grid,paint:tint,material})
 const {vertexShader,fragmentShader,uniforms,side}=skin
 for(const second of [false,true]){
  // The animals share a vertex buffer and program. Only their local
  // foraging clocks differ; the sun and gallery uniforms stay shared.
  const mat=second?new T.ShaderMaterial({vertexShader,fragmentShader,side,
   uniforms:{...uniforms,otterPhase:{value:0},otterPose:{value:feedingPose(10.91)},otterPelt:{value:1},otterLift:{value:0}}}):skin
  const o=new T.Mesh(body,mat)
  const scale=second?.91:1
  o.scale.setScalar(scale)
  group.add(o)
  residents.push({o,length:1.37*scale,model:'sea-otter',featuredOtter:!second})
  const position=new Float64Array(5)
  motion.push(time=>{
   const local=time+otterClock.offset
   ripple.covePhase.value=otterClock.offset
   const [x,y,z,turn,pitch]=floatingOtter(local,second,position)
   o.position.set(x,y,z)
   mat.uniforms.otterLift.value=y-waterline
   o.rotation.set(.027*sin(local*1.78+(second?1:0)),turn,pitch,'YXZ')
   const wake=second?companion:adult
   wake.set(x,z,cos(turn),-sin(turn))
   mat.uniforms.otterPhase.value=otterClock.offset+(second?10.91:0)
   const arm=feedingPose(local+(second?10.91:0),mat.uniforms.otterPose.value)[3]
   if(second){paddle.z=arm.y;paddle.w=arm.z}
   else{paddle.x=arm.y;paddle.y=arm.z}
  })
 }
}
