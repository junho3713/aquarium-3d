import {anatomy,section} from './anatomy.js'

const {sin,cos,PI,abs,min,max}=Math
const smooth=(a,b,t)=>{const u=min(1,max(0,(t-a)/(b-a)));return u*u*(3-2*u)}

// Coordinate the forward roll of the two eyes with a slow, nose-up
// inspection. The tracker and the fish share the same time in seconds.
export function barreleyeScan(time){
 return smooth(.32,.95,-cos(PI*time/8))
}

// x, dorsal margin, ventral margin, half width. The skull dips to form
// the floor of the transparent orbital chamber. It is not a painted eye.
const body=[
 [-.354,.005,.004,.001],[-.343,.035,-.027,.015],[-.316,.043,-.035,.019],
 [-.277,.042,-.043,.027],[-.229,.063,-.069,.043],[-.156,.093,-.098,.062],
 [-.086,.116,-.125,.078],[-.016,.132,-.141,.091],[.054,.137,-.149,.101],
 [.092,.131,-.151,.106],[.132,.104,-.148,.111],[.163,.057,-.145,.114],
 [.197,.011,-.139,.114],[.249,-.004,-.132,.112],[.305,-.009,-.119,.102],
 [.358,-.006,-.100,.084],[.406,-.001,-.084,.065],[.442,-.005,-.072,.045],
 [.468,-.018,-.061,.030],[.486,-.027,-.050,.020],[.493,-.037,-.039,.002]
]

// The seam runs over the nape, past the gill cover and under the nares.
// A short inward-facing return at the lower lip seats it in the cheek.
const shield=[
 [.045,.125,.127,.003],[.066,.087,.144,.072],[.092,.045,.155,.099],
 [.128,.004,.166,.112],[.18,-.030,.181,.121],[.233,-.045,.188,.125],
 [.29,-.053,.182,.121],[.348,-.053,.156,.108],[.388,-.044,.113,.088],
 [.421,-.036,.070,.072],[.446,-.027,.032,.053],[.467,-.025,-.011,.024],
 [.47,-.027,-.026,.002]
]

