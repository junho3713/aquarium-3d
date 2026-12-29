import {pondFish} from './pond-fish.js'
import {shoreGoby} from './shore-gobies.js'
import {body,eye,eyeLight,crease,shade} from './east-sculpt.js'
import {section} from './anatomy.js'
const {sin,cos,PI}=Math
const silver=[.674,.748,.697]

// The axis of the last five rings follows the gape from the hinge to
// the upturned lip. The top lip is also the ballistic origin in archer-hunt.
const outline=[
 [-.297,.003,.041,.014,.042],[-.231,.004,.054,.026,.065],[-.165,.009,.084,.044,.119],
 [-.057,.011,.107,.063,.158],[.067,.009,.12,.077,.175],[.176,.003,.121,.083,.163],
 [.262,-.009,.119,.081,.127],[.351,-.021,.112,.067,.069],[.393,-.013,.093,.057,.051],
 [.429,.004,.066,.044,.04],[.463,.026,.032,.029,.028],[.484,.039,.009,.015,.012],
 [.49,.042,.0003,.0007,.0005]
]

// Membrane between splayed fin rays. Use the interpolated ray number for
// anti-aliased striations instead of duplicating thin cylinders per ray.
function fan(k,base,edge,c,tag,rays,side=0,fold=0){
 const n=3*rays
 const mesh=k.grid(n,6,(u,v)=>{
  const [x,y,z=0]=section(base,u),[a,b,d=0]=section(edge,u)
  const wave=sin(PI*v)*sin(PI*u)
  const fray=1-.016*v**3*(1-cos(2*PI*rays*u))
  v*=fray
  return [x+(a-x)*v,.0028*v*v*cos(2*PI*rays*u)+y+(b-y)*v+fold*wave,
   (side||1)*(z+(d-z)*v+.014*wave+.003*sin(5*PI*u)*v*v+.0018*cos(PI*2*rays*u)*v)]
 })
 k.add(mesh,c,tag,(x,y,z,i)=>rays*(i%(n+1))/n)
}
function archer(k){
 const side=body(k,outline,silver,0,4,32)
 const fin=[.63,.612,.439],paired=[.653,.691,.549]
 fan(k,[[-.254,.048],[-.27,.002],[-.254,-.044]],
  [[-.493,.113],[-.47,.078],[-.441,.013],[-.466,-.058],[-.485,-.105]],fin,2,17)
 // Close-set rear dorsal and anal fans, with their short spiny leading rays.
 fan(k,[[.071,.118],[.009,.112],[-.146,.089],[-.229,.047]],
  [[.052,.171],[.026,.16],[-.027,.181],[-.123,.179],[-.204,.138],[-.248,.064]],fin,1,15)
 fan(k,[[.043,-.149],[-.109,-.117],[-.228,-.05]],
  [[.013,-.201],[-.093,-.201],[-.193,-.157],[-.234,-.109],[-.25,-.068]],fin,1,16)
 for(const s of [-1,1]){
  eye(k,s,.36,.033,side,.0272,shade(silver,.78),[.754,.672,.374],.966)
  const gill=[[.311,.084,.06],[.267,.059,.58],[.245,.003,1],[.254,-.073,.91],[.299,-.102,.05]]
  crease(k,s,side,gill,.00174,shade(silver,.43))
  crease(k,s,side,gill.map(([x,y,w])=>[x+.006,y,w]),.00369,shade(silver,1.13))
  crease(k,s,side,[[.342,.011,.08],[.295,-.01,.65],[.291,-.063,.05]],.00165,shade(silver,.58))
  const jaw=outline.slice(7).map(([x,y],i)=>[x,y,[.04,.72,1,.98,.9,.58][i]])
  crease(k,s,side,jaw,.00226,[.104,.085,.066])
  crease(k,s,side,jaw.map(([x,y,f])=>[x,y-.004*f,f]),.0039,[.726,.663,.514],8)
  k.oval(.431,.042,s*side(.431,.042),.0044,.002,.0018,[.17,.147,.07],7,-.42,8,5)
  fan(k,[[.243,-.028,.077],[.228,-.059,.076]],
   [[.062,-.056,.162],[.054,-.08,.156],[.087,-.118,.135],[.145,-.138,.109]],paired,4,13,s,-.006)
  fan(k,[[.166,-.148,.034],[.126,-.147,.03]],
   [[.033,-.184,.049],[.097,-.189,.043]],paired,3,6,s)
 }
}

