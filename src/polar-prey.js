import * as T from 'three'

const {sin,cos,PI,atan2,hypot}=Math
const ease=(a,b,t)=>T.MathUtils.smoothstep(t,a,b)
const count=13
// A small, silver schooling fish. Share a single indexed skin and flex
// the tail on the GPU, including during the last burst before capture.
function baitMesh({k,material,group},time){
 const {grid,V,add,flush}=k
 const rings=[[-.331,.019,.013],[-.258,.042,.023],[-.132,.074,.043],
  [.051,.091,.052],[.177,.087,.049],[.289,.067,.037],[.358,.049,.029],[.414,.019,.017],[.427,.002,.001]]
 add(grid(10,rings.length-1,(u,v)=>{
  const [x,h,w]=rings[Math.round(v*(rings.length-1))]
  return V(x,h*cos(u*2*PI),w*sin(u*2*PI))
 }),[0,0,0])
 for(const side of [-1,1]){
  add(grid(3,3,(u,v)=>V(-.289-(.121+.119*v)*u,side*(.016*(1-u)*v+(.016+.096*v)*u),.005*sin(u*PI))),[0,0,0],1)
  add(grid(2,2,(u,v)=>V(.227-.131*u,.009+(.02-.052*v)*u,side*(.042+.042*u))),[0,0,0],1)
 }
 add(grid(3,2,(u,v)=>V(.04-.107*u-.072*v,.061+.071*v*(1-.69*u),.003*sin(PI*u))),[0,0,0],1)
 const skin=material(`
  if(picking>.5)discard;
  float stripe=1.-smoothstep(.002,.019,abs(L.y-.009+.017*L.x));
  float flank=smoothstep(-.062,.037,L.y);
  vec3 back=vec3(.071,.208,.246);
  col=mix(vec3(.81,.918,.931),back,flank*flank);
  float glint=pow(sat(dot(reflect(rd,norm),normalize(vec3(.11,.92,-.31)))),17.);
  float flecks=n(vec2(83.*L.x+19.*L.y,106.*L.y));
  col+=vec3(.56,.835,.913)*(.42*stripe+.33*glint+.126*flecks);
  float r=length(L.xy-vec2(.319,.012));
  col=mix(col,vec3(.798,.774,.569),1.-smoothstep(.018,.026,r));
  col*=.081+.919*smoothstep(.011,.016,r);
  col*=1.-.46*smoothstep(.221,.34,L.x)*(1.-smoothstep(.002,.006,abs(L.y+.012)));
  if(U.x>.5)col=vec3(.234,.427,.49)*(.82+.28*flecks+.24*glint);
  col*=.79+.361*top+.42*caustic(P,1.67);
  col=mix(col,vec3(.08,.393,.521),.19*smoothstep(2.,7.,d));
 `,`
  float beat=shoalTime*18.2+float(gl_InstanceID)*2.421+5.8*p.x;
  float bend=smoothstep(.28,.91,.41-p.x);
  p.z+=.118*bend*sin(beat);
  norm.x-=.32*bend*cos(beat)*norm.z;
  p=(instanceMatrix*vec4(p,1.)).xyz;
  norm=mat3(instanceMatrix)*norm;
 `,{},{shoalTime:time},'','uniform float shoalTime;')
 const sample=flush(null,false,skin)
 sample.removeFromParent()
 const school=new T.InstancedMesh(sample.geometry,skin,count)
 school.instanceMatrix.setUsage(T.DynamicDrawUsage)
 school.name='polar-prey'
 group.add(school)
 return school
}

