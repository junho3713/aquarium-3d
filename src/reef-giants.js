import {schoolMesh,refine} from './school-mesh.js'
import {MathUtils,Vector3} from 'three'
import {reefPilot,pilotPoint} from './reef-behavior.js'
import {first,step,floorY} from './course.js'

const {sin,cos,PI,sqrt}=Math
// Each resident owns a destination and a clock independent of the lens.
export function reefResident(id,seed=0){
 const wrasse=id==='napoleon',station=first+step*(wrasse?4.5:8.5)-(wrasse?0:1.1)
 const level=wrasse?2.36:1.75
 const lateral=wrasse?-5.58:-5.73
 const pilot=reefPilot(id,station,lateral,level,seed)
 const route=time=>pilotPoint(pilot,time,new Vector3())
 return {station,offset:-1.64,length:pilot.profile.length,route,pilot,height:level-floorY(station),lateral}
}

// Longitudinal profiles, including the jaw, nape, abdomen and peduncle.
// Each profile lists axial position, dorsal and ventral edges and radius.
const grouper=[
 [.497,-.035,-.062,.028],[.488,-.009,-.083,.058],[.465,.014,-.099,.078],
 [.434,.037,-.118,.093],[.405,.068,-.137,.102],[.364,.088,-.146,.109],
 [.311,.105,-.157,.116],[.247,.133,-.165,.121],[.162,.159,-.17,.12],
 [.076,.171,-.17,.116],[.003,.17,-.155,.112],[-.067,.156,-.138,.105],
 [-.128,.138,-.112,.09],[-.177,.112,-.093,.073],[-.24,.083,-.06,.058],
 [-.279,.07,-.049,.044],[-.317,.07,-.052,.029],[-.347,.073,-.054,.018]
]
const napoleon=[
 // A rounded brow breaks into the diagonal nasal bridge just above the
 // eye. The chin carries almost as far forward as the upper jaw.
 [.501,-.091,-.093,.002],[.499,-.08,-.108,.023],[.494,-.067,-.124,.04],
 [.483,-.052,-.138,.052],[.463,-.029,-.147,.061],[.441,-.004,-.15,.068],
 [.421,.019,-.152,.073],[.405,.041,-.154,.078],[.397,.062,-.156,.082],
 [.391,.088,-.158,.086],[.379,.118,-.16,.09],[.358,.149,-.163,.096],
 [.329,.178,-.167,.102],[.297,.197,-.172,.107],[.26,.206,-.179,.11],
 [.216,.203,-.183,.113],[.153,.198,-.184,.113],
 [.102,.198,-.182,.111],[.023,.196,-.17,.104],[-.054,.177,-.145,.092],
 [-.126,.14,-.11,.073],[-.195,.104,-.078,.053],[-.251,.082,-.062,.041],
 [-.309,.067,-.053,.034],[-.347,.067,-.055,.024]
]

// Pull in the eye socket and undercut the preopercle. The rings and all
// the secondary forms use this same surface, including when seen head-on.
function cheekShape(w){
 const eye=w?.334:.373,level=w?.046:.037
 return (x,y,z)=>{
  if(x<.045||!z)return z
  const bump=(a,b,rx,ry)=>Math.exp(-(((x-a)/rx)**2+((y-b)/ry)**2))
  const socket=.136*bump(eye,level,.026,.025)
  const brow=.092*bump(eye+.005,level+.024,.043,.017)
  const cheek=.083*bump(.282,-.026,.081,.075)
  const crown=w?.154*bump(.343,.108,.076,.061):.073*bump(.399,-.066,.064,.026)
  const bridge=w?.125*bump(.407-.64*(y+.022),-.027,.036,.072)
   -.069*bump(.381-.31*(y+.03),-.027,.012,.064):0
  const fold=.063*bump(.197+3.2*y*y,-.01,.012,.09)
  return z*(1+cheek+0.066*bump(.163,.025,.073,.069)+crown+bridge+brow-socket-fold)
 }
}

