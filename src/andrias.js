import * as T from 'three'
import {section} from './anatomy.js'

const {sin,cos,PI,exp,abs,min,max,pow}=Math
const TAU=2*PI
const bell=x=>exp(-x*x)
const ease=(a,b,v)=>T.MathUtils.smoothstep(v,a,b)
const V=(...xyz)=>new T.Vector3(...xyz)

// Andrias japonicus. Metres in the resting pose. Sweep the tip of the
// paddle through the trunk right up to the wide, almost level gape.
// x, lower edge, lateral fold or lip line, crown, half width, bend
const profile=[
 [-.910,.049,.049,.049,0,-.039],
 [-.903,.033,.050,.065,.003,-.041],
 [-.883,.021,.054,.081,.006,-.047],
 [-.844,.013,.061,.103,.009,-.05],
 [-.794,.009,.069,.126,.013,-.046],
 [-.730,.006,.073,.141,.017,-.034],
 [-.654,.005,.077,.151,.024,-.016],
 [-.572,.004,.077,.153,.031,.002],
 [-.482,.003,.078,.151,.046,.011],
 [-.401,.002,.079,.15,.058,.011],
 [-.332,.002,.077,.155,.071,.007],
 [-.267,.002,.076,.161,.086,.003],
 [-.199,.001,.078,.165,.093,-.002],
 [-.121,.001,.082,.17,.099,-.005],
 [-.036,.001,.082,.172,.101,-.006],
 [ .045,.001,.081,.167,.099,-.005],
 [ .116,.002,.078,.158,.093,-.003],
 [ .176,.004,.075,.146,.086,0],
 [ .217,.008,.077,.139,.084,.001],
 [ .249,.015,.08,.133,.082,.001],
 [ .272,.019,.079,.131,.085,0],
 [ .298,.021,.079,.136,.095,0],
 [ .324,.024,.078,.14,.105,0],
 [ .35,.026,.077,.142,.111,0],
 [ .382,.029,.076,.141,.113,0],
 [ .416,.031,.075,.138,.108,0],
 [ .445,.035,.073,.132,.099,0],
 [ .469,.038,.072,.124,.087,0],
 [ .489,.041,.073,.114,.071,0],
 [ .504,.047,.074,.104,.051,0],
 [ .514,.056,.075,.093,.032,0],
 [ .519,.067,.075,.083,.014,0],
 [ .52,.075,.075,.075,0,0]
]
const end=profile.length-1
function skin(q,a,row=section(profile,q/end)){
 const [x,low,level,high,w,bend]=row
 const c=cos(a),s=sin(a),side=Math.sign(s)
 const head=ease(.251,.382,x),body=ease(-.47,-.2,x)*(1-ease(.173,.28,x))
 const tail=1-ease(-.736,-.392,x)
 // A deep paddle tapering to a thin dorsal and ventral edge. The trunk
 // spreads over the bed and the cheeks flatten toward the billowing throat.
 const h=pow(abs(c),1-.232*head)
 const pad=1-.38*body-.24*head
 let y=level+(c<0?low-level:high-level)*(c<0?1-pow(1-h,1/pad):h)
 let reach=w*s*(1+head*.213*c*c-tail*.48*c*c)
 let fore=x
 let crease=0
 if(body>0){
  // Irregular transverse costal grooves gather the two loose margins
  // of the flank. Each continues into the body, not a separate fringe.
  const valley=x+.0055*sin(43*x+c*1.87+side)+.006*c-.004*c*c
  const rib=TAU*12.6*(valley+.247)/.418+side*.79
  const wave=.64*cos(.57*rib)+.31*cos(1.13*rib+1.7)+.21*sin(.3*rib)
  const flap=body*ease(-.294,-.208,x)*(1-ease(.123,.189,x))
  const lobe=bell((c+.061)/.173),upper=bell((c-.263)/.119)
  crease=flap*bell(c/.713)*pow(.5+.5*sin(rib),5)
  y+=flap*(.0094*wave+.0047*sin(31*x))*bell(c/.435)
  reach+=side*(flap*(.022*lobe+.009*upper)*(.92+.215*wave)-.0039*crease)
 }
 if(x>.186){
  const under=1-ease(-.212,.249,c)
  const ruffle=x-.016*c+.005*sin(4.6*c+side*.39)
  const fold=bell((ruffle-.262)/.008)+.74*bell((ruffle-.239)/.007)
  const margin=ease(.315,.368,x)*ease(.001,.024,w)
  const nearLip=bell((y-level)/.0027)
  const jowl=bell((y-level+.009)/.0063)
  reach+=side*abs(s)*(-.0039*fold+margin*(.002*jowl-.0028*nearLip))
  y-=.0017*c*fold
  // Round the protruding upper lip while keeping a continuous surface
  // across the seam and the curved front of the jaw.
  fore-=.0048*under*ease(.449,.516,x)*(1-ease(.512,.52,x))
  crease+=.74*fold
  const socket=bell((x-.443)/.013)*bell((abs(a)-.891)/.119)
  y+=socket*.0037
 }
 return [fore,y,bend+reach,y-level,c,crease]
}

