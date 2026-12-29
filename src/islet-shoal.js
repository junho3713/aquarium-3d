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
 const turn=rx*rz*speed/(rx*rx*c*c+rz*rz*s*s)
 o.rotation.set(-.19*Math.tanh(turn)+.043*sin(beat),atan2(-vz,vx),atan2(vy,hypot(vx,vz,.032)),'YZX')
 o.userData.bend=.32*Math.tanh(turn)
 o.scale.setScalar(.113+.016*sin(6.38+i*37.18))
 return o
}

function chromis(k){
 const c=[.246,.741,.714],web=[.434,.769,.768]
 // A deep shoulder, slightly upturned mouth and narrow caudal peduncle.
 const side=body(k,[
  [-.274,.002,.042,.017],[-.204,.004,.078,.036],[-.087,.006,.146,.079],
  [.074,.007,.185,.099],[.198,.013,.171,.093],[.331,.028,.114,.076],
  [.434,.044,.051,.038],[.465,.046,.004,.006]
 ],c,0,2,12)
 for(const s of [-1,1]){
  // The two lobes share the full centre seam. Keep the rays attached
  // to the thin caudal peduncle as it flexes.
  const tail=k.add(k.grid(6,2,(u,v)=>[
   -.242-v*(.082+.182*u*u),.003+s*(.036*u+v*.146*u),.016*s*sin(4*u)*v
  ]),web,1)
  channel(tail,j=>Math.floor(j/7)/2)
  const ridge=k.add(k.grid(9,2,(u,v)=>{
   // Keep the ends narrow but finite so both root normals are defined.
   const h=.009+.991*sin(Math.PI*u),a=s>0?.286:.107
   const x=a-(a+.246)*u-v*h*.073
   const y=s>0?.113-.078*u+.093*h:.134-.102*u+.056*h
   return [x,.012+s*(y+v*h*(.026+.067*u)),.017*h*sin(6*u)*v]
  }),web,1)
  channel(ridge,j=>Math.floor(j/10)/2)
  const fan=k.add(k.grid(5,2,(u,v)=>{
   const x=.235-.046*u,y=.011-.058*u
   return [x-(.107+.085*sin(Math.PI*u)+.037*(1-u))*v,y+(.052-.112*u)*v,
    s*(side(x,y)-.005+.035*v+.017*sin(Math.PI*v))]
  }),web,3)
  channel(fan,j=>Math.floor(j/6)/2)
  const ventral=k.add(k.grid(2,2,(u,v)=>[
   .157-.063*u*(1-.91*v)-.114*v,-.116-.139*v+.027*u*(1-v),s*(.037+.021*v+.012*u)
  ]),[.732,.875,.857],4)
  channel(ventral,j=>Math.floor(j/3)/2)
  const eye=k.surface(4,8,(u,a)=>{
   const x=.331+.041*(u+.003)*cos(a),y=.057+.038*(u+.003)*sin(a)
   const bulge=.009+.004*cos(u*3.14)-.011*u**4
   return k.V(x,y,s*(side(x,y)+bulge))
  },web,2)
  channel(eye,j=>j%5/4)
 }
}

