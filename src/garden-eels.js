import {BufferAttribute,Mesh,Sphere,Vector3} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {finishSurface} from './field-detail.js'

const {PI,sin,cos,abs,exp,sqrt,min,max}=Math
const ease=(a,b,x)=>{const u=min(1,max(0,(x-a)/(b-a)));return u*u*(3-2*u)}
const bell=x=>exp(-x*x)
const joints=24

// Sand anchors, total length, exposed fraction and heading into the flow.
// The front animal is also the designated macro subject.
const colony=[
 [0,-.28,.37,.848,.11],
 [-.207,-.196,.27,.616,.33],[-.331,-.409,.334,.772,-.19],
 [.307,-.258,.303,.72,-.12],[.443,-.469,.326,.88,.27],
 [-.577,-.264,.302,.835,.16],[-.742,-.357,.288,.61,-.34],
 [-.923,-.226,.362,.715,.21],[.646,-.208,.354,.756,.09],
 [.859,-.335,.262,.628,-.21],[-.963,-.665,.295,.75,.32],
 [-.593,-.713,.36,.874,-.08],[-.152,-.656,.315,.844,.23],
 [.179,-.724,.244,.69,-.25],[.688,-.689,.358,.85,-.08],
 [.904,-.618,.294,.721,.21]
]

// Each station advances by a fixed arc length. Pull the animal tail-first
// into the burrow instead of scaling its head, pigment and body diameter.
// Below the surface the spine is straight, meeting the tube at (0,0,0).
function pose(t,i,retreat,frames){
 const [x,z,,exposed,yaw]=colony[i],phase=2.399963*i+.44
 const flow=.824*t+2.7*x+1.53*z
 const bite=ease(.89,1,cos(.947*t+phase+sin(.574*t+.75*phase)*.54))
 const height=(exposed+.025*sin(.82*flow+phase)+.014*bite)*(1-retreat)-.052*retreat
 const lean=.174+.121*sin(flow)+.08*sin(1.71*flow+phase)
 const turn=.882+.152*cos(1.22*flow+phase)-.227*bite
 const wave=.184+.039*cos(t*.54+phase)
 let u=0,v=0,angle=0
 for(let j=0;j<=joints;j++){
  const along=j/joints,s=along-1+height
  const a=ease(0,.194,s)*(lean+wave*sin(6.58*along-.812*flow+phase)
   +turn*ease(.625,.946,along))
  if(s<=0)v=s
  else{
   const step=min(s,1/joints),mid=(angle+a)*.5
   u+=step*sin(mid)
   v=max(0,v)+step*cos(mid)
  }
  frames[j*3]=u
  frames[j*3+1]=v
  frames[j*3+2]=angle=a
 }
 return yaw+.107*sin(.81*flow+phase)+.058*cos(.473*t+phase)
}

const cameraSpine=new Float32Array(3*(joints+1))
export function eelPoint(t,out=new Float64Array(3)){
 const yaw=pose(t,0,0,cameraSpine)
 const [x,z,length]=colony[0]
 // Centre between the eyes, interpolated exactly as in the vertex shader.
 const q=.980*joints,i=Math.floor(q),b=q-i
 const at=k=>(1-b)*cameraSpine[3*i+k]+b*cameraSpine[3*i+k+3]
 const forward=length*(at(0)-.0048*cos(at(2)))
 out[0]=x+forward*cos(yaw)
 out[1]=length*(at(1)+.0048*sin(at(2)))
 out[2]=z+forward*sin(yaw)
 return out
}

