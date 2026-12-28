import {flow,drift as eddy} from './habitat-motion.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {BufferGeometry,Float32BufferAttribute,Mesh,Sphere,Vector3,Vector4} from 'three'

const {PI,sin,cos,min,max,abs,round}=Math,tau=PI*2
const V=(...a)=>new Vector3(...a)
const fract=x=>x-Math.floor(x)
const noise=i=>fract(877.3123*sin(i*1.319+.712))
function ease(a,b,x){
 const s=max(0,min(1,(x-a)/(b-a)))
 return s*s*(3-2*s)
}

// All dimensions are fractions of bell diameter. The first bend is a
// relaxed stalk, the second a tighter coil. Both meet at the same tangent.
// Varying the turns releases a curl without stretching the filament.
function arc(u,length,a,b){
 const p=min(1,u/.58)*a,q=p+max(0,(u-.58)/.42)*b
 return [length*(.58*sin(p)/a+.42*(sin(q)-sin(p))/b),
  length*(.58*(1-cos(p))/a+.42*(cos(p)-cos(q))/b)]
}

function flower(large){
 const position=[],tint=[],uv=[],index=[],dock=[],bend=[],guide=[],tangents=[]
 const blank=V()
 function vertex(p,tag,b,c,u,v,origin=blank,across=blank,shape=blank){
  position.push(...p);tint.push(tag,b,c);uv.push(u,v)
  dock.push(...origin);bend.push(...across);guide.push(...shape)
 }
 function patch(n,m,point){
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   const a=position.length/3
   point(i/n,j/m,i,j)
   if(i*j)index.push(a-n-2,a-n-1,a,a-n-2,a,a-1)
  }
 }

 // Folded gonads follow the six canals under the dome, around a short
 // four-lipped manubrium. The translucent umbrella glazes these first.
 for(let i=0;i<6;i++){
  const a=tau*i/6
  patch(large?5:3,large?25:10,(u,v)=>{
   const wave=49*v+u*3.3+i*.47,fringe=sin(PI*v)**.73
   const r=.041+.367*v+.008*sin(wave)*fringe
   const side=(u-.5)*(.033+.07*fringe)+.016*fringe*cos(34*v+i)
   const y=.29-.231*v*v-.051*fringe+.026*fringe*cos(wave)+.021*sin(PI*u)
   vertex([r*cos(a)-side*sin(a),y,r*sin(a)+side*cos(a)],4,fringe,i,u,v)
  })
 }
 patch(large?36:20,large?12:7,(u,v)=>{
  const a=tau*u,lips=.5+.5*cos(4*a+.32*sin(9*v))
  const radius=.084-.057*sin(PI*v)+v*v*(.072*lips-.02)
  const y=.308-.382*v-.071*lips*v**4+.015*sin(13*a)*v*v
  vertex([radius*cos(a),y,radius*sin(a)],5,lips,v,u,v)
 })
 const n=large?96:48,m=large?19:10,roots=[]
 const start=position.length/3
 patch(n,m,(u,v)=>{
  const a=tau*u,theta=1.714*v+.137*v**11
  const ribs=.0076*cos(24*a)+.0094*sin(6*a+.72)+.0052*cos(5*a-v*4)
  const r=.494*sin(theta)*(1+ribs*v*v-.068*v**18)
  const y=.424*cos(theta)-.032+.009*cos(24*a)*v**9+.006*sin(7*a-.71)*v**3
  const p=V(r*cos(a),y,r*sin(a))
  roots.push(p)
  vertex(p,0,r,v,u,v)
 })
 const bellEnd=position.length/3
 // The exumbrellar tentacles spiral down the dome in six sectors. More
 // coiling tentacles arise around its margin. Snap every insertion to an
 // actual bell vertex so both surfaces receive identical pulse motion.
 function filament(i,j,number,skirt){
  const root=roots[i+j*(n+1)],a=tau*i/n
  const seed=number*2.399963+.39
  const long=skirt&&number%4===0
  const length=long?.534+.352*noise(seed):skirt?.191+.271*noise(seed):.147+.176*noise(seed)
  const slope=skirt?1.814+.928*noise(seed+9):1.51*j/m-.21+.308*noise(seed+9)
  const twist=skirt?1.54*sin(seed*2.92):2.43*cos(1.7*seed)
  const axis=V(cos(a)*sin(slope),cos(slope),sin(a)*sin(slope))
  const side=V(cos(a)*cos(slope),-sin(slope),sin(a)*cos(slope))
   .multiplyScalar(cos(twist)).addScaledVector(V(-sin(a),0,cos(a)),sin(twist))
  const shape=V(length,.168+.648*noise(seed-9),(long?.836:1.91)+(long?4.17:5.31)*noise(seed+15))
  const detail=large?(long?27:18):(long?14:9)
  const width=(long?.0046:skirt?.0059:.0071)*(.838+.316*noise(seed-6))
  const rest=u=>{
   const [x,y]=arc(u,...shape)
   return root.clone().addScaledVector(axis,x).addScaledVector(side,y)
  }
  const first=position.length/3
  patch(1,detail,(u,v)=>{
   const tip=ease(.769,.946,v)
   const r=width*(1.03-.418*v+.926*tip)*(2*u-1)
   vertex(rest(v),skirt?2:1,r,seed,v,u,root,side,shape)
  })
  // The terminal fluorescence and tiny scattered-light skirt travel
  // with the same curve endpoint. They are part of this animal's mesh.
  patch(1,1,(u,v)=>vertex(rest(1),3,width,seed,u,v,root,side,shape))
  tangents.push([first,position.length/3,axis])
 }
 const rows=large?11:5
 for(let sector=0;sector<6;sector++)for(let k=0;k<rows;k++){
  const i=round((sector+fract(.381966*k+.067))*n/6)%n
  const j=round(m*(.213+.684*Math.sqrt((k+.291)/rows)))
  filament(i,j,sector*rows+k,false)
 }
 const fringe=large?72:36
 for(let j=0;j<fringe;j++)filament(round(j*n/fringe),m,96+j,true)

 const g=new BufferGeometry()
 for(const [name,data] of Object.entries({position,uv,tint,dock,bend,guide})){
  g.setAttribute(name,new Float32BufferAttribute(data,name==='uv'?2:3))
 }
 g.setIndex(index)
 g.computeVertexNormals()
 const normal=g.attributes.normal
 for(let j=start;j<bellEnd;j+=n+1){
  if(j===start){
   for(let i=0;i<=n;i++)normal.setXYZ(j+i,0,1,0)
  }else{
   const q=V().fromBufferAttribute(normal,j).add(V().fromBufferAttribute(normal,j+n)).normalize()
   normal.setXYZ(j,...q);normal.setXYZ(j+n,...q)
  }
 }
 // A camera-facing cross section uses the stalk axis as its local
 // frame, even when the viewer moves round to the far side of the tank.
 for(const [first,end,axis] of tangents)for(let i=first;i<end;i++)normal.setXYZ(i,...axis)
 g.boundingSphere=new Sphere(V(),1.36)
 return g
}

