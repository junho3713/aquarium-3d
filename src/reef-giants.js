import {schoolMesh,refine} from './school-mesh.js'
import {swimTime} from './swim-rhythm.js'
import {first,step,floorY} from './course.js'

const {sin,cos,PI,sqrt}=Math
// The grouper holds in front of the galleon. The wrasse browses the shelf
// in the coral garden. Slowdowns are integrated into distance, including
// the head-leading part of the turn, so a pause cannot swivel either fish.
export function reefResident(id,loc){
 const wrasse=id==='napoleon',station=first+step*(wrasse?4.5:8.5)
 const length=wrasse?1.36:1.72,level=wrasse?2.36:1.66
 const route=time=>{
  const t=swimTime(time,wrasse?3.24:1.74,wrasse?'graze':'shelter')
  const a=wrasse?t*.257+.27*sin(t*.31)+.27:t*.191+.12*sin(.35*t)-.31
  const x=wrasse?5.41+1.08*cos(a)+.18*sin(.184*t):
    5.91+1.21*cos(a)+.119*cos(.277*t)
  const s=station+(wrasse?1.81:1.74)*sin(a)+.22*sin(.144*t)
  const y=wrasse?level+.325*sin(1.94*a+.71)+.153*cos(.26*t):
    level+.236*cos(a)+.117*sin(.38*t+.71)
  return loc(s,-x,y)
 }
 return {station,offset:-1.64,length,route,height:level-floorY(station),lateral:wrasse?-5.41:-5.91}
}

// Longitudinal profiles, including the jaw, nape, abdomen and peduncle.
// Each profile lists axial position, dorsal and ventral edges and radius.
const grouper=[
 [.496,-.022,-.067,.026],[.485,.001,-.089,.049],[.464,.024,-.108,.065],
 [.429,.044,-.121,.083],[.391,.072,-.133,.096],[.351,.095,-.139,.103],
 [.303,.112,-.146,.107],[.24,.138,-.151,.109],[.153,.154,-.161,.111],
 [.077,.159,-.166,.109],[.012,.157,-.157,.105],[-.066,.146,-.139,.094],
 [-.129,.128,-.109,.077],[-.174,.109,-.089,.06],[-.235,.079,-.059,.047],
 [-.283,.067,-.049,.038],[-.321,.069,-.047,.025],[-.352,.063,-.043,.016]
]
const napoleon=[
 [.495,-.055,-.078,.019],[.483,-.037,-.098,.043],[.465,-.029,-.115,.055],
 [.449,-.023,-.121,.061],[.438,.007,-.124,.067],[.423,.037,-.126,.071],
 [.414,.082,-.129,.074],[.4,.132,-.136,.079],[.37,.164,-.142,.088],
 [.329,.179,-.149,.094],[.267,.177,-.161,.103],[.194,.189,-.17,.107],
 [.093,.195,-.173,.106],[.018,.188,-.17,.096],[-.066,.168,-.149,.083],
 [-.127,.143,-.114,.066],[-.192,.106,-.089,.05],[-.254,.081,-.065,.039],
 [-.304,.072,-.054,.032],[-.333,.074,-.056,.025]
]

