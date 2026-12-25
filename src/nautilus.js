import {BufferGeometry,Float32BufferAttribute,Vector3,ShaderMaterial,DoubleSide} from 'three'

const {cos,sin,PI,sqrt,max,min,exp,abs}=Math,tau=2*PI
const V=(...a)=>new Vector3(...a)
function ramp(a,b,x){
 const t=min(1,max(0,(x-a)/(b-a)))
 return t*t*(3-2*t)
}

// Unit shell diameter. The living chamber opens to +X. The hood protects
// the upper margin, and the funnel points out below the crown of cirri.
export function nautilusModel(){
 const positions=[],uv=[],tissue=[],indices=[],joins=[]
 // Every anatomical surface carries its own coordinates. Join the tube
 // seams and all coincident pole normals before submitting a single draw.
 function loft(tag,n,m,point,{closed=true,poles=false,seed=0}={}){
  const first=positions.length/3,stride=m+1
  const startPole=poles||tag===4,endPole=poles||tag>=6
  for(let i=0;i<=n;i++){
   const u=i/n
   const row=first+i*stride
   for(let j=0;j<=m;j++){
    const v=j/m,k=row+j
    const p=point(u,v,i)
    positions.push(p.x,p.y,p.z)
    uv.push(u,v)
    tissue.push(tag,seed)
    if(i&&j){
     const a=k-stride-1
     if(!(tag===0&&j===m)&&(i!==1||!startPole))indices.push(a,a+1,k)
     if(!(tag===0&&j===1)&&(i!==n||!endPole))indices.push(a,k,k-1)
    }
   }
   if(startPole&&i===0||endPole&&i===n)joins.push([row,1,m])
   else if(closed)joins.push([row,m,1])
  }
 }
 // Involute planispiral. The preceding turn is almost completely
 // buried. At the axis both cheeks close into the pale umbilical callus.
 function whorl(u,v){
  const f=cos(PI*(v-.5)),side=sin(PI*(v-.5))
  const angle=-.78+tau*(u-1),radius=.698*exp(.16*tau*(u-1))
  const lip=.65*(1-f)+.19*sin(PI*f)
  const theta=angle+ramp(.786,1,u)*lip
  const r=radius*f
  const shoulder=.173+.134*ramp(.23,.68,radius)
  const callus=.139+(shoulder-.139)*(1-exp(-r*r/.018))
  // The old turn thickens into a continuous patch of callus under the
  // new lip. Leave a slight overlap so the coincident layers cannot flash
  // through one another as the animal rolls.
  const flare=(1-ramp(.15,.278,r))*ramp(.15,.965,cos(theta+.16))*(1-ramp(.83,.99,f))
  const seal=(.139+.165*(1-exp(-r*r/.018)))*sqrt(max(0,1-(r/.698)**2))
  const z=callus*side+(Math.sign(side)*seal-callus*side)*flare*(1-ramp(.29,.57,u))
  return V(-.005+r*cos(theta),.123+r*sin(theta),z)
 }
 // The earlier turn ends under the living one. A small continuation
 // around the lip exposes a real rolled edge and recessed nacre lining.
 loft(0,126,52,(u,v)=>whorl(u*1.096-.096,v),{closed:false})
 // At either umbilicus all angular samples converge to a single point.
 joins.push([0,53,126],[52,53,126])
 const throat=V(.247,-.116,0)
 loft(1,8,52,(u,v)=>{
  const p=whorl(1,v)
  const inset=.106*u+.025*sin(PI*u)
  p.lerp(throat,inset)
  // Turn the nacre in towards the animal before sweeping backwards.
  // A uniform return depth crosses the shallower surface at the axis.
  const breadth=sin(PI*v)
  p.x+=.007*sin(PI*u*2)-.127*u*u*ramp(.146,.49,breadth)
  p.z*=1-.44*u*u*(1-ramp(.29,.67,breadth))
  return p
 },{closed:false})

 function bulb(tag,x,y,z,w,h,d,n,m,seed=0){
  loft(tag,n,m,(u,v)=>{
   const a=(u-.5)*PI,r=cos(a),b=tau*v
   return V(x+w*sin(a),y+h*r*cos(b),z+d*r*sin(b))
  },{seed,poles:true})
 }
 // Dark mantle in the aperture, muscular head and a low, overlapping
 // hood. Both the free leading edge and folded-under margin are modelled.
 bulb(2,.284,-.127,0,.253,.214,.227,16,26)
 bulb(3,.515,-.127,0,.206,.163,.196,17,28)
 loft(5,33,38,(u,v)=>{
  const a=tau*v,arc=.5-.5*cos(PI*u)
  const x=.205+.573*arc
  const swell=sin(PI*u)**.82
  const w=swell*(.241+.024*arc)
  const z=w*sin(a)
  const fold=cos(a)
  const lip=fold>0?.114:.063
  const y=.076-.072*arc+.039*sin(arc*4.67)
   +swell*(lip*fold-.057*sin(a)**2+.008*fold*cos(13*a+arc))
  return V(x-.048*sin(a)**2*swell,y,z)
 },{poles:true})
 for(const sign of [-1,1]){
  // Stalk and eye cup below the hood. The aperture is an invagination,
  // with a narrow dark central pinhole and no glass lens.
  bulb(3,.484,-.071,sign*.182,.096,.092,.077,11,16,sign)
  loft(4,17,24,(u,v)=>{
   const a=tau*v,r=sin(PI*u*.67)
   const dx=r*.069*cos(a),dy=r*.064*sin(a)
   const cup=.085*cos(PI*u*.67)-.023*exp(-u*u/.0032)
   return V(.516+dx+.29*cup,-.067+dy+.1*cup,
    sign*(.204+cup-.29*dx-.10*dy))
  },{seed:sign})
 }
 // A muscular funnel curves out below the mouth. Continue around the
 // rolled rim and back along its inner wall to form the open jet.
 loft(10,20,20,(u,v)=>{
  const inner=u>.70,t=inner?1-(u-.7)*1.47:u/.7
  const angle=tau*v
  const w=u===1?0:.071+.021*sin(PI*t)-.016*t-(inner?.013:0)
  return V(.404+.283*t+.37*w*cos(angle),-.26-.108*t+.023*sin(PI*t)+.027*(1-t)**2+w*cos(angle),w*sin(angle))
 })
 // The outer paired digital tentacles carry stout barred sheaths. The
 // innermost ones stay partly withdrawn around the recessed mouth.
 let state=8621
 const random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 function cirrus(layer,k,count,rows,around){
  const a=tau*(k+.17+.42*layer+.27*random())/count
  const seed=random()*tau,outer=layer===0,sensor=layer===3
  const baseY=cos(a),baseZ=sin(a)
  const s=Math.sign(baseZ)||1
  const radial=[1,.69,.39,1][layer]
  const start=sensor?V(.478,-.122,s*.194):V(.563+.021*layer,-.133+.113*radial*baseY,.15*radial*baseZ)
  const length=[.29,.224,.16,.267][layer]+random()*[.305,.17,.11,.156][layer]
  const reach=(.074+random()*.165)*radial
  const drift=(random()-.5)*.081
  const curl=.035+.056*random(),phase=seed+layer*1.2
  const thick=[.022,.016,.013,.014][layer]*(.88+.21*random())
  const centers=[]
  for(let i=0;i<=rows;i++){
   const u=i/rows
   const radial=reach*u*(1+.23*sin(phase+u*4))
   const arc=curl*u*u*(sin(u*6.27+phase)-.36)
   const sweep=drift*sin(PI*u)+.038*u*u*sin(5.7*u+seed)
   const x=length*u-.038*u*u*u*(1+sin(phase+4.3*u))
   let y=baseY*radial+.59*arc+baseZ*sweep-.087*u*u
   let z=baseZ*radial+baseY*sweep+.54*arc
   if(sensor){
    y-=.041*u
    z=s*(.17*u+.63*sweep)
   }
   centers.push(start.clone().add(V(x,y,z)))
  }
  const frames=centers.map((p,i)=>{
   const axis=centers[min(rows,i+1)].clone().sub(centers[max(0,i-1)]).normalize()
   const j=V(0,0,1).cross(axis).normalize()
   return [j,axis.cross(j)]
  })
  loft(6+layer,rows,around,(u,v,i)=>{
   const [j,k]=frames[i],a=tau*v
   const sheath=1-ramp(.265,.443,u)
   const w=thick*(.24+.71*sheath+.09*sin(PI*u))*(1-.67*u)*(1-u**10)
   return centers[i].clone().addScaledVector(j,w*cos(a)).addScaledVector(k,w*sin(a))
  },{seed})
 }
 for(const [layer,count,rows,around] of [[0,38,12,7],[1,28,10,6],[2,24,9,6],[3,4,13,6]]){
  for(let k=0;k<count;k++)cirrus(layer,k,count,rows,around)
 }
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(positions,3))
 g.setAttribute('uv',new Float32BufferAttribute(uv,2))
 g.setAttribute('tissue',new Float32BufferAttribute(tissue,2))
 g.setIndex(indices)
 g.computeVertexNormals()
 const N=g.attributes.normal,tmp=V()
 for(const [first,stride,steps] of joins){
  const sum=V()
  for(let i=0;i<=steps;i++)sum.add(tmp.fromBufferAttribute(N,first+stride*i))
  sum.normalize()
  for(let i=0;i<=steps;i++)N.setXYZ(first+stride*i,...sum)
 }
 g.computeBoundingBox()
 g.computeBoundingSphere()
 g.boundingSphere.radius+=.11
 return g
}

