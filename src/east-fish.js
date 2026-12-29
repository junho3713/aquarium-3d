import {pondFish} from './pond-fish.js'
import {body,eye,eyeLight,ink,crease,shade} from './east-sculpt.js'
import {section} from './anatomy.js'
const {sin,cos,PI,sqrt}=Math
const silver=[.723,.744,.633]
const mud=[.353,.309,.184],rock=[.462,.415,.294]
const outlines={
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
 if(id==='archer'){
  fan(k,[[-.259,.055],[-.27,.009],[-.254,-.04]],
   [[-.489,.123],[-.47,.073],[-.454,.014],[-.469,-.049],[-.489,-.096]],c,2,18)
 }else{
  fan(k,[[-.267,-.039],[-.284,-.068],[-.269,-.089]],
   [[-.43,.006],[-.481,-.016],[-.502,-.051],[-.489,-.096],[-.444,-.11]],c,2,16)
 }
}
function archer(k){
 const side=body(k,outlines.archer,silver,0,4,32),fin=[.69,.603,.334]
 caudal(k,'archer',fin)
 fan(k,[[.039,.103],[-.138,.089],[-.234,.043]],
  [[.023,.161],[-.101,.173],[-.182,.154],[-.228,.11],[-.25,.059]],fin,1,15)
 fan(k,[[.067,-.129],[-.108,-.098],[-.226,-.039]],
  [[.012,-.192],[-.126,-.186],[-.228,-.119],[-.252,-.062]],fin,1,16)
 for(const s of [-1,1]){
  eye(k,s,.362,.029,side,.025,shade(silver,1.01),[.717,.603,.267])
  const gill=[[.309,.081,.16],[.244,.027,1],[.26,-.056,1],[.32,-.085,.06]]
  crease(k,s,side,gill,.00186,shade(silver,.581))
  crease(k,s,side,gill.map(([x,y,w])=>[x+.007,y,w]),.0037,shade(silver,.982))
  const jaw=[[.35,-.021,.03],[.393,-.018,.76],[.463,.021,1],[.49,.042,.69]]
  crease(k,s,side,jaw,.00218,shade(silver,.279))
  const z=.067,h=-.035
  fan(k,[[.25,h,z],[.231,h-.031,z*.97]],
   [[.068,h-.024,z+.088],[.049,h-.058,z+.083],[.087,h-.111,z+.063],[.159,h-.119,z+.041]],fin,4,13,s,-.006)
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
 if(id==='koi'||id==='goldfish')return pondFish(id)
 const land=id==='mudskipper'||id==='rockskipper'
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
   col*=1.+flank*(tone-.609)*.824;
   col+=flank*vec3(.11,.14,.166)*smoothstep(.691,.87,tone);
   float cover=abs(L.x-.271-.067*abs(U.y));
   col*=1.-.166*exp(-49.*cover);
   wet=.473+.27*flank;
  `
 const fin=land?`
   if(part==3.)col=mix(col,vec3(.212,.268,.224),smoothstep(.107,.158,L.y));
   if(part==4.)col=mix(col,dermis,.726*(1.-smoothstep(.041,.108,-L.y)));
  `:`col*=1.-.63*smoothstep(.084,.138,L.y);`
 return {
  shape:k=>land?goby(k,id):archer(k),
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
   float t1=age*4.39+9.13*p.x-.86*cos(.91*age);
   float reach=max(.0,.174-p.x);
   float amp=.317*reach*reach;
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
