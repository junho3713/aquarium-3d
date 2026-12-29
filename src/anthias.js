import {refine,schoolMesh} from './school-mesh.js'
import {schoolSurface} from './damsel.js'

// Pseudanthias squamipinnis. Short upturned muzzle, long sloping nape,
// rounded breast tapering to a narrow waist before the lyre-shaped tail.
// Each transverse section gives x, dorsal and ventral contours, half width.
const sections=[
 [.492,.032,.006,.012],[.468,.046,-.018,.026],
 [.424,.077,-.054,.043],[.367,.106,-.091,.055],
 [.299,.131,-.12,.065],[.221,.143,-.138,.069],
 [.126,.145,-.142,.068],[.028,.132,-.13,.062],
 [-.066,.102,-.105,.051],[-.143,.065,-.072,.039],
 [-.21,.042,-.047,.025],[-.257,.039,-.041,.018]
]

// Shoulder and cheek are continuous with the body. Put the maxilla over
// the jaw crease and curl its ends down the sides, rather than drawing a
// dark line across the face. The eye rim extends under the orbital skin.
function portrait(mesh){
 const {trunk,patch}=mesh
 const head=[
  [.497,.018,.011,.006],[.491,.022,.004,.013],[.483,.026,-.008,.018],
  [.472,.031,-.019,.025],[.457,.04,-.033,.034],[.434,.061,-.047,.043],
  [.402,.084,-.066,.052],[.368,.103,-.085,.059],[.337,.114,-.101,.064],
  [.303,.128,-.112,.068],[.238,.14,-.13,.072],[.147,.143,-.136,.07],
  [.054,.133,-.125,.063],[-.036,.111,-.102,.055],[-.113,.08,-.079,.045],
  [-.165,.055,-.059,.035],[-.214,.039,-.042,.026],[-.258,.036,-.037,.018]
 ]
 const skin=trunk(refine(head,3),[.5,.016,0],[-.285,0,0],28)
 const {PI,sin,cos,sqrt}=Math
 for(const side of [-1,1]){
  // A shallow corneal dome, inset iris, raised orbital rim and sunken skirt.
  const eye=[[0,.016],[.26,.0154],[.51,.0138],[.66,.0117],[.78,.0089],
   [.83,.006],[.86,.0053],[.92,.0062],[.974,.004],[1.06,-.002]]
  mesh.disc(eye.length-1,36,(i,v)=>{
   const [r,lift]=eye[i],a=2*PI*v
   const x=.385+.031*r*cos(a),y=.043+.03*r*sin(a)
   return [x,y,side*(skin(x,y)+lift),7+.8*v,r]
  })
  // A layered gill cover with a rolled, breathing trailing edge.
  patch(28,10,(u,v)=>{
   const y=-.091+u*.172
   const x=.285+3.96*(y+.006)**2+.003*cos(12*u)+.065*v
   const fade=sin(PI*u)**.7
   const lift=.006*fade*(1-v)+.0032*fade*sin(PI*v)-.0016
   return [x,y,side*(skin(x,y)+lift),.32+.23*v,fade*(1-v)]
  })
  patch(25,12,(u,v)=>{
   const x=.5-.082*u*u
   const seam=.016-.041*u*u+.0036*sin(u*PI*2)
   const y=seam+(v-.5)*.017*(1-.44*u)
   const roll=Math.abs(v-.5)
   const lift=(.0011+.0028*sin(roll*PI*2)-.003*(2*roll)**5)*(1-u**4)
   // Join the two lip rolls at the snout, ahead of the first cheek ring.
   const z=skin(x,y)*Math.min(1,u/.29)+lift*sqrt(u)
   return [x+.0018*cos(PI*u)*lift/.005,y,side*z,8+.8*u,v]
  })
 }
}

