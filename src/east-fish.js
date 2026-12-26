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
 const n=2*rays
 const mesh=k.grid(n,8,(u,v)=>{
  const [x,y,z=0]=section(base,u),[a,b,d=0]=section(edge,u)
  const wave=sin(PI*v)*sin(PI*u)
  return [x+(a-x)*v,.0028*v*v*cos(2*PI*rays*u)+y+(b-y)*v+fold*wave,
   (side||1)*(z+(d-z)*v+.009*wave+.004*sin(5*PI*u)*v*v)]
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
   [[.135,.298],[.046,.276],[-.03,.226],[-.156,.166],[-.198,.103]],fin,1,17)
 }
 for(const s of [-1,1]){
  const x=archer?.362:koi?.377:.358,y=archer?.029:koi?.003:.02
  eye(k,s,x,y,side,archer?.028:koi?.016:.024,c,archer?[.717,.603,.267]:[.636,.446,.193])
  const gill=archer?[[.309,.081,.16],[.244,.027,1],[.26,-.056,1],[.32,-.085,.06]]:
   koi?[[.308,.072,.04],[.268,.018,1],[.276,-.048,1],[.32,-.081,.04]]:
    [[.307,.108,.03],[.269,.037,1],[.279,-.056,1],[.346,-.077,.05]]
  crease(k,s,side,gill,.003,shade(c,.37))
  crease(k,s,side,gill.map(([x,y,w])=>[x+.007,y,w]),.005,shade(c,1.12))
  const jaw=archer?[[.35,-.021,.03],[.393,-.018,.76],[.463,.021,1],[.49,.042,.69]]:
   koi?[[.403,-.038,.05],[.436,-.046,.76],[.474,-.032,1],[.483,-.03,.56]]:
   [[.395,-.018,.03],[.432,-.017,.67],[.455,.006,1],[.468,.012,.8]]
  crease(k,s,side,jaw,.0031,ink)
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
  const cy=b+.065,w=blue?.042:.036
  k.oval(.376,cy,s*w,.059,.049,w+.006,c,5,.26,24,14)
  const orbit=(x,y)=>w+(w+.006)*sqrt(Math.max(0,1-((x-.376)/.059)**2-((y-cy)/.049)**2))
  eye(k,s,.388,cy+.008,orbit,.022,c,[.56,.422,.174])
  crease(k,s,side,[[.311,b-.028,.04],[.374,b-.034,.94],[.435,b-.017,1],[.472,b-.002,.62]],.0034,ink)
  crease(k,s,side,[[.281,b+.025,.06],[.229,b-.021,1],[.251,b-.069,.15]],.0037,shade(c,.56))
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
  // Offset alternate rows. Fade out before scale ridges become subpixel.
  vec2 sc=vec2(L.x+.092*L.y,U.y*.176)*vec2(38.,29.);
  float fade=1.-smoothstep(.31,.96,length(fwidth(sc)));
  sc.x+=.5*mod(floor(sc.y),2.);
  vec2 st=fract(sc)-.5;
  float band=st.x+.84*st.y*st.y;
  float lip=smoothstep(.213,.374,band)-smoothstep(.38,.541,band);
  float gleam=smoothstep(.062,.221,band)-smoothstep(.221,.317,band);
  col*=.916+.105*dust+.067*mottling;
  col+=fade*(1.-smoothstep(.218,.309,L.x))*(.068*gleam-.079*lip);
 }else if(part==1.||part==2.||part==3.||part==4.){
  float fade=1.-smoothstep(.216,1.,fwidth(U.y));
  float ray=pow(.5+.5*cos(6.283*U.y),4.);
  col*=.844+.142*dust+.139*mottling+fade*(ray-.5)*.36;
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
  col*=.88+.329*mottling-.331*smoothstep(.14,.91,bars);
  col=mix(col,vec3(.827,.739,.521),.82*smoothstep(.34,1.,-U.y));
  vec2 q=texel*22.2;
  vec2 tile=floor(q);
  float r=length(fract(q)-.226-.55*vec2(n(tile),n(tile-32.1)));
  float a=max(.019,fwidth(r));
  float pearl=(1.-smoothstep(.122-a,.122+a,r))*smoothstep(.367,.62,n(tile+12.));
  col=mix(col,${blue?'vec3(.192,.781,.817)':'vec3(.77,.694,.453)'},pearl);
 `
}
export function fish(id){
 const land=id==='mudskipper'||id==='rockskipper'
 const long=id==='goldfish'
 const fin=land?`
   if(part==3.)col=mix(col,vec3(.212,.268,.224),smoothstep(.107,.158,L.y));
  `:long?`col=mix(col,vec3(1.,.897,.711),.77*smoothstep(.28,.54,-L.x));`:
   id==='archer'?`col*=1.-.63*smoothstep(.084,.138,L.y);`:''
 return {
  shape:k=>land?goby(k,id):swimmer(k,id),
  skin:fishSkin.replace('PAINT',patterns[id]??markings(id==='mudskipper')).replace('FIN',fin),
  motion:land?`
   float tail=smoothstep(.013,.51,-p.x);
   p.z+=.053*tail*sin(age*2.03+6.331*p.x);
   if(part==3.)p.z+=.024*smoothstep(.068,.18,p.y)*sin(age*2.14);
   p.y+=.0035*smoothstep(-.073,.032,p.y)*sin(3.17*age);
  `:`
   float t1=age*${long?'5.872':'4.39'}+9.13*p.x;
   float reach=max(.0,.174-p.x);
   float amp=${long?'.391':'.317'}*reach*reach;
   p.z+=amp*sin(t1);
   norm.x-=norm.z*(amp*9.13*cos(t1)-reach*.65*sin(t1));
   if(part==4.)p.z+=sign(p.z)*.019*sin(5.71*age+4.*p.x)*smoothstep(.0,.17,.238-p.x);
   if(part==2.)p.y+=.018*sin(5.33*age+9.24*p.x)*smoothstep(.219,.51,-p.x);
   p.y-=.006*(1.-smoothstep(-.046,.005,p.y))*smoothstep(.412,.473,p.x)*sin(6.1*age);
  `
 }
}
