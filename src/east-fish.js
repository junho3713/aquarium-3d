import {mealPeriod} from './pond-motion.js'
import {body,eye,eyeLight,ink,crease,shade} from './east-sculpt.js'
import {section} from './anatomy.js'
const {sin,cos,PI,sqrt}=Math
const pearl=[.936,.885,.782],saffron=[.942,.422,.078],silver=[.723,.744,.633]
const mud=[.353,.309,.184],rock=[.462,.415,.294]
const outlines={
 koi:[
  [-.322,.007,.026,.009,.028],[-.283,.004,.047,.028,.048],[-.198,.007,.062,.048,.076],
  [-.088,.008,.094,.075,.103],[.037,.012,.112,.092,.126],[.154,.012,.117,.094,.134],
  [.251,.006,.11,.089,.113],[.336,.002,.085,.076,.086],[.391,-.004,.061,.063,.066],
  [.437,-.019,.041,.049,.043],[.468,-.029,.029,.034,.026],[.48,-.03,.022,.024,.017],[.484,-.03,.002,.002,.001]
 ],
 goldfish:[
  [-.17,.021,.026,.013,.023],[-.123,.028,.049,.039,.059],[-.059,.031,.087,.071,.119],
  [.031,.018,.15,.109,.177],[.117,.011,.176,.134,.191],[.205,.012,.174,.137,.189],
  [.284,.014,.139,.114,.151],[.331,.009,.101,.094,.109],[.384,.002,.079,.069,.074],
  [.423,.001,.049,.053,.048],[.452,.01,.027,.035,.029],[.463,.012,.013,.022,.017],[.47,.012,.001,.001,.001]
 ],
 archer:[
  [-.295,.01,.043,.014,.042],[-.235,.01,.049,.021,.052],[-.165,.016,.082,.045,.109],
  [-.053,.019,.098,.064,.144],[.068,.023,.096,.073,.168],[.18,.023,.085,.077,.173],
  [.272,.021,.078,.074,.143],[.357,.019,.068,.061,.098],[.43,.032,.037,.043,.067],
  [.468,.039,.018,.026,.033],[.491,.042,.005,.005,.006]
 ],
 mudskipper:[
  [-.316,-.066,.022,.011,.034],[-.246,-.066,.038,.026,.034],[-.101,-.059,.048,.042,.041],
  [.011,-.039,.068,.061,.062],[.126,-.019,.076,.074,.074],[.221,.009,.079,.096,.086],
  [.303,.028,.084,.104,.087],[.374,.047,.082,.091,.086],[.434,.052,.058,.077,.058],
  [.47,.05,.033,.047,.034],[.487,.051,.005,.006,.005]
 ],
 rockskipper:[
  [-.34,-.079,.015,.009,.024],[-.244,-.076,.032,.019,.026],[-.085,-.064,.044,.045,.041],
  [.034,-.046,.061,.062,.052],[.16,-.03,.066,.067,.065],[.26,-.004,.07,.076,.067],
  [.318,.016,.076,.079,.077],[.393,.023,.068,.076,.063],[.437,.028,.054,.064,.05],
  [.468,.036,.026,.04,.029],[.481,.035,.002,.001,.003]
 ]
}