export function anthiasBody(detail=false){
 const mesh=schoolMesh()
 if(detail)portrait(mesh)
 else mesh.trunk(sections,[.5,.021,0],[-.287,-.001,0])
 function fin(tag,rows,side=1){
  if(!detail)return mesh.fin(tag,rows,side)
  const bow=tag===4?.016:tag===6?0:.0027
  mesh.fin(tag,rows,side,tag===4?6:3,tag===6?1:5,bow)
 }
 fin(1,[
  [.277,.126,0,.266,.148,0],[.245,.13,0,.231,.173,0],
  [.226,.137,0,.211,.164,0],[.198,.131,0,.183,.192,0],
  [.172,.128,0,.159,.178,0],[.15,.126,0,.132,.197,0],
  [.127,.128,0,.104,.184,0],[.104,.125,0,.081,.193,0],
  [.076,.12,0,.053,.173,0],[.05,.116,0,.027,.181,0],
  [.029,.108,0,.004,.163,0],[.008,.103,0,-.018,.171,0],
  [-.017,.093,0,-.05,.165,0],[-.046,.089,0,-.089,.158,.002],
  [-.078,.073,0,-.143,.139,.004],[-.115,.057,0,-.177,.114,.004],
  [-.146,.045,0,-.185,.09,.002],[-.176,.031,0,-.184,.059,0]
 ])
 // The third spine is prolonged in males. Its base overlaps the web.
 fin(6,[
  [.185,.18,0,.178,.18,0],[.167,.215,.001,.162,.215,.001],
  [.136,.263,.003,.133,.262,.003],[.101,.288,.006,.1,.287,.006]
 ])
 fin(2,[
  [.007,-.112,0,-.008,-.144,0],[-.018,-.099,0,-.052,-.165,0],
  [-.052,-.092,0,-.105,-.163,.001],[-.086,-.08,0,-.152,-.148,.003],
  [-.116,-.07,0,-.173,-.129,.004],
  [-.155,-.047,0,-.186,-.074,.001],[-.176,-.035,0,-.182,-.055,0]
 ])
 for(const side of [-1,1]){
  // The leading edge sweeps outward, then curves under at both tips.
  fin(3,[
   [-.238,0,0,-.238,.033*side,0],[-.267,0,0,-.267,.048*side,0],
   [-.308,0,0,-.308,.076*side,.002],[-.341,0,0,-.341,.11*side,.004],
   [-.354,0,0,-.354,.124*side,.005],[-.363,.048*side,.002,-.363,.133*side,.005],
   [-.387,.096*side,.003,-.387,.15*side,.005],[-.433,.145*side,.003,-.433,.173*side,.004],
   [-.468,.17*side,.001,-.468,.182*side,.002],[-.5,.181*side,0,-.5,.184*side,0]
  ],side)
  fin(4,[
   [.274,.003,.055,.149,.032,.11],[.267,-.005,.056,.098,.032,.132],
   [.259,-.013,.056,.073,.019,.141],[.251,-.021,.056,.099,-.005,.129],
   [.243,-.03,.056,.153,-.031,.108],[.235,-.038,.054,.205,-.046,.079]
  ],side)
  fin(5,[
   [.255,-.092,.021,.202,-.14,.033],[.223,-.1,.021,.126,-.172,.053],
   [.197,-.11,.019,.064,-.186,.057],[.163,-.111,.016,.044,-.177,.046]
  ],side)
 }
 return mesh.finish()
}

export const anthiasStroke=`
 float part=fin;
 float breath=.5+.5*sin(5.7*t+B.x+.27*sin(2.41*t+B.x));
 if(part==0.)p.z+=sign(p.z)*.0046*U.y*breath;
 if(part==8.)p.y-=.0024*breath*(1.-smoothstep(.21,.5,U.y))*(1.-(U.x-8.));
 if(part==3.){
  float wake=smoothstep(.01,.24,-p.x-.23);
  p.z+=.018*wake*sin(t*B.y+B.x+stroke.x+6.*p.x+abs(p.y)*3.8);
  if(B.z>=0.){
   p.y*=1.-.25*wake;
   p.x+=.073*wake;
  }
 }
 if(part==6.)p.z+=.012*smoothstep(.191,.3,p.y)*sin(4.*t+9.*p.y+B.x);
 if(part==1.||part==2.||part==5.){
  float sail=sin(t*3.1+B.x-5.*p.x);
  p.z+=U.y*U.y*.008*sail;
  if(part==5.&&B.z<0.)p.x-=.051*U.y;
 }
`