const declarations='uniform vec4 bloom;'
const pulse=`
 float kind=B.x;
 bool strand=kind>.5&&kind<3.5;
 bool halo=kind>2.5&&kind<3.5;
 if(strand)p=dock;
 float beat=bloom.x+1.61*p.y;
 float pull=pow(.5+.5*sin(beat),3.)*(1.-.69*bloom.w);
 float stretch=1.032-(.213-.18*p.y)*pull;
 p.xz*=stretch;
 p.y+=pull*(.037+.149*p.y);
 if(strand){
  float u=halo?1.:U.x;
  float wave=t*.956+B.z*1.527+.86*sin(.553*t+.689*B.z);
  float a=guide.y*(1.+.32*sin(wave)+.083*pull);
  float b=guide.z*(.812+.21*sin(.688*wave+.33)+.136*cos(beat+1.152*B.z));
  float first=a*min(1.,u/.58);
  float turn=first+b*max(0.,(u-.58)/.42);
  vec2 path=.58/a*vec2(sin(first),1.-cos(first))+
   .42/b*vec2(sin(turn)-sin(first),cos(first)-cos(turn));
  float drift=.413*sin(.571*wave-1.81*guide.x)+.1*sin(beat);
  vec3 along=normal;
  vec3 across=bend*cos(drift)+cross(along,bend)*sin(drift);
  vec3 tangent=along*cos(turn)+across*sin(turn);
  p+=guide.x*(path.x*along+path.y*across);
  // Tips trail the changing current, with no phase lag at the root.
  vec2 flow=vec2(.127*sin(.687*t+bloom.z),.111*cos(.613*t+bloom.z));
  p.xz+=guide.x*u*u*flow;
  tangent.xz+=2.*u*flow;
  vec3 eye=normalize((cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix));
  float size=length(modelMatrix[0].xyz)*projectionMatrix[1][1]/
    max(.05,distance(cameraPosition,modelMatrix[3].xyz));
  float width=min(.019,.000964/max(.017,size));
  if(halo){
   vec3 side=normalize(cross(eye,abs(eye.y)<.877?vec3(0.,1.,0.):vec3(0.,0.,1.)));
   p+=((U.x*2.-1.)*side+(U.y*2.-1.)*cross(eye,side))*max(7.18*B.y,3.81*width);
  }else{
   vec3 edge=cross(tangent,eye);
   edge*=inversesqrt(max(.00001,dot(edge,edge)));
   p+=edge*sign(B.y)*max(abs(B.y),width*(1.+.56*smoothstep(.756,.965,u)));
  }
  L.x=dot(eye,normalize(dock));
  L.y=size;
  norm=eye;
 }else{
  float slope=2.415*pow(.5+.5*sin(beat),2.)*cos(beat)*(1.-.69*bloom.w);
  norm.y=norm.y*stretch-dot(norm.xz,L.xz)*(.18*pull-(.213-.18*L.y)*slope);
  norm.xz*=1.+.149*pull+(.037+.149*L.y)*slope;
 }
`

