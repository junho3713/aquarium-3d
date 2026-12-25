import {BufferGeometry,DoubleSide,Float32BufferAttribute,ShaderMaterial,Sphere,Vector3} from 'three'
import {section} from './anatomy.js'

const {cos,sin,PI,exp,min,max,abs}=Math,tau=2*PI
const vec=(...args)=>new Vector3(...args)
const signed=(x,p)=>Math.sign(x)*abs(x)**p
function ease(a,b,x){
 const t=min(1,max(0,(x-a)/(b-a)))
 return t*t*(3-2*t)
}

// A speculative live reconstruction. The planispiral, bifurcating ribs
// and ventral keel follow the shell. Eight arms and the pigmentation
// are artistic choices since those parts are not preserved in detail.
export function ammoniteModel(){
 const xyz=[],uv=[],tissue=[],index=[]
 // Each section shares its last edge with the next, including across
 // the seam. No duplicate normals or discontinuous angular coordinates.
 function surface(kind,n,m,point,reverse=false){
  const start=xyz.length/3
  const face=(i,j,k)=>reverse?index.push(i,k,j):index.push(i,j,k)
  for(let j=0;j<=m;j++)for(let i=0;i<n;i++){
   const [p,u,v,relief=0,tone=1]=point(tau*i/n,j/m,j)
   xyz.push(...p)
   uv.push(u,v)
   tissue.push(kind,relief,tone)
   if(!j)continue
   const a=start+(j-1)*n+i,b=i===n-1?a+1-n:a+1
   face(a,b,b+n);face(a,b+n,a+n)
  }
  // Cap the two hidden ends, including the recessed end of the siphon.
  const end=start+n*m
  for(let i=1;i<n-1;i++){
   face(start,start+i+1,start+i)
   face(end,end+i,end+i+1)
  }
 }

 // Logarithmic planispiral. The height of each whorl increases at
 // the same rate as its radius, slightly overlapping its predecessor.
 // Subdivide the outer turns more finely to resolve their raised ribs.
 const turns=[],samples=[168,120,72,40,24,16]
 for(const [i,n] of samples.entries())for(let j=0;j<n;j++)turns.push(i+j/n)
 turns.push(6);turns.reverse()
 const lip=[[.004,1.006],[.009,.991],[.011,.962],[.007,.938],[-.007,.919],
  [-.036,.879],[-.079,.772],[-.104,.061]]
 surface(0,28,turns.length-1+lip.length,(a,v,j)=>{
  const old=turns[j]??0,age=tau*old
  const [advance,scale]=lip[j-turns.length]??[0,1]
  const c=cos(a),s=sin(a),flank=.5+.5*c
  const r=.417*exp(-.108*age)
  const scallop=.014*cos(2*a)-.018*c-.024*sin(3*c)
  const theta=-.901-age+scallop*(1-ease(0,.673,age))
  const phase=28*age+.294*sin(3.7*age)+.726*sin(1.86*age)
    +.927*sin(flank*PI)-1.16*flank
  const split=1.481*ease(.46,.89,flank)
  const stem=(.5+.5*cos(phase))**2
  const fork=max(cos(phase-split),cos(phase+split))
  const rib=(.5+.5*fork)**2
  const height=(1-ease(1.16,2.57,old))*ease(.026,.16,age)
  const boss=stem**2*(.043*exp(-39*(c+.464)**2)+.032*exp(-51*(c-.405)**2))
  const ridge=height*(.029*(rib-.26)+boss)*ease(-.979,-.375,c)
  const keel=.056*max(c,0)**29
  const radial=r*(1+scale*(signed(c,.846)*(.381+ridge)+keel))
  const z=r*scale*signed(s,.847)*(.313-.027*c+ridge)
  const p=vec(radial*cos(theta)-advance*sin(theta),radial*sin(theta)+advance*cos(theta),z)
  const rim=max(0,j-turns.length+1)/lip.length
  const cavity=(.332+.668*ease(-.957,-.28,c))*(1-.514*ease(.91,1.12,old)*ease(.47,.98,c))
  return [p,old,c,(rib+.29*stem)*height,cavity*(1-.919*ease(.48,.98,rim))]
 },true)
 // Centre the *shell*, not the extended arms. The widest dimension
 // of its silhouette is the caller's diameter, in metres after scaling.
 const shellEnd=xyz.length
 let left=Infinity,right=-Infinity,top=-Infinity,base=Infinity
 for(let i=0;i<shellEnd;i+=3){
  left=min(left,xyz[i]);right=max(right,xyz[i])
  base=min(base,xyz[i+1]);top=max(top,xyz[i+1])
 }
 const centre=vec((left+right)/2,(base+top)/2,0)
 const diameter=max(right-left,top-base)
 surface(0,14,7,(a,v)=>{
  const r=.009*sin(.001+(PI-.002)*v)
  return [vec(r*cos(a),r*sin(a),-.0048*cos(PI*v)),6,-.42,0,.48]
 })

 // The first mantle section is well inside the aperture. Rotate its
 // elliptical sections as the neck bends over the low ventral rim.
 const head=[
  [.196,-.372,.589,.104,.093],[.23,-.351,.61,.13,.109],
  [.268,-.321,.612,.142,.119],[.298,-.306,.491,.127,.112],
  [.331,-.292,.346,.116,.113],[.376,-.282,.217,.111,.12],
  [.425,-.272,.134,.112,.126],[.466,-.267,.072,.106,.118],
  [.504,-.266,.04,.079,.095],[.532,-.267,0,.065,.063],
  [.544,-.269,0,.022,.023]
 ]
 surface(1,36,28,(a,v)=>{
  const [x,y,q,h,w]=section(head,v)
  const rim=1+.024*cos(6*a+2*v)+.021*sin(3*a-5*v)
  const brow=.109*exp(-698*(x-.438)**2-11*(cos(a)-.33)**2)
  const j=h*cos(a)*rim
  const p=vec(x-j*sin(q),y+j*cos(q),w*sin(a)*(rim+brow))
  return [p,cos(a),v,brow,.452+.548*ease(.178,.417,v)]
 })

 // Each orbital lip folds back over the margin of a convex eye.
 // Polar coordinates on the cornea keep the slit in the eye plane.
 for(const sign of [-1,1]){
  const eye=(a,r,z)=>vec(.444+.037*r*cos(a),-.242+.031*r*sin(a),
    sign*(z-.005*r*cos(a)-.003*r*sin(a)))
  const socket=[[1.72,.088],[1.611,.116],[1.357,.131],[1.118,.139],[.953,.142],[.871,.141],[.805,.131]]
  surface(2,32,socket.length-1,(a,v,j)=>{
   const [r,z]=socket[j]
   return [eye(a,r,z),cos(a),v,sin(a),.849+.191*sin(PI*v)]
  },sign<0)
  surface(3,32,11,(a,v)=>{
   const r=.002+.991*v
   const q=eye(a,r,.129+.028*Math.sqrt(1-r*r))
   return [q,r*cos(a),r*sin(a),sign]
  },sign>0)
 }

 // The hyponome follows a curved, tapering path out from the ventral
 // mantle, then turns back inside the tube at the raised lip.
 const funnel=[
  [.31,-.37,.042,.054,0],[.344,-.398,.048,.055,.12],
  [.379,-.416,.044,.051,.22],[.421,-.43,.035,.042,.41],
  [.467,-.437,.028,.033,.58],[.496,-.443,.026,.029,.75],
  [.512,-.448,.028,.031,.88],[.524,-.454,.025,.03,1],
  [.526,-.455,.018,.024,1],[.514,-.451,.016,.021,.89],
  [.493,-.445,.014,.017,.75],[.456,-.439,.007,.009,.53]
 ]
 surface(4,22,funnel.length-1,(a,v,j)=>{
  const [x,y,h,w,jet]=funnel[j]
  const d=h*cos(a)
  return [vec(x+.324*d,y+.946*d,w*sin(a)),cos(a),jet,j/11,1-.981*ease(7,10,j)]
 })

 // A small beak sits inside the crown. Each arm then grows from
 // inside the head along a different integrated arc. Turning the
 // tangent rather than the radius preserves the thickness of the curls.
 for(const s of [-1,1])surface(5,16,7,(a,v)=>{
  const r=.019*(1-.982*v)
  return [vec(.532+.041*v,-.268+s*.015*(1-v*v)+r*.702*cos(a),r*sin(a)),cos(a),v,s]
 })
 // Length, inward curl, onset of the curled tip, and resting spread.
 const arms=[[.397,-2.674,.591,.662],[.334,1.146,.685,.476],
  [.517,-2.637,.605,.489],[.353,1.268,.676,.667],
  [.415,-3.057,.548,.678],[.386,-1.584,.745,.467],
  [.301,1.327,.643,.489],[.496,-2.22,.741,.692]]
 const steps=32
 arms.forEach(([length,curl,start,spread],i)=>{
  const angle=(i+.5)*tau/8
  const radial=vec(0,cos(angle),sin(angle)),side=vec(0,-sin(angle),cos(angle))
  const root=vec(.496,-.268,0).addScaledVector(radial,.053)
  const path=[root]
  for(let j=0;j<steps;j++){
   const u=(j+.5)/steps
   const theta=spread*(1-.79*ease(.105,.597,u))+.132*sin(i*2.45+8.4*u)+curl*ease(start,1,u)
   const along=vec(cos(theta),-.168*u,0).addScaledVector(radial,sin(theta))
    .addScaledVector(side,.118*sin(6.27*u+2.65*i)).normalize()
   path.push(path[j].clone().addScaledVector(along,length/steps))
  }
  const axes=path.map((p,j)=>{
   const dir=path[min(steps,j+1)].clone().sub(path[max(0,j-1)]).normalize()
   const outward=vec().crossVectors(side,dir).normalize()
   return [outward,vec().crossVectors(dir,outward).normalize()]
  })
  surface(6,12,steps,(a,v,j)=>{
   const [up,right]=axes[j]
   const r=(.00072+.0321*(1-v)**.893)*(1+.041*sin(16*v+i))
   const underside=1-.173*max(0,-cos(a))**6
   const p=path[j].clone().addScaledVector(up,r*cos(a)*underside)
    .addScaledVector(right,r*.903*sin(a))
   return [p,cos(a),v,angle,.646+.354*ease(0,.174,v)]
  })
 })

 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(xyz,3))
 g.setAttribute('uv',new Float32BufferAttribute(uv,2))
 g.setAttribute('tissue',new Float32BufferAttribute(tissue,3))
 g.setIndex(index)
 g.translate(-centre.x,-centre.y,0)
 g.scale(1/diameter,1/diameter,1/diameter)
 g.computeVertexNormals()
 g.computeBoundingBox()
 g.boundingSphere=g.boundingBox.getBoundingSphere(new Sphere())
 g.boundingSphere.radius+=.092
 return g
}

