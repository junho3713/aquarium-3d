import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const {PI,sin,cos,abs,sqrt,exp,hypot,max,min}=Math
const tau=PI*2,bell=x=>exp(-x*x)
function smooth(a,b,x){
 const s=min(1,max(0,(x-a)/(b-a)))
 return s*s*(3-2*s)
}

// These two displacements also drive the contact volumes in SwimSpace.
// Apply the inverse transposed Jacobian of the wing, then of the whip.
const swim=`
 raySeed=length(modelMatrix[0].xyz);
 float span=abs(p.z)/1.79;
 float phase=1.19*t-2.7*span+.72*p.x+modelMatrix[3].x*.11;
 float lift=.758*span*span;
 float tail=max(0.,-p.x);
 float sway=1.2*t+p.x;
 float w=clamp((tail-.9)/2.7,0.,1.);
 float flex=w*w*(3.-2.*w);
 p.y+=lift*sin(phase)+.13*spine.z*tail*tail;
 p.z+=.15*spine.w*tail*tail+.24*flex*cos(sway);
 norm.z-=sign(L.z)*(.758/1.79)*span*(2.*sin(phase)-2.7*span*cos(phase))*norm.y;
 norm.x-=(.72*lift*cos(phase)-.26*spine.z*tail)*norm.y;
 norm.x+=(.30*spine.w*tail+.24*(flex*sin(sway)+6.*w*(1.-w)*cos(sway)/2.7))*norm.z;
`