const vertexShader=`
 uniform float time,phase;
 attribute vec2 tissue;
 varying vec3 modelPoint,worldPoint,worldNormal;
 varying vec2 surface,part;
 void main(){
  vec3 p=position,n=normal;
  float tag=tissue.x,u=uv.x,seed=tissue.y;
  float clock=time+phase;
  float pulse=pow(.5+.5*cos(1.9634954*clock),5.);
  if(tag>1.5){
   // Draw in the soft parts against the aperture during a jet. The shell
   // and its nacreous lip are rigid, even at the start of a pulse.
   float fold=smoothstep(.255,.46,p.x);
   p.x-=.022*pulse*fold;
   p.y+=.0065*sin(clock*1.08)*fold+.005*pulse*fold;
   if(tag>5.5&&tag<9.5){
    float flow=clock*(1.08+.25*sin(seed))+.8*sin(.39*clock+seed)-u*3.73;
    float w=u*u*(tag<6.5?1.:.72);
    float drift=sin(flow+seed)+.59*cos(.78*flow+3.*seed);
    float sway=cos(flow*.89+seed*1.6)+.49*sin(flow*1.4-3.*seed);
    p.y+=w*(.038*drift+.017*cos(.971*clock-u*2.));
    p.z+=w*(.04*sway+.016*sin(.847*clock-u*1.23));
    p.x-=w*(.041*pulse+.018*sin(flow+2.41*seed));
    n.x-=.12*u*(drift*n.y+sway*n.z);
   }else if(tag>9.5){
    float reach=smoothstep(.43,.67,position.x);
    p.z+=reach*(.024*sin(1.39*clock)-pulse*.31*p.z);
    p.y+=reach*(.023*pulse-.009+.008*sin(.68*clock));
    p.x+=.011*reach*pulse;
   }else if(tag>4.5){
    float lower=smoothstep(.38,.78,p.x);
    p.y-=lower*(.009+.009*sin(clock*.7)+.012*pulse);
    n.x+=.051*lower*n.y;
   }else if(tag>3.5){
    // A slow turn of the cup around its stalk keeps the pinhole
    // attached to the eye rather than sliding a spot over the surface.
    float a=seed*.088*sin(.57*clock+.53*seed);
    mat2 pivot=mat2(cos(a),sin(a),-sin(a),cos(a));
    vec2 center=vec2(.516-.022*pulse,.196*seed);
    p.xz=center+pivot*(p.xz-center);
    n.xz=pivot*n.xz;
   }
  }
  surface=uv;
  part=tissue;
  modelPoint=position;
  worldNormal=normalize(mat3(modelMatrix)*n);
  vec4 world=modelMatrix*vec4(p,1.);
  worldPoint=world.xyz;
  gl_Position=projectionMatrix*viewMatrix*world;
 }
`