// Membrane between splayed fin rays. Use the interpolated ray number for
// anti-aliased striations instead of duplicating thin cylinders per ray.
function fan(k,base,edge,c,tag,rays,side=0,fold=0){
 const n=3*rays
 const mesh=k.grid(n,8,(u,v)=>{
  const [x,y,z=0]=section(base,u),[a,b,d=0]=section(edge,u)
  const wave=sin(PI*v)*sin(PI*u)
  const fray=1-.016*v**3*(1-cos(2*PI*rays*u))
  v*=fray
  return [x+(a-x)*v,.0028*v*v*cos(2*PI*rays*u)+y+(b-y)*v+fold*wave,
   (side||1)*(z+(d-z)*v+.014*wave+.003*sin(5*PI*u)*v*v+.0018*cos(PI*2*rays*u)*v)]
 })
 k.add(mesh,c,tag,(x,y,z,i)=>rays*(i%(n+1))/n)
}
function caudal(k,id,c){
 if(id==='goldfish'){
  for(const s of [-1,1]){
   fan(k,[[-.108,.063,.008],[-.135,.036,.021],[-.137,-.013,.01]],
    [[-.513,.196,.088],[-.499,.131,.126],[-.408,.056,.153],[-.382,-.024,.155],[-.481,-.153,.136],
     [-.557,-.216,.108],[-.417,-.2,.091],[-.292,-.151,.081]],c,2,23,s,.046)
  }
 }else if(id==='koi'){
  fan(k,[[-.28,.043],[-.3,.005],[-.281,-.037]],
   [[-.487,.147],[-.473,.095],[-.436,.048],[-.411,.005],[-.443,-.052],[-.488,-.131],[-.43,-.11]],c,2,21)
 }else if(id==='archer'){
  fan(k,[[-.259,.055],[-.27,.009],[-.254,-.04]],
   [[-.489,.123],[-.47,.073],[-.454,.014],[-.469,-.049],[-.489,-.096]],c,2,18)
 }else{
  fan(k,[[-.267,-.039],[-.284,-.068],[-.269,-.089]],
   [[-.43,.006],[-.481,-.016],[-.502,-.051],[-.489,-.096],[-.444,-.11]],c,2,16)
 }
}
function swimmer(k,id){
 const koi=id==='koi',archer=id==='archer'
 const c=archer?silver:koi?pearl:saffron
 const side=body(k,outlines[id],c,0,4,32)
 const fin=koi?[.839,.772,.643]:archer?[.69,.603,.334]:[.946,.515,.144]
 caudal(k,id,fin)
 if(archer){
  fan(k,[[.039,.103],[-.138,.089],[-.234,.043]],
   [[.023,.161],[-.101,.173],[-.182,.154],[-.228,.11],[-.25,.059]],fin,1,15)
  fan(k,[[.067,-.129],[-.108,-.098],[-.226,-.039]],
   [[.012,-.192],[-.126,-.186],[-.228,-.119],[-.252,-.062]],fin,1,16)
 }else if(koi){
  fan(k,[[.174,.103],[.012,.114],[-.118,.084],[-.244,.05]],
   [[.134,.204],[.077,.196],[.007,.166],[-.157,.122],[-.257,.069]],fin,1,23)
  fan(k,[[-.076,-.078],[-.194,-.055]],[[-.195,-.16],[-.229,-.124],[-.254,-.072]],fin,1,9)
 }else{
  fan(k,[[.234,.162],[.127,.167],[.019,.15],[-.095,.068]],
   [[.148,.288],[.129,.291],[.057,.268],[-.024,.212],[-.11,.17],[-.15,.128],[-.163,.086]],fin,1,17)
 }
 for(const s of [-1,1]){
  const x=archer?.362:koi?.377:.358,y=archer?.029:koi?.003:.02
  eye(k,s,x,y,side,archer?.025:koi?.0142:.0193,shade(c,1.01),archer?[.717,.603,.267]:[.636,.446,.193])
  const gill=archer?[[.309,.081,.16],[.244,.027,1],[.26,-.056,1],[.32,-.085,.06]]:
   koi?[[.308,.072,.04],[.268,.018,1],[.276,-.048,1],[.32,-.081,.04]]:
    [[.307,.108,.03],[.269,.037,1],[.279,-.056,1],[.346,-.077,.05]]
  crease(k,s,side,gill,.00186,shade(c,.581))
  crease(k,s,side,gill.map(([x,y,w])=>[x+.007,y,w]),.0037,shade(c,.982))
  const jaw=archer?[[.35,-.021,.03],[.393,-.018,.76],[.463,.021,1],[.49,.042,.69]]:
   koi?[[.403,-.038,.05],[.436,-.046,.76],[.474,-.032,1],[.483,-.03,.56]]:
   [[.395,-.018,.03],[.432,-.017,.67],[.455,.006,1],[.468,.012,.8]]
  crease(k,s,side,jaw,.00218,shade(c,.279))
  if(!archer){
   crease(k,s,side,jaw.map(([x,y,w])=>[x,y+.006*w,w]),.0063,shade(c,.86))
   if(koi){
    k.line([[.434,-.036,s*.043],[.407,-.066,s*.053,.77],[.362,-.096,s*.061,.15]],.0037,fin,8,6,3)
    k.line([[.458,-.027,s*.038],[.423,-.065,s*.054,.12]],.0031,fin,8)
   }
  }
  const z=archer?.067:koi?.082:.117,h=koi?-.029:archer?-.035:-.048
  fan(k,[[.25,h,z],[.231,h-.031,z*.97]],
   [[.068,h-.024,z+.088],[.049,h-.058,z+.083],[.087,h-.111,z+.063],[.159,h-.119,z+.041]],fin,4,13,s,-.006)
  if(!archer){
   const b=koi?-.098:-.144
   fan(k,[[.081,b+.033,.035],[.033,b+.032,.028]],[[.001,b-.082,.097],[-.108,b-.098,.074],[-.084,b-.025,.05]],fin,4,8,s)
  }
 }
}