// One continuous surface wraps both corners, the lip seam and the chin.
// For each lip row, find where its height meets the centre of the snout.
// Anchoring to the actual profile keeps the rolls seated on the sloping face.
function wrasseMouth(mesh,skin,rows){
 const n=28,centre=[]
 for(let j=0;j<=n;j++){
  const q=2*j/n-1,y=-.092+q*(q<0?.043:.034)
  const k=q<0?2:1
  let i=1
  while(i<rows.length-1&&(rows[i][k]-y)*q<0)i++
  const a=rows[i-1],b=rows[i]
  const x=q===0?a[0]:a[0]+(b[0]-a[0])*(y-a[k])/(b[k]-a[k])
  centre.push([x,y])
 }
 mesh.patch(84,n,(u,v)=>{
  const h=2*u-1,t=h*h,q=2*v-1,r=Math.abs(q)
  const [front,level]=centre[Math.round(v*n)]
  const x=front+(.38-front)*t
  const y=level+(-.1+.006*q-level)*t+.0045*sin(2*PI*t)
  const lift=(.0036+(q<0?.008:.012)*sin(PI*r**.87)**1.18)*(1-t)**1.2-.0062*r**6-.003*t**6
  const z=Math.sign(h)*skin(x,y)
  return [x+lift*(1-t),y,z+lift*h*(1.65-.65*t),8+.77*Math.abs(h),v]
 })
}
function face(mesh,skin,w){
 const {patch,disc}=mesh
 for(const side of [-1,1]){
  const eyeX=w?.334:.373,eyeY=w?.046:.037,rad=w?.0184:.0198
  // A convex cornea, a recessed limbus and the raised bony rim.
  const lens=[[0,.023],[.38,.022],[.735,.019],[.88,.015],[.96,.012],
   [1.037,.01],[1.135,.011],[1.27,.01],[1.49,.005],[1.83,-.003]]
  disc(lens.length-1,36,(i,v)=>{
   const [r,h]=lens[i],a=2*PI*v
   const x=eyeX+rad*r*cos(a),y=eyeY+rad*.95*r*sin(a)
   const lift=h*(1+.115*sin(a)*r)
   return [x,y,side*(skin(x,y)+lift),7+.74*v,r]
  })
  // Cover, with a turned under rim instead of an open sheet.
  patch(40,12,(u,v)=>{
   const y=(w?.262:.247)*(u-.5)-.01
   const x=(w?.166:.154)+3.5*y*y-.004*cos(u*9.1)+.112*v+.006*(1-v)**14
   const edge=(1-v)**1.6*sin(PI*u)**.66
   const lift=.0134*edge-.017*(1-v)**27+.003*sin(v*PI)-.0032
   return [x,y,side*(skin(x,y)+lift),.21+.38*v,edge]
  })
  // Padded upper and lower lips merge into the flesh of the chin.
  // Start at the midline and carry each roll back around the mouth.
  if(!w)patch(42,24,(u,v)=>{
   const q=v*2-1,lower=q<0,slide=u*u,round=Math.abs(q)
   const seam=-.041-.061*slide-.006*sin(PI*slide)
   const width=lower?.026:.017
   const y=seam+q*width*(1-.72*slide)
   const x=.496-.17*slide
   const fold=.009*sin(PI*round**.78)
   const lip=(.0024+fold-.0055*q**6)*(1-.83*slide)
   const z=skin(x,y)*Math.min(1,u/.235)
   const tip=.0084+lip+(lower?.006:0)-.024*round**5
   return [x+tip*(1-u)**1.35,y,side*(z+lip*Math.min(1,6*u)),8+.77*u,v]
  })
  // Two nostril openings set in slightly raised skin.
  for(let n=0;n<2;n++)disc(4,12,(i,v)=>{
   const r=[0,.62,1,1.38,2.24][i],a=2*PI*v
   const x=(w?.388:.428)+n*.013+(w?.003:.0041)*r*cos(a)
   const y=(w?.017:.019)-n*(w?.011:.006)+(w?.0025:.0029)*r*sin(a)
   return [x,y,side*(skin(x,y)+[.0007,.0016,.004,.0028,-.001][i]),9+.71*v,r]
  })
 }
}
// Keep the original cross sections for the eyes, bridge and both lips.
// Build the dome only above the orbital rim, ahead of the dorsal fin.
function wrasseCrown(position){
 const {smoothstep}=MathUtils
 for(let i=0;i<position.count;i++){
  const x=position.getX(i),y=position.getY(i)
  if(x<=.23||y<=.08)continue
  const dome=smoothstep(x,.23,.33)*smoothstep(y,.08,.155)
  const rise=.036*dome*smoothstep(y,.084,.179)
  position.setXYZ(i,x+.038*dome,y+rise,position.getZ(i)*(1+.09*dome))
 }
}
export function residentMesh(id){
 const w=id==='napoleon',m=schoolMesh({distant:true})
 const rows=refine(w?napoleon:grouper,3)
 const skin=m.trunk(rows,w?[.5011,-.092,0]:[.5,-.044,0],
   [w?-.359:-.362,.008,0],40,cheekShape(w))
 if(w)wrasseMouth(m,skin,rows)
 face(m,skin,w)
 // The bases follow the back. An unbroken fringe connects the spines.
 const back=[]
 const count=w?9:11
 for(let i=0;i<=count;i++){
  const u=i/count,x=(w?.229:.209)-.267*u
  const root=(w?.176:.145)-.034*(1-u)**2-.011*u*u
  const h=(w?.237:.218)+.012*sin(u*PI)-.031*(1-u)**4-.011*u*u
  back.push([x,root,0,x-.04,h,0])
  if(i<count)back.push([x-.012,root,0,x-.053,h-(w?.005:.013),0])
 }
 back.push([-.09,w?.139:.119,0,-.142,.227,.002],
  [-.149,.091,0,-.215,w?.214:.204,.006],
  [-.195,.068,0,-.256,w?.179:.17,.007],
  [-.229,.054,0,-.269,w?.127:.118,.003],
  [-.259,.045,0,-.262,.069,0])
 m.fin(1,back,1,3,9,.008)
 m.fin(2,[
  [.015,-.122,0,-.033,w?-.202:-.168,0],[-.061,-.104,0,-.14,w?-.208:-.178,.002],
  [-.13,-.069,0,-.207,w?-.193:-.18,.004],[-.173,-.059,0,-.249,-.147,.005],
  [-.218,-.043,0,-.261,-.094,.003],[-.251,-.034,0,-.257,-.055,.001]
 ],1,6,10,.007)
 const fan=[]
 for(let i=0;i<=32;i++){
  const u=i/16-1
  const tip=w?-.48-.017*u*u+.026*u**10:-.504+.054*u*u+.027*u**8
  fan.push([-.29+.008*u*u,.008+.047*u,0,tip+.0017*cos(48*u),
   .008+(w?.135:.147)*u-.009*u**9,.004*sin(4*u)])
 }
 m.fin(3,fan,1,2,9,.006)
 for(const side of [-1,1]){
  // The wrasse rows with a fan set behind the gill opening. The grouper
  // has a broader, more rounded paddle with a low trailing edge.
  m.fin(4,w?[
   [.17,.007,.095,.085,.032,.125],[.166,.004,.099,-.028,.028,.151],
   [.165,-.007,.103,-.063,.012,.169],[.161,-.018,.099,-.072,-.014,.179],
   [.151,-.031,.098,-.05,-.055,.182],[.147,-.047,.092,-.006,-.096,.157],
   [.142,-.058,.088,.067,-.116,.129],[.136,-.065,.084,.108,-.091,.114]
  ]:[
   [.169,.001,.099,.076,.011,.138],[.16,-.009,.103,-.015,.013,.159],
   [.151,-.014,.105,-.079,-.017,.18],[.144,-.026,.103,-.085,-.059,.195],
   [.139,-.039,.101,-.056,-.104,.179],[.136,-.051,.098,.002,-.127,.148],
   [.129,-.059,.092,.082,-.104,.132]
  ],side,6,11,.021)
  m.fin(5,[
   [.153,-.113,.047,.074,-.202,.081],[.136,-.124,.049,-.017,-.223,.095],
   [.117,-.123,.046,-.061,-.196,.093],[.092,-.117,.031,-.02,-.159,.068]
  ],side,7,8,.011)
 }
 return m.finish(w?wrasseCrown:null)
}