const skin=`
 float kind=B.x;
 float edge=pow(sat(1.+dot(norm,rd)),2.31);
 float near=smoothstep(.15,1.4,projectionMatrix[1][1]/max(.06,d));
 vec3 pearl=vec3(.697,.941,.943);
 vec3 foam=mix(vec3(.545,.944,.721),vec3(.644,.851,1.),bloom.y);
 vec3 pink=mix(vec3(1.231,.176,.444),vec3(1.191,.338,.698),bloom.y);
 vec3 lime=mix(vec3(.53,1.44,.211),vec3(.192,1.44,.663),bloom.y);
 if(kind<.5){
  float a=6.283185*U.x,v=U.y;
  float grain=n(L.xy*132.+43.*L.z);
  float gel=fb(L.xz*18.2+L.y*vec2(-6.3,11.7));
  float flutter=.041*sin(6.*a+.483*t-4.*v)+.062*sin(5.*a+8.*v);
  float gate=smoothstep(.149,.441,v);
  float strokeA=sin(12.*a+flutter+.043*(gel-.5));
  float blur=clamp(fwidth(strokeA)*.54,.018,1.);
  float ink=(1.-smoothstep(.12-blur,.17+blur,abs(strokeA)))*gate;
  float line=(1.-smoothstep(.016,.114+blur,abs(strokeA-.213)))*gate;
  float fine=(1.-smoothstep(.041,.142+blur,abs(sin(24.*a+2.*flutter))))*smoothstep(.438,.87,v);
  float rim=1.-smoothstep(.011,.022+fwidth(v),abs(v-.964));
  float crown=1.-smoothstep(.031,.168,v);
  float flecks=smoothstep(.718,.957,grain)*near;
  float lamp=pow(sat(dot(reflect(rd,norm),normalize(vec3(-.44,.864,.24)))),32.);
  vec3 pale=mix(foam,pearl,.68*edge+.173*top);
  col=pale*(.718+.203*gel+.11*grain+.19*top);
  col=mix(col,vec3(.063,.086,.119),.964*ink);
  col+=pearl*(.196*line+.137*fine+.391*lamp+.317*edge+.176*flecks);
  col+=vec3(.194,.217,.097)*rim;
  alpha=.121+.075*gel+.388*edge+.507*ink+.146*line+.104*fine+
   .311*rim+.119*crown+.175*lamp+.128*flecks;
  if(picking>.5)alpha=1.;
 }else if(kind<3.5){
  // Under blue gallery light the fluorescent end lies just beyond
  // the pink band. More distant filaments are seen through the bell.
  float shade=.5+.5*sin(B.z*7.674+bloom.z);
  float front=.497+.503*smoothstep(-.76,.473,L.x);
  vec3 pad=mix(lime,pink,.91*smoothstep(.716,.841,shade));
  if(kind>2.5){
   vec2 q=2.*U-1.;
   float r=dot(q,q);
   if(r>1.)discard;
   col=pad+pearl*.38*exp(-61.*r);
   alpha=front*(.772*exp(-27.*r)+.191*exp(-4.74*r));
  }else{
   float u=U.x;
   float soft=1.-smoothstep(.42,1.,abs(2.*U.y-1.));
   float fine=.5+.5*cos((kind<1.5?82.:152.)*u+B.z);
   float band=smoothstep(.643,.811,u)*(1.-smoothstep(.854,.926,u));
   float cap=smoothstep(.864,.94,u);
   col=mix(foam,pearl,.477+.279*fine);
   col=mix(col,pink,band);
   col=mix(col,pad,cap);
   col*=.764+.161*soft+.12*fine;
   float filament=.424+.286*soft+.102*fine;
   alpha=front*mix(filament,.974,max(band,cap));
  }
 }else{
  float fold=.5+.5*cos(47.*U.y+10.*U.x+B.z);
  float tissue=n(77.*L.xy+29.*L.z);
  vec3 organ=mix(vec3(1.,.614,.29),vec3(1.,.472,.58),bloom.y);
  col=mix(organ,pearl,.268+.217*fold+.276*edge);
  col*=.673+.297*tissue+.173*fold;
  alpha=.341+.175*fold+.241*edge;
  if(kind>4.5){
   col=mix(pearl,organ,.568*B.y);
   alpha=.236+.128*B.y+.291*edge;
  }
 }
 if(picking<.5){
  alpha=min(.978,alpha);
  col*=vec3(1.)+mood.y*vec3(1.31,.941,.401);
 }
`