function face(mesh,skin,w){
 const {patch,disc}=mesh
 for(const side of [-1,1]){
  // Lens and bony orbit. Turn the outer skirt beneath the cheek.
  const eyeX=w?.334:.373,eyeY=w?.042:.034,rad=w?.022:.021
  const lens=[[0,.012],[.32,.0113],[.57,.0106],[.73,.009],[.81,.006],
   [.85,.0046],[.929,.005],[1.07,.006],[1.19,.0027],[1.36,-.003]]
  disc(lens.length-1,44,(i,v)=>{
   const [r,h]=lens[i],a=2*PI*v
   const x=eyeX+rad*r*cos(a),y=eyeY+rad*.96*r*sin(a)
   const lift=h*(1+.21*sin(a)*r)
   return [x,y,side*(skin(x,y)+lift),7+.74*v,r]
  })
  // A breathing overlap with the leading edge of the pectoral.
  patch(43,16,(u,v)=>{
   const y=(w?.257:.222)*(u-.5)-.013
   const x=(w?.168:.159)+4.15*y*y+.006*sin(u*8.71)+v*.094
   const edge=(1-v)*sin(PI*u)
   const lift=.013*edge+.0016*sin(v*PI)-.0036
   return [x,y,side*(skin(x,y)+lift),.21+.38*v,edge]
  })
  // The gape wraps across the snout. Upper and lower rolls taper together
  // at the mouth corners. The jaw weights are continuous with the chin.
  patch(45,24,(u,v)=>{
   const turn=u*u,q=v*2-1
   const x=.5-(w?.095:.165)*turn
   const seam=w?-.066-.022*turn+.003*sin(9*u):-.041-.041*turn-.01*sin(PI*turn)
   const y=seam+q*(w?.029:.018)*(1-.76*turn)
   const profile=(.002+(w?.0109:.0076)*sin(PI*Math.abs(q))-.0047*q**6)*(1-turn)
   const z=skin(x,y)*Math.min(1,u/.194)
   return [x+profile*(1-u)+.0027*(1-turn),y,side*(z+profile*sqrt(u)),8+.77*u,v]
  })
 }
}
export function residentMesh(id){
 const w=id==='napoleon',m=schoolMesh()
 const skin=m.trunk(refine(w?napoleon:grouper,4),[.5,w?-.066:-.044,0],
   [w?-.351:-.365,.01,0],40)
 face(m,skin,w)
 // The spiny section gives way to a rounded soft dorsal web.
 const back=[]
 const count=w?9:11
 for(let i=0;i<=count;i++){
  const u=i/count,x=(w?.222:.192)-.251*u
  const root=(w?.182:.142)-.021*(1-u)**2-.006*u*u
  const h=root+(w?.063:.071)+.016*sin(u*PI)-.017*(1-u)**4
  back.push([x,root,0,x-.043,h,0])
  if(i<count)back.push([x-.012,root,0,x-.055,h-(w?.006:.013),0])
 }
 back.push([-.092,w?.142:.121,0,-.145,w?.239:.217,.002],
  [-.153,.098,0,-.224,w?.197:.205,.006],
  [-.204,.068,0,-.259,w?.15:.171,.007],
  [-.237,.048,0,-.269,w?.118:.112,.003],
  [-.263,.042,0,-.268,.076,0])
 m.fin(1,back,1,3,9,.009)
 m.fin(2,[
  [.006,-.12,0,-.031,w?-.191:-.162,0],[-.058,-.107,0,-.143,w?-.19:-.172,.002],
  [-.128,-.074,0,-.21,w?-.17:-.183,.004],[-.171,-.062,0,-.252,-.138,.005],
  [-.221,-.046,0,-.268,-.097,.003],[-.248,-.034,0,-.26,-.057,.001]
 ],1,6,9,.007)
 const fan=[]
 for(let i=0;i<=28;i++){
  const u=i/14-1,tip=w?-.47-.026*u*u:-.5+.074*u*u
  fan.push([-.29+.008*u*u,.01+.051*u,0,tip+.002*cos(33*u),.008+(w?.123:.131)*u,
   .006*sin(4*u)])
 }
 m.fin(3,fan,1,2,9,.006)
 for(const side of [-1,1]){
  m.fin(4,[
   [.178,.018,.09,.066,.025,.132],[.171,.009,.089,-.011,.014,.174],
   [.165,-.004,.088,-.057,-.018,.19],[.155,-.014,.088,-.071,-.057,.192],
   [.146,-.028,.087,-.049,-.096,.174],[.141,-.043,.085,.009,-.118,.142],
   [.138,-.055,.081,.087,-.089,.112]
  ],side,6,10,.022)
  m.fin(5,[
   [.153,-.103,.047,.084,-.185,.081],[.136,-.118,.049,-.017,-.22,.103],
   [.117,-.123,.046,-.061,-.196,.097],[.092,-.117,.031,-.02,-.169,.068]
  ],side,7,8,.011)
 }
 // Picking measures the neutral pose including the tips of the lips.
 return m.finish()
}

export const residentStroke=`
 float part=floor(U.x+.001);
 float vent=.5+.5*sin(t*2.69+.28*sin(t*1.17));
 float thrust=clamp(stroke.y,.14,1.22);
 float sweep=t*3.62+stroke.x+.51*sin(.94*t);
 float flank=sign(p.z);
 if(part==0.)p.z+=flank*.0055*U.y*vent;
 if(part==8.||part==0.){
  float chin=smoothstep(.32,.507,p.x)*(1.-smoothstep(-.101,-.03,p.y));
  if(part==8.)chin=(1.-smoothstep(.22,.7,U.y))*(1.-(U.x-8.));
  p.y-=.0051*vent*chin;
 }
 if(part==4.){
  float paddle=U.y*U.y;
  float beat=2.76*t+.5*flank+.41*sin(.944*t);
  p.z+=flank*paddle*((.021+.035*(1.-thrust))*sin(beat)-.016);
  p.x+=paddle*.026*cos(beat);
  p.y+=paddle*.015*sin(beat-.93);
  norm.x+=.17*paddle*flank*sin(beat);
 }
 if(part==1.||part==2.||part==5.)
  p.z+=.009*U.y*U.y*sin(sweep+4.5*p.x+flank*.16);
 float bend=max(0.,.25-p.x),angle=sweep-6.3*bend;
 float drive=.038+.145*thrust;
 p.z+=drive*bend*bend*sin(angle)+stroke.z*min(0.,p.x)*min(0.,p.x);
 norm.x+=norm.z*(drive*bend*(2.*sin(angle)-6.3*bend*cos(angle))-2.*stroke.z*min(0.,p.x));
`