// The neutral animal points up. Negative X is the back. Once the head
// turns toward the current, the lower jaw projects beyond the upper lip.
const head=[
 [.9,0,.017,.0165],[.928,.0003,.0172,.0168],[.942,.0006,.0175,.017],
 [.954,.0007,.0179,.0174],[.964,.0002,.018,.0176],
 [.973,-.0005,.0179,.0174],[.98,-.001,.017,.0163],
 [.986,-.0011,.0159,.0144],[.991,-.0007,.014,.0122],
 [.994,0,.0123,.0101],[.9965,.001,.009,.0079],
 [.9985,.0021,.0055,.0049],[1,.0038,0,0]
]
function eelMesh(grid,close){
 const pieces=[],patches=[]
 function add(n,m,part,point){
  const data=new Float32Array(3*(n+1)*(m+1))
  const g=grid(n,m,(u,v)=>{
   const [x,y,z,a=0,b=0]=point(u,v)
   const i=(Math.round(u*n)+(n+1)*Math.round(v*m))*3
   data[i]=part;data[i+1]=a;data[i+2]=b
   return [x,y,z]
  })
  // Closed nose and cornea poles share a position on every meridian.
  const N=g.attributes.normal
  for(let j=0;j<=m;j++)for(const i of [0,n]){
   const k=i+j*(n+1)
   if(!N.getX(k)&&!N.getY(k)&&!N.getZ(k))N.copyAt(k,N,k+(i?-1:1))
  }
  pieces.push(g.setAttribute('tint',new BufferAttribute(data,3)))
  patches.push([n,m])
 }
 const n=close?48:30,rows=[]
 for(let j=0;j<n;j++){
  const u=.9*j/n,r=.0169-.0056*(1-u)**3+.00044*sin(6.29*u)
  rows.push([u,0,r,.985*r])
 }
 for(let i=0;i<head.length;i++){
  const p=head[i],next=head[i+1]
  rows.push(p)
  if(close&&next)rows.push(p.map((v,j)=>(v+next[j])*.5))
 }
 add(rows.length-1,close?40:20,0,(u,v)=>{
  const [s,axis,h,w]=rows[Math.round((rows.length-1)*u)]
  const a=2*PI*v,c=cos(a),b=sin(a)
  const x=axis-h*c
  const lip=x+.0007-.008*ease(.982,1,s)
  const mouth=ease(.982,.992,s)
  const crease=mouth*bell(lip/.00132)
  const orbit=bell((s-.98)/.0071)*bell((x+.0048)/.0075)
  const jaw=mouth*(.00174*ease(-.003,.003,lip)-.00168*bell(lip/.00148))
  const gill=bell((s-.937-.4*x)/.0018)*bell((x-.001)/.009)
  return [x,s+jaw,w*b*(1-.087*orbit-.094*crease-.064*gill),lip,gill]
 })
 for(const side of [-1,1]){
  // A low amber iris under a clear convex cornea. A raised fold returns
  // into the orbital depression, closing the edge of the lens.
  add(close?16:8,close?32:14,1,(u,v)=>{
   const a=2*PI*v,r=1.38*u,h=r*cos(a),b=r*sin(a)
   const x=-.0048+.00755*h,y=.980+.00719*b
   const rim=.00153*bell((r-1.034)/.148)
   const z=.0156+.00454*(1-r*r)+rim+.0017*h-.00142*b-.0023*ease(1.08,1.38,r)
   return [x,y,side*z,h,b]
  })
  // The small fan at the gill sweeps back along the flank.
  add(close?14:8,close?8:4,2,(u,v)=>{
   const q=2*u-1
   return [.0032+.0056*q-.0051*v,.939-v*(.013-.0033*q*q)+.0015*q,
    side*(.0144+v*(.0121-.0038*q*q)+.0015*sin(PI*v))]
  })
 }
 // Low median fin and a shorter ventral fin, fixed along their roots.
 for(const dorsal of [true,false]){
  add(close?60:32,3,dorsal?3:4,(u,v)=>{
   const y=.023+u*(dorsal?.921:.586)
   const r=.0169-.0056*(1-y)**3+.00044*sin(6.29*y)
   const depth=(dorsal?.009:.006)*ease(0,.14,u)*(1-ease(.832,1,u))
   return [(dorsal?-1:1)*(r-.002+v*depth),y,.00052*v*sin(71*u)]
  })
 }
 const g=finishSurface(mergeGeometries(pieces),patches)
 g.boundingSphere=new Sphere(new Vector3(0,.42,0),.67)
 g.userData.species='garden-eel'
 return g
}

// Store the skeleton in uniforms. Root positions and all skin attributes
// are static. A second animal with the same mesh can have a different pose.
const shared=`
 uniform float eelPhase;
 varying float eelHeight;
 varying vec3 eelKey;
`
const bend=`
 float distanceAlong=clamp(p.y,0.,1.)*${joints}.;
 int bone=min(${joints-1},int(distanceAlong));
 vec3 anchor=mix(eelSpine[bone],eelSpine[bone+1],distanceAlong-float(bone));
 if(B.x==2.){
  float flutter=24.8*t+eelPhase+sign(p.z)-2.1*uv.y;
  p.z+=.0022*uv.y*sin(flutter);
  norm.z+=.26*uv.y*cos(flutter);
 }else if(B.x>=3.){
  p.z+=.00165*uv.y*sin(68.*p.y-5.3*t+eelPhase);
 }else if(B.x==0.){
  float breath=.5+.5*sin(3.21*t+.84*cos(.98*t)+eelPhase);
  float gill=exp(-9260.*(p.y-.94)*(p.y-.94));
  p.z*=1.+.056*breath*gill;
  p.x+=.00164*breath*smoothstep(.982,1.,p.y)*smoothstep(-.001,.003,B.y);
 }
 float c=cos(anchor.z),s=sin(anchor.z);
 p.xy=anchor.xy+vec2(c,-s)*p.x;
 norm.xy=mat2(c,-s,s,c)*norm.xy;
 eelHeight=p.y;
 eelKey=normalize(mat3(modelMatrix)*vec3(-.52,.828,.362));
`