function head(k){
 const {surface,sweep}=anatomy(k),{V}=k
 surface(100,48,(u,a)=>{
  const [x,hi,lo,r]=section(body,u)
  const c=cos(a),s=sin(a),y=(hi+lo+(hi-lo)*c)*.5
  const cheek=smooth(.025,.13,x)*(1-smooth(.28,.43,x))
  const gill= smooth(-.116,-.041,y)*(1-smooth(.044,.104,y))
  const fold=x-.095-.31*y-6*y*y
  const margin=smooth(-.042,.001,fold)*(1-smooth(.001,.014,fold))
  const slot=smooth(-.055,-.042,fold)*(1-smooth(-.042,-.021,fold))
  return V(x,y,r*s*(1+.07*cheek*c+gill*(.12*margin-.07*slot)))
 },[.178,.137,.116])

 for(const s of [-1,1]){
  // Flexible opercular flap. Its trailing edge overhangs the gill slot.
  const lip=[
   [.13,.036,.048,.027,.022],[.109,.029,.084,.035,.021],
   [.081,-.002,.105,.054,.030],[.072,-.038,.109,.082,.019],
   [.085,-.074,.103,.087,.007],[.118,-.106,.077,.071,-.003],
   [.171,-.126,.047,.042,-.003],[.23,-.122,.009,.014,-.002]]
  k.add(k.grid(12,30,(u,v)=>{
   const [x,y,w,l,dy]=section(lip,v)
   const h=sin(v*PI)
   return V(x+u*l,y+u*dy,s*(w+h*(.014*sin(PI*(.11+u*.86))-.014*u*u)))
  }),(x,y,z,i)=>[i%13/12,Math.floor(i/13)/30,0],1)
  // Opaque silvery folds behind the ocular tubes and the optic bulge
  // supporting each tube when it pivots. The chamber above stays clear.
  sweep([[.132,.063,s*.039,.007],[.165,.059,s*.052,.021],
   [.189,.03,s*.061,.027],[.226,.008,s*.059,.034],[.263,.009,s*.05,.041],
   [.299,.002,s*.043,.03],[.346,-.023,s*.034,.006]],[.287,.3,.282],2,14,3)
  sweep([[.151,.029,s*.079,.002],[.168,.019,s*.086,.007],
   [.194,.012,s*.087,.006],[.228,-.001,s*.084,.005],
   [.295,-.017,s*.073,.001]],[.465,.412,.333],2,7)
  sweep([[.29,.005,s*.059,.009],[.34,-.001,s*.05,.008],
   [.37,.005,s*.042,.004],[.407,.008,s*.045,.007],
   [.433,.009,s*.042,.013]],[.357,.286,.194],2,9)

  // Pigmented barrels, silvered bases and the domed green lens form
  // a continuous revolved profile. The two axes diverge only slightly.
  const rings=[[-.002,.003],[.003,.022],[.016,.034],[.043,.041],
   [.069,.044],[.088,.0448],[.095,.046],[.099,.0458],[.103,.0444],
   [.112,.041],[.122,.033],[.13,.021],[.134,.009],[.1345,.0001]]
  surface(32,30,(u,a)=>{
   const [y,r]=section(rings,u)
   return V(.27+.071*(y-.043)+r*cos(a)*1.086,y,s*(.049+.036*y)+r*sin(a))
  },(x,y,z)=>[(x-.27-.071*(y-.043))/.049,y,(abs(z)-.049-.036*y)/.045],3)

  // Nasal cup facing anterolaterally above the tiny mouth. The visible
  // dark spots are olfactory organs, with a rim and recessed lamellae.
  const normal=V(.62,.33,s*.71).normalize()
  const side=V(.71,0,-s*.62).normalize()
  const up=V().crossVectors(normal,side).multiplyScalar(s)
  const nose=[[.001,-.034],[.017,-.026],[.025,-.011],[.022,.005],
   [.018,.012],[.015,.014],[.013,.011],[.011,.006],[.005,.004],[.0001,.003]]
  surface(19,22,(u,a)=>{
   const [r,h]=section(nose,u)
   return V(.438,.004,s*.043).addScaledVector(normal,h)
    .addScaledVector(side,1.25*r*cos(a)).addScaledVector(up,r*sin(a)*(1+.17*cos(a)))
  },(x,y,z,i)=>[i%20/19,Math.floor(i/20)/22,0],4)
 }
 // Two independent small lips with a dark recession in between. The
 // lower lip opens by a millimetre on a real 16 cm animal.
 for(const j of [0,1]){
  const jaw=j?
   [[.405,-.062,0,.005,.021],[.444,-.058,0,.011,.038],[.478,-.05,0,.011,.026],[.495,-.045,0,.004,.015],[.499,-.043,0,.0003,.002]]:
   [[.423,-.026,0,.009,.029],[.456,-.027,0,.012,.034],[.479,-.031,0,.008,.027],[.496,-.034,0,.004,.015],[.5,-.036,0,.0003,.002]]
  sweep(jaw,[.307,.217,.164],5+j,16,4)
 }
 sweep([[.451,-.043,0,.008,.035],[.477,-.041,0,.008,.028],[.493,-.04,0,.005,.016],
  [.498,-.04,0,.002,.007]],[.028,.016,.014],2,14)
}