function goby(k,id){
 const blue=id==='mudskipper'
 const c=blue?mud:rock,b=blue?.052:.032
 const side=body(k,outlines[id],c,0,4,36)
 caudal(k,id,shade(c,1.25))
 fan(k,[[.081,.036],[-.047,-.002],[-.222,-.047]],
  [[.056,.079],[-.109,.041],[-.224,.001],[-.267,-.023]],shade(c,1.24),1,14)
 fan(k,[[.277,b+.038],[.194,b+.017],[.099,b-.018]],
  blue?[[.241,.186],[.204,.179],[.14,.119],[.04,.07],[.056,.02]]:
   [[.237,.108],[.198,.11],[.13,.086],[.091,.053],[.069,.009]],shade(c,1.39),3,9)
 for(const s of [-1,1]){
  // An elongated bony orbit slopes into the cheek and bridge.
  // Sink the lower half into the head, leaving only the raised crown.
  const w=blue?.04:.036,cy=b+.054
  k.surface(25,28,(u,a)=>{
   const x=.368+.092*cos(PI*u),q=sin(PI*u)
   const y=cy-.012+.058*q*sin(a)+.009*cos(PI*u)
   return k.V(x,y,s*(w+q*(.039-.009*sin(a))*cos(a)))
  },c,5)
  const orbit=(x,y)=>{
   const v=(x-.368)/.092,q=sqrt(Math.max(0,1-v*v)),u=(y-cy+.012-.009*v)/.058
   return w+sqrt(Math.max(0,q*q-u*u))*(.039-.009*u/Math.max(.01,q))
  }
  eye(k,s,.386,cy+.009,orbit,blue?.0182:.0176,shade(c,.933),[.415,.307,.147],.905)
  const jaw=[[.318,b-.038,.04],[.358,b-.033,.41],[.406,b-.021,.82],
   [.438,b-.014,.94],[.461,b-.011,.76],[.474,b-.01,.21]]
  crease(k,s,side,jaw,.00216,shade(c,.427))
  crease(k,s,side,jaw.map(([x,y,f])=>[x,y-.0047*f,f]),.00414,shade(c,1.078))
  crease(k,s,side,[[.283,b+.023,.03],[.228,b-.018,1],[.246,b-.067,.18]],.0031,shade(c,.56))
  crease(k,s,side,[[.291,b+.022,.09],[.237,b-.019,1],[.257,b-.069,.17]],.0063,shade(c,1.09))
  k.oval(.448,b+.021,s*side(.448,b+.021),.0052,.0023,.003,shade(c,.316),7,-.32)
  k.sweep([[.236,-.008,s*.064,.042],[.199,-.023,s*.102,.036],[.167,-.064,s*.134,.029],
   [.179,-.083,s*.149,.021]],shade(c,1.16),4,14,4)
  fan(k,[[.16,-.069,.128],[.185,-.081,.151]],
   [[.064,-.098,.162],[.103,-.112,.2],[.174,-.114,.208],[.229,-.11,.189]],shade(c,1.39),4,13,s)
 }
}