// The rigid coil does not deform. Jaw, sockets and arm roots move in
// the same frame as the head. Only the free part of each arm trails it.
const vertex=`
 uniform float time,phase;
 attribute vec3 tissue;
 varying vec3 world,axis,rest,part;
 varying vec2 st;
 vec3 bend(vec3 p,vec2 slope,float c){
  float lateral=dot(p.yz,slope);
  return vec3(c*(p.x-lateral),p.yz+slope*(c*p.x-lateral*c*c/(1.+c)));
 }
 void main(){
  part=tissue;
  st=uv;
  rest=position;
  vec3 p=position,n=normal;
  if(tissue.x>.5){
   float t=time+phase;
   float beat=1.63*t+.231*sin(.491*t);
   float draw=.5+.5*sin(beat-.201*cos(beat));
   float jet=draw*draw*draw;
   float freeEnd=smoothstep(.319,.488,p.x+.243*(p.y+.217));
   if(abs(tissue.x-4.)<.5){
    float reach=st.y*st.y;
    p.y+=reach*(.011*cos(beat-.453)-st.x*.004*jet);
    p.x+=reach*.012*jet;
    p.z*=1.-.214*reach*jet;
    p.z+=reach*.014*sin(.618*t);
   }
   if(tissue.x>5.5){
    // Rotate around the root. The last quarter keeps its curl as a
    // unit instead of stretching the fine tip during each stroke.
    float a=tissue.y,flex=smoothstep(.02,.761,st.y);
    float delay=1.237*t-1.69*flex;
    float turn=.072*sin(delay+1.49*a)+.026*cos(.72*t+1.3*flex-a);
    float drift=.041*sin(.637*t-.931*flex+.51*a);
    vec2 radial=vec2(cos(a),sin(a));
    vec2 sway=flex*(turn*radial+vec2(drift,.041*cos(delay*.829)));
    vec3 root=vec3(.565,-.191,0.)+vec3(0.,.054*radial);
    float c=inversesqrt(1.+dot(sway,sway));
    p=root+bend(p-root,sway,c);
    n=bend(n,sway,c);
   }
   p.x+=freeEnd*(.006-.014*jet+.003*sin(.631*t));
   p.y+=freeEnd*(.005*cos(.762*t)+.004*draw);
   p.z+=freeEnd*.006*sin(.557*t);
  }
  vec4 q=modelMatrix*vec4(p,1.);
  world=q.xyz;
  axis=mat3(modelMatrix)*n;
  gl_Position=projectionMatrix*viewMatrix*q;
 }
`