function membranes(k){
 const {V}=k
 // Store parametric coordinates on the web so the fine rays, secondary
 // forks and distal fray follow both the growing fan and its deformation.
 function web(n,m,rays,tag,fn){
  k.add(k.grid(n,m,(u,v)=>{
   const fringe=sin(PI*u*rays)**2*.021+.005*sin(187*u)
   return fn(u,v-v**4*fringe)
  }),(x,y,z,i)=>[i%(n+1)/n,Math.floor(i/(n+1))/m,rays],tag)
 }
 web(60,10,15,8,(u,v)=>{
  const a=u*2-1
  const reach=.126+.068*abs(a)**1.5-.035*abs(a)**10
  return V(-.318-.011*a*a-v*reach,.002+a*(.029+.092*v+.004*sin(v*PI))+.007*v,
    .006*sin(u*PI)*v)
 })
 // Dorsal and anal fans have different insertions and outlines.
 for(const side of [-1,1]){
  const dorsal=side>0
  web(36,9,9,9,(u,v)=>{
   const base=section(dorsal?
    [[-.11,.101,.071],[-.139,.093,.098],[-.176,.078,.094],[-.224,.049,.061]]:
    [[-.179,-.08,.045],[-.2,-.071,.068],[-.227,-.062,.061],[-.259,-.04,.032]],u)
   return V(base[0]-v*(.054+.03*sin(u*PI)+.007*u),
    base[1]+side*base[2]*v,.007*sin(PI*u)*v*v)
  })
  // Large horizontal pectorals and smaller pelvic fins keep the animal
  // almost stationary. A cambered leading edge catches the local light.
  for(const pelvic of [false,true]){
   const n=pelvic?28:40
   const edge=pelvic?
    [[-.137,-.162,.111],[-.182,-.172,.123],[-.211,-.166,.094],[-.191,-.146,.046]]:
    [[.009,-.022,.231],[-.064,-.037,.229],[-.116,-.058,.183],[-.136,-.072,.13],[-.083,-.1,.1]]
   web(n,10,n/4,pelvic?11:10,(u,v)=>{
    const [x,y,z]=section(edge,u),w=sin(PI*v)
    const root=pelvic?[-.048-.047*u,-.105+.006*u,.033]:[.071-.022*u,-.035-.053*u,.085-.013*u]
    return V(root[0]*(1-v)+x*v+.012*w,root[1]*(1-v)+y*v+w*(.011-.015*u),
     side*(root[2]*(1-v)+z*v+.013*w))
   })
  }
 }
 // Cross sections roll from the sagittal crest down both flanks and
 // return inside the skin. Back faces only are discarded in the shader.
 const {surface}=anatomy(k)
 surface(60,48,(u,a)=>{
  const [x,b,h,r]=section(shield,u),c=cos(a)
  const arch=1+.33*max(0,c)**2
  return V(x,b+(c>0?h-b:.052*sin(PI*u))*c,r*sin(a)*arch)
 },(x,y,z,i)=>[i%61/60,cos(2*PI*Math.floor(i/61)/48),0],7)
}

const pose=`
 float scan=smoothstep(.32,.95,-cos(.3926990817*t));
 if(uv.x==3.){
  float turn=.087+.032*sin(1.31*t)+1.13*scan;
  mat2 pivot=mat2(cos(turn),-sin(turn),sin(turn),cos(turn));
  p.xy=vec2(.27,.041)+pivot*(p.xy-vec2(.27,.041));
  norm.xy=pivot*norm.xy;
 }
 float pump=.5+.5*sin(3.12*t+.31*sin(.91*t));
 if(uv.x==6.)p.y-=.005*pump*smoothstep(.433,.497,p.x);
 if(uv.x<2.){
  float fold=1.-smoothstep(.005,.09,abs(p.x-.091-.32*p.y-6.*p.y*p.y));
  p.z*=1.+pump*.058*fold*smoothstep(-.129,-.01,p.y)*(1.-smoothstep(.016,.11,p.y));
 }
 if(uv.x>=10.){
  float side=sign(p.z);
  float phase=3.66*t+.41*side+.73*sin(.82*t)-B.x*1.68-B.y;
  float stroke=(uv.x==10.?.155:.101)*sin(phase)-.073*scan;
  p.y+=stroke*B.y*(uv.x==10.?.154:.096);
  norm.yz=mat2(1.,-side*stroke,side*stroke,1.)*norm.yz;
 }else if(uv.x==9.){
  p.z+=.009*B.y*B.y*sin(3.03*t-2.23*B.x);
 }
 // Lateral wave and the matching normal transform. Keep the skull
 // stable as the peduncle and trailing edge take most of the stroke.
 float bend=max(0.,.074-p.x);
 float theta=3.24*t+8.3*p.x+.47*sin(.973*t);
 float amp=.109+.077*scan+.036*sin(.713*t);
 float slope=bend*amp*(8.3*bend*cos(theta)-2.*sin(theta));
 p.z+=amp*bend*bend*sin(theta);
 norm.x-=slope*norm.z;
`

const lamp=`
 float part=floor(U.x+.5);
 vec3 key=normalize(vec3(-.5,.88,.31));
 // Keep the observation lamp above and to one side of the camera,
 // including low views from across the observatory.
 vec3 fill=normalize(-.72*rd+vec3(-.55*rd.z,.53,.55*rd.x));
 vec2 q=vec2(L.x-.31*abs(L.z),L.y+.432*abs(L.z));
 float grain=n(q*325.);
 float mottle=n(q*71.+grain*.27);
 float noiseMask=.54+.52*mottle+.42*grain;
`