const eyeQ=25.94,eyeArc=.891,nostrilQ=29.32,nostrilArc=.601

// A single hinge just behind the cheek. The two lips share the closed
// profile down to the last vertex, but carry different jaw weights. The
// inside of each one is a continuous folded sheet back to the hinge.
function jaws(rings,points,tints,indices,ids){
 const start=rings.indexOf(22),end=rings.length-1
 const lower=new Set(),split=new Map(),seam=[]
 const tip=ids.length-1
 for(let i=start;i<=end;i++){
  const row=1+(i-1)*56
  const near=i===end?tip:row+14,far=i===end?tip:row+42
  seam.push([points[3*near],points[3*near+1],points[3*near+2]])
  if(i<end)for(let j=near+1;j<far;j++)lower.add(j)
  for(const edge of near===far?[near]:[near,far]){
   split.set(edge,ids.length)
   lower.add(ids.length)
   points.push(points[3*edge],points[3*edge+1],points[3*edge+2])
   tints.push(tints[edge])
   ids.push(1)
  }
 }
 for(let j=0;j<indices.length;j+=3){
  if(!lower.has(indices[j])&&!lower.has(indices[j+1])&&!lower.has(indices[j+2]))continue
  for(let k=j;k<j+3;k++)indices[k]=split.get(indices[k])??indices[k]
 }
 const m=36
 for(const dir of [1,-1]){
  const face=(a,b,c)=>dir===1?indices.push(a,b,c):indices.push(a,c,b)
  let previous
  for(let i=0;i<seam.length;i++){
   const [x,y,w]=seam[i],row=ids.length,pole=i===seam.length-1
   for(let j=0;j<=(pole?0:m);j++){
    const v=pole?0:sin(PI*(j/m-.5))
    // A rolled gum, a recessed channel beside it and a low central
    // pad. Keep every outside vertex coincident with the split seam.
    const border=min(.52-x,w*(1-abs(v)))
    const depth=ease(.324,.406,x)*ease(0,.015,border)
    const pad=bell(v/.53)*bell((x-.421)/.05)
    const groove=bell((border-.014)/.006)
    const flesh=dir===1?.011+.003*groove:.012+.004*groove-.008*pad
    if(dir<0)lower.add(ids.length)
    points.push(x,y+dir*flesh*depth,v*w)
    tints.push([x,v,w*(1-abs(v))])
    ids.push(7)
   }
   if(i)for(let j=0;j<m;j++){
    const a=previous+j
    if(pole)face(a,row,a+1)
    else{face(a,row+j,a+1);face(a+1,row+j,row+j+1)}
   }
   previous=row
  }
 }
 return lower
}

export const yawnPeriod=64
export const yawnPeak=5.95
export function yawn(t){
 const at=t-yawnPeriod*Math.floor(t/yawnPeriod)
 // A slow stretch, a short pause and a quicker relaxation.
 return ease(3.31,5.87,at)*(1-ease(6.28,7.86,at))
}

// One soft contact under each palm. Match the same rotation and
// translation as the planted toe pads, including the smaller animal.
export function palmShadows(residents){
 const patches=[]
 for(const {model,o} of residents){
  if(model!=='andrias')continue
  for(const [i,step] of o.material.uniforms.feet.value.entries()){
   const side=i%2?1:-1,front=i<2
   const u=front?.249+.011*side:-.329+.014*side,v=(front?.159:.166)*side
   patches.push({o,length:o.scale.x,sizes:[.072,.055],x:0,z:0,opacity:0,
    update(){
     const c=cos(step.w),s=sin(step.w)
     this.x=o.scale.x*(u*c+v*s+step.x)
     this.z=o.scale.x*(v*c-u*s+step.z)
     this.opacity=.69/(1+107*max(0,step.y))
    }
   })
  }
 }
 return patches
}