// B.x identifies the anatomical surface. On the main disc B.y tracks
// the wrap onto the belly and B.z carries occlusion inside the folds.
const skin=`
 float x=L.x,z=abs(L.z);
 vec2 st=L.xz+vec2(.26,.37)*L.y;
 vec4 wash=ns(st*5.7);
 float dusk=n(st*21.3)-.5;
 float pore=n(st*356.)-.5;
 float grain=n(st*86.2)-.5;
 float mottling=.75+.35*wash.g+.17*dusk+.084*grain+.037*pore;
 vec3 slate=mix(vec3(.059,.093,.119),vec3(.147,.19,.214),wash.b)*mottling;
 vec3 shell=vec3(.88,.889,.822)*(.94+.084*wash.r+.046*grain+.022*pore);
 float wing=smoothstep(.33,1.41,z);
 float rough=.052*(wash.r-.5)+.057*dusk+.022*grain;
 float underside=0.;
 float cavity=1.;
 float resolution=length(fwidth(st));
 // A slightly warped field of elliptical spots and ocelli. Salt it with
 // the individual scale, which is constant during both turns and banks.
 vec2 mapCoord=9.86*L.xz+vec2(.57,.24)*L.y+.42*(wash.rb-.5);
 mapCoord+=vec2(-13.2,5.1)*raySeed;
 float blur=clamp(4.8*resolution,.016,.22);
 if(B.x<.5){
   underside=1.-smoothstep(-.393,-.042,B.y+rough+.131*wing);
   cavity=clamp(B.z,.07,1.16);
   float border=1.-smoothstep(.0,.71,abs(B.y));
   col=slate*(1.+.13*wing-.19*border);
   if(underside<1.){
     vec2 cell=floor(mapCoord);
     vec4 s=ns(cell);
     float size=.089+.177*s.b;
     vec2 v=fract(mapCoord)-.5+(s.gr-.5)*(.84-1.67*size);
     v.y+=(s.r-.5)*.48*v.x;
     v.x*=.88+.23*s.a;
     float r=length(v)+.019*grain+.011*pore;
     float disk=1.-smoothstep(size-blur,size+blur,r);
     float ring=smoothstep(.53,.76,s.a)*smoothstep(.13,.21,size);
     float core=size*(.28+.36*s.g);
     disk*=1.-ring*(1.-smoothstep(core-blur,core+blur,r));
     float mask=smoothstep(.17,.65,B.y+rough)*(1.-smoothstep(.54,.815,x+.96*rough));
     float shoulder=length(vec2((x-.60)*5.9,(z-.21)*9.3));
     mask*=smoothstep(.63,1.17,shoulder);
     col=mix(col,shell*vec3(.92,1.,1.065),disk*mask*(.75+.25*s.g));
     // A soft reflective edge along the jaw and the subrostral flap.
     col+=vec3(.083,.095,.103)*smoothstep(.75,1.,x)*border;
   }
   if(underside>0.){
     float edge=smoothstep(.89,1.77,z+.067*dusk);
     float stain=border*mix(.104,.81,edge)+.42*edge*edge;
     vec3 belly=mix(shell,slate,sat(stain+.05*rough));
     // Retain fine dark clefts in the coarser silhouette mesh too.
     if(x>.055&&x<.58&&z<.352){
       float i=clamp(floor((x-.135)/.085+.50),0.,4.);
       float h=(z-.173-.009*i)/(.073+.008*i);
       float delta=abs(x-(.135+.085*i+.012*h*h-.015*h)+.00088*pore);
       float slit=1.-smoothstep(.002,.007+.24*resolution,delta);
       cavity=min(cavity,1.-.81*slit*(1.-smoothstep(.52,1.,abs(h))));
     }
     if(x>.578&&x<.91&&z<.224){
       float mouth=x-(.687-.012*cos(z*33.)-.035*pow(z/.15,2.));
       float opening=(1.-smoothstep(.002,.012+.22*resolution,abs(mouth)))*(1.-smoothstep(.09,.155,z));
       float nostril=length(vec2((x-.777+.48*(z-.115))/.014,(z-.115)/.033));
       float curtain=x-.712-.25*z;
       cavity=min(cavity,1.-.90*opening-.74*(1.-smoothstep(.17,1.1,nostril)));
       belly*=1.-.163*exp(-abs(curtain)*121.)*(1.-smoothstep(.067,.117,z));
       belly+=vec3(.054,.018,.006)*exp(-abs(mouth)*34.);
     }
     col=mix(col,belly,underside);
   }
 }else if(B.x<1.5){
   // A horizontal pupil set in a low almond-shaped orbital ridge.
   vec2 xy=B.yz;
   float eye=length(xy);
   float pupil=length(xy*vec2(1.19,2.48));
   float striae=n(normalize(xy+vec2(.00001))*18.+vec2(1.,6.));
   float iris=smoothstep(.81,1.05,pupil)*(1.-smoothstep(.84,.993,eye));
   col=mix(vec3(.004,.009,.015),vec3(.209,.172,.107)*(.65+.45*striae),iris);
   col=mix(col,slate*(.87+.16*xy.y),smoothstep(.982,1.15,eye));
   cavity=1.-.56*exp(-133.*(eye-1.05)*(eye-1.05));
   col+=vec3(.073,.076,.065)*exp(-44.*(eye-1.33)*(eye-1.33));
   if(eye<1.04){
     vec3 reflection=reflect(rd,norm);
     float catchlight=pow(sat(dot(reflection,sun)),84.);
     float dome=smoothstep(.18,.84,reflection.y);
     col=mist(col+vec3(.31,.53,.71)*(.24*dome+.86*catchlight),rd,d);
   }
 }else{
   // Short pelvic lobes and the whip have a pale lower edge. The one
   // small dorsal sail remains dark on both faces.
   underside=(1.-smoothstep(-.72,-.09,B.z+rough))*(1.-smoothstep(.09,.42,B.y));
   if(B.x<2.5)underside=1.-smoothstep(-.58,-.08,B.z);
   col=mix(.91*slate,.86*shell,underside);
   if(B.x>4.5)col=mix(slate,shell,.44*B.y);
 }
`