const flesh=lamp+`
 // Overlapping cycloid scales rolled around the flank. Filter the rim
 // to a smooth sheen as individual scales become subpixel.
 vec2 st=vec2(L.x+.58*L.y*L.y,L.y-.022*sin(L.x*10.)) *vec2(48.,55.);
 st+=.097*mottle;
 float scaleArea=(1.-smoothstep(.032,.119,L.x))*smoothstep(-.367,-.269,L.x);
 float detail=1.-smoothstep(.4,1.08,max(fwidth(st.x),fwidth(st.y)));
 float scallop=0.;
 for(int i=0;i<2;i++){
  vec2 a=st+vec2(.5,.5)*float(i);
  a.y=fract(a.y)-.5;
  float ridge=fract(a.x-1.17*a.y*a.y);
  scallop+=smoothstep(.68,.99,ridge)*(1.-smoothstep(.28,.45,abs(a.y)));
 }
 float scaleRim=detail*scallop*scaleArea;
 vec3 wet=microNormal(P,norm,(.000064*grain+.000135*mottle-.000125*scaleRim)
  *(part<2.?1.:.102));
 vec3 refl=reflect(rd,wet);
 float side=sat(dot(wet,key));
 float front=sat(dot(wet,fill));
 float sil=pow(sat(1.+dot(wet,rd)),2.87);
 float glance=sat(dot(refl,key));
 float stripe=sat(dot(refl,fill));
 vec3 gloss=vec3(.432,.691,.863)*(.115*pow(glance,11.)+.35*pow(glance,46.))
  +vec3(.755,.875,.915)*.23*pow(stripe,39.);
 vec3 light=vec3(.403,.494,.57)+side*vec3(.65,.75,.82)+front*vec3(.616,.481,.387);
 if(part<1.5){
  float line=1.-smoothstep(.0009,.0049,abs(L.y-.027+.33*L.x*L.x));
  float flash=.4+.6*abs(sin(st.y*3.14+9.*mottle));
  float belly=smoothstep(.034,.149,-L.y);
  vec3 base=mix(vec3(.128,.112,.106),vec3(.281,.227,.179),belly);
  float gill=1.-smoothstep(.004,.018,abs(L.x-.055-.31*L.y-6.*L.y*L.y));
  float flap=0.;
  if(part==1.){
   float filament=sin(B.y*64.+.74*grain+sin(B.x*7.));
   base=mix(vec3(.384,.339,.265),vec3(.118,.128,.124),smoothstep(0.,.26,B.x));
   base+=vec3(.068,.11,.127)*(.46+.39*filament);
   flap=1.-smoothstep(.0,.11,B.x);
  }else{
   base*=1.-.74*gill*smoothstep(-.11,-.01,L.y);
   float skull=smoothstep(.15,.4,L.x)*(1.-smoothstep(.435,.49,L.x));
   base=mix(base,vec3(.257,.232,.177),skull*.79);
   float jaw=1.-smoothstep(.001,.005,abs(L.y+.042-.26*(L.x-.477)));
   base*=1.-.91*jaw*smoothstep(.426,.468,L.x);
  }
  base*=noiseMask*(.88+.24*n(q*22.)-.27*scaleRim);
  col=base*light+gloss*(.38+.54*flash+.33*scaleRim);
  col+=vec3(.246,.43,.536)*(sil*(.14+.46*side)+.22*scaleRim*front);
  col+=vec3(.081,.092,.083)*(line*scaleArea*flash+flap);
 }else if(part==3.){
  // A reflective barrel, thin dark limbus, then a luminous green filter.
  // The bright cap is a lens rather than a pupil painted onto a sphere.
  float limbus=smoothstep(.095,.098,B.y)*(1.-smoothstep(.099,.102,B.y));
  float lens=smoothstep(.099,.102,B.y);
  float ring=smoothstep(.095,.105,B.y)*(1.-smoothstep(.105,.11,B.y));
  float fibrils=.5+.5*sin(33.*atan(B.z,B.x+.0001)+.68*mottle);
  float foot=1.-smoothstep(.02,.081,B.y);
  vec3 tube=mix(vec3(.024,.034,.032),vec3(.293,.312,.247),foot);
  tube+=vec3(.145,.162,.121)*fibrils*.19;
  float focus=smoothstep(.098,.133,B.y);
  vec3 filterTint=mix(vec3(.111,.378,.098),vec3(.561,.875,.281),focus);
  filterTint+=vec3(.185,.111,.015)*ring;
  filterTint*=.794+.082*noiseMask+.314*side+.104*fibrils;
  col=mix(tube*light,filterTint,lens)*(1.-.83*limbus);
  col+=gloss*(.849+1.44*lens)+vec3(.154,.318,.239)*sil*(.51+.38*lens);
 }else if(part==4.){
  float pit=smoothstep(.53,.655,B.x);
  float rim=smoothstep(.28,.53,B.x);
  float gill=.5+.5*cos(81.68*B.y);
  col=mix(vec3(.142,.127,.102),vec3(.58,.502,.357),rim)*noiseMask*light;
  col=mix(col,vec3(.016,.012,.013)+vec3(.062,.043,.031)*gill*.48,pit);
  col+=gloss*(.51-.428*pit);
 }else{
  col=B*light*noiseMask+gloss*(.079+1.4*B.x)+sil*B*.251;
 }
 col*=1.+vec3(1.28,.69,.19)*mood.y;
`