const pigments=shared+`
 // Wrap a field of jittered pores around the circumference. Neighbours
 // across the dorsal seam sample the same cell on the opposite edge.
 float eelSpots(vec2 cell,float blur){
  vec2 left=floor(cell-.5);
  float nearEdge=1.;
  for(int j=0;j<2;j++)for(int i=0;i<2;i++){
   vec2 p=left+vec2(i,j);
   vec4 seed=ns(vec2(p.x,mod(p.y,13.))+floor(eelPhase*8.));
   vec2 delta=cell-p-.5-.772*(seed.rg-.5);
   delta.x*=.86+.41*seed.a;
   nearEdge=min(nearEdge,length(delta)-(.112+.235*seed.b));
  }
  float ink=1.-smoothstep(-.031-.36*blur,.021+.41*blur,nearEdge);
  return mix(ink,.168,smoothstep(.67,1.53,blur));
 }
`
const skin=`
 float part=floor(B.x+.5);
 vec2 cell=vec2(119.*L.y,13.*U.y);
 float blur=length(fwidth(cell));
 vec2 texel=vec2(L.x+.73*L.z,L.y-.35*L.z)*174.+eelPhase;
 vec2 grain=ns(texel).rg-.5;
 float cloudy=n(texel*.127);
 float f=texture(randomMap,texel*.91).b;
 float relief=.000028*grain.x+.000022*(f-.5);
 vec3 white=mix(vec3(.689,.601,.463),vec3(.977,.948,.817),.24+.67*cloudy);
 vec3 carbon=vec3(.024,.032,.044)*(.7+.51*f);
 float phase=t*.84+eelPhase;
 float caustics=caustic(P,1.785);
 float gloss=1.;
 if(part==0.){
  float spot=eelSpots(cell,blur);
  float cheek=smoothstep(.948,1.,L.y);
  float chin=smoothstep(.002,.014,L.x);
  float dots=spot*(.943-.37*chin-.53*cheek);
  float wiggle=.0054*sin(eelPhase)+.00086*grain.y;
  float y=L.y;
  vec2 gill=vec2(L.x-.002+.0008*grain.r,y-.937)/vec2(.0112,.0139);
  vec2 flank=vec2(L.x+.0026-.38*wiggle,y-.764+wiggle)/vec2(.0128,.0161);
  vec2 rear=vec2(L.x-.003+.42*wiggle,y-.581-.95*wiggle)/vec2(.0122,.0141);
  float r=min(length(gill),min(length(flank),length(rear)));
  float mark=1.-smoothstep(.815,1.063,r+.095*grain.g);
  mark*=smoothstep(.004,.009,abs(L.z));
  col=mix(white,carbon,max(dots,.986*mark));
  // Throat, gill slit, lip groove and the pale area around the eyes.
  col*=.913+.082*chin+.071*grain.x+.053*(f-.5);
  col*=1.-.616*B.z;
  vec2 eye=vec2(L.x+.0048,y-.98)/vec2(.008,.0074);
  col*=1.-.323*exp(-abs(length(eye)-1.13)*5.25);
  float line=1.-smoothstep(.0004,.00151+.0031*blur,abs(B.y));
  col*=1.-.874*line*smoothstep(.982,.992,y);
  float pore=length(vec2(L.x+.006,y-.9906)/.00115);
  col*=1.-.726*(1.-smoothstep(.57,1.21,pore));
 }else if(part==1.){
  // Golden radial fibres, dark limbal ring and an independently roaming pupil.
  vec2 look=.076*vec2(sin(1.19*phase),cos(1.85*phase+L.z*83.));
  vec2 pupil=B.yz-look;
  float r=length(pupil);
  float fibres=.49+.33*grain.g+.19*sin(43.*atan(pupil.y,pupil.x)+.72*f);
  col=mix(vec3(.588,.316,.067),vec3(1.,.876,.456),fibres);
  col=mix(vec3(.008,.013,.012),col,smoothstep(.425,.502,r));
  float limbus=length(B.yz);
  col=mix(col,carbon,smoothstep(.744,.924,limbus));
  col=mix(col,white*.784,smoothstep(.99,1.235,limbus));
  gloss=2.1;
 }else{
  float radial=part==2.?6.:part==3.?94.:62.;
  float vein=.5+.5*cos(6.283185*radial*U.x+.4*U.y);
  vein=mix(vein,.5,smoothstep(.46,1.19,fwidth(U.x)*radial));
  col=mix(vec3(.405,.523,.491),white,.287+.44*vein);
  alpha=.218+.238*vein+.195*(1.-U.y);
  gloss=.48;
 }
 vec3 nn=microNormal(P,norm,part==0.?relief:0.);
 float key=sat(dot(nn,eelKey)),rim=pow(sat(1.+dot(rd,nn)),2.93);
 float glint=sat(dot(reflect(rd,nn),eelKey));
 vec3 ambient=vec3(.549,.638,.658)+vec3(.069,.137,.116)*sat(-nn.y);
 col*=ambient+vec3(.631,.562,.461)*key+.14*caustics+.094*top;
 col+=vec3(.569,.793,.838)*gloss*(.089*rim+.144*pow(glint,35.));
 if(part==1.)col+=vec3(.771,.922,.972)*.648*pow(glint,92.);
 col*=.44+.56*smoothstep(.0,.124,eelHeight);
 col=mix(col,vec3(.096,.326,.411),.187*smoothstep(.935,1.76,d));
 col*=1.+vec3(.87,.621,.351)*mood.y;
 if(eelHeight<-.021)discard;
`

