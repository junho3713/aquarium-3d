import {BufferGeometry,Float32BufferAttribute,Sphere,Vector3} from 'three'
import {section} from './anatomy.js'

const {PI,sin,cos,hypot,max,min,exp}=Math,tau=2*PI
const V=(...v)=>new Vector3(...v)
const spot=x=>exp(-x*x)
function ease(a,b,x){
 const q=max(0,min(1,(x-a)/(b-a)))
 return q*q*(3-2*q)
}

// The collar folds under on the ventral side but merges with the head
// dorsally. The much larger eye is seated in the head, not on a stalk.
const body=[
 [-.5,.009,0,0],[-.497,.009,.024,.019],[-.483,.011,.051,.047],
 [-.456,.011,.084,.076],[-.427,.014,.106,.098],[-.38,.018,.129,.119],
 [-.322,.019,.141,.136],[-.264,.017,.143,.137],[-.215,.013,.137,.13],
 [-.191,.012,.132,.125],[-.182,.011,.131,.125],[-.18,.011,.125,.119],
 [-.173,.01,.123,.118],[-.147,.006,.124,.119],[-.107,.002,.123,.123],
 [-.068,-.002,.117,.116],[-.036,-.007,.114,.11],[-.01,-.01,.107,.104],
 [.015,-.011,.092,.088],[.034,-.012,.061,.063],[.042,-.012,.026,.027],[.043,-.012,0,0]
]
const eyeX=-.101,eyeY=.001
function head(loft){
 loft(63,56,0,(u,a)=>{
  const [x,h,w,b]=section(body,u)
  const c=cos(a),s=sin(a)
  const collar=spot((x+.181)/.018)
  const f=1+.014*sin(7*a+8*x)*spot((x+.32)/.18)+.038*cos(8*a+PI)*ease(-.078,.01,x)
  const X=x+collar*(.019*c-.008*sin(3*a+.3))
  const shoulder=.013*spot((x+.346)/.065)*spot((c-.56)/.223)
  const y=h+(w*f+shoulder)*c
  const rho=hypot(X-eyeX,1.05*(y-eyeY))
  let z=(b*f+shoulder)*s
  if(rho<.1){
   const lid=.0072*spot((rho-.049)/.008)*(1+.24*(y-eyeY)/.052)
   const rim=.138-.014*(rho/.051)**2+lid
   z+=(Math.sign(z)*rim-z)*(1-ease(.055,.097,rho))*ease(.018,.064,Math.abs(z))
  }
  return [V(X,y,z),u,[collar,c,rho]]
 },{start:true,end:true})
 for(const sign of [-1,1]){
  loft(15,44,1,(r,a)=>{
   const x=r*cos(a),y=r*sin(a)
   return [V(eyeX+.055*x,eyeY+.052*y,sign*(.107+.0555*Math.sqrt(1-.995*r*r))),r,[x,y,sign]]
  },{start:true})
  // The thickened shoulder tapers into a thin asymmetrical blade. The
  // radially raised mantle above covers the fixed part of the insertion.
  loft(29,24,2,(u,a)=>{
   const t=.5-.5*cos(PI*u),b=sin(PI*u)**.82
   const v=cos(a),w=sin(a)
   const base=spot((t-.187)/.209)
   const fan=.015*(1-.74*t)+.011*base
   const x=-.352+.022*t-.047*t*t+.064*b*(1+.44*t-.229*base)*v
   const y=.047+.123*t+.021*sin(PI*t)+b*(fan*w*(1+.19*v)+.012*v*v-.007*v*t)
   const z=sign*(.064+.186*t+.009*v*b-.33*w*fan*b)
   // Taper the roll and camber across the actual chord. All vertices
   // converge on the same stroke phase at the tip of the fin.
   return [V(x,y,z),t,[b*v,b*w,sign]]
  },{start:true,end:true})
 }
 const jet=[
  [-.205,-.1,.022,.029],[-.183,-.12,.027,.029],[-.152,-.127,.021,.022],
  [-.123,-.133,.015,.017],[-.11,-.135,.016,.017],[-.108,-.135,.012,.012],
  [-.118,-.135,.011,.011],[-.146,-.13,0,0]
 ]
 loft(14,16,3,(u,a)=>{
  const [x,y,h,w]=section(jet,u)
  return [V(x+.169*h*cos(a),y+h*cos(a),w*sin(a)),u]
 },{end:true})
 for(const side of [-1,1])loft(8,12,4,(u,a)=>{
  const r=.018*sin(PI*u)**.72
  return [V(.027+.039*u,-.012+side*.016*(1-u*u)+.72*r*cos(a),r*sin(a)),u]
 },{start:true,end:true})
}

