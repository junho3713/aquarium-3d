import {InstancedMesh,Object3D,Vector3,Sphere,DynamicDrawUsage} from 'three'
import {sculpt} from './brook-kit.js'
import {body,channel} from './east-sculpt.js'
import {swimTime} from './swim-rhythm.js'

const {sin,cos,atan2,hypot}=Math
export const chromisCount=14

// A small school crosses the gap behind the turtles. Each file occupies a
// distinct height, while the tail of the school follows a delayed surge.
// Different radii stagger the turns instead of reversing in a straight line.
export function chromisPose(time,i,o){
 const lane=i%4,rank=i>>2
 const beat=.64*time-.33*rank+.38*lane
 const pass=.286*time+.159*sin(beat)+.097*sin(.411*time-.64*lane)
 const angle=pass-.419*rank-.143*lane-.22+.017*sin(.794*time+i)
 const speed=.286+.159*.64*cos(beat)+.097*.411*cos(.411*time-.64*lane)+.017*.794*cos(.794*time+i)
 const c=cos(angle),s=sin(angle)
 const rx=1.674-.066*lane,rz=.471+.017*lane
 const lift=.613*time-.65*rank+.32*lane
 const y=1.055+lane*.223+.081*sin(.613*time)+.032*sin(lift)+.009*sin(.73*time+i)
 const vx=rx*speed*c,vz=-rz*speed*s
 const vy=.081*.613*cos(.613*time)+.032*.613*cos(lift)+.009*.73*cos(.73*time+i)
 o.position.set(.21+rx*s,y,-5.152+rz*c)
 o.rotation.set(.176*s+.069*sin(beat),atan2(-vz,vx),atan2(vy,hypot(vx,vz,.096)),'YZX')
 o.scale.setScalar(.113+.016*sin(6.38+i*37.18))
 return o
}

function chromis(k){
 const c=[.286,.762,.694],web=[.406,.723,.672]
 const side=body(k,[
  [-.267,.006,.044,.021],[-.207,.013,.071,.036],[-.091,.017,.126,.073],
  [.083,.01,.158,.088],[.229,.019,.14,.09],[.346,.025,.096,.075],
  [.435,.016,.047,.043],[.464,.014,.006,.008]
 ],c,0,2,12)
 for(const s of [-1,1]){
  // Forked lobes, a low comb above the back and a shorter anal fan.
  k.add(k.grid(4,3,(u,v)=>[
   -.239-v*(.111+.152*u*u),.004+s*(.039*u+v*(.134*u+.044)),.006*sin(4*u)*v
  ]),web,1)
  k.add(k.grid(9,2,(u,v)=>{
   const ridge=sin(Math.PI*u)
   return [.252-.488*u-.05*v*ridge,.014+s*(.117-.09*u+ridge*(.073+.059*v)),.007*v*ridge]
  }),web,1)
  k.add(k.grid(4,3,(u,v)=>[
   .231-.062*u-.158*v,.003-.044*u-.09*v*v,s*(.08+.056*v+.013*sin(Math.PI*u))
  ]),web,1)
  const eye=k.surface(3,8,(u,a)=>{
   const x=.337+.034*u*cos(a),y=.048+.031*u*sin(a)
   return k.V(x,y,s*(side(x,y)+.014-.015*u*u))
  },web,2)
  channel(eye,j=>j%4/3)
 }
}

export function isletShoal({k,material,group,motion}){
 const drive={value:1},gait={}
 const paint=material(`
  float kind=floor(U.x+.5);
  float gleam=pow(sat(dot(reflect(rd,norm),normalize(vec3(.19,.89,.53)))),8.);
  if(kind==0.){
   float h=U.y+.083*sin(8.*L.x);
   vec3 cyan=mix(vec3(.132,.577,.675),vec3(.179,.728,.548),hue);
   col=mix(vec3(.746,.868,.799),cyan,smoothstep(-.731,.172,h));
   col*=1.-.356*smoothstep(.361,.96,h);
   col*=1.-.37*(1.-smoothstep(.002,.021,abs(L.x-.247-.041*h*h)));
   col+=vec3(.168,.221,.235)*gleam;
  }else if(kind==1.)col*=.786+.137*top+.16*hue;
  else col=mix(vec3(.012,.037,.059),vec3(.538,.776,.724),smoothstep(.486,.717,U.y));
  col*=.83+.26*facing+.28*caustic(P,1.33);
  col=mix(col,vec3(.037,.472,.494),.32*smoothstep(3.,10.,d));
 `,`
  objectKey=0.;
  hue=fract(float(gl_InstanceID)*.618);
  float phase=t*(15.3+2.194*hue)+31.*hue+7.*p.x;
  float flex=smoothstep(.0,.511,-p.x)*(.044+.104*shoalDrive);
  p.z+=flex*sin(phase);
  norm.x-=norm.z*flex*7.*cos(phase);
  p=(instanceMatrix*vec4(p,1.)).xyz;
  norm=mat3(instanceMatrix)*norm;
 `,{},{shoalDrive:drive},'flat varying float hue;','flat varying float hue; uniform float shoalDrive;')
 chromis(sculpt(k))
 const sample=k.flush(null,false,paint)
 sample.removeFromParent()
 const swarm=new InstancedMesh(sample.geometry,paint,chromisCount)
 swarm.name='Island chromis'
 swarm.instanceMatrix.setUsage(DynamicDrawUsage)
 swarm.boundingSphere=new Sphere(new Vector3(),1)
 group.add(swarm)
 const o=new Object3D(),mid=new Vector3()
 function update(t){
  const time=swimTime(t,52,'school',gait)
  drive.value=gait.drive
  mid.copy(chromisPose(time,5,o).position)
  let radius=0
  for(let i=0;i<chromisCount;i++){
   chromisPose(time,i,o)
   o.updateMatrix()
   swarm.setMatrixAt(i,o.matrix)
   radius=Math.max(radius,mid.distanceToSquared(o.position))
  }
  swarm.boundingSphere.set(mid,Math.sqrt(radius)+.096)
  swarm.instanceMatrix.needsUpdate=true
 }
 motion.push(update)
 update(0)
}