// Keep low blades under the two resting animals, with taller shelter
// along the flanks. Only use the caller's grid, leaving its batch intact.
function grass(k,group,material){
 const leaves=[]
 const tufts=[
  [-.72,.131,.062],[.621,.502,.067],[-.976,.203,.245],[.94,.503,.253],
  [-.541,-.645,.312],[.438,-.809,.298],[-.042,-1.084,.176],[.078,.415,.139]
 ]
 for(const [j,[x,z,height]] of tufts.entries())for(let i=0;i<15;i++){
  const a=i*2.39996+.35*j,n=i+15*j
  const length=height*(.58+.49*noise(n)),width=.007+.011*noise(n+21)
  const blade=k.grid(2,8,(u,v)=>{
   const r=.037+.046*noise(n+7)+length*(.124*v+.42*v*v)
   const twist=a+v*(2.41*noise(n+31)-1.22)
   const leaf=(u-.5)*2*width*(1-.964*v**3)
   return V(x+cos(a)*r+leaf*cos(twist)+.004*v*sin(8*v+n),
    .548+length*v+.004*sin(PI*u),z+sin(a)*r+leaf*sin(twist))
  })
  const data=new Float32Array(blade.attributes.position.count*3)
  for(let q=0;q<data.length;q+=3)data.set([.037,.134+.097*noise(n+35),.149+.094*noise(n)],q)
  leaves.push(blade.setAttribute('tint',new Float32BufferAttribute(data,3)))
 }
 const green=material(`
  float grain=n(193.*L.xy+77.*L.z);
  float vein=1.-smoothstep(.019,.13,abs(U.x-.5));
  col=B*(.787+.91*U.y+.291*grain+.163*vein+.268*top);
  col+=vec3(.042,.097,.078)*smoothstep(.417,.499,abs(U.x-.5));
 `,`
  float flex=U.y*U.y;
  p.x+=.018*flex*sin(1.193*t+3.016*L.z+L.x);
  p.z+=.014*flex*cos(.811*t+5.431*L.x);
 `)
 group.add(new Mesh(mergeGeometries(leaves),green))
}

