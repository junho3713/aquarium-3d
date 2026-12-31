import {InstancedMesh,DynamicDrawUsage,Vector3,Ray,Sphere,Object3D} from 'three'
import {section} from './anatomy.js'
import {rings} from './river-rings.js'
import {discusBend} from './river-discus.js'

const {sin,cos,min,max,exp,PI}=Math

// Feeding spots in the adult's own coordinates. Leave both pectoral
// fans free to fold, and stay forward of the swinging caudal peduncle.
const sites=[
 [-.149,.122],[-.063,.194],[.021,.123],[.088,.239],[.161,.157],
 [-.196,.017],[-.098,.039],[-.026,-.044],[-.15,-.112],[-.047,-.182],[.074,-.184]
]

// Sample the actual triangulated flank once. A rounded analytic profile
// would leave some of the smallest mouths suspended above the scales.
export function broodSites(body){
 const {position,uv}=body.attributes,faces=body.index
 const a=new Vector3(),b=new Vector3(),c=new Vector3(),hit=new Vector3()
 const ray=new Ray()
 const points=[]
 for(const side of [1,-1])for(const [x,y] of sites){
  const i=points.length,seed=i*2.399963
  ray.origin.set(x+.011*sin(3*seed),y+.013*cos(seed),side)
  ray.direction.set(0,0,-side)
  let depth=0
  for(let j=0;j<faces.count;j+=3){
   const first=faces.getX(j)
   if(uv.getX(first)!==0)continue
   a.fromBufferAttribute(position,first)
   b.fromBufferAttribute(position,faces.getX(j+1))
   c.fromBufferAttribute(position,faces.getX(j+2))
   if(ray.intersectTriangle(a,b,c,false,hit))depth=max(depth,side*hit.z)
  }
  const anchor=ray.origin.clone()
  anchor.z=side*depth
  points.push({anchor,side,seed,length:.078+.01*cos(11.3*seed+.7)})
 }
 return points
}

function fryModel(k){
 // The origin is at the lips. The eyes are carried on raised cheeks.
 const profile=[[0,.008,.009,.006],[-.052,.044,-.04,.04],[-.137,.114,-.089,.083],
  [-.226,.128,-.124,.087],[-.385,.113,-.141,.076],[-.521,.083,-.086,.059],
  [-.706,.045,-.036,.026],[-.8,.032,-.019,.014],[-.838,.003,.003,0]]
 rings(k,14,8,0,(u,a)=>{
  const [x,hi,lo,w]=section(profile,u),y=lo+.5*(hi-lo)*(1+cos(a))
  const eye=exp(-(((x+.154)/.057)**2+((y-.03)/.062)**2))
  return [x,y,w*sin(a)*(1+.263*eye),cos(a),u]
 },true)
 function fin(rows,kind,n){
  k.add(k.grid(n,2,(u,v)=>{
   const [x,y,X,Y]=section(rows,u)
   return k.V(x+(X-x)*v,y+(Y-y)*v,.009*sin(14*u)*v)
  }),(_x,_y,_z,i)=>[i%(n+1)/n,Math.floor(i/(n+1))/2,0],kind)
 }
 fin([[-.74,.032,-.951,.11],[-.806,.007,-1,.001],[-.74,-.025,-.966,-.099]],1,6)
 fin([[-.234,.092,-.329,.151],[-.459,.063,-.559,.142],[-.724,.034,-.789,.069]],2,5)
 fin([[-.445,-.074,-.559,-.132],[-.561,-.043,-.678,-.1],[-.721,-.023,-.799,-.052]],3,5)
}

const swim=`
 float index=float(gl_InstanceID);
 objectKey=pickKey;
 broodSeed=fract(.357+index*.61803399);
 float tail=smoothstep(.226,.995,-p.x);
 float beat=fryTime*(23.+9.*broodSeed)+5.31*index+5.6*p.x;
 p.z+=.127*tail*sin(beat);
 norm.x-=.47*tail*cos(beat)*norm.z;
 p=(instanceMatrix*vec4(p,1.)).xyz;
 norm=mat3(instanceMatrix)*norm;
 // Both sides ride the adult's tail stroke, even when its instance
 // batch has been compacted to a single visible fish.
 float fishLength=length(modelMatrix[0].xyz);
 float variation=fract(fishLength*158.58),power=parentDrive;
 ${discusBend}
 p.z+=flexion;
`

