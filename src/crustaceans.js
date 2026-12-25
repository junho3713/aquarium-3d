import {anatomy,section} from './anatomy.js'
import {shapes} from './marine-forms.js'

const {PI,sin,cos,pow,abs,max,min}=Math
const sides=[-1,1]
const shell=[.263,.265,.144],moss=[.221,.253,.144],belly=[.419,.343,.221]
const dark=[.092,.064,.057],seam=[.144,.176,.164],joint=[.214,.291,.274]
const orange=[.603,.311,.133],bone=[.844,.676,.397],iris=[.026,.029,.026]
const grape=[.327,.18,.178],edge=[.528,.381,.205]
const staticPart=5,cornea=12,walking=6,claw=10,feeler=11

// Podomeres taper towards the hinge and meet at a darker, soft membrane.
// Use short, flared sockets, followed by a curved, sharp dactyl.
function limb(sweep,points,widths,colors,tag){
 for(let i=0;i<points.length-1;i++){
  const a=points[i],b=points[i+1],r=widths[i],last=i===points.length-2
  const at=(u,radius)=>{
   const p=a.clone().lerp(b,u)
   p.y+=.21*r*sin(PI*u)
   return [...p,radius*r,radius*r*.792]
  }
  const tip=last&&tag!==claw
  sweep([at(-.07,.32),at(.08,.91),at(.36,1),at(.76,tip?.53:.83),at(1.02,tip?.018:.59)],colors[i],tag,7,2)
  if(!last)sweep([at(.847,.74),at(.924,.83),at(1.024,.67),at(1.067,.16)],seam,tag,7,1)
 }
}

// One propodus forms the palm and fixed cutting edge. A second, narrower
// curved finger pivots at the socket. The crusher has blunt teeth.
function chela(k,sweep,origin,forward,side,r,heavy,lobster){
 const {V}=k
 const axis=forward.clone().normalize(),cross=V(-axis.z,0,axis.x).multiplyScalar(side)
 const width=heavy?1:.779
 const pigment=lobster?[.313,.241,.133]:grape
 const point=(x,y,z)=>origin.clone().addScaledVector(axis,r*x).addScaledVector(cross,r*z*width).addScaledVector(V(0,1,0),y*r)
 const row=(x,y,z,h,w)=>[...point(x,y,z),h*r,w*width*r]
 const jaw=heavy?.156:.114
 sweep([row(-.113,0,0,.008,.009),row(.014,0,0,.107,.098),
  row(.18,.005,.012,.158,.175),row(.356,.009,.007,.173,.201),
  row(.533,.006,.014,.134,.179),row(.619,.014,.018,.079,.134),
  row(.641,0,0,.01,.017)],pigment,claw,15,3)
 // The plane of the pincers turns upright on the crab.
 function finger(moving,x,thick){
  const sign=moving?-1:1
  const curve=sign*(.073+jaw*sin(2.51*x+.648)*.539-.051*x*x)
  const lift=.027+.028*x
  const pointOn=lobster?row(.453+.538*x,lift+sign*.018,curve,thick*.754,thick):
   row(.445+.541*x,lift-curve,sign*.047*(1-x),thick,.96*thick)
  return pointOn
 }
 for(const moving of [true,false]){
  const tag=moving?13:claw
  sweep([finger(moving,0,.056),finger(moving,.185,.087),finger(moving,.483,.064),
   finger(moving,.78,.047),finger(moving,.929,.026),finger(moving,1,.003)],
   (x,y,z,i)=>i%16>10?(lobster?dark:bone):lobster?pigment:[.559,.364,.289],tag,10,3)
  const count=heavy?5:10
  for(let j=0;j<count;j++){
   const q=.249+.62*(j+.08)/count
   const [x,y,z]=finger(moving,q,.01)
   const base=V(x,y,z),inward=lobster?cross:V(0,-1,0)
   const size=(heavy?.041:.021)*r
   const tip=base.clone().addScaledVector(inward,(moving?1:-1)*r*(.116-.039*q))
   const root=base.clone().lerp(tip,.355)
   sweep([[...root,size],[...root.clone().lerp(tip,.713),size*.82],[...tip,heavy?size*.51:.0001]],lobster?edge:bone,tag,5,1)
  }
 }
 for(let i=0;i<7;i++){
  const u=.083+.064*i
  const p=point(u,.052,.113+.066*sin(5*u))
  const end=point(u+.024,.071,.163+.063*sin(5*u))
  sweep([[...p,.022*r],[...end,.001]],edge,claw,5,1)
 }
}