// Integrate a changing tangent instead of scaling a fixed tentacle out
// from the mouth. The web, arm, cirri and suckers all follow the same
// arclength and radial frame. Three sampled poses give quadratic motion.
function frame(a,u){
 const length=.52+.017*cos(3*a)+.012*sin(a+.6)
 const radial=V(0,cos(a),sin(a)),lateral=V(0,-sin(a),cos(a))
 const poses=[0,.5,1].map(open=>{
  let x=-.019,r=.084,start=0,q=.184
  const curl=sin(3*a+.41)
  for(const [end,angle] of [[.37,.12+.414*open],[.68,-.023+1.019*open],
   [.845,-.155+1.302*open+.221*curl],[1,-.407+1.429*open+curl*(.848+1.027*open)]]){
   const t=min(u,end)-start,half=.5*(angle-q)*t/(end-start)
   const step=length*t*(Math.abs(half)<1e-6?1:sin(half)/half)
   x+=step*cos(q+half);r+=step*sin(q+half)
   q+=2*half
   if(u<=end)break
   start=end
  }
  const p=V(x,-.012,0).addScaledVector(radial,r)
   .addScaledVector(lateral,.014*sin(2*a+.47)*u*u*(1+open))
  const along=V(cos(q),0,0).addScaledVector(radial,sin(q))
  const out=V(-sin(q),0,0).addScaledVector(radial,cos(q))
  return {p,along,out,q,open}
 })
 return (detail,axial,offset,side,fold=0)=>{
  const [p,h,f]=poses.map(({p,along,out,open})=>p.clone()
   .addScaledVector(along,axial).addScaledVector(out,offset+(1-open)*fold)
   .addScaledVector(lateral,side))
  const flare=f.clone().add(p).addScaledVector(h,-2).multiplyScalar(2)
  const bend=f.sub(p).sub(flare)
  return [p,u,[a,detail,poses[2].q-poses[0].q],bend,flare]
 }
}
const width=u=>(.024-.018*u+.006*spot((u-.091)/.22)+.0029*spot((u-.958)/.037))
 *(.46+.54*ease(0,.116,u))*(1-ease(.964,1,u))
function crown(loft){
 for(let i=0;i<8;i++){
  const a=tau*(i+.5)/8
  const frames=Array.from({length:37},(_,j)=>frame(a,j/36))
  loft(36,12,5,(u,q)=>{
   const c=cos(q),s=sin(q),r=width(u)
   return frames[Math.round(36*u)](c,0,c*r,s*r*(.95+.11*u))
  },{end:true})
  // Scalloped cloth runs to the arm centre lines. The draped folds
  // flatten as the arms separate, leaving a narrow rolled margin.
  loft(22,21,6,(u,b)=>{
   const v=b/tau,phi=a+v*tau/8
   const arc=sin(PI*v),fringe=cos(4*PI*v+.73*i)
   const edge=.768-.157*arc**.68+.016*arc*fringe
   const t=u*edge,r=sin(PI*u*.82)*arc
   const fold=r*(.017*sin(6*PI*v+3*u+.8*i)+.018*fringe-.013)
   return frame(phi,t)(v,0,r*(.008*fringe-.015)+.004*spot((u-.945)/.045),0,fold)
  },{sheet:true})
  // A single distal row of stalked suckers between two banks of soft
  // tactile cirri. All three rows face into the web.
  for(let j=0;j<13;j++){
   const u=.197+.056*j,root=frame(a,u),r=width(u)
   for(const side of [-1,1]){
    const seed=1.643*i+2.41*j+.53*side
    const reach=(.029+.017*sin(PI*u)+.007*sin(seed))*(1-.3*u)
    loft(4,5,7,(t,q)=>{
     const w=.00375*(1-t)**.68
     return root(t,.014*t*(1+.44*cos(seed))+.008*t*t+w*cos(q),
      -r*(.53+.31*t)-reach*(t-.17*t*t),
      side*(.5*r+.009*t+.008*t*t*cos(seed))+w*sin(q))
    },{end:true})
   }
  }
  for(let j=0;j<11;j++){
   const u=.469+.044*j,r=width(u),root=frame(a,u)
   const lip=.0088-.0034*u
   loft(5,7,8,(t,q)=>{
    const w=lip*[.61,.59,1,.881,.595,0][Math.round(t*5)]
    const rise=lip*[0,.84,1.2,1.39,1.04,.82][Math.round(t*5)]
    return root(t,.33*rise+w*cos(q),-.76*r-rise,w*sin(q))
   },{end:true})
  }
 }
}

