import {BufferGeometry,Float32BufferAttribute} from 'three'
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

export function anthiasBody(){
 const pos=[],uv=[],faces=[]
 function vertex(x,y,z,u=0,v=0){
  pos.push(x,y,z);uv.push(u,v)
  return pos.length/3-1
 }
 const nose=vertex(.5,.021,0)
 for(const [x,high,low,w] of sections)for(let i=0;i<10;i++){
  const a=Math.PI*i/5
  vertex(x,.5*(high+low+(high-low)*Math.cos(a)),w*Math.sin(a))
 }
 const peduncle=vertex(-.287,-.001,0)
 for(let j=0;j<10;j++){
  const a=1+j,b=1+(j+1)%10
  faces.push(nose,a,b)
  for(let k=0;k<sections.length-1;k++){
   const i=a+10*k,q=b+10*k
   if(j<5)faces.push(i,i+10,q,q,i+10,q+10)
   else faces.push(q,i,q+10,i,i+10,q+10)
  }
  faces.push(peduncle,peduncle-10+(j+1)%10,peduncle-10+j)
 }
 // Keep the root under the skin. The common vertex wave moves both
 // surfaces together and only flaps the exposed pectoral tips.
 function fin(tag,rows,side=1){
  rows.forEach(([x,y,z,tip,edge,w],i)=>{
   const u=tag+.8*i/(rows.length-1)
   const p=vertex(x,y,z*side,u,0)
   vertex(tip,edge,w*side,u,1)
   if(i)faces.push(p-2,p,p-1,p,p+1,p-1)
  })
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
 const g=new BufferGeometry().setIndex(faces)
 g.setAttribute('position',new Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new Float32BufferAttribute(uv,2))
 g.computeVertexNormals()
 g.computeBoundingBox()
 return g
}

// B.z preserves sex through the common school stroke. Both sexes share
// the same draw and picking pass, including the male's long dorsal spine.
export const anthiasSkin=`
 float fin=floor(U.x+.001),x=L.x,y=L.y;
 bool male=B.z<0.;
 float hue=fract(.153*B.x),bank=B.y;
 float pixel=max(fwidth(x),fwidth(y));
 float detail=1.-smoothstep(.008,.041,pixel);
 float aa=.0019+min(.025,.46*pixel);
 if(!male&&fin==6.)discard;
 ${schoolSurface(true)}
 float belly=1.-smoothstep(-.127,-.014,y-.38*(x-.157)*(x-.157));
 float cape=smoothstep(.015,.14,y+.36*(x-.108)*(x-.108));
 vec3 scales=male?mix(vec3(.791,.219,.439),vec3(.61,.199,.481),hue):
  mix(vec3(.946,.331,.061),vec3(.995,.557,.061),hue);
 vec3 nape=male?vec3(.568,.125,.237):vec3(.878,.269,.036);
 float eye=0.;
 if(fin==0.||fin==4.){
  scales=mix(scales,nape,cape*(.826-.135*hue));
  scales=mix(scales,male?vec3(.848,.546,.624):vec3(1.,.791,.414),belly*.84);
  scales*=1.+.144*grain-.134*scuteEdge+.093*dapple;
  scales+=vec3(.128,.137,.091)*(flecks+.225*dapple);
 }
 if(fin==0.){
  // The lateral line follows the upper flank; the eye streak runs
  // obliquely beneath it across the gill plate to the pectoral base.
  float line=y-.067+.475*(x-.132)*(x-.132);
  scales+=vec3(.133,.108,.076)*detail*(1.-smoothstep(.001,.008,abs(line)))*(1.-smoothstep(.211,.271,x));
  float plate=detail*(1.-smoothstep(.044,.096,abs(y+.008)));
  float gill=x-.281-2.62*(y+.012)*(y+.012);
  scales*=1.-.55*plate*(1.-smoothstep(.001,.008,abs(gill)));
  scales+=vec3(.159,.123,.077)*plate*(1.-smoothstep(.002,.014,abs(gill-.008)));
  float stripe=y-.004-.426*(x-.383)-.006*sin((.392-x)*19.);
  float cheek=smoothstep(.226,.273,x)*(1.-smoothstep(.38,.403,x));
  vec3 streak=male?vec3(.976,.415,.237):vec3(.546,.28,.728);
  scales=mix(scales,streak,cheek*(1.-smoothstep(.004,.011+aa,abs(stripe))));
  scales+=vec3(.16,.164,.184)*cheek*detail*(1.-smoothstep(.002,.008,abs(stripe+.01)));
  float mouth=y-.019+.492*(.493-x)-.003*sin(64.*x);
  scales*=1.-.748*smoothstep(.393,.437,x)*(1.-smoothstep(.0005,.003+aa,abs(mouth)));
  vec2 lens=(L.xy-vec2(.386,.049))*vec2(1.063,1.);
  float r=length(lens);
  eye=(1.-smoothstep(.027-aa,.031+aa,r))*smoothstep(.017,.036,abs(L.z));
  float iris=smoothstep(.012-.37*aa,.018+.37*aa,r)*(1.-smoothstep(.023,.028,r));
  vec3 orbit=vec3(.033,.021,.034)+mix(vec3(.387,.261,.344),vec3(.842,.555,.229),hue)*iris;
  orbit+=vec3(.471,.622,.753)*(1.-smoothstep(.0005,.006,length(lens-vec2(.007,.008))))*detail;
  scales=mix(scales,orbit,eye);
 }else if(fin==4.){
  float u=(U.x-4.)*1.25,v=U.y;
  vec3 silk=male?vec3(.684,.508,.651):vec3(.914,.692,.343);
  scales=mix(silk,scales,through);
  // A thin vermilion mark follows the longer upper rays in males.
  if(male){
   float mark=u+.16*v+.038*dapple;
   float flash=smoothstep(.193,.401,mark)*(1.-smoothstep(.441,.666,mark));
   flash*=smoothstep(.41,.85,v)*(1.-.57*smoothstep(.921,1.,v));
   scales=mix(scales,vec3(.958,.155,.213),flash*(.63-.234*rib));
  }
  scales*=1.-.144*root-.088*rimRay;
  scales+=vec3(.171,.161,.142)*(rib+.43*rimRay+.242*smoothstep(.938,1.,v));
 }else{
  float u=(U.x-fin)*1.25,v=U.y;
  float ray=u*(fin==1.?25.:9.);
  if(fin==3.)ray=10.76*atan(abs(y),max(.001,-x-.247));
  float shaft=(1.-smoothstep(.018,.164,abs(fract(ray+.5)-.5)))*detail;
  float edge=smoothstep(.785,1.,v);
  vec3 veil=mix(scales,vec3(.712,.717,.648),.28+.21*v);
  if(fin==3.){
   float lobe=smoothstep(.068,.157,abs(y));
   veil=mix(veil,male?vec3(.846,.145,.208):vec3(.991,.387,.036),lobe);
   veil+=edge*vec3(.117,.179,.208);
  }else if(male&&fin==2.){
   float spots=1.-smoothstep(.08,.237,length(fract(vec2(7.*u,3.*v))-.5));
   veil=mix(vec3(.383,.44,.739),vec3(.914,.751,.863),spots*detail+.25*edge);
  }else if(fin==6.)veil=nape;
  else veil+=edge*vec3(.096,.077,.049);
  scales=veil*(.855+.281*shaft);
 }
 vec3 wet=reflect(rd,norm);
 float gleam=pow(sat(dot(wet,normalize(vec3(-.34,1.,.19)))),13.);
 float ribbon=1.-smoothstep(.044,.383,abs(wet.y-.483));
 float across=smoothstep(.06,.74,abs(dot(norm,rd)));
 float shine=(.129*ribbon+.324*gleam+.115*bank)*(.72+.244*hue);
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
