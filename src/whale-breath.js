import {DynamicDrawUsage,InstancedBufferAttribute,InstancedBufferGeometry,Mesh,
 ShaderMaterial,SphereGeometry,Vector3} from 'three'

const {sin,cos,sqrt,min,max,exp,PI}=Math
const surface=8.798 // just below the optical interface in skylight.js

// Apply the same pitching stroke and path deformation as baleen-detail.js
// to each valve before the first bubbles separate from the crown.
function valve(p,o,side,time){
 const len=o.scale.x,course=o.userData.course
 const x=.250926,u=.5-x
 const phase=time*.89*(.92+.12*sin(44*len))+len*188+.37*sin(time*.99+len*22)
 const bob=.099*((u-.125)**2+.035)*(course?.motion.y??1)*sin(phase+(course?.motion.x??0)-5.5*u)
 p.set(x,.063416+.0035+bob,.011326*side)
 course?.deform(p)
 return p.multiply(o.scale).applyQuaternion(o.quaternion).add(o.position)
}

const vertexShader=`
 attribute vec4 bubble; // centre in world metres, radius
 attribute vec4 shape;  // flattening, shear, visibility, surface contact
 uniform float scale;
 varying vec3 N,V;
 varying vec4 film;
 void main(){
  // At the surface the strongest impacts use the same instanced shells
  // as small patches of water. Their horizontal size is in metres.
  if(shape.w<0.){
   vec2 patchXZ=position.xz*bubble.w;
   vec3 p=bubble.xyz+vec3(patchXZ.x,.001*position.y,patchXZ.y);
   film=vec4(patchXZ,shape.w,shape.z);
   V=vec3(shape.x,shape.y,viewMatrix[1][2]);
   N=vec3(0.,1.,0.);
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   gl_Position.z=max(gl_Position.z,-.99999);
   return;
  }
  vec4 eye=viewMatrix*vec4(bubble.xyz,1.);
  float unit=450.*scale*projectionMatrix[1][1]/(isOrthographic?1.:max(.1,-eye.z));
  float px=unit*bubble.w;
  float radius=max(bubble.w,min(.032,.87/unit));
  // Keep even the widest shot's subpixel correction below the water.
  float height=min(shape.x,max(.001,(${surface}-bubble.y)/radius));
  vec3 q=position;
  q.x+=shape.y*q.y;
  q.y*=height;
  vec3 world=bubble.xyz+radius*q;
  N=vec3(normal.x,(normal.y-shape.y*normal.x)/height,normal.z);
  V=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):world-cameraPosition;
  float fade=isOrthographic?1.:smoothstep(.35,1.32,-eye.z);
  film=vec4(position.xz,shape.w,shape.z*smoothstep(.08,.72,px)*fade);
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  // The deck cuts off the tank lid, including the final few centimetres
  // of a breath. Preserve the true projection across the surface.
  if(isOrthographic)gl_Position.z=max(gl_Position.z,-.99999);
 }`

const fragmentShader=`
 uniform float night;
 varying vec3 N,V;
 varying vec4 film;
 void main(){
  if(film.z<0.){
   vec2 p=film.xy;
   float front=V.x,age=V.y;
   // A crossing swell splits the reflection along each travelling crest.
   vec2 drift=vec2(.53,-.39)*age+film.z;
   vec2 waves=sin(mat2(7.,-3.,4.,9.)*p+drift);
   float d=length(p)+.022*waves.x*waves.y-front;
   float aa=max(.016,.67*fwidth(d));
   float glint=.54+.46*waves.x*waves.y;
   float rim=1.-smoothstep(.006,.038+aa,abs(d));
   float trough=1.-smoothstep(.012,.066+aa,abs(d+.076));
   float echo=1.-smoothstep(.007,.049+aa,abs(d+.17));
   float light=glint*(rim+.53*echo*smoothstep(.14,.32,front));
   float a=(.37*light+.14*trough)*film.w*smoothstep(.12,.64,V.z);
   vec3 color=mix(vec3(.006,.11,.15),vec3(.72,.956,1.),smoothstep(0.,.35,light));
   gl_FragColor=vec4(color*(1.-.58*night),a*min(1.,.053/aa));
   return;
  }
  vec3 n=normalize(N),rd=normalize(V);
  vec3 bounce=reflect(rd,n);
  float facing=max(0.,-dot(n,rd));
  float mirror=1.-smoothstep(.56,.73,facing);
  float sky=smoothstep(-.41,.8,bounce.y);
  float sun=pow(max(0.,dot(bounce,vec3(.316,.891,-.325))),24.);
  float gleam=smoothstep(.58,.96,n.y)*(1.-.37*mirror);
  vec3 deep=vec3(.027,.185,.262),silver=vec3(.802,.957,1.);
  vec3 color=mix(deep,silver,.15+sky*(.48+.32*mirror));
  color+=vec3(.61,.58,.47)*sun+vec3(.31,.5,.54)*gleam;
  float alpha=.142+.384*mirror+.558*sun+.207*gleam+.219*sky;
  // As a cap ruptures, two fleeting wavelets remain on the underside
  // of the surface. They use the same flattened shell.
  float contact=smoothstep(.02,.41,film.z);
  float r=length(film.xy);
  float ring=1.-smoothstep(.027,.153,abs(r-.811));
  ring+=.52*(1.-smoothstep(.015,.147,abs(r-.48)));
  color=mix(color,silver,contact)*(1.-.43*night);
  alpha=mix(min(1.,alpha),.48*ring,contact);
  gl_FragColor=vec4(color,film.w*alpha);
 }`