const skin=`
 float part=floor(U.x+.5);
 float along=-L.x;
 vec3 warm=mix(vec3(.711,.464,.201),vec3(.971,.796,.415),broodSeed);
 float rim=pow(sat(1.+dot(rd,norm)),2.);
 float speck=n(L.xy*36.+16.*broodSeed);
 float up=sat(dot(norm,vec3(.36,.85,.38)));
 vec3 sheen=vec3(.814,.945,.883);
 if(part==0.){
  float spine=1.-smoothstep(.001,.026,abs(L.y-.011));
  float yolk=length((L.xy+vec2(.361,.058))/vec2(.182,.094));
  float stripe=smoothstep(.56,.98,sin(46.*along+12.*L.y+broodSeed*3.));
  col=mix(warm,sheen,.22+.186*up+.31*spine);
  col=mix(col,vec3(.909,.477,.096),.85*(1.-smoothstep(.42,.97,yolk)));
  col*=.643+.24*speck+.274*up-.51*stripe*smoothstep(.28,.46,along);
  col+=sheen*(.168*rim+.11*up);
  float eye=length((L.xy-vec2(-.161,.029))*vec2(.94,1.));
  col=mix(col,vec3(.972,.825,.485),1.-smoothstep(.057,.081,eye));
  col=mix(col,vec3(.031,.033,.026),1.-smoothstep(.042,.056,eye));
  col+=sheen*.64*(1.-smoothstep(.004,.021,length(L.xy-vec2(-.144,.049))));
  alpha=1.-.21*smoothstep(.42,.759,along);
 }else{
  float rays=pow(.5+.5*cos(38.*B.x),3.);
  col=mix(warm,sheen,.56+.39*rays);
  alpha=.335+.38*rays+.18*rim;
 }
 col=mix(col,vec3(.089,.211,.143),.41*smoothstep(2.,8.,d));
`

const smooth=x=>{const u=min(1,max(0,x));return u*u*(3-2*u)}
// Independent short contacts interrupt a slower excursion just off the
// flank. Keep each nose stationary while the tail balances in the flow.
export function fryPose(time,point,o){
 const {seed,anchor,side,length}=point
 const beat=time*(1.231+.319*cos(seed))+seed+.48*sin(.72*time+seed)
 const peck=smooth((cos(beat)-.24)*1.6)
 const hover=1-peck
 const distance=.0031+hover*(.087+.046*sin(.86*time+seed)+.027*cos(3.62*time+2*seed))
 o.position.set(anchor.x+hover*.021*sin(1.73*time+seed),
  anchor.y+hover*.022*cos(1.95*time+seed),anchor.z+side*distance)
 const yaw=.466+.391*peck+.251*sin(1.74*time+seed)
 const lean=sin(3.87*seed)>.61?PI-yaw:yaw
 o.rotation.set(.125*sin(4.16*time+seed),side*lean,.214*cos(2.7*time+seed)+.156*peck,'YZX')
 o.scale.setScalar(length)
 o.updateMatrix()
}

export function discusBrood({k,material,motion},parent){
 const sites=broodSites(parent.o.geometry)
 const fryTime={value:0},parentDrive={value:0}
 const decl='varying float broodSeed;'
 const shader=material(skin,swim,{transparent:true,depthWrite:true,forceSinglePass:true},
  {fryTime,parentDrive},decl,decl+'uniform float fryTime,parentDrive;')
 fryModel(k)
 const template=k.flush(null,false,shader)
 template.removeFromParent()
 const fry=parent.brood=new InstancedMesh(template.geometry,shader,sites.length)
 fry.instanceMatrix.setUsage(DynamicDrawUsage)
 fry.boundingSphere=new Sphere(new Vector3(0,0,0),.51)
 parent.o.add(fry)
 const pose=new Object3D()
 function update(time){
  fryTime.value=time
  parentDrive.value=parent.o.material.uniforms.finDrive.value[0]
  for(let i=0;i<sites.length;i++){
   fryPose(time,sites[i],pose)
   fry.setMatrixAt(i,pose.matrix)
  }
  fry.instanceMatrix.needsUpdate=true
 }
 update(0)
 motion.push(update)
}