export function crab(k){
 const {V}=k,{sweep,surface}=anatomy(k),{oval}=shapes(k)
 // Dorsal shield. Angular lateral teeth behind the orbits, broken ridges
 // across the branchial chambers, and a narrow, folded ventral apron.
 const profile=[
  [.112,.002,.091,.084],[.105,.081,.118,.062],[.101,.099,.126,.052],[.087,.116,.133,.045],
  [.067,.131,.132,.038],[.048,.126,.137,.036],[.031,.136,.137,.034],
  [.019,.129,.138,.033],[.003,.134,.136,.031],[-.048,.116,.124,.032],
  [-.083,.099,.107,.036],[-.102,.071,.086,.046],[-.107,.009,.067,.062]
 ]
 surface(66,52,(u,a)=>{
  const [x,w,hi,lo]=section(profile,u)
  const s=sin(a),c=cos(a),ridge=.004*sin(121*x+6*abs(s))*sin(4.1*s)**2
  const crest=.006*cos(7*s)-.004*sin(9*s)**2+ridge
  const y=lo+(hi-lo)*(c<0?.29*(1+c):.29+.71*pow(c,.62))+.012*max(0,c)**3
  return V(x-.011*abs(s)**3+.004*cos(s*13)*(1-u)**6,y+crest*max(c,0),w*s)
 },(x,y,z)=>y<.069?belly:moss,14)
 oval(.068,.079,0,.05,.038,.087,seam,staticPart,0,16)
 for(const d of sides){
  const P=(x,y,z)=>V(x,y,d*z)
  // Eyes at the outer corners of the shell. The short peduncle folds
  // back into a slotted orbit rather than sitting above the carapace.
  sweep([[...P(.064,.106,.077),.016],[...P(.089,.103,.087),.014],[...P(.109,.112,.092),.012]],dark,staticPart)
  sweep([[...P(.074,.112,.063),.011],[...P(.091,.112,.077),.009],[...P(.107,.121,.094),.007]],edge,staticPart)
  oval(...P(.108,.121,.094),.0088,.0095,.009,iris,cornea,0,12)
  sweep([[...P(.112,.096,.054),.003],[...P(.146,.089,.063),.0016],[...P(.158,.103,.074),.0004]],bone,staticPart,5)
  for(let j=0;j<4;j++){
   const z=.009+j*.011
   sweep([[...P(.103,.097,z),.007],[...P(.121,.079,z+.009),.006],
    [...P(.119,.061,z),.003]],j%2?belly:edge,staticPart,6)
  }
  // Pair four is shorter and sweeps behind the animal.
  for(let i=0;i<4;i++){
   const dx=[.084,.014,-.073,-.149][i],span=[.265,.289,.275,.221][i]
   const x=.053-i*.036
   const a=P(x,.068,.079),b=P(x,.065,.118)
   const c=P(.69*dx,.113-.005*i,span*.759),e=P(.93*dx,.084-.005*i,span*.912)
   const foot=P(dx,.036,span*.974),tip=P(dx-.019,.001,span)
   limb(sweep,[a,b,c,e,foot,tip],[.015,.021-i*.0016,.014,.011,.0064],[joint,grape,moss,edge,dark],walking+i)
   for(let j=0;j<4;j++){
    const p=b.clone().lerp(c,(j+1)/5)
    p.y+=.015
    sweep([[...p,.0042],[...p.add(P(-.004,.008,.004)),.0002]],moss,walking+i,5,1)
   }
  }
  const wrist=P(.139,.066,.156)
  limb(sweep,[P(.064,.059,.062),P(.069,.063,.146),P(.105,.069,.181),wrist],
   [.026,.023,.029],[belly,grape,grape],claw)
  chela(k,sweep,wrist,P(.57,0,-.88),d,d>0?.143:.125,d>0,false)
 }
}