const film=lamp+`
 float side=sat(dot(norm,key));
 float front=sat(dot(norm,fill));
 vec3 refl=reflect(rd,norm);
 float sheen=sat(dot(refl,key));
 float lampHit=sat(dot(refl,fill));
 float grazing=pow(sat(1.+dot(norm,rd)),2.26);
 if(part==7.){
  // Winding points into the fluid. Discard the far wall so only one
  // curved surface contributes to a sightline through the clear shield.
  if(gl_FrontFacing)discard;
  float arc=smoothstep(-.008,.24,B.y);
  float rim=1.-smoothstep(.009,.066,abs(B.y));
  float haze=.21+.49*side+.29*front;
  float streak=.48*pow(sheen,19.)+.51*pow(sheen,78.)
   +.77*pow(lampHit,111.)+.19*pow(lampHit,26.);
  float crest=smoothstep(.57,.989,refl.y)*smoothstep(.036,.12,L.y);
  col=mix(vec3(.154,.258,.241),vec3(.322,.606,.693),arc)*(.61+haze*.53);
  col+=vec3(.299,.265,.182)*rim*noiseMask;
  col+=vec3(.557,.681,.747)*(streak+grazing*.7+.23*crest);
  alpha=min(.926,.084+.066*(1.-arc)+.048*side+grazing*.77+.675*streak+.15*crest+.281*rim);
 }else{
  float v=B.y;
  float ray=B.x*B.z+.031*sin(18.*B.x+3.*v);
  float width=max(fwidth(ray),.029);
  float rib=abs(fract(ray+.5)-.5);
  float fork=.133*smoothstep(.44,.94,v);
  float line=1.-smoothstep(.008,.041+.66*width+.039*(1.-v),abs(rib-fork));
  line=mix(line,.203,smoothstep(.34,.94,width));
  float leading=1.-smoothstep(.006,.046,min(B.x,1.-B.x));
  float edge=1.-smoothstep(.012,.102,1.-v);
  float gleam=.49*pow(sheen,12.)+.41*pow(lampHit,21.);
  vec3 web=mix(vec3(.136,.122,.104),vec3(.276,.396,.461),v);
  vec3 bone=mix(vec3(.532,.426,.299),vec3(.71,.749,.714),v);
  col=mix(web,bone,.64*line+.209*leading)*(.683+.37*side+.43*front)*noiseMask;
  col+=vec3(.263,.496,.584)*(gleam+.35*grazing);
  alpha=min(.926,.18+.115*(1.-v)+.193*leading+.427*line+.113*edge+.19*grazing+.36*gleam);
 }
 col*=1.+vec3(1.28,.69,.19)*mood.y;
 if(picking>.5)alpha=1.;
`

export function barreleye({k,material}){
 head(k)
 const fish=k.flush(null,false,material(flesh,pose))
 membranes(k)
 const clear=k.flush(null,false,material(film,pose,{transparent:true,depthWrite:false,forceSinglePass:true}))
 fish.add(clear)
 clear.renderOrder=1
 // The ID pass must also see the animal's outline through the dome and
 // fins. The resident ID is assigned to the parent after construction.
 Object.defineProperty(clear.userData,'pickId',{get:()=>fish.userData.pickId})
 if(clear.material.uniforms&&fish.material.uniforms?.pickKey)
  clear.material.uniforms.pickKey=fish.material.uniforms.pickKey
 for(const o of [fish,clear]){
  o.geometry.computeBoundingSphere()
  o.geometry.boundingSphere.center.set(0,0,0)
  o.geometry.boundingSphere.radius=.54
 }
 return fish
}