// Four equal sections of the exposed spine, in the tank's local frame.
// The buried length is encoded in the first joint's negative height.
function traceShadow(points,i,{frames,o}){
 const {x,y,z}=o.position
 const length=o.scale.x,c=cos(o.rotation.y),s=-sin(o.rotation.y)
 const first=min(joints,-frames[1]*joints)
 let k=i*15
 points[k++]=x;points[k++]=y;points[k++]=z
 for(let j=1;j<=4;j++){
  const q=first+(joints-first)*j*.25,n=min(joints-1,Math.floor(q))
  const a=q-n,b=3*n
  const u=length*((1-a)*frames[b]+a*frames[b+3])
  const v=length*((1-a)*frames[b+1]+a*frames[b+4])
  points[k++]=x+c*u
  points[k++]=y+max(0,v)
  points[k++]=z+s*u
 }
}

function burrows(grid,material,sandHeight,points){
 // Match the exact cells and diagonal of pool() in sand-garden.js. These
 // small stationary patches draw in the same batch as the burrow lips.
 const shadows=colony.map(([x,z,length],i)=>{
  const left=Math.floor(108*((x-.031)/2.51+.5))
  const front=Math.floor(50*(-z-.031)/1.074)
  const n=Math.ceil(108*((x+.018+.71*length)/2.51+.5))-left
  const m=Math.ceil(50*(-z+.012+.526*length)/1.074)-front
  const g=grid(n,m,(u,v)=>{
   const X=2.51*((left+n*u)/108-.5),Z=-1.074*(front+m*v)/50
   return [X,sandHeight(X,Z)+.00031,Z]
  })
  const tags=new Float32Array(g.attributes.position.count*3)
  for(let j=0;j<tags.length;j+=3)tags[j]=5*i+1
  return g.setAttribute('tint',new BufferAttribute(tags,3))
 })
 const rings=colony.map(([x,z,length],i)=>{
  const g=grid(8,24,(u,v)=>{
   const a=v*2*PI
   const r=.073*length*u*(1+.057*sin(4*a+i)+.052*cos(7*a-1.62*i))
   const X=x+r*cos(a),Z=z+r*sin(a)
   const rise=.00172*bell((u-.387)/.13)*(.69+.27*sin(3*a+i)+.16*cos(7*a))
   return [X,sandHeight(X,Z)+.001+rise,Z]
  })
  const {normal}=g.attributes
  for(let j=0;j<normal.count;j++)normal.setXYZ(j,0,1,0)
  return g.setAttribute('tint',new BufferAttribute(new Float32Array(normal.count*3),3))
 })
 const shade=`
  if(B.x>.5){
   // Project both spine and receiver along the same shallow ray. Sand
   // ridges catch the shade sooner, and higher body parts cast softer edges.
   int id=int(B.x+.5)-1;
   vec2 fall=vec2(.235,-.425);
   vec2 q=L.xz+fall*L.y;
   vec3 a=eelTrail[id];
   float height=eelTrail[id+4].y-a.y;
   float coverage=0.;
   for(int j=1;j<=4;j++){
    vec3 b=eelTrail[id+j];
    vec2 fromA=q-a.xz-fall*a.y;
    vec2 axis=b.xz-a.xz+fall*(b.y-a.y);
    float u=sat(dot(fromA,axis)/max(1.e-9,dot(axis,axis)));
    vec2 delta=fromA-u*axis;
    float h=max(0.,mix(a.y,b.y,u)-L.y);
    float width=.012+.127*h;
    float soft=sat(1.-dot(delta,delta)/(width*width));
    coverage=max(coverage,soft*soft/(1.+10.4*h));
    a=b;
   }
   col=vec3(.018,.042,.053);
   alpha=.237*coverage*smoothstep(.001,.036,height);
  }else{
   float grit=texture(randomMap,L.xz*3.67).b;
   float r=U.x+.045*(grit-.5);
   float lip=smoothstep(.238,.381,r);
   float ridge=exp(-54.*(r-.447)*(r-.447));
   col=mix(vec3(.022,.027,.032),vec3(.306,.258,.186),lip);
   col+=ridge*vec3(.184,.208,.173);
   col*=.624+.76*grit;
   alpha=mix(.952,.359,lip)*(1.-smoothstep(.47,.982,r));
  }
 `
 const vars={eelTrail:{value:points}}
 const shader=material(shade,'',{transparent:true,depthWrite:false,forceSinglePass:true},vars,
  'uniform vec3 eelTrail['+points.length/3+'];')
 return new Mesh(mergeGeometries([...shadows,...rings]),shader)
}