// B.z preserves sex through the common school stroke. Both sexes share
// the same draw and picking pass, including the male's long dorsal spine.
export const anthiasSkin=`
 float x=L.x,y=L.y;
 bool male=B.z<0.;
 float hue=fract(.153*B.x),bank=B.y;
 float pixel=max(fwidth(x),fwidth(y));
 float detail=1.-smoothstep(.008,.041,pixel);
 float aa=.0019+min(.025,.46*pixel);
 if(!male&&fin==6.)discard;
 ${schoolSurface(true)}
 float belly=1.-smoothstep(-.127,-.014,y-.38*(x-.157)*(x-.157));
 float cape=smoothstep(.015,.14,y+.36*(x-.108)*(x-.108));
 vec3 scales=male?mix(vec3(.729,.289,.352),vec3(.564,.249,.477),hue):
  mix(vec3(.991,.405,.062),vec3(.996,.605,.092),hue);
 vec3 nape=male?vec3(.335,.124,.216):vec3(.804,.207,.027);
 float eye=0.;
 if(fin==0.||fin==4.){
  scales=mix(scales,nape,cape*(.826-.135*hue));
  scales=mix(scales,male?vec3(.939,.712,.639):vec3(1.,.845,.521),belly*.89);
  if(pixel<.025){
   // Stagger the fine gold centres and pearl margins of successive rows.
   vec2 wash=ns(L.xy*vec2(33.,44.)+B.x).xy-.5;
   vec2 row=vec2(45.*x,57.*(y+.285*(x-.14)*(x-.14)))+.18*wash;
   row.x+=.5*mod(floor(row.y),2.);
   float dotlet=1.-smoothstep(.041,.302,length((fract(row)-.5)*vec2(.85,1.23)));
   float gold=dotlet*(1.-smoothstep(.002,.008,pixel))*(1.-smoothstep(.2,.32,x));
   if(male)scales=mix(scales,vec3(.995,.723,.318),gold*(.41+.23*grain));
   else scales=mix(scales,vec3(.748,.457,.747),.32*scuteEdge);
   float mask=smoothstep(.189,.381,x);
   vec3 freckles=ns(131.*L.xy+wash*.52+B.x).rgb-.5;
   scales+=mask*vec3(.183,.119,.074)*wash.x+.081*freckles;
   scales+=vec3(.098,.061,.044)*sin(y*81.-.67+row.x*.19)*dapple;
  }
  scales*=1.+.18*grain-.165*scuteEdge+.165*dapple;
  scales+=vec3(.18,.167,.109)*(flecks+.27*dapple);
 }
 if(fin==0.){
  // The lateral line follows the upper flank; the eye streak runs
  // obliquely beneath it across the gill plate to the pectoral base.
  float line=y-.067+.475*(x-.132)*(x-.132);
  scales+=vec3(.133,.108,.076)*detail*(1.-smoothstep(.001,.008,abs(line)))*(1.-smoothstep(.211,.271,x));
  float plate=detail*(1.-smoothstep(.044,.096,abs(y+.008)));
  float gill=x-.285-3.96*(y+.006)*(y+.006);
  scales*=1.-.37*plate*(1.-smoothstep(.0008,.006,abs(gill+.002)));
  scales+=vec3(.18,.108,.077)*plate*(1.-smoothstep(.002,.014,abs(gill-.01)));
  float stripe=y-.006-.459*(x-.383)-.004*sin((.392-x)*19.);
  float cheek=smoothstep(.219,.263,x)*(1.-smoothstep(.376,.403,x));
  scales=mix(scales,vec3(.68,.496,.902),cheek*(1.-smoothstep(.007,.015+aa,abs(stripe))));
  scales=mix(scales,male?vec3(.971,.496,.164):vec3(.873,.283,.081),
    cheek*(1.-smoothstep(.002,.009+aa,abs(stripe-.004))));
  scales+=vec3(.138,.137,.174)*cheek*detail*(1.-smoothstep(.001,.006,abs(stripe+.01)));
  float mouth=y-.016+.49*(.5-x)-.003*sin(sqrt(max(0.,.5-x)) * 22.);
  scales*=1.-.38*smoothstep(.415,.47,x)*(1.-smoothstep(.0004,.002+aa,abs(mouth)));
  float pore=length((L.xy-vec2(.443,.026))*vec2(.68,1.));
  scales*=1.-.65*(1.-smoothstep(.001,.0037+aa,pore));
 }else if(fin==8.){
  float roll=abs(U.y-.5);
  float fade=1.-smoothstep(.55,.8,U.x-8.);
  scales=mix(scales,vec3(.912,.541,.434),fade*(.14+.367*sin(roll*6.28)));
  scales*=1.-.48*fade*(1.-smoothstep(.035,.19,roll));
 }
 if(fin==7.||fin==0.){
  vec2 lens=(L.xy-vec2(.385,.043))*vec2(.968,1.)/.03;
  float r=fin==7.?U.y:length(lens);
  float eaa=clamp(.46*pixel/.03,.018,.29);
  eye=(1.-smoothstep(.925-eaa,1.012+eaa,r))*smoothstep(.015,.03,abs(L.z));
  if(eye>.0){
   // Irregular metallic iris behind a moving highlight on the cornea.
   float a=atan(lens.y,lens.x);
   float glint=0.5+.23*sin(a*32.+r*2.)+.24*cos(a*53.-r*6.);
   float iris=smoothstep(.46-eaa,.51+eaa,length(lens-vec2(.043,0.)))*(1.-smoothstep(.72,.817,r));
   vec3 orbit=vec3(.026,.013,.031)+mix(vec3(.323,.14,.259),vec3(.965,.702,.319),
      .473-.31*lens.y+.326*glint)*iris;
   orbit+=vec3(.363,.185,.148)*smoothstep(.794,.962,r);
   orbit+=vec3(.19,.245,.35)*smoothstep(.12,.59,lens.y)*(1.-smoothstep(.28,.78,r));
   orbit+=vec3(.73,.87,.962)*detail*(1.-smoothstep(.029,.126,length(lens-vec2(.17,.23))));
   orbit+=vec3(.53,.683,.899)*pow(sat(dot(reflect(rd,norm),sun)),42.);
   scales=mix(scales,orbit,eye);
  }
 }else if(fin==4.){
  float u=(U.x-4.)*1.25,v=U.y;
  vec3 silk=male?vec3(.581,.425,.511):vec3(.845,.585,.341);
  scales=mix(silk,scales,clamp(through,.13,.83));
  // A thin vermilion mark follows the longer upper rays in males.
  if(male){
   float mark=u+.16*v+.038*dapple;
   float flash=smoothstep(.193,.401,mark)*(1.-smoothstep(.441,.666,mark));
   flash*=smoothstep(.41,.85,v)*(1.-.57*smoothstep(.921,1.,v));
   scales=mix(scales,vec3(.467,.065,.226),flash*(.9-.154*rib));
  }
  scales*=1.-.144*root-.088*rimRay;
  scales+=vec3(.171,.161,.142)*(rib+.43*rimRay+.242*smoothstep(.938,1.,v));
 }else if(fin!=8.){
  float u=(U.x-fin)*1.25,v=U.y;
  float ray=u*(fin==1.?26.:10.)+.093*sin(9.*v+6.*u);
  if(fin==3.)ray=10.76*atan(abs(y),max(.001,-x-.247));
  float blur=min(.5,.47*fwidth(ray));
  float forks=.162*smoothstep(.58,.91,v);
  float shaft=(1.-smoothstep(.014,.098+blur,abs(abs(fract(ray+.5)-.5)-forks)))*detail*(1.-1.8*blur);
  float edge=smoothstep(.785,1.,v);
  vec3 veil=mix(scales,vec3(.47,.596,.632),.167+.483*v);
  veil+=vec3(.128,.099,.112)*(.5-ns(66.*L.xy).x)*detail;
  if(fin==3.){
   float lobe=smoothstep(.068,.157,abs(y));
   veil=mix(veil,male?vec3(.846,.145,.208):vec3(.991,.387,.036),lobe);
   veil+=edge*vec3(.117,.179,.208);
  }else if(male&&fin==2.){
   float spots=1.-smoothstep(.08,.237,length(fract(vec2(7.*u,3.*v))-.5));
   veil=mix(vec3(.497,.352,.56),vec3(.914,.751,.863),spots*detail*.64+.35*edge);
  }else if(fin==6.)veil=nape;
  else veil=mix(veil,vec3(.916,.541,.366),edge*.72);
  scales=veil*(.874+.344*shaft)+vec3(.078,.079,.101)*smoothstep(.93,1.,v);
 }
 vec3 wet=reflect(rd,norm);
 float gleam=pow(sat(dot(wet,normalize(vec3(-.34,1.,.19)))),13.);
 float ribbon=1.-smoothstep(.044,.383,abs(wet.y-.483));
 float across=smoothstep(.06,.74,abs(dot(norm,rd)));
 float shine=(.154*ribbon+.353*gleam+.118*bank)*(.72+.244*hue);
 shine*=1.+.54*flecks+.17*grain+.27*rib-.318*through;
 float light=caustic(P,2.75);
 col=scales*vec3(.994,.975,1.01)*(.667+.234*top+.256*facing+.069*hue+.312*light);
 col+=vec3(.952,.916,.91)*shine*(.34+.66*across)*(1.-.74*eye);
 col=mix(col,bounceLight(col,norm,rd),.23+.134*belly);
 float hot=max(col.r,max(col.g,col.b));
 col/=1.+.805*max(0.,hot-.916);
 vec3 transmission=exp(-vec3(.099,.072,.057)*max(0.,d-4.9));
 col=mix(water(rd),col,transmission);
 col+=vec3(.04,.094,.114)*pow(sat(dot(rd,sun)),3.);
`