const fragment=`
 uniform float time,night,phase,picking,pickKey;
 varying vec3 world,axis,rest,part;
 varying vec2 st;
 float hash(vec2 p){
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
 }
 float field(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
             mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
 }
 vec3 relief(vec3 n,float h){
  vec3 px=dFdx(world),py=dFdy(world);
  vec3 a=cross(py,n),b=cross(n,px);
  float area=dot(px,a);
  float scale=length(px)+length(py);
  float span=length(dFdx(rest))+length(dFdy(rest));
  vec3 slope=(a*dFdx(h)+b*dFdy(h))*sign(area)/max(1.e-12,abs(area));
  slope*=scale/max(.00001,span);
  return normalize(n-slope*inversesqrt(1.+9.1*dot(slope,slope)));
 }
 void main(){
  if(picking>.5){
   gl_FragColor=vec4(mod(pickKey,256.),floor(pickKey/256.),0.,255.)/255.;
   return;
  }
  vec3 view=normalize(cameraPosition-world);
  vec3 n=normalize(axis);
  if(dot(n,view)<0.)n=-n;
  float kind=part.x;
  vec2 q=rest.xy+rest.z*vec2(.722,-.693);
  vec2 crosscut=rest.zy+rest.x*vec2(-.719,.574);
  float cloud=field(8.62*q+1.81*crosscut);
  float fleck=field(43.8*crosscut+16.3*q+.724*cloud);
  float closeup=1.-smoothstep(.0011,.0082,length(fwidth(rest)));
  float grain=mix(.5,field(231.*q+33.*crosscut),closeup);
  float glancing=1.-max(0.,dot(view,n));
  float rim=glancing*glancing;
  vec3 albedo;
  vec3 pearl=vec3(0.);
  float sheen=.147;
  if(kind<.5){
   // Interrupted ochre markings cross the ribs. Fine growth lines,
   // darker recesses and worn, nacreous patches reveal older whorls.
   float age=st.x,flank=st.y;
   float ridges=part.y;
   float weather=field(18.*q+6.3*crosscut+.58*fleck);
   float bands=age*58.4-2.16*flank+.973*sin(12.84*flank+age*6.)+3.27*cloud;
   float blotch=.37+.221*sin(bands)+.096*cos(2.13*bands)+.214*fleck+.221*weather;
   float stain=smoothstep(.476,.814,blotch);
   float old=smoothstep(.31,2.21,age);
   float scar=smoothstep(.712,.943,weather+.134*grain);
   float lip=1.-smoothstep(.002,.021+fwidth(age),age);
   float edge=smoothstep(.941,.99,flank);
   float line=age*1351.+2.79*flank+1.61*weather+.517*fleck;
   float stria=sin(line)*(1.-smoothstep(.93,3.45,fwidth(line)));
   vec3 ivory=mix(vec3(.811,.697,.517),vec3(.94,.862,.716),cloud);
   vec3 rust=mix(vec3(.324,.166,.102),vec3(.729,.337,.168),weather);
   albedo=mix(ivory,rust,stain);
   albedo=mix(albedo,vec3(.463,.382,.269),.446*old+.211*scar);
   albedo*=.72+.224*ridges+.157*grain+.136*fleck+.061*stria;
   albedo+=vec3(.144,.123,.081)*edge;
   albedo=mix(albedo,vec3(.932,.794,.575),.837*lip);
   // A small view-dependent colour shift is restricted to exposed
   // nacre, with the strongest reflection at the fresh aperture.
   float polished=.059+.332*scar+.651*lip+.159*edge;
   float spectral=4.18*cloud+3.52*flank+8.43*glancing+.381*grain;
   vec3 colour=.5+.5*cos(spectral+vec3(0.,2.094,4.189));
   pearl=polished*(vec3(.098,.154,.221)+colour*vec3(.315,.58,.536))*(.436+.61*rim);
   float height=.00037*stria+.00071*grain+.00196*weather+.00077*fleck;
   n=relief(n,height);
   sheen+=.316*polished;
  }else if(abs(kind-3.)<.5){
   // A dark horizontal pupil beneath a wet cornea. The iris is
   // mottled radially and the tiny eye movement stays inside its rim.
   float t=time+phase;
   vec2 eye=st-vec2(.054*sin(.793*t+part.y),.027*cos(1.16*t));
   float radius=length(eye);
   float az=atan(eye.y,eye.x+.00001);
   float iris=.5+.5*cos(71.*az+.747*sin(19.*az)+2.31*grain);
   float width=clamp(fwidth(radius),.015,.18);
   vec3 amber=mix(vec3(.251,.116,.048),vec3(.858,.641,.301),.273+.487*iris+.19*fleck);
   float ring=1.-smoothstep(.733-width,.853+width,radius);
   float opening=length((eye+vec2(0.,.037*cos(6.*eye.x)))*vec2(1.67,3.46));
   float slit=1.-smoothstep(.887-1.6*width,1.+1.6*width,opening);
   albedo=mix(vec3(.061,.043,.037),amber,ring);
   albedo=mix(albedo,vec3(.014,.022,.029),slit);
   sheen=.776;
   vec2 point=eye-vec2(-.234,.356);
   pearl=vec3(.591,.711,.799)*exp(-126.*dot(point,point));
  }else{
   float marks=field(26.2*q+3.81*crosscut+.83*cloud);
   float fine=field(109.17*crosscut+43.3*q);
   float spots=smoothstep(.622,.853,fine+.18*fleck)*closeup;
   float freckles=smoothstep(.67,.847,marks+.153*grain);
   vec3 umber=vec3(.309,.131,.103),copper=vec3(.803,.374,.202);
   albedo=mix(umber,copper,.49*cloud+.351*marks+.176*grain);
   albedo*=.774+.214*fleck+.197*fine;
   albedo+=vec3(.244,.187,.123)*(spots+.685*freckles);
   vec3 pale=vec3(.927,.708,.474);
   if(kind>5.5){
    float pad=1.-smoothstep(-.894,-.279,st.x);
    float ridge=.5+.5*cos(132.*st.y+.947*sin(21.*st.y)+.589*fleck);
    albedo=mix(albedo,pale,.718*pad);
    albedo*=.784+.176*ridge+.167*spots;
    albedo+=vec3(.171,.129,.083)*smoothstep(.747,1.,st.y);
   }else if(kind>4.5){
    albedo=vec3(.124,.062,.034)*(.819+.676*grain);
   }else if(kind>3.5){
    albedo=mix(albedo,pale,.613+.267*st.y);
    albedo*=.704+.293*fleck+.173*marks;
   }else if(kind>1.5){
    float eyelid=smoothstep(.53,.78,st.y);
    albedo=mix(albedo,vec3(.177,.078,.054),.766*eyelid);
    albedo+=pale*.238*smoothstep(.41,.62,st.y)*(1.-eyelid);
   }else{
    float throat=1.-smoothstep(-.964,-.202,st.x+.177*cloud);
    albedo=mix(albedo,pale,.63*throat);
    albedo*=1.-.211*smoothstep(.006,.097,part.y);
   }
   n=relief(n,.0019*marks+.00061*fine+.00033*grain);
   sheen=.216;
  }
  // Aquarium overhead key, broad blue skylight and sand bounce.
  vec3 light=normalize(vec3(-.471,.828,.359));
  float sun=max(0.,dot(n,light));
  float sky=max(0.,n.y);
  float bounce=max(0.,-n.y);
  vec3 lit=vec3(.452,.514,.563)+sky*vec3(.126,.139,.144)
    +sun*vec3(.608,.535,.463)+bounce*vec3(.109,.096,.071);
  float reflected=max(0.,dot(reflect(-view,n),light));
  float shine=.29*pow(reflected,13.)+.69*pow(reflected,65.);
  vec3 col=albedo*lit+pearl+sheen*shine*vec3(.867,.949,1.);
  col+=rim*vec3(.061,.131,.178)*(.52+.64*sky);
  col*=part.z;
  col*=mix(vec3(1.),vec3(.566,.693,.824),clamp(night,0.,1.));
  gl_FragColor=vec4(col,1.);
 }
`

export function ammoniteShader(time,night,phaseSeconds=0){
 return new ShaderMaterial({
  uniforms:{time,night,phase:{value:phaseSeconds},picking:{value:0},pickKey:{value:0}},
  vertexShader:vertex,fragmentShader:fragment,side:DoubleSide
 })
}