export function lobster(k){
 const {V,grid,add}=k,{surface,sweep}=anatomy(k),{oval}=shapes(k)
 // Carapace narrows into a serrated rostrum. The cervical groove separates
 // the head and branchial plates. The abdomen tapers into a five-part fan.
 const sections=[[-.144,.093,.041,.049],[-.114,.101,.071,.077],
  [-.084,.104,.077,.084],[-.017,.109,.076,.082],[.027,.109,.071,.074],
  [.041,.108,.063,.071],[.052,.11,.069,.072],[.105,.108,.056,.058],
  [.145,.113,.035,.036],[.162,.109,.012,.013]]
 surface(54,44,(u,a)=>{
  const [x,y,h,w]=section(sections,u)
  const groove=1-.039*max(0,cos(13*a))**10
  return V(x+.008*sin(a*2)**2,y+cos(a)*h*groove,w*sin(a)*(1-.096*cos(a)))
 },(x,y)=>y<.078?belly:shell,15)
 sweep([[.093,.143,0,.019,.024],[.147,.153,0,.012,.014],
  [.182,.154,0,.007,.008],[.219,.16,0,.0003,.0003]],moss,staticPart,10)
 for(let i=0;i<6;i++){
  const x=-.108-i*.034,y=.1-.0083*i,r=.075-.0056*i
  surface(10,28,(u,a)=>{
   const flare=.82+.19*sin(u*2.51)+.042*sin(PI*3*u)
   const z=r*flare*sin(a)
   return V(x-.049*u-.01*sin(a)**2,y+r*flare*.78*cos(a)-.009*u-.014*sin(a)**4,z)
  },(x,y,z,i)=>i%11>=9?edge:i%11===0?seam:shell,15)
 }
 // Flattened uropods with ribs that radiate from each attachment.
 for(let j=-2;j<=2;j++){
  const wing=(u,v)=>{
   const a=j*.412+(u-.5)*(.44+.25*v),l=(.106-.009*abs(j))*v*(1-.171*(2*u-1)**4)
   return V(-.29-cos(a)*l,.043-.017*v+.004*cos(19*u)*v-.003*abs(j),l*sin(a)+.014*j)
  }
  add(grid(18,7,wing),(x,y,z,i)=>i>113?edge:shell,15)
  for(let l=0;l<6;l++)sweep([0,.48,.97].map(q=>[...wing(.2*l,q),.0021-.001*q]),edge,15,5)
 }
 for(const d of sides){
  const P=(x,y,z)=>V(x,y,d*z)
  for(let j=0;j<6;j++){
   const x=.021*j+.013
   const p=P(x,.156-.002*j,.046-.002*j)
   sweep([[...p,.009],[...p.add(P(.01,.012,0)),.006],[...p.add(P(.014,.013,0)),.0002]],shell,staticPart,6)
  }
  for(let i=0;i<4;i++){
   const x=.165+.013*i
   sweep([[...P(x,.154,.005),.0042],[...P(x+.004,.161,.014-i*.002),.0001]],orange,staticPart,5)
  }
  sweep([[...P(.102,.119,.043),.015],[...P(.138,.128,.051),.008],
   [...P(.149,.132,.051),.009]],dark,staticPart)
  oval(...P(.153,.134,.053),.01,.009,.009,iris,cornea,0,13)
  for(let j=0;j<4;j++){
   const x=.074-j*.045,f=.135-.105*j
   const r=.196-.006*j
   limb(sweep,[P(x,.068,.047),P(x-.007,.067,.086),P(f*.78,.109,r*.684),
    P(f,.081,r*.886),P(f+.008,.031,r*.96),P(f+.024,.001,r)],
    [.011,.012,.009,.007,.0044],[joint,moss,shell,edge,orange],walking+j)
  }
  for(let j=0;j<3;j++){
   const z=.009+j*.012
   sweep([[...P(.112,.093,z),.009],[...P(.174,.086,z+.012),.006],
    [...P(.198,.055,z),.0022]],[.453,.315,.196],staticPart,6)
  }
  const wrist=P(.235,.069,.135)
  limb(sweep,[P(.067,.078,.051),P(.121,.058,.119),P(.182,.076,.164),wrist],
   [.021,.024,.032],[joint,shell,shell],claw)
  chela(k,sweep,wrist,P(.98,0,-.19),d,d===1?.232:.248,d<0,true)
  sweep([[...P(.121,.107,.03),.016],[...P(.173,.115,.062),.01],
   [...P(.209,.149,.084),.008]],edge,feeler)
  sweep([[...P(.207,.147,.083),.0041],[...P(.331,.208,.139),.003],
   [...P(.482,.229+d*.026,.214),.0022],[...P(.622,.188,.312),.0012],
   [...P(.703,.135+d*.014,.358),.00045]],orange,feeler,6,6)
  for(let i=0;i<2;i++)sweep([[...P(.14,.115,.021),.005],
   [...P(.212,.13,.033),.0027],[...P(.352,.145+.061*i,.037+.039*i),.0004]],edge,feeler,5,5)
 }
}
// The path, moving shadow and stance clock share the same two sinusoids.
// Keep the foot planted in plank coordinates between successive swings.
export const walkCycle={crab:[.353,.403,-1.352,1.54],lobster:[.189,.287,-.217,.94]}
export const shellMotion=`
 float speed=gait.w;
 float shift=gait.x*sin(gait.y*t);
 float id=floor(U.x+.5);
 if(id>=6.&&id<=9.){
  float phase=(id-6.)*.421+.5*step(0.,p.z);
  float u=fract(t*speed+phase);
  float q=smoothstep(.58,1.,u);
  float base=t+(.29-u)/speed;
  float delta=gait.x*mix(sin(gait.y*base),sin(gait.y*(base+1./speed)),q)-shift;
  float pad=1.-smoothstep(.008,.112,p.y);
  p.xz+=pad*vec2(cos(gait.z),sin(gait.z))*delta;
  p.y+=.012*pad*sin(q*3.141593)*smoothstep(.001,.034,abs(gait.x*gait.y*cos(gait.y*t)));
 }else if(id==10.||id==13.){
  float arm=sin(t*1.51+sign(p.z)*1.69)+.4*sin(t*2.53+6.*p.z);
  p.y+=(.009*arm+.006)*smoothstep(.11,.26,p.x);
  if(id==13.){
   float move=.014*(.5+.5*sin(t*1.07+3.*sign(p.z)));
   if(gait.w>1.)p.y+=move*smoothstep(.179,.248,p.x);
   else p.z-=move*sign(p.z)*smoothstep(.37,.475,p.x);
  }
 }else if(id==11.){
  float a=1.91*t+3.8*p.x+1.24*sign(p.z);
  float tip=smoothstep(.177,.684,p.x);
  p.z+=tip*(.063*sin(a)+.035*sin(.71*t+4.*p.z));
  p.y+=tip*(.045*cos(.77*a)+.036*sin(.92*t));
 }
`
export const shellColor=`
 vec2 u=L.xz+vec2(.193,-.696)*L.y;
 float id=floor(U.x+.5);
 float scale=gait.w>1.?1.26:1.;
 vec2 q=u*scale;
 vec3 chitin=habitatTex(vec2(0.,1.),vec2(.43,.59)+q*vec2(1.57,1.82));
 // Reproject vertically facing shell facets onto their side planes.
 vec3 weight=abs(normalize(cross(dFdx(L),dFdy(L))));
 weight*=weight;
 vec3 front=habitatTex(vec2(0.,1.),vec2(.53,.21)+L.zy*2.71);
 vec3 flank=habitatTex(vec2(0.,1.),vec2(.31,.67)+L.xy*2.19);
 chitin=weight.y*chitin+weight.x*front+weight.z*flank;
 vec3 surface=habitatTex(vec2(0.,1.),vec2(.69,.24)+mat2(3.72,1.21,-1.21,3.72)*(L.xy+L.z*vec2(.68,.52)));
 float m=.69*valueOf(chitin)+.31*n(q*11.);
 float blotch=valueOf(surface);
 float grain=n(q*588.);
 float holes=smoothstep(.65,.892,n(q*233.+m));
 float freckles=smoothstep(.73,.9,n(q*112.3+7.*m));
 float stripe=0.;
 if(id==14.){
  float band=542.*(L.x-.32*L.z*L.z)+m*5.+1.63*sin(abs(L.z)*115.);
  stripe=smoothstep(.26,.92,sin(band))*smoothstep(.26,.59,blotch);
 }
 float h=.00102*m+.00093*blotch+.000137*grain+.00015*stripe-.000104*holes;
 vec3 bent=microNormal(P,norm,h);
 float key=sat(dot(bent,sun));
 float gloss=sat(dot(reflect(rd,bent),sun));
 float edge=pow(sat(1.+dot(rd,bent)),2.);
 float ventral=smoothstep(.01,.126,L.y);
 float pulse=caustic(P,2.6);
 vec3 scan=chitin*.73+surface*.27;
 vec3 albedo=mix(B,scan,gait.w>1.?.58:.746);
 albedo*=.74+.294*grain+.31*blotch-.29*holes;
 albedo+=vec3(.52,.46,.254)*(.31*stripe+.176*freckles);
 if(id>=6.&&id<=9.){
  albedo+=vec3(.182,.107,.024)*smoothstep(.4,.77,blotch);
  albedo+=vec3(.22,.24,.17)*smoothstep(.55,.93,sin(247.*L.z+104.*L.x+5.*m));
 }
 if(id==10.||id==13.){
  albedo+=vec3(.166,.051,.026)*(.35+blotch);
  if(gait.w>1.)albedo+=vec3(.28,.202,.17)*(1.-smoothstep(.024,.108,abs(L.z)));
 }
 if(id==11.)albedo+=vec3(.26,.116,.04);
 float wide=wideView(d);
 // Broad patches of rusty shell and sun-bleached joint edges survive
 // minification better than the small flecks visible at close range.
 vec3 shellTint=gait.w>1.?vec3(1.42,.87,.68):vec3(1.27,1.05,.82);
 albedo*=mix(vec3(1.),shellTint,.37+.63*wide);
 if((id>=6.&&id<=11.)||id==13.)albedo+=vec3(.069,.052,.036)*wide;
 float fill=sat(dot(bent,normalize(vec3(-.239,.655,.68))));
 vec3 illumination=vec3(.369,.417,.44)+vec3(.286,.419,.49)*top+.51*key+.162*pulse+vec3(.451,.374,.25)*fill;
 col=albedo*illumination*(.78+.22*ventral);
 col+=albedo*(vec3(.231,.299,.336)+.197*top+.114*fill)*wide;
 col+=vec3(.13,.174,.183)*edge*(.25+.75*top);
 col+=vec3(.755,.88,.92)*(.113*pow(gloss,18.)+.352*pow(gloss,118.))*(.41+.67*grain);
 if(id==12.){
  float glint=sat(dot(reflect(rd,norm),normalize(vec3(.13,.96,.29))));
  col=B+vec3(.35,.614,.643)*(.92*pow(glint,21.)+.14*edge+.067*top);
 }
 col=mix(col,vec3(.007,.21,.31),smoothstep(8.,27.,d)*.48);
`

