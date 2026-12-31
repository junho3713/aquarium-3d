import {anatomy,section} from './anatomy.js'
import {shapes} from './marine-forms.js'

const {cos,sin,PI,abs,pow,max,min,exp}=Math
export const esca=[.527,.552,.007]
const sectors=72
const noise=i=>.5+.5*sin(i*91.344+3.27*sin(i*1.0714))
const smooth=(a,b,x)=>{
 const u=max(0,min(1,(x-a)/(b-a)))
 return u*u*(3-2*u)
}

// Hinge, premaxilla and dentary x coordinates, then crown, cheek,
// belly and breadth. The expanded lower jaw leads into a slack belly.
const skull=[
 [.068,.379,.527, .209,-.138,-.114,.306],
 [.037,.356,.511, .247,-.158,-.159,.326],
 [.021,.344,.474, .296,-.172,-.197,.336],
 [.007,.31,.412,.333,-.163,-.255,.354],
 [-.026,.261,.327,.365,-.146,-.351,.358],
 [-.081,.157,.192,.376,-.103,-.407,.351],
 [-.134,.021,.028,.364,-.062,-.423,.327],
 [-.199,-.112,-.146,.335,-.026,-.386,.292],
 [-.302,-.245,-.302,.265,.029,-.271,.199],
 [-.423,-.38,-.396,.18,.043,-.116,.111],
 [-.535,-.506,-.522,.126,.061,-.021,.051],
 [-.619,-.61,-.617,.102,.062,.023,.029],
 [-.651,-.648,-.651,.076,.06,.046,.012],
 [-.671,-.67,-.67,.06,.06,.06,.001]
]
export function angler(k){
 const {V,grid,add}=k,{surface,sweep}=anatomy(k),{oval}=shapes(k)
 const skin=[.179,.134,.126],rim=[.085,.049,.047],ray=[.328,.245,.189]
 const eyeS=2.96,eyeA=.652
 function flank(s,a){
  const [side,brow,jaw,top,y,low,wide]=section(skull,s/13)
  const c=cos(a),v=sin(a),h=abs(c),up=c>0
  // Bone is prominent around the eye and at the root of the jaw.
  // Drooping, tapering folds carry on behind the operculum.
  const orbit=((s-eyeS)/1.26)**2+((c-cos(eyeA))/.099)**2
  const fossa=-.073*exp(-orbit*1.55)+.024*exp(-((orbit-1.38)**2)*1.8)
  const ridge=s+.32*sin(5*a+.24*s)+.21*cos(11*a+s*.19)
  const wrinkle=(.017*sin(4.13*ridge)+.008*sin(8.63*ridge+.49))*v*v
  const crease=.015*sin(27*c+1.78*s+.94*cos(13*a))*exp(-((s-4.2)**2)*.092)
  const slack=.008*sin(3.5*s+2*c)*sin(6*a+.38*s)+.004*cos(a*21+.81*s)
  const d=1+(slack+wrinkle+crease+fossa)*min(1,s)*min(1,(13-s)*.5)
  const flare=exp(-s*.69)*v*v
  const lip=.009*cos(a*11+.51)*exp(-s*.62)
  const line=up?pow(h,1.57):pow(h,1.44)
  const tip=up?top-y:low-y
  // A shallow notch behind the upturned symphysis and a slight
  // asymmetry at the corner keep the lower lip off the upper jaw.
  const chin=up?0:.033*(1-line)*h*2.4*exp(-.65*s)
  return V(side+((up?brow:jaw)-side)*line+lip,
   y+tip*(up?h:pow(h,.88))*d+flare*(.013*cos(5*a)+lip)-chin,
   v*wide*d*(1-.139*c)+.018*flare*v)
 }

 // The second UV coordinate holds the jaw rotation weight. Matching
 // rings are coincident (also during a breath) at skin, gum and palate.
 const joint=c=>1-smooth(-.15,.22,c)
 function ringSurface(n,point,tint,tag){
  const g=surface(n,sectors,point,tint,tag),uv=g.attributes.uv
  for(let j=0;j<=sectors;j++){
   const w=joint(cos(j/sectors*2*PI))
   for(let i=0;i<=n;i++)uv.setY(j*(n+1)+i,w)
  }
 }
 ringSurface(54,(u,a)=>flank(13*u,a),(x,y,z)=>{
  const m=.89+.17*sin(12*x+8*y)*cos(13*z-11*y)+.094*sin(53*z-9*x)
  return skin.map((c,i)=>m*c+(i===2?.031:.046)*max(0,-y*2))
 },0)

 // The folded lip rolls back over a second, narrower gingival ledge.
 // Each tooth grows out of this ledge rather than out of the cheek.
 const pit=V(-.129,-.032,.002)
 function gum(a,u){
  const c=cos(a),v=sin(a),p=flank(0,a)
  const roll=sin(PI*u),ridge=.5+.5*cos(63*a+2*sin(a*9))
  const w=roll*(.023+.004*cos(17*a)+.004*ridge)
  p.lerp(pit,.128*u*u)
  p.x+=w*(1-.61*v*v)+.009*sin(2*PI*u)
  p.y+=w*c*(.56-.17*c)
  p.z+=w*v*.45
  return p
 }
 ringSurface(9,(u,a)=>gum(a,u),(_x,_y,_z,i)=>[(i%10)/9,0,0],1)
 // Longitudinal folds slip into a dark gullet. Broad, low cushions
 // behind the teeth leave a clear channel along the midline.
 function throat(u,a){
  const c=cos(a),v=sin(a),p=gum(a,1)
  const fold=(.006*cos(28*a+5*u)+.004*sin(17*a-2*u))*sin(PI*u)
  const cushion=.023*sin(u*PI*2.6)*exp(-((u-.24)**2)*11)
  const x=p.x+(pit.x-p.x)*u
  p.lerp(pit,u*u*(1.38-.38*u))
  p.y+=c*(fold-cushion)
  p.z+=v*(fold-.7*cushion)
  p.x=x-.051*sin(u*PI)
  return p
 }
 ringSurface(16,throat,(_x,_y,_z,i)=>[(i%17)/16,0,0],2)
 for(const side of [-1,1])for(let j=0;j<4;j++){
  const rows=[]
  for(let i=0;i<=8;i++){
   const u=i/8,a=side*(.19+.26*j+.103*sin(2.55*u))
   rows.push([...throat(.068+.696*u,a),.001+.0095*sin(PI*u)])
  }
  const g=sweep(rows,(_x,_y,_z,i)=>[.068+.696*(i%9)/8,0,0],2,6,1)
  for(let i=0;i<g.attributes.uv.count;i++)g.attributes.uv.setY(i,0)
 }
 // Irregular, inward-hooked needles. The long fangs alternate with
 // broken lengths, and a second staggered row lies inside the first.
 for(const lower of [false,true])for(const inner of [false,true]){
  const count=inner?(lower?12:14):(lower?25:27)
  for(let i=0;i<count;i++){
   const seed=i+(lower?92:0)+(inner?147:0)
   const theta=((i+.24+.52*noise(seed))/count-.5)*(inner?2.42:2.96)
   const a=theta+(lower?PI:0),c=cos(theta),w=joint(cos(a))
   const p=inner?throat(.034+.021*noise(seed+46),a):gum(a,.605+.117*noise(seed+6))
   const large=i%5===1||i%7===4
   const size=pow(c,.84)
   const l=(.068+.064*noise(seed+3)+(large?.061:0))*size*(inner?.61:1)*(lower?.96:1)
   const width=(.0053+.0039*noise(seed+88)+(large?.0022:0))*(.51+.49*size)*(inner?.69:1)
   const drift=-p.z*(.57+.28*noise(seed+17))+.066*sin(seed*77)
   const bend=(lower?-.38:.383)+.137*sin(seed*41)
   function row(q,r){
    return [p.x+l*q*(bend-.62*q),p.y+(lower?1:-1)*l*q,
     p.z+l*q*(drift-.24*p.z*q),width*r,width*r*.74]
   }
   const g=sweep([row(-.037,.58),row(.07,1),row(.46,.63),row(1,.018)],
    (_x,_y,_z,j)=>[(j%7)/6,noise(seed+51),inner?1:0],lower?5:3,6,2)
   for(let j=0;j<g.attributes.uv.count;j++)g.attributes.uv.setY(j,w)
  }
 }
 for(const side of [-1,1]){
  // Set an optical axis oblique to both the nose and the cheek. The
  // annular eyelid surrounds the cornea without covering the pupil.
  const centre=flank(eyeS,eyeA*side)
  const out=V(.58,.491,.713*side).normalize()
  const right=V(1,-.326,0)
  right.addScaledVector(out,-out.dot(right)).normalize()
  const up=V().crossVectors(out,right).multiplyScalar(side)
  function eye(a,r,z){
   return centre.clone().addScaledVector(right,r*cos(a))
    .addScaledVector(up,.914*r*sin(a)).addScaledVector(out,z)
  }
  const radius=.0278
  surface(9,28,(u,a)=>{
   const b=1.51*u
   return eye(a,radius*sin(b),.006+.02*cos(b))
  },(x,y,z)=>{
   const p=V(x,y,z).sub(centre)
   return [p.dot(right)/radius,p.dot(up)/(.914*radius),side]
  },4)
  const lids=[[.986,.00722],[1.069,.009],[1.21,.014],[1.39,.012],
   [1.58,.002],[1.706,-.013]]
  surface(7,28,(u,a)=>{
   const [r,h]=section(lids,u)
   const brow=(.006*sin(a)+.002*sin(5*a+.7))*sin(PI*u)
   return eye(a,radius*r,h+brow)
  },(_x,_y,_z,i)=>[(i%8)/7,0,0],10)
  // A paired, low tubular nare on each side of the snout.
  for(const [s,a] of [[1.69,.365],[1.28,.456]]){
   const p=flank(s,a*side)
   const nare=surface(5,9,(u,b)=>{
    const [h,r]=section([[0,.012],[.008,.009],[.016,.008],[.017,.005],[.004,.003]],u)
    return p.clone().addScaledVector(right,r*cos(b)).addScaledVector(up,r*sin(b)).addScaledVector(out,h)
   },(_x,_y,_z,i)=>i%6>=4?[.029,.012,.015]:rim,0)
   for(let i=0;i<nare.attributes.uv.count;i++)nare.attributes.uv.setY(i,0)
  }
  // A narrow gill opening carried in a raised fold, behind the fin.
  for(let j=0;j<3;j++){
   const rows=[]
   for(let i=0;i<=12;i++){
    const q=i/12,a=(1.47+.51*q)*side
    const p=flank(7.06+j*.157+.274*sin(PI*q),a)
    rows.push([p.x,p.y,p.z+side*.002,.0005+(.007-j*.001)*sin(q*PI)])
   }
   sweep(rows,j===1?[.022,.013,.015]:skin,0,6,1)
  }
  // Sparse, irregular sensory papillae follow the line of the jaw.
  for(let j=0;j<18;j++){
   const q=noise(27+j),v=noise(j+3),a=side*(.98+q*1.53)
   const p=flank(1.11+v*5.58,a),r=.0024+.006*noise(61+j)
   const h=.021*noise(j+98)
   const g=sweep([[...p,r],[p.x-.003,p.y+h*cos(a),p.z+h*sin(a),.59*r],
    [p.x-.014*v,p.y+h*cos(a)-.005,p.z+h*sin(a)*1.43,.0008]],skin,0,5,1)
   for(let i=0;i<g.attributes.uv.count;i++)g.attributes.uv.setY(i,joint(cos(a)))
  }
 }
 // Soft webbing and individual tapered rays share curved spans.
 function fin(count,span,tag){
  const along=(u,v)=>{
   const [base,tip]=span(u)
   const p=base.lerp(tip,v)
   p.y+=.014*sin(PI*v)*cos(PI*u)
   p.z+=.012*sin(PI*v)*sin(PI*u)
   return p
  }
  add(grid(count*4,7,(u,v)=>along(u,v*(.979-.07*sin(count*PI*u)**2))),(_x,_y,_z,i)=>[(i%(count*4+1))/4,Math.floor(i/(count*4+1))/7,0],tag)
  for(let j=0;j<=count;j++){
   const row=[0,.35,.71,1].map(q=>[...along(j/count,q),.0046*(1-.89*q)])
   sweep(row,(_x,_y,_z,i)=>[j,(i%7)/6,1],tag,5,2)
  }
 }
 for(const d of [-1,1]){
  fin(9,u=>[V(-.149-.032*u,-.047-.093*u,d*(.279-.026*u)),
   V(-.449+.164*u-.04*sin(PI*u)+.009*cos(23*u),-.112-.207*u,d*(.321+.064*sin(2.73*u)))],7)
 }
 fin(9,u=>[V(-.611,.102-.072*u,0),V(-.807-.076*sin(u*PI)+.016*sin(14*u)+.006*cos(35*u),.181-.273*u+.013*sin(6*u),0)],6)
 fin(10,u=>[V(-.32-.276*u,.218-.156*u,0),V(-.38-.31*u,.258-.103*u+.084*sin(PI*u),0)],6)
 fin(6,u=>[V(-.432-.162*u,-.081+.136*u,0),V(-.477-.188*u,-.136+.106*u-.022*sin(PI*u),0)],6)
 // The illicium rises out of a broad basal fold and narrows towards
 // the curved tip. The pigmented hood shades the top of the esca.
 sweep([[.154,.33,0,.032],[.193,.393,0,.015],[.245,.508,0,.009],
  [.336,.629,.008,.0058],[.447,.65,.013,.0053],[.511,.614,.011,.006],
  [.525,.573,.007,.011],[...esca,.016]],ray,8,10,5)
 oval(.526,.568,.007,.025,.021,.02,[.157,.196,.168],8,-.17,16)
 const bulb=[[.024,.009],[.016,.021],[.007,.026],[-.006,.025],
  [-.019,.019],[-.026,.009],[-.029,.0001]]
 surface(11,18,(u,a)=>{
  const [h,r]=section(bulb,u),w=r*(1+.092*sin(6*a+4*u)+.052*sin(9*a))
  return V(esca[0]+w*cos(a)+.006*sin(4*u),esca[1]+h,esca[2]+.78*w*sin(a))
 },(_x,_y,_z,i)=>[(i%12)/11,0,0],9)
 for(let j=0;j<5;j++){
  const a=j*2*PI/5,w=.017+.018*noise(j+12),h=.027+.033*noise(j+37)
  sweep([[...esca,.005],[esca[0]+.011*cos(a),.535,.007+.012*sin(a),.003],
   [esca[0]+w*cos(a),.552-.74*h,.007+.015*sin(a),.0019],
   [esca[0]+.92*w*cos(a),.552-h,.007+.026*sin(a),.0002]],
   (_x,_y,_z,i)=>[(i%7)/6,1,0],9,5,2)
 }
}