// The disc is a single sealed loft, including cheek, beak and rolled
// lips. A denser grid underneath follows the slits rather than cutting
// through the gill folds at arbitrary places.
export function eagleRay({T,grid,paint,material,animal}){
 const V=(...a)=>new T.Vector3(...a),parts=[]
 const plan=new T.CatmullRomCurve3([
  [0,1.04,-.856],[.04,1.032,-.846],[.08,1.01,-.811],[.12,.957,-.76],
  [.155,.897,-.713],[.189,.85,-.68],[.218,.801,-.647],[.241,.744,-.618],
  [.265,.665,-.592],[.302,.616,-.57],[.362,.594,-.548],[.474,.538,-.508],
  [.654,.446,-.449],[.89,.296,-.393],[1.12,.115,-.363],[1.36,-.076,-.369],
  [1.6,-.259,-.403],[1.742,-.411,-.46],[1.79,-.48,-.48]
 ].map(a=>V(...a)),false,'catmullrom',.38)
 const nx=180,ny=180,topRows=72
 const sections=Array.from({length:nx+1},(_,i)=>{
  const {x:z,y:front,z:back}=plan.getPoint(abs(2*i/nx-1))
  const mirror=Math.sign(i-nx/2)
  return {z,front,back,mirror}
 })
 // Carry the back into the forehead without a second peak over the
 // eyes. Curve the last few centimetres of the bill upward. The orbit
 // and its buried edge must follow the same curve as the cheek.
 const brow=x=>-.078*bell((x-.72)/.14)-.013*bell((x-.562)/.122)+.012*smooth(.969,1.04,x)
 const tint=[]
 function disc(u,b){
  const {z,mirror,front,back}=sections[Math.round(nx*u)]
  const j=Math.round(ny*b)-topRows,f=z/1.79
  let c=(1-cos(PI*j/topRows))*.5
  const lip=.687-.012*cos(z*33)-.035*(min(z,.16)/.15)**2
  if(j>0){
   // Allocate ten rows to each opening. Narrow spacing at the lip
   // separates the rolled outer edge from the shaded recess below.
   let flat
   if(j<=24)flat=-.856+.948*(1-cos(PI*j/48))
   else if(j<=74){
    const i=min(4,Math.floor((j-24)/10))
    const h=(j-29-10*i)/5
    flat=.135+.085*i+.0425*h*(.68+.32*h*h)
   }else if(j<=80)flat=.5175+.11*(j-74)/6
   else if(j<=92)flat=.6275+.119*(j-80)/12
   else if(j<=99)flat=.7465+.072*(j-92)/7
   else flat=.8185+.2215*sin(PI*(j-99)/18)
   const shape=1-smooth(.256,.358,z)
   const shoulder=.80-.28*smooth(.15,.263,z)
   let x=flat
   if(flat<.095)x=back+(.095-back)*(flat+.856)/.951
   else if(flat>shoulder)x=shoulder+(front-shoulder)*(flat-shoulder)/(1.04-shoulder)
   if(flat>.077&&flat<.581){
    const i=min(4,max(0,(flat-.135)/.085))
    const h=max(-1,min(1,(z-.173-.009*i)/(.073+.008*i)))
    x+=(.012*h*h-.015*h)*smooth(.077,.135,flat)*(1-smooth(.475,.581,flat))
   }
   if(flat>.54&&flat<.91)x+=(lip-.687)*smooth(.54,.634,flat)*(1-smooth(.74,.91,flat))*(1-smooth(.145,.178,z))
   c=(flat+.856)/1.896
   if(shape>0)c+=(min(1,max(0,(x-back)/(front-back)))-c)*shape
  }
  c=min(1,max(0,c))
  const x=back+(front-back)*c
  const wrap=sqrt(4*c*(1-c))*(j>0?-1:1)
  const crown=smooth(.51,.744,x)*(1-.84*smooth(.77,1.01,x))
  const mid=(.064*c-.032)*(1-f)+.066*f*f+.092*crown+.025*smooth(.976,1.04,x)
  const thickness=(.091*(1-f)+.129*bell(z/.354)+.055*bell((x-.628)/.236)*bell(z/.236))
   *(1-.80*smooth(.783,.985,x))*(.74+.32*c)
  let y=mid+thickness*wrap,shade=1
  if(wrap>0&&z<.4){
   // The inhalant openings are scooped into the skull immediately
   // behind the orbits, slightly higher than the pupils.
   const r=hypot((x-.593)/.058,(z-.214+.24*(x-.593))/.032)
   const rim=bell((r-1.08)/.29)
   const hollow=1-smooth(.46,1,r)
   y+=.011*rim-.029*hollow+.008*bell((x-.732)/.099)*bell((z-.196)/.039)
   shade+=.125*rim-.904*hollow-.115*bell(r/1.45)
  }else if(wrap<0&&z<.37&&x>.065){
   for(let i=0;i<5;i++){
    const h=(z-.173-.009*i)/(.073+.008*i)
    const w=max(0,1-h*h)
    if(!w)continue
    const q=x-(.135+.085*i+.012*h*h-.015*h)
    const slit=bell(q/.0085),fold=bell((q+.013)/.008)
    y+=(.017*slit-.005*fold)*w
    shade+=(-.82*slit+.094*fold-.125*bell(q/.022))*sqrt(w)
   }
   const mouth=x-lip,w=1-smooth(.081,.155,z)
   const pit=bell(mouth/.013)*w
   const roll=bell((mouth+.024)/.016)*w
   const naris=bell((x-.777+.48*(z-.115))/.018)*bell((z-.115)/.037)
   const fold=bell((x-.712-.25*z)/.017)*(1-smooth(.066,.117,z))
   y+=.028*pit-.012*roll+.013*naris-.008*fold
   shade+=-.87*pit-.69*naris+.094*roll-.17*fold
  }
  // Ease out at the pale underside so the slit recesses retain their
  // depth. At the narrow tip move both surfaces by the same amount.
  y+=brow(x)*smooth(.16,.52,x)*(1-smooth(.27,.46,z))*
    (1-.86*smooth(0,.49,-wrap)*(1-smooth(.79,.946,x)))
  tint.push([0,wrap,shade])
  return V(x,y,z*mirror)
 }
 const body=grid(nx,ny,disc)
 parts.push(paint(body,(x,y,z,i)=>tint[i]))
 // Across this grid the dorsal rows run from the beak toward the tail,
 // so the default cross product points inward.
 const normal=body.attributes.normal.array
 for(let i=0;i<normal.length;i++)normal[i]=-normal[i]
 function seam(g,n,m){
  const normal=g.attributes.normal
  for(let i=0;i<=n;i++){
   const j=i+(n+1)*m
   const v=V().fromBufferAttribute(normal,i).add(V().fromBufferAttribute(normal,j)).normalize()
   normal.setXYZ(i,...v)
   normal.setXYZ(j,...v)
  }
 }
 // The whole leading edge has one normal, including the bridge of
 // the nose. Each wing tapers into a single rounded, closed point.
 seam(body,nx,ny)
 for(const sign of [-1,1])for(let j=0;j<=ny;j++){
  body.attributes.normal.setXYZ(j*(nx+1)+(sign>0?nx:0),-.413,0,sign*sqrt(1-.413**2))
 }

 function fin(n,m,id,point,under=(u,a)=>sin(a)){
  const geo=grid(n,m,(u,v)=>point(u,tau*v))
  seam(geo,n,m)
  parts.push(paint(geo,(x,y,z,i)=>{
   const u=(i%(n+1))/n,a=tau*Math.floor(i/(n+1))/m
   return [id,u,under(u,a)]
  }))
 }
 for(const sign of [-1,1]){
  // The sculpted lid and cornea are a continuous cap. Its outer edge
  // sinks into the cheek, rather than showing a sphere through the skin.
  const n=24,m=36
  const eye=grid(n,m,(u,v)=>{
   const a=tau*v,r=2.24*u
   const x=.033*r*cos(a),y=.025*r*sin(a)+.113*x
   const bulge=.012*sqrt(max(0,1-(r/1.078)**2))+.006*bell((r-1.29)/.22)
   const z=.249-.41*x-.34*y-2.7*y*y-1.42*x*x+bulge-.075*smooth(1.18,2.24,r)
   return V(.732+x,.147+y+.64*brow(.732+x),sign*z)
  })
  seam(eye,n,m)
  const axis=V(.41,.34,sign).normalize().multiplyScalar(sign)
  for(let j=0;j<=m;j++)eye.attributes.normal.setXYZ(j*(n+1),...axis)
  parts.push(paint(eye,(x,y,z)=>[1,(x-.732)/.033,(y-.147-.113*(x-.732))/.025]))
  // Sweep the two pelvic lobes aft from underneath the disc.
  fin(28,16,2,(u,a)=>{
   const chord=(.141+.041*sin(PI*u))*sqrt(1-u**4)
   return V(-.581-.292*u+chord*cos(a),-.045-.032*sin(PI*u)+.212*chord*sin(a),
    sign*(.109+.159*u-.076*u*u))
  })
 }
 // A single backswept dorsal between the two pelvic fins.
 fin(24,16,3,(u,a)=>{
  const front=-.566-.215*u-.099*u*u
  const rear=-.934+.101*sin(PI*u)+.054*u
  const x=rear+(front-rear)*(.5+.5*cos(a))
  return V(x,-.018+.188*u,(front-rear)*.093*sin(a)*(1+.33*cos(a)))
 },()=>0)
 // Taper from a muscular peduncle to a very fine whip without a
 // terminal fin. Two short, overlapping spines lie flat at its base.
 const axis=u=>V(-.648-2.842*u,-.046+.063*sin(5.6*u)+.063*u,.15*u*sin(5.77*u))
 const thickness=u=>(.0056+.061*(1-u)**14+.01*(1-u))*sqrt(1-u**90)
 fin(96,16,4,(u,a)=>{
  const r=thickness(u),v=axis(u)
  v.y+=r*cos(a)
  v.z+=r*sin(a)
  return v
 },(u,a)=>cos(a))
 for(const sign of [-1,1]){
  fin(14,8,5,(u,a)=>{
   const s=.082+.009*sign+(.101+.013*sign)*u
   const base=axis(s),r=.009*(1-u*u)
   base.y+=thickness(s)*(.43+.31*smooth(0,.29,u))+.014*u+.002*sign+r*.65*cos(a)
   base.z+=sign*(.007+.004*u)+r*sin(a)
   return base
  },()=>0)
 }
 const geometry=mergeGeometries(parts)
 // A collapsed tip has coincident vertices on the final ring. Carry
 // the last sound section normal across those zero-area triangles.
 const N=geometry.attributes.normal
 for(let i=1;i<N.count;i++)if(N.getX(i)===0&&N.getY(i)===0&&N.getZ(i)===0){
  N.setXYZ(i,N.getX(i-1),N.getY(i-1),N.getZ(i-1))
 }
 geometry.computeBoundingBox()
 const shade=material(skin+`
 if(B.x<.5||B.x>1.5||length(B.yz)>=1.04){
   // Keep the spotted surface legible in strong light and give the
   // underside a softer return from the pale sand below the tunnel.
   vec3 albedo=col;
   col*=1.+.39*underside;
   top*=.59;
   facing*=.76;
 `+animal+`
   float closeUp=1.-smoothstep(2.35,9.,d);
   float weight=closeUp*(.34-.15*underside);
   col=mix(col,albedo*(vec3(.55,.75,.82)+.31*facing),weight);
   col*=1.+(cavity-1.)*closeUp;
 }
 `,swim,{},{spine:{value:new T.Vector4()}},'varying float raySeed;','uniform vec4 spine; varying float raySeed;')
 return [geometry,shade]
}
