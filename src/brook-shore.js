import {colony,sculpt,portrait,pulse,wrap,tau,ease} from './brook-kit.js'
import {form} from './brook-form.js'
import {frog} from './brook-forms.js'
import {channel} from './east-sculpt.js'
const {sin,cos,PI}=Math
const islands=[[5.19,1.828,-4.564],[-5.57,1.874,-4.654],[1.52,1.794,-4.592]]
const twig=[-2.893,2.532,-4.198]
const ebony=[.062,.047,.024],moss=[.299,.472,.089]

function perches({k,motion,perchShade,climate},material){
 const frogs=islands.map(()=>k.V())
 motion.push(t=>frogs.forEach((p,i)=>frogPose(t,p,i,climate.weights.w)))
 const {oval,line,add,grid}=sculpt(k)
 const wood=[.341,.247,.153]
 line([[-2.72,1.363,-5.27,2.31],[-2.516,1.801,-4.645,1.98],[-2.51,2.343,-3.75,1.23],
  [-1.988,2.567,-3.172,.918],[-1.62,2.622,-3,.61],[-1.512,2.628,-2.941,.57],
  [-1.446,2.64,-2.914,.47],[-1.357,2.63,-2.876,.381],[-1.324,2.632,-2.847,.293],
  [-1.315,2.636,-2.841,.013]],.054,wood,1,12,4)
 // A split tip and a smaller, crooked spur beyond the landing strip.
 line([[-1.492,2.63,-2.939],[-1.452,2.672,-2.911,.83],[-1.417,2.688,-2.888,.58],
  [-1.382,2.7,-2.882,.472],[-1.379,2.703,-2.882,.014]],.016,wood,1,8,3)
 line([[-1.393,2.63,-2.877],[-1.355,2.609,-2.853,.641],[-1.321,2.61,-2.849,.063]],.009,wood,1,6,3)
 line([[-2.46,2.369,-3.687],[-2.27,2.385,-3.481,.7],[-2.134,2.46,-3.301,.27],[-1.981,2.454,-3.222,.01]],.029,wood,1,8,3)
 line([[-2.515,2.041,-4.111],[-2.797,2.297,-4.288,.73],[-2.876,2.501,-4.188,.15],[-2.954,2.53,-4.185,.04]],.064,wood,1,8,3)
 // Irregular wet granite with a raised shelf and overhanging fronds.
 for(const [x,y,z] of [[4.248,1.935,-4.59],...islands]){
  for(const [dx,dz,w,h,b] of [[0,0,.397,.861,.389],[-.284,-.152,.27,.71,.271],[.236,-.053,.243,.592,.208]]){
   // Only the central stone needs a dense, level landing shelf.
   // The two smaller outcrops are mostly embedded below it.
   const rock=oval(x+dx,y-.86,z+dz,w,h,b,[.314,.353,.318],2,0,dx?16:25,dx?15:26)
   const p=rock.attributes.position
   for(let j=0;j<p.count;j++){
    const u=p.getX(j)-x,v=p.getZ(j)-z,r=p.getY(j)
    const irregular=sin(18*u+.3)*cos(v*17.+r*9.)*.028+sin(v*13.+r*5.)*.014
    const seat=!dx&&r>y-.515?1-ease(.7,1.36,Math.hypot(u/.253,(v+.083)/.288)):0
    const ground=r+irregular*ease(.09,.3,Math.hypot(u,v))
    p.setXYZ(j,x+u+irregular,ground+seat*(y-.001-.012*v-ground),z+v-irregular)
   }
   rock.computeVertexNormals()
  }
  // Short tapered moss around the perimeter softens the rock
  // silhouette, leaving the two landing patches clear.
  for(let j=0;j<130;j++){
   const a=2.4*Math.floor(j/4)+.069*sin(j*1.98),r=.124+.087*sin(.71*j)**2
   const px=x+cos(a)*r,pz=z-.062+.98*r*sin(a)
   const h=.014+.016*sin(j*3.49)**4,lean=a+.98*sin(j*3.76)
   add(grid(1,2,(u,v)=>[px+(u-.5)*.0047*(1.-v)+.62*h*v*v*cos(lean),
    y-.013+v*h,pz+(u-.5)*.003*(1.-v)+.72*h*v*v*sin(lean)]),
    (x,y,z,i)=>[.16,.314,.036].map(n=>n*(.79+.32*Math.floor(i/2)+.29*sin(j))),4)
  }
  for(let i=0;i<14;i++){
   const a=i*2.3999
   const len=.085+.099*sin(i*3.97)**2
   const lx=x+.254*cos(a),lz=z-.285+.037*sin(a)
   add(grid(9,6,(u,v)=>{
    const side=.021*(v*2-1)*Math.pow(sin(PI*u),.79),d=len*u
    return [lx+cos(a)*d+side*sin(a),y-.084+(.116+.056*cos(i*3.11))*sin(u*2.61)+.061*u*sin(i*5)+.25*Math.abs(side),lz-Math.abs(sin(a))*d-side*cos(a)]
   }),(x,y,z,j)=>[j%10/9,Math.floor(j/10)/6,i],3)
  }
 }
 k.flush(null,false,material(`
  float patches=fb(L.xy*19.7+L.z*11.);
  float pores=n(L.xy*173.+L.z*78.);
  float frost=treeSeason.w*smoothstep(1.67,1.86,L.y)*smoothstep(.46,.83,top+.271*(patches-.4));
  if(U.x<1.5){
   vec3 q=L-vec3(-1.62,2.622,-3.);
   vec2 barkUV=vec2(22.*q.x+7.*q.z,172.*(q.z-.62*q.x+.63*q.y));
   float fiber=fb(barkUV+patches*2.3);
   float crack=smoothstep(.48,.694,fiber+.128*pores);
   col=mix(vec3(.169,.108,.071),vec3(.442,.319,.224),crack);
   float grit=n(L.xy*654.+L.z*282.);
   col*=.57+.32*patches+.31*pores+.32*grit;
   float bark=fb(L.xz*101.+L.y*67.);
   float bloom=smoothstep(.547,.761,.64*bark+.28*patches+.18*pores+.116*top);
   col=mix(col,vec3(.367,.442,.263)*(.51+.48*grit+.312*patches),.847*bloom);
   float split=smoothstep(.292,.306,q.x+.021*(pores-.47));
   col=mix(col,vec3(.673,.471,.297)*(.69+.41*grit),split);
   col=mix(col,vec3(.724,.835,.912)*(.83+.17*grit),frost);
   col*=1.-perchShade.x*.67*exp(-266.*dot(q.xz,q.xz));
  }else if(U.x<2.5){
   vec2 uv=L.xz+L.y*vec2(.467,.731);
   vec2 face=L.xy+L.z*vec2(-.821,.264);
   float sand=n(612.*uv+236.*face+1.78*patches);
   float buds=.53*fb(196.*uv+pores*.55)+.47*fb(267.*face);
   float lichen=smoothstep(.436,.767,.31*fb(46.*uv)+.23*patches+.301*buds+.216*top)*smoothstep(1.593,1.81,L.y);
   vec3 leaf=mix(vec3(.074,.136,.029),vec3(.312,.448,.089),smoothstep(.244,.841,buds));
   col=mix(vec3(.243,.239,.207),leaf,lichen)*(.356+buds*.38+pores*.31+sand*.41);
   col+=.084*smoothstep(.681,.846,sand)*smoothstep(.436,.75,buds);
   col=mix(col,vec3(.726,.841,.919)*(.79+.16*sand+.11*buds),frost);
   for(int j=0;j<3;j++){
    vec3 v=L-frogs[j];
    float occlusion=exp(-dot(v.xz,v.xz)*749.-max(0.,-v.y)*33.);
    col*=1.-.73*occlusion;
   }
   vec2 shadow=L.xz-vec2(4.248,-4.59);
   float slab=1.-smoothstep(.13,.37,length(shadow)+.094*(patches-.5));
   vec3 granite=mix(vec3(.234,.218,.198),vec3(.676,.659,.581),
    smoothstep(.201,.817,.24*patches+.19*pores+.34*buds+.23*sand));
   granite*=.81+.293*sand+.17*patches;
   col=mix(col,granite,slab*(1.-.43*lichen)*(1.-frost));
   vec2 toes=(shadow+vec2(.01,-.001))*vec2(18.,61.);
   float contact=exp(-toes.x*toes.x-pow(abs(abs(toes.y)-1.49),2.));
   col*=1.-perchShade.y*(.53*exp(-dot(shadow,shadow)*146.)+.351*contact);
  }else if(U.x<3.5){
   float spine=abs(B.y-.5);
   float vein=1.-smoothstep(.008,.047,spine);
   float lateral=pow(.5+.5*cos(116.*B.x-11.*spine+patches),6.);
   col=vec3(.137,.239,.069)*(.72+.23*sin(B.z)+.57*patches+.317*pores+.17*lateral)+vein*vec3(.096,.118,.051);
  }else{
   col=B*(.83+.53*pores);
  }
  if(U.x>2.5){
   col*=1.+treeSeason.z*vec3(.65,-.12,-.17);
   col=mix(col,vec3(.419,.488,.491)*(.75+.41*patches),treeSeason.w);
  }
  col*=(.54+.39*top+.22*facing)*(1.-.23*streamSky.x+.16*streamSky.y);
  col+=vec3(.109,.134,.151)*pow(sat(dot(reflect(rd,norm),sun)),21.);
  if(L.y<1.65)col=mix(col*vec3(.46,.811,.829),vec3(.032,.207,.197),.36);
 `,'',{},{frogs:{value:frogs},perchShade:{value:perchShade}},'uniform vec3 frogs[3];uniform vec3 perchShade;'))
}
// A single contour from the pelvis through the throat to the tip of
// the nose. The orbital crests share the same skin as the cheek.
function treeFrog(k){
 const {oval,line,sweep,surface,V}=k
 const green=[.323,.578,.119],toe=[.607,.592,.259]
 form(k,frog.shell)
 for(const s of [-1,1]){
  // Sculpted upper lid, amber iris and a shallow convex cornea.
  const cx=.228,cy=.363
  const contour=[[.001,.066],[.55,.057],[.85,.043],[1,.033],[1.05,.038],[1.14,.039],[1.27,.021],[1.48,-.053]]
  const eye=surface(7,16,(u,a)=>{
   const [r,h]=contour[Math.round(7*u)]
   const x=r*cos(a),y=r*sin(a)
   return V(cx+.073*x,cy+.067*y,s*(.196+h-.011*x-.021*y))
  },green,2)
  channel(eye,i=>contour[i%8][0])
  oval(.39,.297,.116*s,.012,.008,.01,ebony,3,-.32,8,5)
  const lip=frog.lip.map(([x,y,z],j)=>[x,y,s*z,.33+.64*sin(PI*j/14)])
  line(lip,.0045,[.167,.136,.046],3,5)
  // Fold from the hip to the knee, then back along the shin.
  sweep([[-.241,.167,s*.113,.068,.064],[-.217,.156,s*.174,.118,.083],
   [-.137,.14,s*.215,.124,.091],[-.028,.116,s*.229,.102,.076],
   [.04,.086,s*.229,.046,.045],[.041,.077,s*.228,.012,.009]],green,4,10,3)
  line([[.022,.091,.238*s,.56],[-.129,.072,.271*s],[-.287,.059,.256*s,.957],
   [-.382,.048,.207*s,.61],[-.406,.041,.186*s,.36]],.055,green,6,8,2)
  line([[-.395,.042,.182*s],[-.321,.031,.168*s,.69],[-.199,.019,.159*s,.5]],.033,green,7,7,2)
  // Weight on the front palms. Each digit ends in a flattened pad.
  line([[.137,.192,s*.141,1.19],[.087,.142,s*.21,1.08],
   [.06,.1,s*.256,.67],[.118,.072,s*.276,.83],[.199,.027,s*.276,.43]],.055,green,5,9,3)
  for(let j=0;j<4;j++){
   const d=j-1.5,z=s*(.274+.046*d),x=.331-.033*d*d+.008*sin(7*j+s)
   line([[.192,.028,.275*s],[.236,.021,s*(.274+.024*d),.73],
    [x-.018,.014,z,.56],[x,.01,z,.72]],.014,toe,5,5)
   oval(x,.011,z,.018,.01,.016,toe,5,0,7,4)
   line([[-.215,.02,.162*s],[-.138,.015,s*(.173+.018*d),.59],
    [-.079+.022*d*d,.01,s*(.178+.035*d),.43]],.012,toe,7,5)
  }
 }
}
const frogSkin=`
 vec2 face=vec2((L.x-.228)/.073,(L.y-.363)/.067);
 float speckle=n(129.*L.xy+L.z*vec2(57.,83.));
 float throat=L.y-.052*L.x+.024*(mottling-.5);
 float freckles=smoothstep(.72,.97,speckle);
 float shell=.169*mottling+.061*dust-.169*freckles;
 vec3 green=mix(vec3(.139,.317,.038),vec3(.46,.716,.136),
  sat(.44+.32*top+.77*(mottling-.5)+.17*sin(4.*individual)));
 vec3 belly=vec3(.889,.832,.629)*(.91+.138*speckle);
 wet=.44;
 if(part<1.5){
  col=mix(belly,green,smoothstep(.123,.174,throat));
  float stripe=.218+.122*L.x+.049*smoothstep(-.057,.196,L.x)-.045*smoothstep(.262,.408,L.x)+.009*(mottling-.5);
  float width=(.012+.021*smoothstep(.085,.25,L.x))*(1.-smoothstep(.235,.416,L.x));
  float side=smoothstep(.12,.15,abs(L.z))*(1.-smoothstep(.23,.316,-L.x));
  float band=abs(stripe-L.y);
  col=mix(col,belly,.9*side*(1.-smoothstep(width,width+.014,band)));
  col=mix(col,vec3(.141,.108,.063),side*(1.-smoothstep(width*.68,width+.002,band)));
  col*=.89+.117*top+.123*speckle;
  float ear=length((L.xy-vec2(.112,.261))*vec2(.925,1.082));
  col=mix(col,vec3(.367,.281,.101),.69*(1.-smoothstep(.027,.035,ear)));
  col*=1.-.31*(1.-smoothstep(.001,.006,abs(ear-.029)));
  col*=(.66+.34*smoothstep(.86,1.43,length(face)))*(.24+.76*B.x);
  col+=shell*.36;
 }else if(part==2.){
  float r=U.y;
  float phi=atan(face.y,face.x);
  float striae=.53+.15*cos(78.*phi+3.*mottling)+.34*dust;
  vec3 iris=mix(vec3(.286,.139,.03),vec3(.987,.738,.276),striae);
  iris*=.59+.45*smoothstep(-.86,.08,-face.y);
  float pupil=length(vec2(face.x*1.247,face.y*3.01));
  col=mix(vec3(.009,.017,.014),iris,smoothstep(.94,1.015,pupil));
  col=mix(col,vec3(.049,.048,.019),smoothstep(.825,.976,r));
  col=mix(col,green,smoothstep(1.032,1.19,r));
  float cornea=1.-smoothstep(.927,1.045,r);
  float blink=1.-smoothstep(.024,.111,abs(mod(age+2.56,6.93)-3.46));
  float lid=smoothstep(.914,1.018,face.y+1.69*blink+.36*face.x*face.x);
  col=mix(col,green*(.65+.247*dust),lid);
  cornea*=1.-lid;
  col+=cornea*(vec3(.093,.162,.182)*smoothstep(.06,.7,shineDir.y)
   +.87*exp(-129.*dot(face-vec2(.24,.33),face-vec2(.24,.33))));
  wet=.52*cornea;
 }else if(part>3.5){
  col=mix(B,green,.58)*(.72+.36*top+shell);
  col=mix(col,belly,.64*(1.-smoothstep(.006,.069,L.y)));
  if(part==4.)col*=.7+.3*smoothstep(.082,.146,L.y);
 }
 col*=.74+.31*smoothstep(.024,.114,L.y);
 col+=.19*freckles*pow(sat(shineDir.y),4.);
`
const leap=`
 float a=mod(brookTime+individual*5.137,15.);
 float u=a<8.?smoothstep(3.1,3.58,a):smoothstep(10.28,10.76,a);
 float spring=sin(3.141593*u);
 float kick=smoothstep(.014,.444,u)*(1.-smoothstep(.524,.96,u));
 float recover=smoothstep(.33,.84,u)*spring;
 spring*=1.-treeSeason.w;
 kick*=1.-treeSeason.w;
 recover*=1.-treeSeason.w;
 // Rotate the thigh at the pelvis. Each subsequent joint inherits
 // the displaced position of its parent, including the rear toes.
 if(part==4.||part==6.||part==7.){
  vec2 hip=vec2(-.237,.165),knee=vec2(.022,.089),ankle=vec2(-.395,.042);
  float bend=-2.52*kick,shin=.158*kick-.321*recover,toes=-2.56*kick;
  mat2 femur=mat2(cos(bend),sin(bend),-sin(bend),cos(bend));
  mat2 tibia=mat2(cos(shin),sin(shin),-sin(shin),cos(shin));
  mat2 foot=mat2(cos(toes),sin(toes),-sin(toes),cos(toes));
  vec2 movingKnee=hip+femur*(knee-hip);
  vec2 heel=movingKnee+tibia*(ankle-knee);
  if(part==4.){
   p.xy=hip+femur*(p.xy-hip);
   norm.xy=femur*norm.xy;
  }else if(part==6.){
   p.xy=movingKnee+tibia*(p.xy-knee);
   norm.xy=tibia*norm.xy;
  }else{
   p.xy=heel+foot*(p.xy-ankle);
   norm.xy=foot*norm.xy;
  }
  p.z*=1.+.159*kick;
 }
 if(part==5.)p.x+=.14*spring*(1.-smoothstep(.036,.182,p.y));
 float chest=smoothstep(-.13,.228,p.x)*(1.-smoothstep(.089,.235,p.y));
 if(part==0.)p.y-=chest*(.014+.012*sin(age*4.76)+.004*sin(age*8.17));
 float tilt=.349*spring-.694*recover;
 mat2 rock=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt));
 p.xy=rock*p.xy;
 norm.xy=rock*norm.xy;
`
function frogPose(t,out,i=0,cold=0){
 const [x,y,z]=islands[i],a=wrap(t+i*5.137,15)
 const u=pulse(3.1,3.58,10.28,10.76,a)
 return out.set(x-.071+.166*u*(1-cold),y+.134*4*u*(1-u)*(1-cold)+.001*(1-u),z-.12+.159*u*(1-cold))
}
function dragon({surface,V,oval,line,sweep}){
 const ochre=[.677,.197,.041],ink=[.103,.061,.037]
 // Each abdominal plate has its own tapered shoulder and dark seam.
 surface(36,8,(u,a)=>{
  const t=9*u,ring=Math.floor(t+.02),r=.019+.008*u+.009*sin(PI*u)**4
  const radius=r*(.86+.146*sin(PI*(t-ring)))*(1-.72*(1-ease(0,.046,u)))
  return V(-.598+.738*u,.011+.012*sin(u*PI)+radius*sin(a),radius*.78*cos(a))
 },ochre,0)
 sweep([[.058,.019,0,.022,.02],[.115,.016,0,.062,.052],[.184,.023,0,.077,.066],
  [.243,.02,0,.067,.061],[.296,.019,0,.035,.041],[.353,.014,0,.045,.048],
  [.397,.014,0,.023,.034],[.411,.008,0,.004,.008]],ochre,3,10,2)
 for(const s of [-1,1]){
  oval(.343,.053,s*.045,.063,.068,.055,[.451,.169,.048],2,-.26,11,8)
  line([[.379,.051,s*.013],[.411,.081,s*.02,.4],[.431,.09,s*.026,.027]],.004,ink,4,4)
  line([[-.579,.012,s*.008],[-.623,.009,s*.012,.41]],.007,ink,4,4)
  for(let j=0;j<3;j++){
   const x=.136+j*.055
   line([[x,-.021,.022*s],[x+.026*j,-.051,s*.102,.88],
    [x-.072+.051*j,-.112,s*.072,.51],[x-.097+.047*j,-.116,s*.035,.18]],.007,ink,4,5)
  }
  for(let j=0;j<2;j++){
   // Hindwings are broader at the base. Encode chord and span for
   // continuous veins and the dark pterostigma on the leading edge.
   const mesh=surface(16,6,(u,a)=>{
    const chord=.5-.5*cos(a),swell=Math.pow(Math.max(.00001,sin(PI*u)),.41)
    const width=swell*(j?.142-.026*u:.219-.096*u)
    const front=(j?.221:.131)+(j?.167:-.181)*u+.027*sin(PI*u)
    return V(front-width*chord,.063+.037*u+.011*swell*sin(PI*chord)+.0013*sin(a),
     s*(.032+u*(j?.689:.654)))
   },[.682,.753,.676],j?1:5)
   channel(mesh,i=>.5-.5*cos(Math.floor(i/17)*PI/3))
  }
 }
}
const dragonSkin=`
 float z=abs(L.z);
 if(part==1.||part==5.){
  float span=clamp((z-.032)/(part==1.?.689:.654),0.,1.);
  float chord=U.y;
  float ribs=chord*7.3+1.6*span+.39*sin(8.6*span)+.71*chord*chord;
  float cells=span*32.+.27*floor(ribs)+.67*chord+.219*mottling;
  float vein=min(abs(fract(ribs)-.5),abs(fract(cells)-.5));
  float framework=1.-smoothstep(.019,.021+max(.014,fwidth(vein)),vein);
  float rim=1.-smoothstep(.011,.056,min(chord,1.-chord));
  float mark=smoothstep(.717,.734,span)*(1.-smoothstep(.826,.843,span))*(1.-smoothstep(.16,.205,chord));
  float base=(1.-smoothstep(.047,.357,span))*(1.-.5*chord);
  col=mix(vec3(.782,.883,.942),vec3(.915,.531,.133),base);
  col=mix(col,vec3(.156,.119,.087),max(.66*framework,rim));
  col=mix(col,vec3(.373,.096,.022),mark);
  alpha=max(max(.8*rim,mark),.127+.34*framework+.38*base+.27*edgeLight);
  wet=.71;
 }else if(part==2.){
  vec2 lens=vec2(L.x+z*.32,L.y-z*.35)*487.;
  lens.x+=.5*mod(floor(lens.y),2.);
  float facets=.68*n(lens)+.32*(1.-smoothstep(.24,.51,length(fract(lens)-.5)));
  col=mix(vec3(.326,.229,.124),vec3(.543,.103,.021),smoothstep(.026,.082,L.y));
  float spot=length((L.xy-vec2(.369,.054))*vec2(1.,1.27));
  col*=.36+.46*top+.47*facets;
  col*=.28+.72*smoothstep(.008,.025,spot);
  col+=vec3(.411,.329,.183)*(1.-smoothstep(.004,.009,length(L.xy-vec2(.37,.079))));
  col+=vec3(.086,.143,.154)*smoothstep(.29,.9,shineDir.y);
  wet=.93;
 }else if(part==0.){
  float plate=fract((L.x+.598)*12.195);
  float join=smoothstep(.014,.089,plate)*(1.-smoothstep(.901,.994,plate));
  col=mix(vec3(.191,.082,.044),vec3(.729,.178,.049),.32+join*.68);
  col*=.74+.23*top+.21*dust;
  col=mix(col,vec3(.203,.103,.038),.93*(1.-smoothstep(.004,.009,abs(L.y-.019)))*smoothstep(.6,.944,plate));
 }else if(part==3.){
  float stripe=sin(117.*(L.x-.61*L.y)+1.09*mottling+1.4*sin(71.*L.y+19.*L.x));
  col=mix(vec3(.195,.122,.081),vec3(.698,.234,.061),smoothstep(-.963,.39,stripe+.41*mottling));
  col=mix(col,vec3(.782,.493,.217),.79*(1.-smoothstep(-.047,.04,L.y)));
 }
`
const beat=`
 float elapsed=mod(brookTime+individual*5.13,20.);
 float fly=(smoothstep(1.87,2.175,elapsed)-smoothstep(19.62,19.967,elapsed))*(1.-treeSeason.w);
 if(part==1.||part==5.){
  float phase=brookTime*79.+1.16*sin(age*4.6)+individual*1.93+(part==5.?1.81:0.)-.61*abs(p.z);
  float angle=sign(p.z)*(-.092+(part==1.?.073:-.037)+fly*(.194+.567*sin(phase)));
  mat2 wing=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
  float socket=sign(p.z)*.032;
  p.y-=.068;
  p.z-=socket;
  p.zy=wing*p.zy;
  p.z+=socket;
  norm.zy=wing*norm.zy;
  p.y+=.068+.017*fly*cos(phase)*(U.y-.5)*smoothstep(.043,.172,abs(p.z));
 }else if(part==4.)p.y+=.043*fly*(1.-smoothstep(-.09,-.014,p.y));
 else if(part==0.)p.y+=.033*sin(3.77*age)*smoothstep(.03,.61,-p.x);
`
function dragonPose(t,out,i=0,cold=0){
 const a=wrap(t+5.13*i,20),u=pulse(2.1,4.2,16.8,19.8,a)*(1-cold)
 const [x,y,z]=i===0?twig:islands[i-1]
 return out.set(x+u*(.51*sin(a*.781)+.164),y+(i?.013:0)+u*(.287+.183*sin(a*1.431)),z+.379*u*cos(a*.896))
}
function strider({oval,line,sweep}){
 const bronze=[.238,.168,.092],ink=[.063,.052,.046]
 sweep([[-.446,.083,0,.004],[-.336,.095,0,.023,.026],[-.174,.101,0,.029,.047],
  [.031,.114,0,.044,.048],[.139,.116,0,.054,.047],[.218,.125,0,.027,.029],
  [.258,.116,0,.041,.041],[.31,.102,0,.006]],bronze,0,8,2)
 for(const s of [-1,1]){
  oval(.253,.123,s*.035,.023,.024,.018,ink,2,0,8,5)
  line([[.282,.112,.018*s],[.351,.159,.054*s],[.457,.179,.141*s,.73],[.554,.172,.254*s,.17]],.008,ink,3,4)
  line([[.153,.129,.047*s],[-.071,.118,.046*s,.77],[-.304,.107,.025*s,.17]],.008,[.767,.613,.342],0,4)
  for(let j=0;j<3;j++){
   const x=.174-.179*j,z=[.219,.717,.588][j],reach=[.116,-.153,-.397][j]
   line([[x,.11,.031*s],[x+.032,.113,.117*s,.83],[x+reach*.376,.175,(z-.069)*s,.59],
    [x+reach,.009,z*s,.51],[x+reach-.061,.005,(z+.115)*s,.29],
    [x+reach-.078,.024,(z+.15)*s,.043]],.014,ink,1+j*3,5)
  }
 }
}
export function striderPose(t,out,i=0){
 const a=t+i*2.837
 return out.set([.481,-.26,-.817,1.724,2.746,3.984,-3.149,-4.26][i]+.17*sin(.918*a)+.033*sin(3.1*a),
 1.656+.006*sin(a*1.8),-.971-.246*(i%4)+.178*cos(.731*a))
}
export function brookShore(context,targets,bankMaterial){
 perches(context,bankMaterial)
 const frog=colony(context,'tree-frog',[.093,.083,.077],treeFrog,(t,o,i)=>{
  const cold=context.climate.weights.w
  frogPose(t,o.position,i,cold)
  const a=wrap(t+i*5.137,15)
  o.rotation.y=-.51+(1-cold)*(-.255*pulse(2.17,3.04,3.56,4.39,a)+PI*pulse(8.8,10.12,13.71,14.89,a)-.25*pulse(9.62,10.16,10.81,11.46,a))
 },frogSkin,leap)
 portrait(context,targets,frog,[5.34,.175,.288],[5.243,1.929,-4.667],{track:(_t,out)=>out.copy(frog.o.position),still:[5.34,.385,.565]})
 const fly=colony(context,'dragonfly',[.13,.117,.125,.103],dragon,(t,o,i)=>{
  const cold=context.climate.weights.w
  dragonPose(t,o.position,i,cold)
  const a=wrap(t+5.13*i,20),u=pulse(2.1,4.2,16.8,19.8,a)*(1-cold)
  const lean=.47*u*cos(a*.781)
  o.rotation.set(-.22-.244*u+.224*u*sin(2.45*a),-.452+u*.68*sin(a*.795+i),.076+.146*u*cos(a*1.431)-.19*lean,'YZX')
 },dragonSkin,beat)
 fly.o.material.transparent=true
 fly.o.material.forceSinglePass=true
 portrait(context,targets,fly,[4.91,.216,.331],[-2.831,2.754,-4.19],{track:(_t,out)=>out.copy(fly.o.position),still:[4.91,1.062,1.764]})
 const walker=colony(context,'strider',Array(8).fill(.067),strider,(t,o,i)=>{
  striderPose(t,o.position,i)
  o.rotation.y=-.247+.53*sin(t*.71+i)
 },`
  float stripes=.5+.5*sin(118.*L.x+L.z*17.);
  col*=.63+.49*dust+.18*stripes;
  if(part==0.)col+=vec3(.093,.112,.147)*edgeLight;
  if(part==2.)wet=1.;
 `,`
  float pull=sin(age*5.6+individual)*(.41+.59*pow(.5+.5*sin(age*2.4),3.));
  if(part==4.||part==7.)p.x+=pull*abs(p.z)*(part==4.?.171:-.074);
  if(part==3.)p.z+=.033*sin(age*4.7+p.z)*smoothstep(.3,.56,p.x);
 `)
 portrait(context,targets,walker,[1.89,.119,.204],[.481,1.65,-.97],{track:striderPose,still:[1.91,.371,.781]})
}