// One of the pair of retractile feeding threads is deployed at a time.
// Specks of detritus ride the same bend as the filament under them.
function thread(loft){
 const path=s=>V(.001+.676*s,.057+.513*s-.093*sin(PI*s*1.82),.06+.122*s+.072*sin(PI*s))
 loft(57,6,9,(s,a)=>{
  const r=(.0021+.001*spot(s/.13))*(1-s**42)
  return [path(s).add(V(-.46*r*cos(a),r*cos(a),r*sin(a))),s,[0,0,0],path(s)]
 },{end:true})
 for(const s of [.304,.631,.663,.824,.907,.916,.965]){
  const r=.0037+.0026*sin(108*s)
  loft(6,7,10,(u,a)=>{
   const w=r*sin(PI*u)*(1+.29*sin(3*a+u*5))
   const p=path(s).add(V(r*cos(PI*u)*1.17,.002+w*cos(a),w*sin(a)))
   return [p,s,[0,0,0],path(s)]
  },{start:true,end:true})
 }
}

export function vampireSquid({k,material}){
 const xyz=[],type=[],detail=[],zone=[],bend=[],flare=[],index=[]
 const none=V()
 function loft(n,m,tag,point,{start=false,end=false,sheet=false}={}){
  const stride=sheet?m+1:m
  let row=0,lastPole=false
  for(let i=0;i<=n;i++){
   const first=type.length,pole=(start&&!i)||(end&&i===n)
   for(let j=0;j<(pole?1:stride);j++){
    const [p,u,b=[0,0,0],c=none,d=none]=point(i/n,tau*j/m)
    xyz.push(...p);zone.push(u);type.push(tag);detail.push(b)
    bend.push(...c);flare.push(...d)
   }
   if(i)for(let j=0;j<m;j++){
    const next=(j+1)%stride
    if(!lastPole)index.push(row+j,row+next,first+(pole?0:next))
    if(!pole)index.push(row+(lastPole?0:j),first+next,first+j)
   }
   row=first
   lastPole=pole
  }
 }
 head(loft)
 crown(loft)
 thread(loft)
 const g=new BufferGeometry()
 for(const [key,values] of Object.entries({position:xyz,bend,flare}))
  g.setAttribute(key,new Float32BufferAttribute(values,3))
 g.setIndex(index)
 g.computeVertexNormals()
 k.add(g,(x,y,z,i)=>detail[i],0,(x,y,z,i)=>zone[i])
 for(let i=0;i<type.length;i++)g.attributes.uv.setX(i,type[i])
 const o=k.flush(null,false,material(tissue,swim,{defines:{LANTERNS:1}},{},'',
  'attribute vec3 bend,flare;'))
 o.geometry.computeBoundingBox()
 o.geometry.boundingSphere=new Sphere(V(),1.02)
 return o
}