// The shoal is exhibit scenery. It runs only when the host room runs.
// Local X is the direction of the chase, Z points across the water.
export function polarPrey(context,kind){
 const bird=kind==='penguin',time={value:0}
 const school=baitMesh(context,time),period=bird?16:32
 const origin=bird?new T.Vector3(32.7,1.026,-19.007):new T.Vector3(28.3,1.23,-38.82)
 const ahead=bird?new T.Vector3(0,0,1):new T.Vector3(-1,0,0)
 const across=new T.Vector3(-ahead.z,0,ahead.x)
 const object=new T.Object3D(),p=object.position
 const residents=context.residents||[],swimmers=[]
 let seen=0
 const old=new T.Vector3(),dir=new T.Vector3(),delta=new T.Vector3()
 const length=bird?.164:.219
 school.boundingSphere=new T.Sphere(origin.clone(),5.6)
 function place(i,direction,size){
  object.rotation.set(0,atan2(-direction.z,direction.x),atan2(direction.y,hypot(direction.x,direction.z)),'YZX')
  object.scale.setScalar(size)
  object.updateMatrix()
  school.setMatrixAt(i,object.matrix)
 }
 function run(age,t,out){
  // Peel away from the school and accelerate in front of the muzzle.
  const u=ease(-2.32,-.31,age)
  const x=age*(bird?.813:.46)+length*.55
  out.copy(origin).addScaledVector(ahead,x)
  out.addScaledVector(across,(1-u)*(.474+.12*sin(3.8*t)))
  out.y+=(1-u)*(.132+.105*sin(4.2*t))
 }
 return function feed(t,age,mouth,forward){
  time.value=t
  // The annex appends residents room by room. Keep only this pool's
  // neighbours, even when the first draw occurs during setup.
  while(seen<residents.length){
   const animal=residents[seen++],id=animal.model
   if(bird?id==='penguin'||id==='king-penguin'||id==='adelie':id==='ringed-seal')swimmers.push(animal)
  }
  const phase=age*2*PI/period,scatter=ease(-1.46,-.33,age)*(1-ease(.32,2.8,age))
  // Ease off before the ends of the lane. Keep the passage through
  // the hunter's mouth on the original feeding cue.
  const travel=bird?2.83:3.56
  const arc=phase+.16*sin(2*phase),rate=2*PI/period*(1+.32*cos(2*phase))
  for(let i=0;i<count-1;i++){
   const side=i%2?1:-1,row=Math.floor(i/2),off=i*2.4
   // Stagger the rows in metres, so the school does not pile up at
   // the ends of the oval where its longitudinal speed approaches zero.
   const a=arc+.063*side
   const x=travel*sin(a)+(row-2.5)*length*1.99+.027*sin(off+1.06*t)
   const y=.196*side+.066*sin(off+t*.92)+scatter*side*.189
   const z=.543+.347*cos(a)+.052*sin(off+t*.56)+.118*side+.14*scatter
   p.copy(origin).addScaledVector(ahead,x).addScaledVector(across,z)
   p.y+=y
   dir.copy(ahead).multiplyScalar(travel*rate*cos(a)+.02862*cos(off+1.06*t))
   dir.addScaledVector(across,-.347*rate*sin(a)+.02912*cos(off+t*.56))
   dir.y=.06072*cos(off+t*.92)
   // Near either turn the school fans away from the other swimmers.
   for(const {o,length:size} of swimmers){
    const gap=delta.subVectors(p,o.position).lengthSq(),limit=size*.49+.127
    if(gap<limit*limit)p.addScaledVector(delta,limit/Math.sqrt(Math.max(gap,.00001))-1)
   }
   p.y=T.MathUtils.clamp(p.y,.373,bird?1.653:2.24)
   if(!bird)p.z=Math.min(p.z,-37.59)
   else p.x=T.MathUtils.clamp(p.x,30.55,33.01)
   place(i,dir,length*(.863+.038*(i%6)))
  }
  school.count=count-1
  if(age> -5.6&&age<.17){
   run(age,t,p)
   run(age-.014,t-.014,old)
   dir.subVectors(p,old).normalize()
   const lock=ease(-.784,-.228,age)
   const into=ease(-.162,.166,age)
   const distance=length*(.73-1.45*into)+Math.max(0,-age-.09)*(bird?.896:.616)
   old.copy(mouth).addScaledVector(forward,distance)
   p.lerp(old,lock)
   dir.lerp(forward,lock)
   const size=length*ease(-5.6,-4.87,age)*(1-.998*ease(-.015,.17,age))
   place(count-1,dir,Math.max(.0001,size))
   school.count=count
  }
  school.instanceMatrix.needsUpdate=true
 }
}