// Evaluate the same drifting trajectory at any time, including the exact
// instant a bubble reaches the surface between two display frames.
function drift(b,t,h,thrust){
 const wobble=b.phase+t*(5.31+37*b.radius)
 const spread=thrust+.31*h
 b.x=b.origin.x+thrust*(b.vx+.022*cos(wobble))+b.dx*spread+.043*t+.049*sin(1.7*h)
 b.z=b.origin.z+thrust*(b.vz+.022*sin(wobble))+b.dz*spread-.021*t+.033*sin(2.63*h)
 return wobble
}
function impact(b){
 const h=surface-b.origin.y
 let t=max(0,(h-b.kick)/b.rise)
 for(let i=0;i<3;i++){
  const f=exp(-3.15*t)
  t+=(h-t*b.rise-b.kick*(1-f))/(b.rise+3.15*b.kick*f)
 }
 drift(b,t,h,1-exp(-3.15*t))
 b.contact=h>0?b.birth+t:Infinity
 b.hitX=b.x
 b.hitZ=b.z
}

// Small pre-surfacing releases, as in Ejrnæs & Sprogis (2021), fig. 2c,
// doi.org/10.1071/WR20186. The two cues are timed for the viewing lens.
function stream(start,duration,count,young){
 let seed=young?7013:22519
 const rnd=()=> (seed=seed*16807%2147483647)/2147483647
 const air=Array.from({length:count},(_,i)=>{
  const u=rnd(),size=rnd()**2,angle=2*PI*rnd()
  const birth=start+duration*(u+.041*sin(4*PI*u))
  const side=i%2?1:-1,spread=.026+.149*sqrt(rnd())
  return {birth,side,origin:new Vector3(),vx:0,vz:0,
   radius:(.009+.033*size)*(young?.75:1)*(1-.29*u),
   kick:(.39+.36*rnd())*(young?.734:1)*(1-.34*u),
   rise:.291+.085*size+.078*rnd(),phase:rnd()*2*PI,
   dx:cos(angle)*spread,dz:sin(angle)*spread}
 }).sort((a,b)=>a.birth-b.birth)
 // The largest bubble in each part of the calf's trail lifts a swell.
 const swells=[]
 if(young)for(let i=0;i<count;i+=25){
  const b=air.slice(i,i+25).reduce((a,b)=>a.radius>b.radius?a:b)
  b.swell=true
  swells.push(b)
 }
 const left=new Vector3(),right=new Vector3(),oldLeft=new Vector3(),oldRight=new Vector3()
 const velocity=new Vector3(),out=new Vector3()
 let next=0,last=-Infinity,end=-Infinity
 function sample(info,age,time,reset){
  const o=info?.o??info
  if(!o?.visible||age<start-.25||reset){next=0;last=end=-Infinity}
  if(!o?.visible||age<start-.25)return 0
  if(next===count)return age>end?0:count
  valve(left,o,-1,time)
  valve(right,o,1,time)
  const dt=age-last
  const continuous=dt>0&&dt<.24&&left.distanceToSquared(oldLeft)<.81
  if(continuous)velocity.subVectors(left,oldLeft).multiplyScalar(1/dt)
  else velocity.set(1.33,0,0).applyQuaternion(o.quaternion)
  out.set(0,0,1).applyQuaternion(o.quaternion)
  while(next<count&&air[next].birth<=age){
   const b=air[next++],lag=age-b.birth
   b.origin.copy(b.side<0?left:right)
   if(continuous)b.origin.lerp(b.side<0?oldLeft:oldRight,lag/dt)
   else b.origin.addScaledVector(velocity,-lag)
   b.vx=.229*velocity.x+.094*b.side*out.x
   b.vz=.229*velocity.z+.094*b.side*out.z
   if(b.swell)impact(b)
   end=max(end,b.birth+(surface+.191-b.origin.y)/b.rise)
  }
  oldLeft.copy(left);oldRight.copy(right);last=age
  return next
 }
 // Ease the valve open just before the first bubbles appear and seal
 // it again as the detached trail rises. Use the same emission clock.
 function aperture(age){
  const a=max(0,min(1,1+(age-start)/.18,1+(start+duration-age)/.23))
  return a*a*(3-2*a)
 }
 return {air,sample,aperture,swells,get live(){return next>0}}
}