export function isletShoal({k,material,group,motion}){
 const drive={value:1},gait={},turns=new Float32Array(chromisCount)
 const paint=material(`
  float kind=floor(U.x+.5);
  float litWater=caustic(P,1.33);
  vec3 wet=reflect(rd,norm);
  float gleam=pow(sat(dot(wet,normalize(vec3(.19,.89,.53)))),14.);
  float rim=pow(sat(1.-abs(dot(rd,norm))),2.);
  if(kind==0.){
   float h=U.y+.06*sin(8.*L.x);
   vec3 cyan=mix(vec3(.076,.581,.718),vec3(.081,.801,.598),hue);
   col=mix(vec3(.828,.906,.819),cyan,smoothstep(-.811,.19,h));
   col=mix(col,vec3(.044,.329,.484),.69*smoothstep(.24,.985,h));
   // Scale rows flash at grazing angles and fade before they alias.
   vec2 tile=vec2(34.,42.)*(L.xy+vec2(.27*L.y*L.y,.148*L.x*L.x));
   float detail=1.-smoothstep(.26,1.02,max(fwidth(tile.x),fwidth(tile.y)));
   tile.x+=.5*mod(floor(tile.y),2.);
   vec2 q=fract(tile)-.5;
   float scale=smoothstep(.21,.49,q.x+q.y*q.y*.81);
   float flank=smoothstep(-.24,-.068,L.x)*(1.-smoothstep(.181,.331,L.x));
   col*=1.+flank*detail*(.23*scale+.284*(n(floor(tile)+hue)-.54)-.063);
   float seam=L.x-.214-.061*h*h+.017*h;
   float gill=1.-smoothstep(.002,.011+fwidth(seam),abs(seam));
   col*=1.-.214*gill*(1.-smoothstep(.33,.77,abs(h)));
   float mouth=abs(L.y-.042+.244*(.465-L.x));
   col*=1.-.63*smoothstep(.393,.438,L.x)*(1.-smoothstep(.002,.009+fwidth(mouth),mouth));
   float cheek=1.-smoothstep(.046,.136,length(L.xy-vec2(.323,.045)));
   col+=vec3(.224,.294,.247)*cheek*(.46+.54*litWater);
   col+=vec3(.22,.274,.269)*(gleam+.48*rim+.35*pow(sat(wet.y),6.));
  }else if(kind==2.){
   float r=U.y;
   vec3 iris=mix(vec3(.559,.786,.601),vec3(.078,.451,.552),smoothstep(.52,.91,r));
   col=mix(vec3(.012,.038,.056),iris,smoothstep(.427,.621,r));
   col*=1.-.53*smoothstep(.816,.986,r);
   col+=vec3(.22,.325,.342)*gleam;
  }else{
   float rib=L.x*196.+L.y*(kind==1.?86.:157.);
   float ray=sin(rib)*(1.-smoothstep(.71,3.1,fwidth(rib)));
   if(kind==3.)col=mix(vec3(.103,.592,.634),vec3(.408,.807,.822),U.y);
   else col=mix(col,vec3(.139,.458,.592),.51*U.y);
   col*=.895+.103*ray+.158*top+.069*hue;
   col+=vec3(.112,.142,.144)*rim;
  }
  col*=.816+.277*facing+.279*litWater;
  col=mix(col,vec3(.037,.472,.494),.241*smoothstep(3.,10.,d));
 `,`
  objectKey=0.;
  hue=fract(float(gl_InstanceID)*.618);
  float phase=t*(15.3+2.194*hue)+31.*hue+7.*p.x;
  if(U.x==3.){
   p.z+=sign(p.z)*U.y*.036*sin(phase*.76-1.3*U.y);
   p.y+=.016*U.y*cos(phase*.76);
  }
  float trail=min(0.,p.x-.046);
  float stroke=(.105+.338*shoalDrive)*sin(phase)-sweep[gl_InstanceID];
  p.z+=trail*trail*stroke;
  norm.x-=norm.z*(2.*trail*stroke+trail*trail*7.*(.105+.338*shoalDrive)*cos(phase));
  p=(instanceMatrix*vec4(p,1.)).xyz;
  norm=mat3(instanceMatrix)*norm;
 `,{},{shoalDrive:drive,sweep:{value:turns}},'flat varying float hue;',
  'flat varying float hue; uniform float shoalDrive,sweep['+chromisCount+'];')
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
  // Keep the school clear of the turtle's snout in the opening view.
  const time=swimTime(t+.82,52,'school',gait)
  drive.value=gait.drive
  mid.copy(chromisPose(time,5,o).position)
  let radius=0
  for(let i=0;i<chromisCount;i++){
   chromisPose(time,i,o)
   turns[i]=o.userData.bend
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