export function gardenEels({group,k,material,residents,motion},sandHeight,approach=()=>0){
 const regular=eelMesh(k.grid,false),hero=eelMesh(k.grid,true)
 const colonyState=colony.map(([x,z,length],i)=>{
  const frames=new Float32Array(3*(joints+1)),phase=2.399963*i+.44
  const extra={eelSpine:{value:frames},eelPhase:{value:phase}}
  const shader=material(skin,bend,{transparent:true,forceSinglePass:true},extra,pigments,
   shared+'uniform vec3 eelSpine['+(joints+1)+'];')
  const o=new Mesh(i?regular:hero,shader)
  o.position.set(x,sandHeight(x,z),z)
  o.scale.setScalar(length)
  o.rotation.y=-pose(0,i,0,frames)
  group.add(o)
  residents.push({o,model:'garden-eel',length,featured:i===0})
  const lag=.084+.44*(-z)+.127*abs(x)+.072*sin(phase)
  return {o,frames,lag,retreat:0,speed:0}
 })
 const points=new Float32Array(15*colony.length)
 group.add(burrows(k.grid,material,sandHeight,points))
 let last,alert=false,changed=0
 motion.push(t=>{
  if(group.visible===false)return
  const distance=min(1,max(0,approach()))
  // Hysteresis at the approach boundary avoids repeated starts. The
  // nearest animals dive first and the colony reappears more cautiously.
  const dt=last===undefined?0:t-last
  const incoming=distance>(alert?.035:.089)
  if(incoming!==alert){
   alert=incoming
   changed=t
  }
  for(let i=0;i<colonyState.length;i++){
   const state=colonyState[i]
   const {o,frames,lag}=state
   if(i){
    const goal=alert?ease(.049+.33*lag,.637+.512*lag,distance):0
    if(dt<0||dt>2){
     state.retreat=goal;state.speed=0
    }else if(dt>0&&t-changed>(alert?lag:.34+1.31*lag)){
     // Closed-form critically damped slide, stable across frame rates.
     const rate=goal>state.retreat?12.5:3.85,damping=exp(-rate*dt)
     const error=state.retreat-goal,b=state.speed+rate*error
     state.retreat=goal+(error+dt*b)*damping
     state.speed=(state.speed-dt*rate*b)*damping
    }
   }
   o.rotation.y=-pose(t,i,min(1,max(0,state.retreat)),frames)
   o.visible=frames[3*joints+1]>-.016
   traceShadow(points,i,state)
  }
  last=t
 })
}