const fragmentShader=`
 uniform float time,night,picking,pickKey;
 varying vec3 modelPoint,worldPoint,worldNormal;
 varying vec2 surface,part;
 float hash(vec2 p){
  vec3 a=fract(p.xyx*vec3(.1031,.11369,.13787));
  a+=dot(a,a.yzx+19.19);
  return fract((a.x+a.y)*a.z);
 }
 float grain(vec2 p){
  vec2 id=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(id),hash(id+vec2(1.,0.)),f.x),
    mix(hash(id+vec2(0.,1.)),hash(id+vec2(1.)),f.x),f.y);
 }
 float sq(float x){return x*x;}
 void main(){
  if(picking>.5){
   gl_FragColor=vec4(mod(pickKey,256.),floor(pickKey/256.),0.,255.)/255.;
   return;
  }
  float id=part.x,u=surface.x,v=surface.y;
  vec3 L=modelPoint,N=normalize(worldNormal),V=normalize(cameraPosition-worldPoint);
  if(dot(V,N)<0.)N=-N;
  vec2 coord=L.xy+L.z*vec2(.63,-.79);
  float cloud=grain(coord*13.);
  float freckle=grain(coord*84.);
  float pore=grain(coord*396.);
  float scale=length(fwidth(coord));
  float fine=1.-smoothstep(.0021,.0088,scale);
  float textureGain=.938+.077*cloud+.054*(freckle-.5)+.061*(pore-.5)*fine;
  vec3 ivory=vec3(.965,.889,.751),rust=vec3(.571,.196,.075);
  vec3 dark=vec3(.162,.062,.046),color;
  float gloss=.23,ao=1.,soft=0.;
  if(id<.5){
   float f=sin(3.14159265*v);
   float turn=u*1.096-.096;
   float distanceToAxis=length(L.xy-vec2(-.005,.123));
   // The mantle lays down different amounts of pigment at each episode
   // of growth. Spacing, root length, saturation and breadth vary separately.
   float wave=grain(vec2(14.3*turn,6.9*v));
   float growth=28.73*turn+.318*sin(turn*17.86)+.597*grain(vec2(11.7*turn,2.1));
   float band=growth+.79*sq(1.-f)+.628*wave+.149*sin(18.*turn+7.1*f);
   band+=.215*grain(vec2(29.*turn,16.*v))+.036*(freckle-.5);
   float key=floor(band);
   float shade=hash(vec2(key,8.));
   float reach=hash(vec2(key,19.4));
   float form=hash(vec2(key,23.7));
   float branch=hash(vec2(key,36.5));
   float fade=clamp(.53*fwidth(band),.024,.22);
   float dx=fract(band)-.5+.106*(reach-.5);
   float root=.124+.605*reach+.089*(wave-.5);
   float taper=smoothstep(root-.15,min(1.,root+.324),f);
   float spread=(.104+.221*form+.067*(wave-.5))*(.34+.66*taper);
   float flame=1.-smoothstep(spread-fade,spread+fade,abs(dx));
   // Some bands divide into two tongues or disappear briefly as they
   // grow. Soften both sides of a break along the underlying growth lines.
   float cleft=abs(dx+.071*sin(8.*v+key)+.061*(wave-.5));
   float fork=smoothstep(.328,.65,branch)*(1.-smoothstep(.51,.926,f+.098*wave));
   float width=spread*fork*.58;
   flame*=1.-fork*(1.-smoothstep(width-fade,width+fade,cleft));
   float breakAt=.61+.21*sin(key*2.1);
   float bleach=smoothstep(.45,.81,reach+.32*form)*(1.-smoothstep(.021,.107,abs(f-breakAt+.064*cloud)));
   float line=turn*258.+.58*wave+.31*f;
   float ripple=sin(6.28318*line)*(1.-smoothstep(.13,.63,fwidth(line)));
   float strength=smoothstep(-.362,-.036,L.y+.12*L.x+.05*cloud)*smoothstep(root-.111,root+.088,f);
   strength*=smoothstep(.084,.173,distanceToAxis)*smoothstep(.051,.266,u)*(1.-smoothstep(.932,.991,u));
   float wear=(1.-smoothstep(.17,.67,u))*.21+.29*smoothstep(.67,.94,freckle+.28*cloud);
   float pigment=flame*strength*(1.-.838*bleach)*(1.-wear);
   vec3 chestnut=mix(vec3(.346,.093,.045),vec3(.79,.383,.173),.051+.57*shade+.34*wave);
   color=mix(ivory*vec3(1.,.987,.938+.092*cloud),chestnut,pigment);
   color*=1.+.051*ripple+.053*(cloud-.5);
   float seal=exp(-sq(distanceToAxis/.079));
   color=mix(color,vec3(.81,.653,.455),.51*seal);
   ao=1.-.34*seal-.18*smoothstep(.977,1.,u)*smoothstep(.13,.231,distanceToAxis);
   // The black patch over the anterior coil lies beneath the hood.
   float stain=length((L.xy-vec2(.231,.102))*vec2(8.1,9.4));
   color=mix(color,dark,.89*(1.-smoothstep(.54,1.22,stain+.16*freckle)));
   gloss=.27+.055*ripple;
  }else if(id<1.5){
   float pearl=.5+.5*sin(14.*dot(V,N)+23.*v+cloud);
   color=mix(ivory,mix(vec3(.69,.839,.801),vec3(.841,.714,.752),pearl),smoothstep(.12,.64,u));
   ao=1.-.73*u;
   gloss=.35;
  }else if(id<3.5){
   float stain=grain(coord*36.)+.64*freckle+.19*pore;
   color=mix(vec3(.808,.62,.434),rust,smoothstep(.62,1.26,stain));
   if(id<2.5)color=mix(dark,color,.4);
   float tucked=1.-smoothstep(.14,.24,abs(L.z));
   ao=(.58+.36*smoothstep(.38,.59,L.x))*(1.-.33*tucked);
   gloss=.078;
   soft=.19;
  }else if(id<4.5){
   // The hole is dark and open to the water. No lens or painted glint.
   float rim=exp(-sq((u-.136)/.047));
   float wrinkles=sin(v*144.51+grain(83.*coord)*1.8);
   color=mix(vec3(.845,.732,.514),vec3(.419,.277,.169),smoothstep(.14,.81,u));
   color*=.91+.092*rim+.054*wrinkles*fine+.12*(freckle-.5);
   float pupil=1.-smoothstep(.055,.086,u+.008*pore);
   color=mix(color,vec3(.012,.009,.009),pupil);
   ao=1.-.24*smoothstep(.351,.72,u);
   gloss=.049*(1.-pupil);
  }else if(id<5.5){
   vec2 hood=vec2(L.x,L.z)+vec2(.331,-.223)*L.y;
   float spot=.64*grain(45.*hood)+.27*grain(91.*hood)+.09*pore;
   float dots=smoothstep(.535,.643,spot+.038*cos(49.*L.x));
   float center=exp(-sq(87.*L.z));
   float edge=smoothstep(.582,.868,u);
   color=mix(mix(dark,rust,.41+.32*cloud),ivory,.87*dots);
   color=mix(color,ivory,.18*edge+.3*center);
   ao=.64+.36*smoothstep(-.013,.131,L.y);
   soft=.19;
   gloss=.106;
  }else if(id<9.5){
   // Broad barred sheaths resolve into narrow ribbed tactile filaments.
   float sheath=1.-smoothstep(.294,.448,u);
   float wrap=cos(v*6.283185);
   float streak=sin(26.*u+part.y+.61*wrap+.57*freckle);
   float rings=.44+.34*streak+.29*freckle;
   vec3 tissue=mix(vec3(.83,.642,.447),ivory,.28+.51*cloud);
   color=mix(tissue,mix(rust,dark,.5+.46*wrap),sheath*smoothstep(.15,.89,rings));
   color*=.935+.065*cos(106.*u)*fine;
   ao=.57+.4*smoothstep(.01,.53,u);
   soft=.37;
   gloss=.086;
  }else{
   color=mix(ivory,vec3(.61,.287,.154),.37*freckle+.2);
   ao=.54+.4*smoothstep(.14,.69,u)-.88*smoothstep(.702,.889,u);
   soft=.13;
   gloss=.13;
  }
  vec3 lamp=normalize(vec3(-.48,.854,.307));
  float sky=.5+.5*N.y;
  float light=max(0.,dot(N,lamp));
  float fill=max(0.,dot(N,normalize(vec3(.7,.38,-.59))));
  float rim=pow(max(0.,1.-dot(V,N)),3.);
  float highlight=pow(max(0.,dot(reflect(-V,N),lamp)),29.);
  float water=.978+.021*sin(11.*worldPoint.x+6.*worldPoint.z+time*.71+sin(8.*worldPoint.y-time*.47));
  vec3 ambient=vec3(.362,.437,.493)+vec3(.22,.238,.248)*sky;
  vec3 lampLight=vec3(.45,.406,.345)*light+vec3(.136,.18,.192)*fill;
  color*=textureGain*water*ao*(ambient+lampLight+soft*(1.-light)*vec3(.59,.48,.38));
  color+=ao*gloss*(highlight*vec3(.968,.966,.931)+rim*vec3(.24,.46,.54));
  color*=mix(vec3(1.),vec3(.54,.719,.864),night);
  gl_FragColor=vec4(color,1.);
 }
`

// Uniforms time and night are shared with the tank. A constant offset in
// seconds staggers individuals, irrespective of how their paths turn.
export function nautilusShader(time,night,phaseSeconds=0){
 return new ShaderMaterial({
  uniforms:{time,night,phase:{value:phaseSeconds},picking:{value:0},pickKey:{value:0}},
  vertexShader,fragmentShader,side:DoubleSide
 })
}