export const anglerMotion=`
 // The mandible rotates around the jaw joint. The same weight is
 // carried from the skin to the gingiva and the roots of the teeth.
 float pump=.71*sin(.87*t)+.29*sin(1.69*t+.6);
 float breath=.49+.5*pump;
 if(U.x<=3.||U.x==5.){
  vec2 pivot=vec2(.068,-.138);
  float jaw=.125*breath*U.y*smoothstep(-.042,.169,p.x);
  mat2 swing=mat2(cos(jaw),sin(jaw),-sin(jaw),cos(jaw));
  p.xy=pivot+swing*(p.xy-pivot);
  norm.xy=swing*norm.xy;
 }
 float exhale=.66*sin(.87*t-.933)+.34*sin(1.69*t-.52);
 vec2 gill=(p.xy+vec2(.19,.099))/vec2(.125,.127);
 float operculum=exp(-dot(gill,gill))*smoothstep(.16,.28,abs(p.z));
 p.z+=.011*exhale*operculum*sign(p.z);
 p.y+=.009*pump*smoothstep(.187,.37,-p.y);
 float stroke=2.14*t+6.*p.x+.22*sin(.7*t);
 float flex=smoothstep(.19,.93,-p.x);
 p.z+=.119*flex*sin(stroke);
 norm.x-=.36*flex*cos(stroke)*norm.z;
 if(U.x==7.){
  float span=B.y*B.y;
  float phase=2.27*t+4.6*p.x+.37*sign(p.z)-.53*B.y;
  p.y+=.041*span*sin(phase);
  p.z+=.044*span*sign(p.z)*cos(phase);
  norm.y+=.21*B.y*norm.z*cos(phase);
 }else if(U.x==6.){
  p.z+=.013*B.y*B.y*sin(stroke-.84*B.y+.65*B.x);
 }
 // Match the particle corona in deep-sea.js. The stem bends from
 // its fixed insertion, while the bulb and soft rays ride its end.
 vec3 drift=bulb.xyz;
 if(U.x==8.||U.x==9.){
  float arc=smoothstep(.184,.501,p.x);
  p+=arc*drift;
  if(U.x==9.&&B.y>.5){
   p.xz+=B.x*B.x*vec2(.006*sin(2.6*t),.007*cos(2.2*t));
  }
 }
 // Calculate the esca light in the moving animal's local frame.
 // U.y is free after the jaw rotation, so no extra varying is needed.
 vec3 delta=vec3(.527,.552,.007)+drift-p;
 vec3 eyeDir=normalize((cameraPosition-(modelMatrix*vec4(p,1.)).xyz)*mat3(modelMatrix));
 vec3 localN=normalize(norm);
 if(dot(eyeDir,localN)<0.)localN=-localN;
 vec3 lightDir=normalize(delta+vec3(.00001));
 float lambert=max(0.,dot(lightDir,localN));
 float glimmer=max(0.,dot(reflect(-eyeDir,localN),lightDir));
 float wet=U.x==4.?1.26:.31;
 U.y=(.013+.161*lambert+wet*pow(glimmer,36.))/(1.+10.*dot(delta,delta));
`