const swim=`
 float kind=U.x,s=U.y;
 float age=mod(t,24.);
 float spread=smoothstep(.16,4.58,age)*(1.-smoothstep(6.47,10.43,age));
 float vent=.018*sin(1.34*t+.39+3.5*p.x);
 if(abs(kind-1.)<.5){
  // Trace the sightline through the wet cornea to the recessed iris.
  // The offset follows the direction of view as the animal banks.
  norm=normalize(vec3(B.xy*vec2(1.004,1.062),B.z*sqrt(max(0.,1.-.995*s*s))));
  vec3 eyeRay=normalize((vec4((modelMatrix*vec4(p,1.)).xyz-cameraPosition,0.)*modelMatrix).xyz);
  vec3 inside=refract(eyeRay,norm,.946);
  vec2 offset=inside.xy*max(0.,abs(p.z)-.131)*11.8/max(.41,abs(inside.z));
  B.z=offset.x;
  U.y=offset.y;
 }else if(kind>8.5){
  // Draw the deployed thread down against the crown before withdrawing
  // it through the dorsal pocket. bend is the centre of its cross section.
  float reach=smoothstep(11.27,15.48,age)*(1.-smoothstep(18.74,23.31,age));
  float gather=smoothstep(17.41,21.35,age);
  vec3 pocket=vec3(.001,.057,.06);
  vec3 track=bend-pocket;
  track.yz+=s*vec2(.034*sin(6.4*s-.66*t),.029*cos(7.1*s-1.184*t));
  track.yz*=1.-vec2(.79,.62)*gather;
  float load=kind>9.5?smoothstep(13.42+3.21*s,14.27+3.21*s,age):1.;
  p=pocket+track*mix(.001,1.,reach)+(p-bend)*(.14+.86*smoothstep(.06,.48,reach))*load;
 }else if(kind>4.5){
  float a=B.x;
  float sway=1.29*t-2.21*s+.33*sin(.56*t)+2.*a;
  float rest=.109+.057*sin(.86*t-2.*s)+.043*cos(sway);
  float wide=.948+.037*cos(1.47*t-s+a);
  float openArm=mix(rest,wide,spread)+s*s*.051*sin(2.*sway+a);
  p+=openArm*(bend+openArm*flare);
  p.yz+=s*s*vec2(.012*sin(sway+1.41),.009*cos(sway));
  float arc=B.z*openArm;
  vec2 radial=vec2(cos(a),sin(a));
  vec2 by=vec2(norm.x,dot(norm.yz,radial));
  vec2 turned=mat2(cos(arc),sin(arc),-sin(arc),cos(arc))*by;
  norm=vec3(turned.x,norm.yz+(turned.y-by.y)*radial);
 }else if(kind<.5||abs(kind-2.)<.5||abs(kind-3.)<.5){
  if(abs(kind-2.)<.5){
   // The trailing edge rolls through the stroke behind the firmer base.
   // Both hinges sit beyond the insertion, keeping the shoulder still.
   float strokePhase=2.32*t+.133*B.z+.216*sin(1.53*t);
   float curl=B.z*smoothstep(.41,.85,s)*(.582*cos(strokePhase-.83)+.239*B.x*sin(strokePhase));
   mat2 roll=mat2(cos(curl),sin(curl),-sin(curl),cos(curl));
   vec2 middle=vec2(.138,.173*B.z);
   p.yz=middle+roll*(p.yz-middle);
   norm.yz=roll*norm.yz;
   float wave=smoothstep(.17,.54,s);
   float a=B.z*wave*(.74*sin(strokePhase-.738*s+.23*B.x)+.038-.124*s*B.x);
   mat2 swing=mat2(cos(a),sin(a),-sin(a),cos(a));
   vec2 hinge=vec2(.094,.113*B.z);
   p.yz=hinge+swing*(p.yz-hinge);
   norm.yz=swing*norm.yz;
   p.x+=wave*s*.013*cos(strokePhase-2.1*s+B.x);
  }
  p.yz*=1.+vent*(1.-smoothstep(-.231,-.168,p.x));
  if(kind>2.5)p.z*=1.-.17*pow(.5+.5*sin(1.34*t+.61),3.);
 }
`