export function whaleBreath(scene,scale,period=48){
 const young=stream(8.18,1.32,148,true),mother=stream(23.28,1.88,252,false)
 const count=young.air.length+mother.air.length+young.swells.length
 const geometry=new InstancedBufferGeometry().copy(new SphereGeometry(1,9,6))
 const channel=()=>new InstancedBufferAttribute(new Float32Array(4*count),4).setUsage(DynamicDrawUsage)
 const bubble=channel(),shape=channel(),night={value:0}
 geometry.setAttribute('bubble',bubble)
 geometry.setAttribute('shape',shape)
 const mist=new Mesh(geometry,new ShaderMaterial({
  uniforms:{scale,night},vertexShader,fragmentShader,transparent:true,depthWrite:false
 }))
 mist.frustumCulled=false
 mist.visible=false
 geometry.instanceCount=0
 scene.add(mist)

 // The launch positions stay fixed after emission. A short impulse
 // decays into buoyant ascent, horizontal drift and independent wobble.
 function rise(source,n,age,slot){
  for(let i=0;i<n;i++){
   const b=source.air[i],p=b.origin,t=age-b.birth
   const thrust=1-exp(-3.15*t)
   const h=t*b.rise+thrust*b.kick
   const r=b.radius*(1+.033*h)
   const y=p.y+h
   if(y-r>surface+.14)continue
   const wobble=drift(b,t,h,thrust)
   const squeeze=.934-4.85*r+.063*sin(wobble)
   const film=max(0,(y+r*squeeze-surface)/(.076+1.64*r))
   if(film>=1||p.y>=surface)continue
   const width=r+film*(.079+1.77*r)
   const height=squeeze*max(.013,1-2.5*film)
   const fade=min(1,19*t)*(1-film*film)*(.738+.201*sin(wobble*.473))
   bubble.setXYZW(slot,b.x,min(y,surface-width*height),b.z,width)
   shape.setXYZW(slot,height,.16*sin(.81*wobble)*(1-film),fade,film)
   slot++
  }
  return slot
 }
 function wake(age,slot){
  if(!young.live)return slot
  for(const b of young.swells){
   const t=age-b.contact
   if(!(t>0&&t<2.55)||age<b.birth)continue
   const front=.073+.64*t/(1+.116*t)
   const fade=min(1,t/.18)*(1-t/2.55)**1.35
   bubble.setXYZW(slot,b.hitX+.043*t,surface-.008,b.hitZ-.021*t,front+.22)
   shape.setXYZW(slot,front,t,fade,-1-b.phase)
   slot++
  }
  return slot
 }
 let previous=-Infinity,clock=-Infinity,deck=false
 const valves={mother:0,calf:0}
 function update(adult,calf,seconds,dark=0,time=seconds,above=false){
  night.value=dark
  const age=seconds-period*Math.floor(seconds/period)
  valves.mother=adult?mother.aperture(age):0
  valves.calf=calf?young.aperture(age):0
  if(age===previous&&time===clock&&above===deck){mist.visible=geometry.instanceCount>0;return}
  const reset=age<previous||time<clock||time-clock>.24||age-previous>.24
  previous=age;clock=time;deck=above
  let slot=rise(young,young.sample(calf,age,time,reset),age,0)
  slot=rise(mother,mother.sample(adult,age,time,reset),age,slot)
  if(above)slot=wake(age,slot)
  mist.visible=slot>0
  geometry.instanceCount=slot
  if(!slot)return
  for(const a of [bubble,shape]){
   a.clearUpdateRanges()
   a.addUpdateRange(0,4*slot)
   a.needsUpdate=true
  }
 }
 return {update,valves,hide(){mist.visible=false;valves.mother=valves.calf=0}}
}