// Centre in tank metres, diameter, excursion. A common horizontal
// current carries the middle layers without interchanging neighbours.
const drift=[
 [0,1.52,1.2,.15,.04],
 [-.662,1.389,.274,.141,.065],[.074,1.36,-.261,.123,.053],
 [.584,1.456,.412,.126,.108],[-.431,1.712,-.51,.145,.138],
 [.875,1.992,-.527,.121,.123],[-.518,2.251,.898,.146,.161],
 [.194,2.076,.039,.124,.102],[-.987,2.536,-.269,.118,.133],
 [.627,2.609,.506,.135,.184],[.098,2.811,-.987,.147,.172],
 [-.361,3.158,.334,.129,.21],[.94,3.365,-.294,.143,.164],
 [-.72,.748,.131,.133,.124],[.621,.761,.502,.138,.157]
]
export function buildFlowerHats({group,k,material,residents,motion}){
 grass(k,group,material)
 const hero=flower(true),school=flower(false)
 drift.forEach(([x,y,z,size,amp],i)=>{
  const seed=i*2.39996+.61,rate=1.84+.471*noise(seed)
  const state=new Vector4(0,noise(i+.3),seed,0)
  const mat=material(skin,pulse,{transparent:true,depthWrite:false,forceSinglePass:true},
   {bloom:{value:state}},declarations,declarations+'attribute vec3 dock,bend,guide;')
  const o=new Mesh(i?school:hero,mat)
  o.scale.setScalar(size)
  o.renderOrder=2
  group.add(o)
  residents.push({o,model:'flower-hat',length:size,featuredBloom:i===0})
  const rest=i>=13
  function update(t){
   t=flow(t,seed,.61)
   const beat=rate*t+seed+.323*sin(.417*t+seed)
   const landing=rest?ease(-.56,.271,cos(.108*t+seed)):0
   // The cylinder's current slackens and briefly runs back through
   // the colony. Anchored bells and the portrait stay at their posts.
   const a=rest||!i?0:.028*t+.527*sin(.087*t)+.273*eddy(.038*t,29)+.059*sin(.173*t+seed)
   const c=cos(a),s=sin(a),h=rest?1-landing:sin(.241*t+seed)
   // Rapid contraction followed by a longer glide and slow refill.
   const lift=size*(.076*sin(beat-.471)-.013*cos(2*beat))*(1-.91*landing)
   const amplitude=rest?.024-.017*landing:i?.036:.043
   // A slow radial current takes the inner swimmers out toward the
   // cylindrical wall, leaving the two resting bells on their grass.
   const radius=Math.hypot(x,z)
   const reach=rest||!i?1:1+Math.max(0,(i<5?.714:.96)/radius-1)*(.5+.5*sin(.092*t+seed))
   o.position.set(reach*(x*c-z*s)+amplitude*sin(.354*t+seed),y+amp*h+lift,
    reach*(x*s+z*c)+.023*cos(.318*t+.77*seed))
   const tilt=rest?.114:i?.294+.704*noise(i+51):.347
   // The low pair pivot gently around their footholds, without spinning
   // through the grass each time they touch down.
   const yaw=rest?.37*sin(.108*t+seed-.56)+.075*sin(.33*t+seed):.231*t+.163*sin(.213*t)
   o.rotation.set(tilt+(.164-.1*landing)*sin(.334*t+seed),seed+yaw,
    (i&&!rest?.669:.229-.139*landing)*sin(.267*t+.63*seed),'ZXY')
   state.x=beat
   state.w=landing
  }
  update(0)
  motion.push(update)
 })
}