const tissue=`
 float kind=U.x,s=U.y;
 float age=mod(t,24.);
 // A broad observation light above the glass and a blue rim from behind.
 vec3 lamp=normalize(vec3(-.226,.786,-.591));
 vec3 backLight=normalize(vec3(.436,.639,.773));
 vec2 q=L.xy+vec2(.643,-.684)*L.z;
 vec2 st=L.zy+vec2(.73,.599)*L.x;
 float cloud=n(8.38*q+2.3*st);
 float patchy=n(16.43*st-3.17*q+1.6*cloud);
 float cell=n(37.*q+2.1*st+.76*patchy);
 float fleck=n(126.*st+16.*q+.83*cell);
 float small=n(356.*q+43.*st);
 float crisp=1.-smoothstep(.001,.008,length(fwidth(L)));
 float mottling=.34*cloud+.41*patchy+.18*cell+.07*fleck;
 vec3 reflection=reflect(rd,norm);
 float key=max(0.,dot(norm,lamp));
 float edge=pow(1.-clamp(dot(norm,-rd),0.,1.),2.23);
 float spill=max(0.,dot(norm,backLight));
 float gleam=clamp(dot(reflection,lamp),0.,1.);
 float pulse=pow(.5+.5*cos(6.49*t+.748*sin(3.1*t)),2.);
 float warn=smoothstep(2.75,4.02,age)*(1.-smoothstep(7.12,8.65,age));
 vec3 blue=vec3(.371,.946,1.478);
 vec3 glow=vec3(0.);
 vec3 wine=vec3(.224,.073,.084),sienna=vec3(.553,.237,.161);
 float pigment=smoothstep(.18,.83,mottling+.052*sin(29.*L.x+8.*L.z+2.21*patchy));
 vec3 base=mix(wine,sienna,.096+.782*pigment);
 float soft=0.,cavity=1.,gloss=.143;
 if(kind<.5){
  float collar=B.x*(1.-smoothstep(.2,1.,B.y));
  float furrow=cos(154.*B.z-1.9*cell-1.1*fleck);
  float lid=exp(-pow(abs(B.z-.05)*117.,2.));
  float orbit=1.-smoothstep(.051,.084,B.z);
  base*=1.-.173*collar-.32*orbit+.042*furrow*orbit+.129*lid;
  float freckle=smoothstep(.702,.878,.514*fleck+.18*small+.306*cell);
  base*=1.-.298*freckle;
  float shoulder=length((L.xy-vec2(-.346,.094))*vec2(15.,27.));
  float socket=exp(-pow(abs(shoulder-.81)*3.87,2.));
  base*=1.-.132*socket;
  glow+=vec3(.029,.061,.084)*smoothstep(.074,.157,L.y)*(1.-.46*cell);
  // Behind each fin a pigmented shutter partly covers a blue light organ.
  float organ=length((L.xy-vec2(-.429,.063))*vec2(68.,88.));
  float shutter=warn*(.39+.61*pulse);
  float aperture=1.-smoothstep(.26+.44*shutter,.45+.46*shutter,organ);
  base=mix(base,vec3(.087,.03,.041),1.-smoothstep(.69,1.33,organ));
  glow+=blue*((.13+shutter)*aperture+.237*shutter*exp(-.51*organ*organ));
  float sensor=length((L.xy-vec2(-.173,.074))*vec2(63.,187.));
  base=mix(base,vec3(.794,.577,.468),.74*(1.-smoothstep(.32,1.28,sensor+.24*fleck)));
  float point=smoothstep(.9,.987,fleck)*smoothstep(.32,.83,cell);
  glow+=point*(.107+.32*shutter)*vec3(.56,.723,.77);
 }else if(kind<1.5){
  // Subdued iris in the upper lid's shadow. Light entering the eye
  // catches the lower crescent and the radial folds beside the pupil.
  vec2 disc=B.xy+vec2(B.z,U.y)-vec2(.036*sin(.58*t+.72*sign(L.z)),.015*cos(.94*t));
  float r=length(disc*vec2(.97,1.055));
  float a=atan(disc.y,disc.x+.00001);
  float ray=.53+.23*cos(81.*a+3.1*fleck+.66*sin(7.*a))+.24*cos(43.*a-4.*r+1.4*cell);
  float aperture=1.-smoothstep(.48,.541,r+.016*(ray-.5));
  float inner=exp(-pow(abs(r-.578)*13.,2.));
  float outer=1.-smoothstep(.62,.876,length(B.xy));
  float moon=smoothstep(-.45,.569,.47*disc.x-disc.y);
  float luminous=moon*(.607+.318*inner+.162*ray)*outer*(1.-aperture);
  vec3 iris=mix(vec3(.036,.096,.127),vec3(.278,.467,.524),
    .16+.43*moon+.116*inner+.129*ray+.127*fleck);
  base=mix(vec3(.053,.034,.046),iris,outer);
  base=mix(base,vec3(.009,.017,.027)+vec3(.021,.04,.053)*patchy,aperture);
  cavity=1.-.58*smoothstep(.59,.855,length(B.xy));
  // A strip of reflected light moves across the eye independently
  // of the tissue beneath the cornea as the animal banks.
  vec3 side=normalize(cross(vec3(0.,1.,0.),lamp));
  vec2 pane=vec2(dot(reflection,side),dot(reflection,cross(lamp,side)));
  float shape=dot(pane*pane,vec2(24.,105.));
  float catchLight=smoothstep(.54,.94,gleam)*(.55*exp(-shape)+.586*exp(-3.24*shape));
  float glint=pow(max(0.,dot(reflection,normalize(lamp+.349*side))),176.);
  float sky=smoothstep(.09,.932,reflection.y);
  glow=vec3(.713,.902,.987)*(catchLight+.192*glint);
  glow+=vec3(.061,.133,.178)*sky*(.5+.5*outer)+vec3(.074,.124,.153)*edge;
  glow+=vec3(.113,.263,.292)*luminous;
  gloss=.048;
 }else if(kind<2.5){
  float ribs=cos(47.*B.x+5.9*s+3.1*cell);
  float fan=smoothstep(.256,.799,s);
  base*=1.+fan*(.041*ribs+.109*B.x);
  soft=.41*fan;
  cavity=.83+.17*smoothstep(.24,.53,s);
  glow+=fan*vec3(.057,.068,.071)*(.67+.33*B.x);
 }else if(kind<4.5){
  cavity=1.-.911*smoothstep(.61,.84,s);
  if(kind>3.5)base=vec3(.114,.037,.027);
 }else if(kind<5.5){
  float tip=smoothstep(.876,.941,s);
  float oral=1.-smoothstep(-.584,.738,B.y);
  base*=.923+.113*B.y+.052*cos(68.*s+.78*cell);
  base=mix(base,vec3(.724,.544,.411),tip*oral*.69);
  float beam=(.555+.445*oral)*warn*(.426+.887*pulse);
  float halo=exp(-pow(abs(s-.956)*6.95,2.));
  glow+=blue*beam*(tip+.488*halo);
  soft=.181+.29*s;
 }else if(kind<6.5){
  float ridge=abs(2.*B.y-1.);
  float border=.768-.157*pow(max(0.,sin(3.14159*B.y)),.68);
  float hem=smoothstep(border-.043,border,s);
  float pleat=cos(32.*B.y+4.*s+.77*cell);
  base=mix(vec3(.255,.066,.084),vec3(.541,.157,.133),.268+.497*pigment+.069*pleat);
  base*=1.-.418*smoothstep(.41,.947,ridge)+.123*hem;
  glow+=blue*warn*(.061+.083*pulse)*smoothstep(.532,.775,s)*ridge;
  soft=.34+.31*hem;
  cavity=.73+.27*smoothstep(.122,.573,s);
  gloss=.073;
 }else if(kind<8.5){
  bool sucker=kind>7.5;
  base=sucker?vec3(.63,.415,.293):vec3(.498,.228,.164);
  base*=.831+.32*cell;
  cavity=sucker?1.-.718*smoothstep(.52,.864,B.y):.448+.552*B.y;
  glow+=blue*((.217+.387*pulse)*warn*smoothstep(.694,.943,s));
  soft=.52;
 }else{
  base=kind>9.5?vec3(.89,.824,.639):vec3(.62,.571,.508);
  soft=.71;
 }
 base*=.963+.073*fleck+.071*(small-.5)*crisp;
 vec3 fill=vec3(.513,.497,.601)+vec3(.183,.213,.241)*norm.y;
 vec3 keyLight=vec3(.57,.512,.456)*key+vec3(.116,.281,.322)*spill;
 vec3 diffuse=base*(fill+keyLight+soft*(1.-key)*vec3(.432,.316,.279));
 vec3 rim=vec3(.219,.463,.582)*edge*(.094+.39*spill+.14*key);
 vec3 shine=vec3(.688,.804,.91)*gloss*(.327*pow(gleam,9.)+.6*pow(gleam,58.));
 col=(diffuse+rim+shine)*cavity+glow;
`