export function andrias({k,material},geometry,night={value:0}){
 const surfaceMaterial=variant=>material(pattern,motion,{},{
  variant:{value:variant},night,steps:{value:new T.Vector3()},gape:{value:0},
  feet:{value:Array.from({length:4},()=>new T.Vector4(0,0,0,0))}
 },detail,'uniform float variant; uniform float night; uniform vec3 steps; uniform vec4 feet[4]; uniform float gape;')
 if(geometry){
  const small=new T.Mesh(geometry,surfaceMaterial(1))
  return small
 }
 const points=[],tints=[],indices=[],ids=[]
 // Closed rings share the meridian. A single vertex at each pole avoids
 // degenerate triangles on the tip of the tail and all eighteen digits.
 function surface(id,n,m,sample,first=false,last=false){
  let previous=0
  for(let i=0;i<=n;i++){
   const pole=(i===0&&first)||(i===n&&last),start=ids.length
   for(let j=0;j<(pole?1:m);j++){
    const [x,y,z,h=0,c=0,r=0]=sample(i/n,TAU*j/m,i)
    points.push(x,y,z);tints.push([h,c,r]);ids.push(id)
   }
   if(i)for(let j=0;j<m;j++){
    const b=(j+1)%m
    if(first&&i===1)indices.push(previous,start+j,start+b)
    else if(pole)indices.push(previous+j,start,previous+b)
    else indices.push(previous+j,start+j,start+b,previous+j,start+b,previous+b)
   }
   previous=start
  }
 }

 // Reserve extra stations for the gathered waist and the lips.
 const rings=[]
 for(let q=0;q<end;q++){
  const count=q<9?3:q<18?10:q<26?5:4
  for(let j=0;j<count;j++)rings.push(q+j/count)
 }
 rings.push(end)
 const rows=rings.map(q=>section(profile,q/end))
 surface(1,rings.length-1,56,(_,a,i)=>skin(rings[i],a>PI?a-TAU:a,rows[i]),true,true)
 const jaw=jaws(rings,points,tints,indices,ids)

 function seat(q,a){
  const anchor=V(...skin(q,a))
  const along=V(...skin(q+.024,a)).sub(V(...skin(q-.024,a))).normalize()
  const across=V(...skin(q,a+.014)).sub(V(...skin(q,a-.014)))
  const normal=across.cross(along).normalize()
  const tangent=V().crossVectors(along,normal)
  return {anchor,along,normal,tangent}
 }
 // A low, round, unblinking cornea seated in its socket. Both nares sit
 // just behind the snout tip. Build the rims into the geometry so their
 // edges catch reflected light when viewed from almost level with the bed.
 for(const side of [-1,1]){
  for(const eye of [true,false]){
   const {anchor,along,tangent,normal}=seat(eye?eyeQ:nostrilQ,side*(eye?eyeArc:nostrilArc))
   const rings=eye?[[0,.0031],[.43,.0028],[.74,.0021],[.953,.0012],[1,.0006],
    [1.13,.0005],[1.28,.001],[1.49,.00085],[1.8,.00031],[2.07,-.0025]]:
    [[0,.00012],[.62,.0003],[.79,.00084],[1,.00149],[1.32,.00186],[1.62,.0011],[2.12,-.0017]]
   surface(eye?4:5,rings.length-1,eye?22:16,(_,a,i)=>{
    const [r,h]=rings[i],x=r*cos(a),z=r*sin(a)
    const point=anchor.clone().addScaledVector(along,x*(eye?.00464:.00337))
     .addScaledVector(tangent,z*(eye?.00443:.00246)).addScaledVector(normal,h)
    return [...point,r,x,z]
   },true)
  }
 }

 // Upper arms tuck behind the shoulders, knees point forward. The small
 // pads on the toes flatten on the bed without add-on claws or webbing.
 function limb(id,rows,side,m,steps){
  const n=steps*(rows.length-1),stations=[]
  for(let i=0;i<=n;i++){
   const [x,y,z,height,width]=section(rows,i/n)
   stations.push({x,y,z,height,width})
  }
  surface(id,n,m,(v,a,i)=>{
   const {x,y,z,height,width}=stations[i]
   const prev=stations[max(i-1,0)],next=stations[min(i+1,n)]
   // Spread the change of direction over the whole upper limb, keeping
   // successive rings from folding inside a sharply flexed elbow.
   const aim=Math.sign(x)*1.493*ease(.03,.807,v)
   const dx=id===2?sin(aim):next.x-prev.x,dz=id===2?cos(aim):next.z-prev.z
   const c=cos(a),s=sin(a)
   const ridge=id===2?1+.036*sin(14*v+3.7*s)+.023*cos(24*v+2*s):1
   const across=(width*s*ridge)/Math.hypot(dx,dz)
   const h=c>=0?height*c:min(y,height)*(pow(1+c,1.36)-1)
   return [x-dz*across,y+h,side*(z+dx*across),v,c,s]
  },false,true)
 }
 for(const side of [-1,1]){
  for(const front of [true,false]){
   const hand=front?1:-1
   const shift=side*(front?.011:.014)
   const palm=front?.229+shift:-.309+shift
   const spread=front?.159:.166
   const fore=[
    [.177,.076,.049,.026,.028],[.172,.072,.081,.034,.031],
    [.161,.062,.109,.033,.03],[.158+shift*.4,.049,.132,.028,.026],
    [.17+shift*.7,.04,.145,.024,.023],[.195+shift,.03,.15,.021,.019],
    [palm-.014,.02,.156,.017,.02],[palm,.014,.159,.013,.025],
    [palm+.013,.012,.16,.01,.019],[palm+.019,.011,.16,0,0]
   ]
   const hind=[
    [-.253,.074,.048,.036,.034],[-.247,.07,.078,.042,.043],
    [-.234,.06,.108,.039,.036],[-.237+shift*.49,.05,.133,.036,.034],
    [-.254+shift*.72,.034,.149,.029,.028],[-.274+shift,.027,.154,.023,.023],
    [palm+.015,.02,.16,.018,.023],[palm,.016,.166,.015,.029],
    [palm-.016,.012,.167,.011,.021],[palm-.022,.011,.167,0,0]
   ]
   limb(2,front?fore:hind,side,18,3)
   const lengths=front?[.039,.052,.059,.045]:[.035,.05,.063,.057,.043]
   const angles=front?[-.571,-.112,.335,.79]:[-.75,-.36,.073,.449,.893]
   lengths.forEach((length,j)=>{
    const turn=angles[j]+.079*side
    const reach=length*(1+.051*sin(j*2.78+side))
    const base=spread+.01*(j-(lengths.length-1)*.5)
    const digits=[
     [0,.012,.0071],[.23,.011,.0077],[.49,.0084,.0063],
     [.71,.0061,.0059],[.856,.0061,.0061],[.947,.0053,.0049],[1,.005,0]
    ]
    const rows=digits.map(([v,y,h])=>{
     const az=turn+.111*sin(j+side+v*PI)
     return [palm+hand*(.004+cos(az)*v*reach),y,base+sin(az)*v*reach,h,h*1.022]
    })
    limb(3,rows,side,10,2)
   })
  }
 }

 // The conspicuous warts of the native species are scattered across the
 // top of the head, never in paired rows on the jaw and throat. Keep the
 // sockets and nares clear and bed each foot of a wart under the skin.
 let state=9317
 const random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)
 const seats=[]
 for(let j=0;j<412;j++){
  const head=j<252
  const q=head?20.7+random()*9.37:8.7+random()*12.2
  const a=(random()-.5)*(head?2.73:2.35)
  if(head&&((abs(q-eyeQ)<.85&&abs(abs(a)-eyeArc)<.218)||
    (q>28.36&&abs(abs(a)-nostrilArc)<.262)))continue
  const {anchor,along,tangent,normal}=seat(q,a)
  const radius=.00153+random()**2*(head?.00527:.00275)
  if(seats.some(other=>other.p.distanceToSquared(anchor)<((other.r+radius)*1.04)**2))continue
  seats.push({p:anchor,r:radius})
  const height=radius*(.447+.33*random()),lean=(random()-.5)*.46
  const shape=1+.46*(random()-.5)
  surface(6,3,7,(_,b,i)=>{
   const lateral=[0,.57,.872,1.061][i]
   const y=[height,.829*height,.324*height,-.73*radius][i]
   const p=anchor.clone().addScaledVector(normal,y)
    .addScaledVector(along,lateral*radius*cos(b)*shape+lean*y)
    .addScaledVector(tangent,lateral*radius*sin(b))
   return [...p,lateral,cos(a),height/radius]
  },true)
 }

 const shape=new T.BufferGeometry()
 shape.setAttribute('position',new T.Float32BufferAttribute(points,3))
 shape.setIndex(indices)
 shape.computeVertexNormals()
 k.add(shape,(x,y,z,i)=>tints[i])
 const uv=shape.attributes.uv
 for(let i=0;i<ids.length;i++)uv.setXY(i,ids[i],jaw.has(i)?-1:1)
 const o=k.flush(null,false,surfaceMaterial(0))
 o.geometry.computeBoundingSphere()
 o.geometry.boundingSphere.radius+=.114
 return o
}