// The collision solver integrates a forward-only phase. Ventilation and
// pectoral sculling continue through the glide and the long resting pose.
export function residentStroke(id){
 return `
 const bool wrasse=${id==='napoleon'?'true':'false'};
 float part=floor(U.x+.001);
 float vent=.5+.5*sin(t*(wrasse?2.46:1.98)+.29*sin(t*1.09));
 float thrust=clamp(stroke.y,.13,1.22);
 float sweep=stroke.x+.21*sin(stroke.x*.69);
 float flank=sign(p.z);
 if(part==0.)p.z+=flank*.0066*U.y*vent;
 if(part==8.||part==0.){
  float chin=smoothstep(.32,.507,p.x)*(1.-smoothstep(-.101,-.03,p.y));
  if(part==8.&&!wrasse)chin=(1.-smoothstep(.22,.7,U.y))*(1.-(U.x-8.));
  if(wrasse)chin=smoothstep(.367,.512,p.x)*(1.-smoothstep(-.123,-.068,p.y));
  p.y-=(wrasse?.0042:.0063)*vent*chin;
 }
 if(part==4.){
  float paddle=U.y*U.y;
  float beat=(wrasse?3.82:2.17)*t+.46*flank+.44*sin(.93*t)-1.17*U.y;
  float pressure=sin(beat-.3*cos(beat))*(wrasse?.054:.038);
  float extension=flank*(pressure+.017+.02*thrust);
  float roll=cos(beat)*.028-.019*pressure;
  p.z+=paddle*extension;
  p.x+=paddle*(.013*cos(beat)+.51*pressure);
  p.y+=paddle*roll;
  norm.x+=.27*paddle*flank*sin(beat);
 }
 if(part==1.||part==2.||part==5.)
  p.z+=.011*U.y*U.y*sin(sweep+4.5*p.x+flank*.16);
 // A progressive wave starts just aft of the shoulder. Shortening the
 // horizontal projection at the outer bend keeps the tail from stretching.
 float bend=max(0.,.25-p.x),angle=sweep-5.24*bend;
 float drive=.012+(wrasse?.122:.165)*thrust;
 float behind=min(.0,p.x-.061);
 float waveZ=drive*bend*bend*sin(angle)+stroke.z*behind*behind;
 float angleZ=drive*bend*(2.*sin(angle)-5.24*bend*cos(angle))-2.*stroke.z*behind;
 p.x+=.55*waveZ*waveZ/max(.01,bend)+angleZ*p.z;
 p.z+=waveZ;
 norm.x+=norm.z*angleZ;
 `
}