// Shadows stay in the ship's heeled frame, independent of the observer.
export const deckLight=`
 vec3 board=(toDeck*vec4(L,1.)).xyz;
 bool crab=board.x>0.;
 vec4 gait=crab?crabGait:lobsterGait;
 vec3 q=board-(crab?crabBase:lobsterBase);
 q.x-=gait.x*sin(gait.y*t);
 float c=cos(gait.z),s=sin(gait.z);
 vec2 uv=mat2(c,s,-s,c)*q.xz/(crab?shellScale.x:shellScale.y);
 float x=uv.x,z=abs(uv.y);
 vec2 wood=vec2(board.x+.32*board.z,board.z-.174*board.y);
 float wash=.66*n(wood*6.5)+.34*n(wood*19.);
 float grain=fb(wood*vec2(5.,152.)+wash*vec2(2.,3.));
 float salt=n(wood*483.);
 float moss=.68*n(wood*47.37)+.32*n(wood*102.);
 vec3 timber=mix(vec3(.088,.102,.073),vec3(.48,.308,.173),smoothstep(.24,.79,grain));
 timber=mix(timber,vec3(.105,.227,.169),smoothstep(.416,.71,wash+.176*moss));
 vec3 crust=habitatTex(vec2(1.,1.),wood*.89);
 timber*=.5+1.09*valueOf(crust);
 col=U.x>10.?B:timber;
 col*=vec3(.69,.823,.873)*(.59+.34*top+.28*facing+.19*caustic(P,2.6))*(.62+.46*moss+.24*salt);
 vec2 body=vec2(x,z)/(crab?vec2(.15,.168):vec2(.268,.133));
 vec2 hand=(vec2(x,z)-(crab?vec2(.174,.111):vec2(.338,.117)))/(crab?vec2(.063,.086):vec2(.133,.076));
 vec2 feet=vec2(x,z)/(crab?vec2(.204,.34):vec2(.264,.263));
 float shade=.86*exp(-1.64*dot(body,body))+.59*exp(-1.97*dot(hand,hand))+.43*exp(-dot(feet,feet));
 col*=1.-min(.844,shade);
 col=mix(col,vec3(.035,.207,.27),.22*wideView(d)+smoothstep(6.,28.,d)*.38);
`