const fishSkin=`
 float region=individual*3.754;
 vec2 texel=L.xy+L.z*vec2(.236,.267);
 if(part==0.){
  PAINT
  DETAIL
 }else if(part==1.||part==2.||part==3.||part==4.){
  float fade=1.-smoothstep(.216,1.,fwidth(U.y));
  float ray=pow(.5+.5*cos(6.283*U.y),4.);
  col*=.846+.126*dust+.139*mottling+fade*(ray-.46)*.217;
  col+=vec3(.058,.066,.046)*fade*pow(ray,2.)*(.46+.54*mottling);
  FIN
  wet=.26;
 }
 ${eyeLight}
`
const patterns={
 koi:`
  float paint=fb(texel*8.15+region)+.109*(mottling-.5)+.046*(dust-.5);
  float soot=fb(texel*12.323+71.+region)+.118*(mottling-.51);
  float type=mod(individual,5.);
  vec3 hi=type==2.?vec3(1.,.639,.117):vec3(.992,.21,.046);
  float blaze=smoothstep(.475,.531,paint-.09*smoothstep(.4,.5,L.x));
  if(type==3.)blaze=1.-smoothstep(.058,.098,length((L.xy-vec2(.317,.083))*vec2(1.,1.47)));
  if(type==4.)blaze=.85+.15*mottling;
  col=mix(B,hi,blaze);
  if(type==0.||type==1.||type==4.)col=mix(col,vec3(.092,.088,.081),smoothstep(.572,.632,soot));
  col=mix(col,B,.641*smoothstep(.497,.994,-U.y));
 `,
 goldfish:`
  vec3 base=mix(vec3(.908,.201,.037),vec3(1.,.674,.084),.39+.25*cos(region)+.214*mottling);
  if(mod(individual,5.)==2.)base=mix(base,vec3(.963,.881,.751),smoothstep(.438,.519,fb(texel*6.+region)));
  col=mix(base,vec3(.993,.711,.387),.75*smoothstep(.03,.98,-U.y));
 `,
 archer:`
  float x=L.x+.027*U.y+.012*(mottling-.5);
  float wedge=min(abs(x-.368),min(abs(x-.214),min(abs(x-.038),min(abs(x+.124),abs(x+.246)))));
  float stripe=1.-smoothstep(.024,.035,wedge-.014*U.y);
  col=mix(vec3(.977,.927,.801),vec3(.481,.55,.429),smoothstep(-.541,1.,U.y));
  col=mix(col,vec3(.089,.097,.071),stripe*smoothstep(-.68,-.18,U.y+sin(31.*x)*.14));
 `
}
function markings(blue){
 return `
  float bars=sin(48.*L.x+4.*L.y+2.16*mottling);
  vec3 skinTint=${blue?'dermis':'mix(dermis,vec3(tone),.837)*vec3(1.15,1.09,.83)'};
  col=mix(col,skinTint,.813);
  col*=.851+.258*mottling-.316*smoothstep(.14,.91,bars);
  col=mix(col,vec3(.738,.667,.526),.779*smoothstep(.34,1.,-U.y));
  wet=.716;
 `
}
export function fish(id){
 const land=id==='mudskipper'||id==='rockskipper'
 const long=id==='goldfish'
 const detail=land?`
   col*=.894+.183*dust;
  }else if(part==5.){
   col=mix(B,dermis,.74)*(.851+.238*mottling-.301*smoothstep(.14,.91,sin(48.*L.x+4.*L.y+2.16*mottling)));
   col*=1.-.139*smoothstep(.073,.139,L.y);
  `:`
   float flank=1.-smoothstep(.197,.296,L.x+.023*mottling-.27*L.y);
   float back=smoothstep(.29,1.,U.y);
   col*=.918+.102*dust+.074*mottling-.194*back;
   col+=vec3(.05,.078,.094)*smoothstep(.53,.818,mottling)*(1.-flank);
   col*=1.+flank*(tone-${long?'.468':'.609'})*${long?'.89':'.824'};
   ${long?'col=mix(col,dermis,.32*flank);col=mix(col,vec3(.931,.721,.506),.39*smoothstep(.47,.993,-U.y));':''}
   col+=flank*vec3(.11,.14,.166)*smoothstep(.691,.87,tone);
   float cover=abs(L.x-.271-.067*abs(U.y));
   col*=1.-.166*exp(-49.*cover);
   wet=.473+.27*flank;
  `
 const fin=land?`
   if(part==3.)col=mix(col,vec3(.212,.268,.224),smoothstep(.107,.158,L.y));
   if(part==4.)col=mix(col,dermis,.726*(1.-smoothstep(.041,.108,-L.y)));
  `:long?`col=mix(col,vec3(1.,.897,.711),.77*smoothstep(.28,.54,-L.x));`:
   id==='archer'?`col*=1.-.63*smoothstep(.084,.138,L.y);`:''
 return {
  shape:k=>land?goby(k,id):swimmer(k,id),
  skin:fishSkin.replace('PAINT',patterns[id]??markings(id==='mudskipper')).replace('FIN',fin).replace('DETAIL',detail),
  motion:land?`
   float tail=smoothstep(.013,.51,-p.x);
   p.z+=.053*tail*sin(age*2.03+6.331*p.x);
   if(part==3.)p.z+=.024*smoothstep(.068,.18,p.y)*sin(age*2.14);
   float breath=sin(3.17*age);
   p.y+=.0035*smoothstep(-.073,.032,p.y)*breath;
   p.z*=1.+.041*breath*exp(-pow(abs(19.*(p.x-.246)),2.));
   // Draw the eye into the moist socket during a brief, staggered blink.
   if(part==5.||part==21.){
    float phase=mod(age+1.14,8.21);
    float sink=smoothstep(2.03,2.147,phase)*(1.-smoothstep(2.185,2.39,phase));
    p.y-=.053*sink;
    p.z*=1.-.357*sink;
   }
  `:`
   p.z*=1.+.026*sin(4.89*age)*exp(-pow(abs(28.*(p.x-.266)),2.));
   // Ease the tail into a glide between strokes. Surface feeding
   // needs only small corrections from the tail and paired fins.
   float effort=.5+.5*sin(.91*age+.84*sin(1.31*age+individual));
   float t1=age*${long?'5.872':'4.39'}+9.13*p.x-.86*cos(.91*age);
   ${id==='koi'?`
    float meal=mod(brookTime,${mealPeriod}.);
    effort*=1.-(smoothstep(2.3,4.51,meal)-smoothstep(9.8,12.6,meal));
   `:''}
   float reach=max(.0,.174-p.x);
   float amp=${long?'.391':'.317'}*reach*reach;
   float push=finDrive[gl_InstanceID];
   amp*=push*(.42+.58*effort);
   p.z+=amp*sin(t1);
   norm.x-=norm.z*(amp*9.13*cos(t1)-reach*.65*push*(.42+.58*effort)*sin(t1));
   if(part==4.)p.z+=sign(p.z)*.019*sin(5.71*age+4.*p.x)*smoothstep(.0,.17,.238-p.x);
   if(part==2.){
    float tip=smoothstep(.179,.537,-p.x)*(.24+.76*push);
    p.y+=.021*sin(4.17*age+8.4*p.x+6.24*p.y)*tip;
    p.z+=.026*tip*sin(5.21*age+5.31*p.x+11.17*p.y+sign(L.z)*.216);
   }
   p.y-=.006*(1.-smoothstep(-.046,.005,p.y))*smoothstep(.412,.473,p.x)*sin(6.1*age);
  `
 }
}