const motion=`
 float pace=steps.y,look=steps.z;
 // Drive the skull, corneas, skin nodules and oral lining together.
 // Raising the skull keeps the lower jaw clear of the gravel.
 float hinge=smoothstep(.324,.382,position.x);
 float angle=gape*hinge*(U.y>0.?.409:-.16);
 mat2 jawTurn=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
 vec2 pivot=vec2(.324,.078);
 p.xy=pivot+jawTurn*(p.xy-pivot);
 norm.xy=jawTurn*norm.xy;
 if(U.x==7.){
  // The gum rolls out just inside the rim. Fade it at rest so the
  // two sheets never poke through the closed lips.
  float border=min(B.z,.52-position.x);
  float roll=smoothstep(.0,.0033,border)*(1.-smoothstep(.0033,.01,border));
  p.xy-=gape*hinge*U.y*roll*(jawTurn*vec2(0.,.0017));
 }
 p.y+=.012*gape*smoothstep(.207,.385,position.x);
 float gaze=smoothstep(.09,.451,p.x);
 p.z+=gaze*look*.052+pace*.019*sin(steps.x-5.8*p.x);
 p.y+=gaze*abs(look)*.016;
 float age=t*(1.+variant*.114)+3.65*variant;
 float breathA=.5+.5*sin(2.84*age+.37*sin(.86*age)+.27*sin(1.41*age));
 if(U.x==1.||U.x==6.||U.x==7.){
  float throat=smoothstep(.219,.315,p.x)*(1.-smoothstep(.387,.49,p.x))*(1.-smoothstep(.025,.077,p.y));
  float pump=(breathA*(1.-.47*gape)+.77*gape)*throat;
  p.y-=.0065*pump;
  p.z*=1.+.029*pump;
  float flap=smoothstep(-.31,-.173,p.x)*(1.-smoothstep(.128,.19,p.x));
  float edge=smoothstep(.084,.11,abs(p.z));
  p.y+=.00184*flap*edge*sin(39.*p.x-2.23*t);
  p.z*=1.+flap*(.004+.007*breathA);
 }
 float u=clamp((-.352-p.x)/.558,0.,1.);
 float wave=1.32*age+.48*sin(age*.45)-3.68*u;
 float amplitude=.0156+.0069*sin(.648*t);
 float stir=night*smoothstep(.24,.91,sin(.416*age));
 amplitude+=.052*stir+.087*pace;
 wave+=1.66*stir*sin(2.21*age);
 float lift=smoothstep(.206,.448,p.x);
 p.y+=.019*stir*lift;
 p.z+=.011*stir*lift*cos(1.27*age);
 p.z+=amplitude*u*u*sin(wave);
 norm.x+=norm.z*amplitude*u*(2.*sin(wave)-3.68*u*cos(wave))/.558;
 if(U.x==2.||U.x==3.){
  // Shoulder and hip follow the trunk. Blend through the elbow to a
  // rigid palm, so looking up or turning never drags the toes along.
  int index=(position.x>0.?0:2)+(position.z>0.?1:0);
  vec4 plant=feet[index];
  float anchor=U.x==3.?1.:smoothstep(0.,.765,B.x);
  float c=cos(plant.w),s=sin(plant.w);
  mat2 bearing=mat2(c,-s,s,c);
  vec3 landing=position;
  landing.xz=bearing*landing.xz;
  p=mix(p,landing+plant.xyz,anchor);
  norm.xz=mix(norm.xz,bearing*norm.xz,anchor);
 }
`