export const anglerSkin=`
 float part=floor(U.x+.5);
 vec2 p=vec2(L.x-.283*L.z,L.y+.462*L.z);
 vec2 q=p*vec2(.97,-1.12)+vec2(.55,.59);
 vec3 hide=habitatTex(vec2(0.),q);
 vec3 grain=habitatTex(vec2(0.),vec2(-.28,.49)+mat2(2.12,1.1,-1.1,2.12)*p);
 float ridge=valueOf(hide);
 float detail=valueOf(grain);
 float pits=n(p*236.);
 float speck=n(p*99.+.117);
 float chin=smoothstep(.035,.34,-L.y);
 float line=sin(93.*L.x+72.*L.y+ridge*8.+speck*1.74);
 float wrinkle=(1.-smoothstep(.08,.37,abs(line)))*chin;
 float scar=smoothstep(.692,.961,pits)*smoothstep(.57,.79,speck);
 vec3 key=normalize(vec3(-.63,.86,.26));
 vec3 search=normalize(vec3(.68,.52,.77));
 vec3 Nw=microNormal(P,norm,(.0063*ridge+.0022*detail+.00048*pits-.00057*wrinkle)
  *(part<1.5||part==10.?1.:.11));
 float side=sat(dot(Nw,key));
 float fill=sat(dot(Nw,search));
 float edge=pow(sat(1.+dot(rd,Nw)),2.8);
 vec3 refl=reflect(rd,Nw);
 float shine=sat(dot(refl,key));
 float catchLight=sat(dot(refl,search));
 float pulse=bulb.w;
 vec3 tint=vec3(.21,.871,1.)*pulse*U.y;
 float gloss=.081*pow(shine,11.)+.221*pow(shine,61.)+.102*pow(catchLight,38.);
 vec3 albedo=(hide*.66+grain*.34)*vec3(.82,.91,1.01);
 albedo*=.63+1.08*ridge+.37*detail+.127*speck-.194*wrinkle;
 albedo+=vec3(.073,.047,.027)*(scar+.32*chin);
 float socket=1.-smoothstep(.021,.076,length(vec3(L.xy,abs(L.z))-vec3(.225,.208,.186)));
 vec3 light=vec3(.241,.263,.314)+vec3(.648,.936,1.137)*side+vec3(.612,.494,.416)*fill;
 if(part==0.){
  // Bruised brown-black skin, pale flecks and a cooler sheen under
  // grazing light. The lateral folds remain visible in the shadow.
  float cavity=smoothstep(.032,.162,B.x);
  albedo=mix(albedo,B,.227)*(.43+.57*cavity)*(1.-.59*socket);
  col=albedo*light+tint;
  col+=vec3(.157,.386,.497)*edge*(.117+.614*side);
  col+=vec3(.61,.817,.828)*gloss*(.19+1.68*detail+.174*speck)*cavity;
 }else if(part==10.){
  float ridgeLine=sin(3.141593*B.x);
  col=albedo*light*(.32+.467*ridgeLine)+.51*tint;
  col+=vec3(.068,.048,.046)*(.76+detail)*ridgeLine*fill;
  col+=vec3(.67,.782,.813)*gloss*.415;
 }else if(part==1.){
  float border=smoothstep(.224,.917,B.x);
  float roll=sin(3.141593*B.x);
  col=mix(albedo,vec3(.231,.113,.092)*(.47+1.91*detail),.24+.649*border)*light;
  col=col*(.58+.5*roll)+vec3(.071,.029,.018)*roll;
  col+=vec3(.853,.898,.911)*gloss*.83+tint*.69;
 }else if(part==2.){
  float depth=1.-smoothstep(.04,.82,B.x);
  float wet=.26+.53*ridge+.34*detail+.31*fill;
  col=vec3(.026,.009,.016)+vec3(.176,.056,.049)*wet*depth*depth;
  col+=depth*(.16*tint+vec3(.621,.496,.395)*gloss*.44);
 }else if(part==3.||part==5.){
  // Translucent enamel over a darker, vascular root. Second-row
  // needles are in the shadow of the front teeth.
  float enamel=smoothstep(.058,.327,B.x);
  vec3 root=vec3(.318,.166,.116)*(.44+.42*detail);
  vec3 bone=mix(vec3(.723,.676,.529),vec3(.683,.819,.781),B.x);
  float translucency=.85+.107*B.y-.224*smoothstep(.67,1.,B.x);
  col=mix(root,bone,enamel)*(.341+.328*fill+.262*side+.121*edge+.086*B.y);
  col=(col*translucency+tint*.86+vec3(.793,.873,.918)*gloss)*(.996-.39*B.z);
 }else if(part==4.){
  // Dark, wide pupil under a moist convex cornea. Only a slender
  // amber limbus is visible between it and the wall of the orbit.
  float r=length(B.xy);
  float fibres=.5+.5*cos(47.*atan(B.y,B.x+.0001)+pits*2.);
  float ring=smoothstep(.687,.778,r+.034*fibres)*(1.-smoothstep(.805,.964,r));
  float shade=1.-.61*smoothstep(.12,.79,B.y);
  col=vec3(.005,.009,.011)+vec3(.242,.169,.087)*ring*(.28+.413*fibres+.31*fill)*shade;
  col+=vec3(.037,.072,.096)*smoothstep(.132,.887,refl.y);
  col+=vec3(.696,.867,.932)*(.132*pow(shine,12.)+.59*pow(shine,76.)+.057*edge);
  col+=tint;
 }else if(part==6.||part==7.){
  float tendon=.5+.5*cos(6.283185*B.x);
  float filament=.5+.5*cos(31.41593*B.x+.53*speck);
  vec3 web=mix(vec3(.043,.065,.079),vec3(.187,.119,.091),1.-B.y);
  vec3 ray=mix(vec3(.219,.167,.116),vec3(.431,.353,.242),B.y);
  col=mix(web,ray,.149*tendon+.069*filament+.61*B.z)*(.24+.537*fill+.26*side+.68*detail);
  col+=vec3(.034,.077,.094)*(edge+.7*B.y*side)+tint*.48;
 }else if(part==8.){
  col=B*light*(.368+.73*detail)+.747*tint+vec3(.472,.651,.763)*gloss;
 }else if(part==9.){
  float core=(1.-B.y)*sin(3.141593*B.x)*sat(-dot(norm,rd));
  float veil=.7+.23*detail+.21*speck;
  vec3 pearl=mix(vec3(.086,.427,.511),vec3(.708,1.071,1.145),core*veil);
  col=pearl*(.834+.47*detail+.158*pits)*pulse;
  col*=1.-.461*B.y*B.x;
 }
 col=mix(col,vec3(.003,.082,.123),smoothstep(2.1,10.,d));
 col*=vec3(1.)+vec3(1.39,.74,.24)*mood.y;
`