// Anchored in the undeformed surface. Wrap across the crown, reduce the
// row height at the peduncle and break up the edges between scale rows.
export function residentSkin(id){
 return `
 const bool wrasse=${id==='napoleon'?'true':'false'};
 float part=floor(U.x+.001),x=L.x,y=L.y;
 float taper=1.-smoothstep(-.33,.065,x);
 float wrapFace=smoothstep(.332,.463,x);
 vec2 pt=vec2(x+.052*abs(L.z)-wrapFace*.61*(abs(L.z)-.073),y+.19*(x-.084)*(x-.084)-.052*taper);
 vec2 seed=vec2(.67,1.39)*smoothstep(-.084,.084,L.z);
 float pixel=max(fwidth(x),fwidth(y)),detail=1.-smoothstep(.0018,.008,pixel);
 vec3 salt=ns(483.*pt+seed).rgb-.5;
 vec2 wash=ns(13.7*pt+seed).xy-.5;
 vec2 flake=ns(79.*pt+seed).xy-.5;
 float cover=x-(wrasse?.166:.154)-3.5*y*y+.004*cos(9.1*((y+.01)/(wrasse?.262:.247)+.5));
 float cheek=smoothstep(-.023,.016,cover+.018+wash.x*.023);
 float belly=1.-smoothstep(-.148,-.021,y+.082*taper+.031*wash.x);
 float back=smoothstep(.022,.19,y+.11*taper);
 float side=smoothstep(.006,.079,abs(L.z));
 vec2 tiles=vec2(pt.x-.32*y*y+.043*pt.y,pt.y*(1.+.58*taper))*(wrasse?vec2(37.,44.):vec2(84.,98.));
 tiles+=.324*wash+.062*flake;
 tiles.x+=.51*mod(floor(tiles.y),2.);
 vec3 tile=ns(floor(tiles)+seed).rgb;
 vec2 cell=fract(tiles)-.5;
 float crest=cell.x+.257-1.19*cell.y*cell.y+.061*tile.x;
 float margin=(1.-smoothstep(.012,.122,abs(crest)));
 float catchLight=1.-smoothstep(.017,.193,abs(crest-.104));
 float relief=(1.-.96*cheek)*detail*(.21+.79*side)*(1.-.59*taper);
 vec3 skin;
 float hill=0.,eye=0.;
 if(wrasse){
  // Each flank scale has an elongated pigment centre, a darker basal
  // crescent and an opaline margin. The sheen changes as the flank rolls.
  float bars=.46+.31*sin(47.*pt.x-4.1*pt.y+2.22*wash.x)+.15*sin(93.*pt.x+wash.y);
  float islands=fb(vec2(9.6,17.)*pt+seed+wash);
  vec3 turquoise=mix(vec3(.016,.292,.334),vec3(.217,.714,.617),sat(.035+.536*bars+.69*islands));
  skin=mix(turquoise,vec3(.273,.355,.201),.72*back);
  float mark=length((cell-vec2(.013+tile.g*.099,.019))*vec2(2.38,.66));
  float dash=1.-smoothstep(.091,.268,mark+.21*flake.x);
  skin*=1.-relief*((.214+.22*tile.r)*dash+.123*margin+.289*(tile.g-.5));
  skin+=relief*catchLight*vec3(.146,.18,.097)*(.23+.56*tile.g);
  skin+=relief*vec3(.042,.061,.108)*sin(117.*pt.x+7.4*pt.y+2.7*wash.x+.99*tile.b);
  // Broken, meandering blue-green lines on the cheek change direction
  // at the brow and meet the short marks running down the gill plate.
  vec2 p=L.xy-vec2(.334,.046);
  vec2 q=vec2(p.x+.034*abs(L.z)-.61*wrapFace*(abs(L.z)-.066),p.y);
  vec2 warp=.024*wash+.012*(ns(31.*q+seed).xy-.5)+.0027*flake;
  q+=warp;
  float brow=smoothstep(.026,.124,q.y);
  float front=smoothstep(-.049,.026,q.x-.25*q.y);
  float stream=48.*(q.x+.52*q.y-.62*abs(q.y+.044));
  float lip=57.*(q.y-.46*q.x+1.74*q.x*q.x)+.157*sin(156.*q.x+103.*q.y)
   +.116*sin(218.*q.x-77.*q.y)+.48*flake.x;
  float forehead=40.*(q.y+.44*q.x+2.48*q.x*q.x);
  float meander=1.32*sin(q.x*63.-q.y*42.)+.56*sin(q.y*99.+q.x*36.);
  float lines=mix(mix(stream,lip,front),forehead,brow)+.19*meander;
  float broken=smoothstep(.14,.624,ns(57.*q+seed).r+.15*wash.x);
  float thread=1.-smoothstep(.045,.209+min(.18,26.*pixel),abs(fract(lines)-.5));
  float labyrinth=thread*(.47+.53*broken)*detail;
  vec3 head=mix(vec3(.075,.327,.317),vec3(.479,.528,.251),sat(.44+wash.x+.43*brow));
  head=mix(head,vec3(.111,.672,.699),labyrinth*.77);
  head+=vec3(.045,.061,.041)*detail*sin(6.283*lines+.92);
  // The fine tracery follows the bridge between the eye and the lip.
  float nose=smoothstep(-.067,.066,p.x-.18*p.y)*(1.-smoothstep(.023,.15,p.y));
  vec3 blue=mix(vec3(.023,.309,.369),vec3(.102,.486,.507),sat(.31+wash.y+.33*brow));
  head=mix(head,mix(blue,vec3(.657,.63,.344),.64*labyrinth),.81*nose);
  float ridge=p.x+.34*p.y-.019;
  float shade=1.-smoothstep(.003,.022,abs(ridge+.006*flake.x));
  head*=1.-.271*shade*(1.-smoothstep(.025,.095,abs(p.y+.06)));
  head*=.76+.31*islands+.20*flake.y;
  float streak=p.y-.18*p.x+.003*sin(71.*p.x)+.005*flake.x;
  float brows=min(abs(streak),abs(streak-.032+.036*p.x));
  float rails=(1.-smoothstep(.004,.012,brows))*smoothstep(-.188,-.076,p.x)*(1.-smoothstep(-.004,.01,p.x));
  head=mix(head,vec3(.024,.083,.089),rails*.67);
  skin=mix(skin,head,cheek);
  skin=mix(skin,vec3(.637,.727,.506),.41*belly*(1.-.68*nose));
  skin+=vec3(.045,.11,.093)*wash.y;
  hill=relief*(.19*catchLight-.363*margin)+.121*labyrinth*cheek;
 }else{
  // A mature grouper is umber, subtly marbled with a lighter chin.
  float blotches=fb(pt*vec2(13.,17.)+wash*1.43+seed);
  float cloud=fb(57.*pt+seed+wash);
  float speckle=n(133.*pt+seed+wash*.44);
  float shadow=smoothstep(.348,.633,blotches+.42*(cloud-.5));
  skin=mix(vec3(.185,.146,.112),vec3(.516,.45,.317),shadow);
  skin=mix(skin,vec3(.162,.156,.133),.47*back);
  skin=mix(skin,vec3(.693,.634,.503),belly*(.63+.25*wash.x));
  skin+=vec3(.173,.164,.127)*(cloud-.48);
  float pepper=smoothstep(.68,.852,speckle);
  skin*=1.-.53*pepper*detail*(.29+.56*cheek);
  skin+=relief*(.102*(tile.x-.5)-.084*margin+.087*catchLight);
  hill=relief*(.29*catchLight-.53*margin)+detail*.32*speckle;
 }
 skin+=salt*vec3(.138,.136,.113)*detail;
 if(part==0.){
  float line=pt.y-.079-.017*sin(x*8.91);
  skin+=vec3(.08,.09,.064)*(1.-smoothstep(.0002,.0039,abs(line)))*(1.-cheek)*detail;
  float hinge=(1.-smoothstep(.081,.128,abs(y+.016)))*side;
  skin*=1.-.64*hinge*(1.-smoothstep(.001,.009,abs(cover+.002)));
  skin+=vec3(.068,.091,.07)*hinge*(1.-smoothstep(.002,.013,abs(cover-.012)));
  vec2 orbit=(L.xy-(wrasse?vec2(.334,.046):vec2(.373,.037)))/(wrasse?.0184:.0198);
  float socket=length(orbit);
  skin*=.6+.4*smoothstep(1.13,2.26,socket);
  float base=length((L.xy-vec2(.134,-.026))*vec2(1.1,1.8));
  skin*=1.-.39*(1.-smoothstep(.01,.136,base));
  float groove=x-(wrasse?.374:.302)+(wrasse?.294:1.23)*y+.45*y*y;
  skin*=1.-.23*(1.-smoothstep(.0,.004,abs(groove)))*(1.-smoothstep(-.052,-.005,y));
 }else if(part==7.){
  float r=U.y;
  vec2 axis=(L.xy-(wrasse?vec2(.334,.046):vec2(.373,.037)))/(wrasse?.0184:.0198);
  float angle=atan(axis.y,axis.x);
  float spark=.47+.168*sin(angle*42.)+.18*sin(angle*77.+r*6.)-.48*axis.y;
  vec3 iris=mix(vec3(.195,.107,.036),wrasse?vec3(.923,.512,.185):vec3(.807,.732,.451),sat(spark));
  vec3 lens=mix(vec3(.013,.021,.026),iris,smoothstep(.45,.536,r)*(1.-smoothstep(.764,.925,r)));
  eye=1.-smoothstep(.94,1.13,r);
  lens+=vec3(.095,.188,.247)*smoothstep(.08,.72,axis.y);
  lens+=vec3(.802,.942,1.)*(1.-smoothstep(.04,.18,length(axis-vec2(.245,.218))));
  lens+=vec3(.196,.269,.282)*(1.-smoothstep(.02,.083,length(axis-vec2(.025,.36))));
  skin=mix(skin*(.69+.136*sin(angle)+.057*cos(r*34.)),lens,eye);
  hill=0.;
 }else if(part==8.){
  float roll=abs(2.*U.y-1.);
  float gape=1.-smoothstep(.042,.152,roll);
  float fold=sin((58.*L.x+11.*abs(L.z))*.29+109.*abs(L.z)+.5*wash.x);
  if(wrasse){
   float fade=1.-smoothstep(.42,.694,U.x-8.);
   float upper=smoothstep(.44,.59,U.y);
   vec3 lip=mix(vec3(.221,.376,.335),vec3(.69,.615,.334),.32+.54*upper+.124*fold);
   float rim=1.-smoothstep(.42,.95,roll);
   skin=mix(skin,lip,.66*rim*fade);
   float crease=1.-smoothstep(.045,.26,abs(roll-.75));
   skin*=1.-fade*(.31*crease*upper+.28*rim-.26*sin(3.141593*roll)-.119*flake.x);
   skin=mix(skin,vec3(.023,.057,.055),gape*(1.-smoothstep(.545,.733,U.x-8.)));
  }else{
   skin=mix(skin,vec3(.59,.503,.424),.74*(1.-smoothstep(.37,.96,roll)));
   skin*=.72+.29*sin(3.141593*roll)+.057*fold+.144*flake.x;
   skin=mix(skin,vec3(.055,.035,.028),gape*(1.-smoothstep(.574,.773,U.x-8.)));
  }
  hill=.094*fold;
 }else if(part==9.){
  skin*=.11+.95*smoothstep(.37,1.36,U.y);
  hill=0.;
 }else{
  float u=1.25*(U.x-part),v=U.y;
  float count=part==1.?(wrasse?19.:26.):part==2.?11.:part==3.?17.:17.;
  float ray=u*count+.093*v+.073*sin(v*7.+u*13.);
  float forks=.16*smoothstep(.49,.875,v);
  float blur=clamp(.4*fwidth(ray),.0,.26);
  float web=abs(abs(fract(ray+.5)-.5)-forks);
  float rayLight=1.-smoothstep(.009,.097+blur,web);
  float rim=smoothstep(.895,.992,v);
  if(wrasse){
   float thread=v*(part==3.?10.:6.3)+.31*sin(u*18.+v*8.)+.82*wash.x+.244*flake.y;
   float ripple=sin(thread*6.283);
   skin=mix(vec3(.044,.204,.219),vec3(.178,.58,.567),.44+.121*ripple+.186*wash.y+.113*rayLight);
   if(part==4.)skin=mix(vec3(.047,.33,.313),vec3(.588,.661,.324),.383*v+.197*rayLight);
   skin=mix(skin,vec3(.814,.741,.307),rim*(part==4.?.36:.88));
  }else{
   vec2 loc=L.xy*vec2(104.,116.)+.79*wash+seed;
   float fleck=n(loc)*.64+.36*n(loc*1.46+.17*flake);
   float spots=smoothstep(.599,.75,fleck);
   skin=mix(skin,vec3(.479,.393,.252),.44+.26*v);
   skin*=1.-.716*spots;
   skin+=vec3(.142,.128,.087)*rim;
  }
  skin*=.71+.178*v+.192*rayLight-.056*cos(6.283*ray)+.115*flake.x;
  hill=.21*rayLight*detail;
 }
 // Surface gradient in world space. Catch the margins under oblique
 // light without adding vertices for every scale or exposing UV seams.
 vec3 dx=dFdx(P),dy=dFdy(P);
 vec3 rx=cross(dy,norm),ry=cross(norm,dx);
 float det=dot(dx,rx);
 vec3 slope=dFdx(hill)*rx+dFdy(hill)*ry;
 norm=normalize(norm-sign(det)*slope*min(1080.,.00127/max(.0000001,abs(det))));
 vec3 wet=reflect(rd,norm);
 float gleam=pow(sat(dot(wet,normalize(vec3(-.32,1.,.26)))),27.);
 float light=caustic(P,2.16);
 float edge=pow(sat(1.+dot(norm,rd)),3.64);
 float sky=sat(.5+.5*norm.y);
 float pool=pow(sat(dot(norm,normalize(vec3(-.39,.77,.35)))),4.);
 float clear=smoothstep(.14,.87,wet.y);
 col=skin*(.429+.466*sky+.285*sat(dot(norm,sun))+.376*light+.154*pool);
 col+=vec3(.503,.777,.856)*((.211+.43*eye)*gleam+.115*edge+.086*clear+.026*catchLight*relief);
 col=mix(col,bounceLight(col,norm,rd),.37);
 col=mist(col,rd,max(0.,d-1.11));
 `
}