const skin=`
 if(part==0.){
  float flank=1.-smoothstep(.209,.272,L.x+.014*mottling-.149*L.y);
  float back=smoothstep(.06,1.,U.y);
  float brush=mottling-.5;
  // Broad shoulders taper to different depths, with small breaks from
  // the underlying scales. Let narrow boundaries soften at a distance.
  float x=L.x+.018*U.y+.011*brush+.003*sin(3.1*individual+11.*U.y);
  float edge=max(.003,.75*fwidth(x));
  float h=U.y+.174*brush;
  float mask=min(abs(x-.37)-.036*smoothstep(.23,.9,h),
                 abs(x-.183)-.053*smoothstep(-.51,.61,h));
  mask=min(mask,abs(x-.004)-.049*smoothstep(-.68,.45,h));
  mask=min(mask,abs(x+.143)-.037*smoothstep(-.43,.63,h));
  mask=min(mask,abs(x+.249)-.031*smoothstep(-.14,.79,h));
  float band=1.-smoothstep(.0,2.*edge,mask+edge+.003*(tone-.51));
  band*=smoothstep(-.61,-.371,h+.12*sin(38.*x+.9));
  band*=.891+.098*flank+.044*brush;
  col=mix(vec3(.974,.943,.836),vec3(.671,.759,.713),smoothstep(-.91,.44,U.y));
  col=mix(col,vec3(.274,.369,.319),back*.916);
  col*=.947+.068*dust+.064*brush;
  col+=vec3(.067,.111,.139)*smoothstep(.45,.789,mottling)*(1.-flank);
  col=mix(col,vec3(.051,.066,.065)+.048*mottling,band);
  col*=1.+flank*(tone-.609)*.563;
  col+=flank*(1.-.75*band)*vec3(.093,.113,.134)*smoothstep(.659,.893,tone);
  col*=1.-.126*exp(-64.*abs(L.x-.249-.061*abs(U.y)));
  // The first row below the seam reveals the darker inside of the mouth.
  float gum=smoothstep(.36,.45,L.x)*(1.-smoothstep(.083,.187,abs(U.y+.087)));
  col=mix(col,vec3(.17,.089,.057),gum);
  wet=.437+.232*flank;
 }else if(part>=1.&&part<=4.){
  float fade=1.-smoothstep(.216,1.,fwidth(U.y));
  float ray=pow(.5+.5*cos(6.283*U.y),4.);
  col*=.87+.09*dust+.133*mottling+fade*(ray-.46)*.312;
  col+=vec3(.093,.112,.081)*fade*ray*ray;
  if(part==1.){
   float line=abs(L.y)+.74*L.x*L.x+.071*L.x+.008*(mottling-.5);
   col=mix(col,vec3(.09,.105,.086),smoothstep(.125,.17,line)*.92);
  }
  if(part==2.)col*=1.-.364*smoothstep(.407,.486,-L.x);
  wet=.286;
 }
 ${eyeLight}
`

const motion=`
 float spit=gl_InstanceID==0?archerSpit:0.;
 float bite=gl_InstanceID==0?archerBite:0.;
 float breath=.5+.5*sin(4.89*age);
 float gill=(.036*breath+.032*spit+.075*bite)*exp(-pow(abs(26.*(p.x-.254)),2.));
 p.z*=1.+gill;
 if(part==0.||part==8.){
  float jaw=part==8.?1.:smoothstep(.0,.183,-U.y);
  float open=jaw*smoothstep(.352,.489,p.x)*(.003*breath+.011*spit+.057*bite);
  p.xy-=vec2(.21*open,open);
  p.y-=.011*bite*smoothstep(.06,.124,-p.y)*smoothstep(.12,.28,p.x);
 }
 // Ease the tail into a glide while sighting along the upper lip.
 float effort=.5+.5*sin(.91*age+.84*sin(1.31*age+individual));
 float t1=age*4.39+9.13*p.x-.86*cos(.91*age);
 float reach=max(.0,.174-p.x);
 float push=finDrive[gl_InstanceID];
 float amp=.317*reach*reach*push*(.42+.58*effort);
 p.z+=amp*sin(t1);
 norm.x-=norm.z*(amp*9.13*cos(t1)-reach*.65*push*(.42+.58*effort)*sin(t1));
 if(part==4.){
  float scull=.024*sin(5.71*age+4.*p.x)+.026*spit-.027*bite;
  p.z+=sign(L.z)*scull*smoothstep(.0,.17,.238-p.x);
 }
 if(part==2.){
  float tip=smoothstep(.179,.537,-p.x)*(.24+.76*push);
  p.y+=.021*sin(4.17*age+8.4*p.x+6.24*p.y)*tip;
  p.z+=.026*tip*sin(5.21*age+5.31*p.x+11.17*p.y+sign(L.z)*.216);
 }
`
export function fish(id){
 if(id==='koi'||id==='goldfish')return pondFish(id)
 if(id==='mudskipper'||id==='rockskipper')return shoreGoby(id)
 return {shape:archer,skin,motion}
}