const detail=`
 uniform float variant;
 uniform float gape;
 float foldA(float x){return exp(-x*x);}
`

const pattern=`
 float id=floor(U.x+.5),side=abs(L.z);
 float scaleA=length(fwidth(L));
 float fine=1.-smoothstep(.0014,.0054,scaleA);
 // Two oblique projections keep the dark markings round as they pass
 // over the brow and onto the flank. Finer grains fade beyond the lens.
 vec2 q=L.xz+L.y*vec2(.593,-.741)+vec2(.566,-.155)*variant;
 vec2 v=L.xy+L.z*vec2(-.63,.724);
 vec2 curl=ns(42.*q+v*19.).rg-.5;
 q=mat2(.351,.936,-.936,.351)*q+.009*curl;
 v=mat2(.873,-.488,.488,.873)*v+.011*curl;
 float moss=fb(q*14.84+.278*fb(v*22.1));
 float veins=fb(v*99.2+q*68.67+1.2*moss);
 float sand=fb(v*35.+vec2(2.*moss,.49*veins));
 float freckle=n(q*185.+vec2(.34*veins,.711*sand));
 vec4 pore=ns(418.*v-91.*q);
 float grit=mix(.5,pore.r,fine);
 float soft=mix(.5,freckle,.22+.78*fine);
 // Irregular dark islands on a lighter ground, with pigment broken
 // up at their edges. Use different scales on the cheek and paddle.
 float head=smoothstep(.2,.36,L.x);
 float cells=n(q*36.3+v*18.1+vec2(veins,sand)*.63);
 float broken=n(86.*v-51.*q+vec2(soft,moss)*.46);
 float field=.23*moss+.19*sand+.28*cells+.16*veins+.14*broken;
 float fleck=smoothstep(.532,.636,field);
 float coal=1.-smoothstep(.404,.493,field);
 float dots=smoothstep(.574,.725,.51*broken+.31*soft+.18*cells);
 float pepper=smoothstep(.73,.81,soft+.102*(veins-.5));
 float pits=smoothstep(.773,.893,pore.g)*fine;
 vec3 bark=mix(vec3(.277,.219,.176),vec3(.539,.453,.346),smoothstep(.208,.739,moss));
 bark+=.112*(sand-.5)+.073*(grit-.5);
 bark=mix(bark,vec3(.123,.096,.081)+.049*soft,coal*.94);
 bark=mix(bark,vec3(.608,.542,.424)+.089*grit,fleck*.805);
 bark=mix(bark,vec3(.126,.099,.081)+.046*soft,dots*(.69+.13*head));
 bark*=vec3(1.)+variant*vec3(.108,.159,.096);
 bark*=1.-.314*pepper-.17*pits;
 float belly=id==1.?1.-smoothstep(-.71,-.124,B.y+.151*(veins-.5)):0.;
 float heightA=.00113*sand+.00044*soft+.00029*grit-.00016*pits;
 float sheen=.194,occlusion=1.;
 col=mix(bark,vec3(.619,.532,.403)*(.733+.313*moss+.114*grit),belly*.816);
 if(id==1.){
  float lip=smoothstep(.331,.379,L.x);
  float width=.00089+min(.00154,.421*scaleA);
  float cut=lip*foldA(B.x/width)*(1.-.72*gape);
  sheen*=1.-.94*lip*foldA(B.x/.0031);
  float pad=lip*foldA((B.x+.00474)/.0043);
  float brow=foldA((L.x-.442)/.014)*foldA((side-.084)/.015);
  col=mix(col,vec3(.663,.503,.384)*(.67+.45*sand),pad*.407);
  col=mix(col,vec3(.067,.055,.049),cut*.893);
  heightA-=.00071*cut;
  occlusion*=1.-.35*B.z-.18*brow;
  float ankle=foldA((L.x-.167)/.042)+foldA((L.x+.243)/.054);
  occlusion*=1.-.39*ankle*foldA((L.y-.064)/.039);
 }else if(id==7.){
  float depth=smoothstep(.322,.5,L.x);
  float border=min(B.z,.52-L.x);
  float collar=1.-smoothstep(.002,.019,border);
  float throat=1.-smoothstep(.362,.473,L.x);
  float pad=foldA(B.y/.49)*foldA((L.x-.421)/.05);
  float fold=sin(349.*L.z+sin(143.*L.x)+5.*veins+1.7*soft+6.*B.y*(L.x-.4));
  float ridge=foldA((border-.006)/.0027);
  float groove=foldA((border-.014)/.005);
  vec3 lining=mix(vec3(.273,.089,.091),vec3(.791,.536,.483),depth);
  lining=mix(lining,vec3(.719,.391,.333),pad*.84);
  col=mix(lining,vec3(.907,.784,.662),.56*collar+.29*ridge)*(.79+.24*sand+.031*fold);
  col*=1.-.77*throat*(1.-.46*collar);
  col*=1.-.34*groove;
  col=mix(vec3(.092,.068,.045),col,smoothstep(.02,.72,gape));
  occlusion=(.64+.32*depth)*(.7+.3*smoothstep(.001,.007,border));
  heightA=.00068*ridge+.00023*fold+.00019*grit-.00062*groove+.0037*pad;
  sheen=.231*gape;
 }else if(id==2.||id==3.){
  float crease=id==2.?foldA((B.x-.465+.1*B.z)/.026):foldA((B.x-.568+.031*B.z)/.039);
  float toe=id==3.?smoothstep(.511,.969,B.x):0.;
  col=mix(col,vec3(.62,.506,.363),toe*.55);
  heightA-=crease*.00063;
  occlusion*=.73+.27*smoothstep(.136,.46,B.x);
  occlusion*=1.-.29*crease;
 }else if(id==4.){
  float r=B.x;
  if(r<1.02){
   vec3 waterline=reflect(rd,norm);
   float iris=smoothstep(.43,.63,r)*(1.-smoothstep(.862,.987,r));
   col=vec3(.019,.015,.013)+vec3(.146,.094,.049)*iris*(.66+.87*grit);
   col+=vec3(.105,.161,.183)*smoothstep(.11,.94,waterline.y);
   float reflection=foldA((waterline.y-.648)/.056)*foldA((waterline.x+.38)/.356);
   col+=vec3(.29,.388,.427)*reflection;
   sheen=.289;
   heightA=0.;
  }else{
   col*=.524+.476*smoothstep(1.,1.42,r);
   col+=vec3(.066,.049,.027)*foldA((r-1.388)/.164);
  }
 }else if(id==5.){
  float slit=length(vec2(B.y*.991,B.z*1.29+.184*B.y));
  float nare=1.-smoothstep(.489,.918,slit);
  col=mix(col,vec3(.067,.053,.034),nare);
  heightA-=nare*.00042;
  sheen*=1.-nare;
 }else{
  occlusion*=1.-.213*smoothstep(.621,.968,B.x);
  col+=vec3(.06,.046,.019)*B.z*(1.-smoothstep(.0,.841,B.x));
 }
 norm=microNormal(P,norm,heightA);
 vec3 source=normalize(vec3(-.41,.84,.34));
 float direct=sat(dot(norm,source));
 float sky=sat(.5+.5*norm.y);
 float wet=sat(dot(source,reflect(rd,norm)));
 float edgeA=pow(1.-sat(-dot(norm,rd)),3.62);
 float ca=min(.77,caustic(P,2.23));
 vec3 fill=mix(vec3(.538,.472,.343),vec3(.644,.718,.711),sky);
 col*=fill+vec3(.549,.504,.383)*(direct+.564*ca);
 col+=vec3(.722,.882,.913)*sheen*(.844*edgeA*sky+.49*pow(wet,16.)+1.51*pow(wet,104.));
 col+=vec3(.142,.148,.087)*ca*sky*direct;
 if(id==7.)col+=vec3(.087,.052,.045)*gape*(1.-sky);
 col*=occlusion*(.541+.459*smoothstep(.001,.041,L.y));
 col=mix(col,vec3(.052,.173,.154),.368*smoothstep(1.88,6.72,d));
 col*=1.+vec3(.473,.29,.103)*mood.y;
`