// Surface coordinates live in the undeformed body. Pattern edges stay
// anchored to the individual scales when a visitor pauses or zooms.
export function residentSkin(id){
 return `
 const bool wrasse=${id==='napoleon'?'true':'false'};
 float part=floor(U.x+.001),x=L.x,y=L.y;
 vec2 pt=vec2(x+.042*abs(L.z),y+.163*(x-.014)*(x-.014));
 float pixel=max(fwidth(x),fwidth(y)),detail=1.-smoothstep(.002,.009,pixel);
 float cheek=smoothstep(.124,.232,x);
 float belly=1.-smoothstep(-.156,-.015,pt.y);
 float back=smoothstep(.015,.19,pt.y);
 vec2 seed=vec2(.34,1.19)*smoothstep(-.057,.057,L.z);
 vec3 salt=ns(423.*pt+seed).rgb-.5;
 vec2 wash=ns(15.6*pt+seed).xy-.5;
 // Scale margins are displaced by their neighbours. The interrupted dark
 // flecks sit under the reflections and are smaller across the face.
 vec2 tiles=pt*(wrasse?vec2(34.,48.):vec2(77.,89.))+.287*wash;
 tiles.x+=.48*mod(floor(tiles.y),2.);
 vec3 tile=ns(floor(tiles)+seed).rgb;
 vec2 cell=fract(tiles)-.5;
 float crest=cell.x+.296-.86*cell.y*cell.y+.067*tile.x;
 float margin=1.-smoothstep(.012,.159,abs(crest));
 float catchLight=1.-smoothstep(.02,.16,abs(crest-.153));
 float relief=(.93-.8*cheek)*detail;
 vec3 skin;
 if(wrasse){
  float bars=.5+.5*sin(37.*pt.x+3.*pt.y+1.06*wash.x);
  skin=mix(vec3(.099,.411,.327),vec3(.273,.661,.586),.55*bars+.31*tile.r+.31*belly);
  skin=mix(skin,vec3(.073,.256,.246),back*.82);
  float dash=length((cell-vec2(.037,.0))*vec2(1.87,.82));
  skin=mix(skin,vec3(.065,.154,.195),(1.-smoothstep(.127,.284,dash))*relief*.44);
  skin+=vec3(.087,.109,.024)*catchLight*relief;
  // Ochre and blue contour lines wind around the hump and skirt the eye.
  vec2 p=L.xy-vec2(.334,.042);
  vec2 warp=p+vec2(.051,.044)*wash+.017*(ns(37.*p).xy-.5);
  float rings=63.*length(warp*vec2(.82,1.18))+.34*sin(warp.x*59.+warp.y*22.);
  float ribbon=1.-smoothstep(.054,.194+min(.25,42.*pixel),abs(fract(rings)-.5));
  vec3 head=mix(vec3(.112,.366,.314),vec3(.206,.587,.489),.59+wash.x-.42*back);
  head=mix(head,vec3(.72,.706,.246),ribbon*(.217+.252*detail)*(1.-.54*belly));
  head+=vec3(.011,.064,.113)*sin(6.283*rings)*detail;
  float streak=p.y-.081*p.x+.003*sin(72.*p.x);
  head*=1.-(1.-smoothstep(.005,.013,min(abs(streak),abs(streak-.027+.035*p.x))))*(1.-smoothstep(-.063,.003,p.x))*.67;
  skin=mix(skin,head,cheek);
  skin=mix(skin,vec3(.569,.732,.564),.51*belly);
 }else{
  // Large, irregular saddles break into ochre islands near the belly.
  float patchy=fb(pt*vec2(12.,17.)+1.82*wash+seed);
  float cloud=fb(43.*pt+seed+wash);
  float lichen=smoothstep(.387,.638,patchy+.32*(cloud-.5));
  skin=mix(vec3(.174,.161,.122),vec3(.503,.472,.346),lichen);
  skin=mix(skin,vec3(.238,.223,.168),back*.54);
  skin=mix(skin,vec3(.739,.702,.566),belly*(.57+.25*wash.x));
  skin+=vec3(.177,.171,.151)*(cloud-.51);
  float pepper=smoothstep(.676,.81,n(pt*99.+wash*2.4+seed));
  skin*=1.-.58*pepper*detail*(.38+.61*cheek);
  skin+=.14*(tile.x-.5)*relief;
 }
 skin*=1.-.246*margin*relief+.17*catchLight*relief;
 skin+=salt*vec3(.107,.103,.093)*detail;
 float eye=0.;
 if(part==0.){
  float line=pt.y-.077-.017*sin(x*8.91);
  skin+=vec3(.077,.075,.052)*(1.-smoothstep(.0002,.0039,abs(line)))*(1.-cheek)*detail;
  float cover=x-(wrasse?.168:.159)-4.15*y*y-.006*sin(8.71*((y+.013)/(wrasse?.257:.222)+.5));
  float hinge=1.-smoothstep(.08,.127,abs(y+.023));
  skin*=1.-.68*hinge*(1.-smoothstep(.001,.008,abs(cover+.003)));
  skin+=vec3(.096,.105,.083)*hinge*(1.-smoothstep(.002,.013,abs(cover-.011)));
  vec2 pore=L.xy-(wrasse?vec2(.412,.006):vec2(.436,.022));
  skin*=1.-.84*(1.-smoothstep(.001,.0049,length(pore*vec2(.69,1.))));
 }else if(part==7.){
  float r=U.y;
  vec2 axis=(L.xy-(wrasse?vec2(.334,.042):vec2(.373,.034)))/.021;
  float angle=atan(axis.y,axis.x);
  float spark=.48+.23*sin(angle*42.)+.19*sin(angle*77.+r*6.)-.46*axis.y;
  vec3 iris=mix(vec3(.206,.135,.056),vec3(.964,.786,.317),sat(spark));
  vec3 lens=mix(vec3(.015,.023,.026),iris,smoothstep(.448,.511,r)*(1.-smoothstep(.723,.812,r)));
  eye=1.-smoothstep(.817,1.03,r);
  lens+=vec3(.136,.226,.285)*smoothstep(.06,.61,axis.y);
  lens+=vec3(.808,.932,1.)*(1.-smoothstep(.018,.147,length(axis-vec2(.21,.207))));
  skin=mix(skin*(.78+.125*sin(angle)),lens,eye);
 }else if(part==8.){
  float roll=abs(2.*U.y-1.);
  float gape=1.-smoothstep(.043,.128,roll);
  vec3 lip=wrasse?vec3(.461,.554,.317):vec3(.56,.479,.382);
  skin=mix(skin,lip,.65*(1.-smoothstep(.38,.98,roll)));
  skin*=.79+.21*sin(3.141593*roll)+.058*sin(U.x*211.);
  skin=mix(skin,vec3(.038,.027,.022),gape*(1.-smoothstep(.42,.77,U.x-8.)));
 }else{
  float u=1.25*(U.x-part),v=U.y;
  float count=part==1.?(wrasse?19.:26.):part==2.?12.:part==3.?18.:17.;
  float ray=u*count+.134*v+.08*sin(v*7.+u*13.);
  float forks=.184*smoothstep(.58,.92,v);
  float blur=clamp(.31*fwidth(ray),.0,.25);
  float web=abs(abs(fract(ray+.5)-.5)-forks);
  float rayLight=1.-smoothstep(.014,.103+blur,web);
  float rim=smoothstep(.906,.997,v);
  if(wrasse){
   skin=mix(vec3(.069,.249,.263),vec3(.193,.505,.494),.49+.29*sin(63.*v+3.1*u+2.44*wash.x));
   if(part==4.)skin=mix(skin,vec3(.692,.729,.254),.51*v);
   skin=mix(skin,vec3(.761,.744,.259),rim*.83);
  }else{
   float spots=smoothstep(.49,.73,n(L.xy*vec2(79.,95.)+.56*wash));
   skin=mix(skin,vec3(.418,.349,.198),.51);
   skin*=1.-.683*spots;
   skin+=vec3(.138,.117,.058)*rim;
  }
  skin*=.76+.117*v+.343*rayLight-.062*cos(6.283*ray);
 }
 vec3 wet=reflect(rd,norm);
 float gleam=pow(sat(dot(wet,normalize(vec3(-.32,1.,.26)))),19.);
 float light=caustic(P,2.16);
 float edge=pow(sat(1.+dot(norm,rd)),3.64);
 col=skin*(.68+.25*top+.27*facing+.37*light);
 col+=vec3(.486,.794,.88)*((.176+.411*eye)*gleam+.082*edge+.046*catchLight*relief);
 col=mix(col,bounceLight(col,norm,rd),.419);
 col=mist(col,rd,max(0.,d-1.11));
 `
}
