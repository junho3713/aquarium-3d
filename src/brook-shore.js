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
 // The slender fork follows the three pairs of tarsi when at rest.
 line([[-2.515,2.041,-4.111],[-2.797,2.297,-4.288,.73],[-2.969,2.424,-4.29,.218],
  [-2.96,2.48,-4.253,.124],[-2.936,2.5,-4.239,.092],[-2.929,2.505,-4.231,.073],
  [-2.913,2.515,-4.217,.058],[-2.905,2.518,-4.207,.048],[-2.897,2.518,-4.19,.041],
  [-2.889,2.517,-4.179,.036],[-2.882,2.516,-4.169,.029],[-2.874,2.515,-4.16,.019],
  [-2.868,2.515,-4.156,.011],[-2.866,2.517,-4.155,.001]],.064,wood,1,8,4)
 line([[-2.937,2.499,-4.239],[-2.928,2.491,-4.229,.67],[-2.913,2.493,-4.221,.311],
  [-2.908,2.491,-4.218,.05]],.0028,wood,1,6,2)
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
    const twist=.67*sin(i*7.11+u*3.1)*u
    const width=side*cos(twist),rib=.42*Math.abs(side)+side*sin(twist)
    const height=(.116+.052*cos(i*3.11))*sin(u*(2.31+.35*cos(i)))+.061*u*sin(i*5)
    return [lx+cos(a)*d+width*sin(a),y-.084+height+rib,lz-Math.abs(sin(a))*d-width*cos(a)]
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
   if(L.x< -2.85)barkUV=vec2(318.*L.y+96.*L.z,934.*(L.z-1.29*L.x)+128.*L.y);
   float fiber=fb(barkUV+patches*2.3);
   float crack=smoothstep(.48,.694,fiber+.128*pores);
   col=mix(vec3(.169,.108,.071),vec3(.442,.319,.224),crack);
   float grit=n(L.xy*654.+L.z*282.);
   col*=.57+.32*patches+.31*pores+.32*grit;
   float bark=fb(L.xz*101.+L.y*67.);
   float bloom=smoothstep(.547,.761,.64*bark+.28*patches+.18*pores+.116*top);
   col=mix(col,vec3(.367,.442,.263)*(.51+.48*grit+.312*patches),.847*bloom);
   if(L.x< -2.85)col+=vec3(.169,.148,.12)*(.33+fiber+grit*.42)*smoothstep(2.46,2.516,L.y);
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
   // Worn patches stay damp where the animals perch. Break up the
   // snow near the moss instead of painting the rock uniformly white.
   float shelter=1.-smoothstep(.072,.184,length(L.xz-vec2(4.248,-4.59))+.038*buds);
   for(int j=0;j<3;j++){
    vec3 v=L-frogs[j];
    float occlusion=exp(-dot(v.xz,v.xz)*749.-max(0.,-v.y)*33.);
    col*=1.-.73*occlusion;
    shelter=max(shelter,1.-smoothstep(.051,.148,length(v)+.039*(patches-.5)));
   }
   col=mix(col,vec3(.726,.841,.919)*(.79+.16*sand+.11*buds),frost*(1.-shelter));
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
   vec3 straw=col*vec3(1.55,1.02,1.17)+vec3(.06,.042,.027)*pores;
   float rim=smoothstep(.48,.89,top+.234*patches+.13*pores);
   col=mix(col,mix(straw,vec3(.712,.835,.931),rim),treeSeason.w);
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
 const green=[.314,.491,.144],toe=[.518,.477,.294]
 form(k,frog.shell)
 for(const s of [-1,1]){
  // A gently hooded lens. The upper rim sinks into the orbital crest
  // while the lower fold joins the broader plane of the cheek.
  const cx=.231,cy=.355
  const contour=[[.001,.261],[.49,.256],[.82,.247],[.98,.237],[1.05,.237],[1.18,.243],[1.29,.241],[1.61,.207]]
  const eye=surface(7,16,(u,a)=>{
   const [r,h]=contour[Math.round(7*u)]
   const x=r*cos(a),y=r*sin(a)
   return V(cx+.066*x,cy+.054*y,s*(h-.007*x-.009*x*x-.014*y-.006*y*y))
  },green,2)
  channel(eye,i=>contour[i%8][0])
  oval(.391,.288,.125*s,.01,.005,.009,ebony,3,-.38,6,4)
  const lip=frog.lip.map(([x,y,z],j)=>[x,y,s*z,.33+.64*sin(PI*j/14)])
  line(lip,.0038,[.271,.207,.102],3,4)
  // Fold from the hip to the knee, then back along the shin.
  sweep([[-.241,.167,s*.113,.068,.064],[-.217,.156,s*.174,.118,.083],
   [-.137,.14,s*.215,.124,.091],[-.028,.116,s*.229,.102,.076],
   [.04,.086,s*.229,.046,.045],[.041,.077,s*.228,.012,.009]],green,4,9,3)
  line([[.022,.091,.238*s,.56],[-.129,.072,.271*s],[-.287,.059,.256*s,.957],
   [-.382,.048,.207*s,.61],[-.406,.041,.186*s,.36]],.055,green,6,8,2)
  line([[-.395,.042,.182*s],[-.321,.031,.168*s,.69],[-.199,.019,.159*s,.5]],.033,green,7,7,2)
  // Weight on the front palms. Each digit ends in a flattened pad.
  line([[.145,.188,s*.157,1.09],[.111,.147,s*.218,1.08],
   [.081,.101,s*.255,.71],[.136,.075,s*.278,.77],[.205,.028,s*.279,.39]],.052,green,5,8,3)
  for(let j=0;j<4;j++){
   const d=j-1.5,z=s*(.279+.049*d),x=.334-.027*d*d+.014*sin(7*j+s)
   line([[.201,.028,.279*s],[.238,.021,s*(.279+.021*d),.68],
    [x-.024,.015,z,.61],[x,.009,z,.71]],.012,toe,5,5)
   oval(x,.009,z,.017,.008,.014,toe,5,0,6,3)
   line([[-.215,.02,.162*s],[-.138,.015,s*(.173+.018*d),.59],
    [-.079+.022*d*d,.01,s*(.178+.035*d),.43]],.012,toe,7,5)
  }
 }
}
const frogSkin=`
 vec2 face=vec2((L.x-.231)/.066,(L.y-.355)/.054);
 float speckle=n(129.*L.xy+L.z*vec2(57.,83.));
 float throat=L.y-.062*L.x+.018*(mottling-.5);
 float freckles=smoothstep(.75,.94,speckle);
 float shell=.109*mottling+.047*dust-.105*freckles;
 float sidePores=fb(57.*L.xy+L.z*vec2(-24.,39.));
 vec3 green=mix(vec3(.193,.328,.081),vec3(.549,.702,.248),
  sat(.45+.23*top+.47*(mottling-.5)+.14*sin(4.*individual)));
 vec3 belly=vec3(.827,.795,.614)*(.82+.23*sidePores+.079*speckle);
 wet=.31;
 if(part<1.5){
  float stripe=.188+.133*smoothstep(-.019,.191,L.x)-.037*smoothstep(.277,.391,L.x)+.011*(mottling-.5);
  float width=.027+.02*smoothstep(.021,.205,L.x)-.037*smoothstep(.245,.402,L.x);
  float side=smoothstep(.103,.165,abs(L.z))*(1.-smoothstep(.038,.237,-L.x));
  float band=abs(stripe-L.y)+.005*(speckle-.5);
  // The dark canthal line breaks into an irregular pale flank.
  float bars=smoothstep(.02,.132,L.x);
  float throatLine=smoothstep(.157,.192,throat);
  col=mix(belly,green,throatLine);
  col=mix(col,mix(belly,vec3(.227,.163,.103),smoothstep(.32,.68,sidePores)),side*(1.-bars)*(1.-smoothstep(width,width+.038,band)));
  col=mix(col,vec3(.164,.112,.079)+.132*sidePores,side*bars*(1.-smoothstep(width*.51,width+.007,band)));
  float ear=length((L.xy-vec2(.117,.277))*vec2(.979,1.058));
  col=mix(col,vec3(.39,.275,.185)+.158*speckle,.89*(1.-smoothstep(.027,.033,ear)));
  col*=1.-.32*(1.-smoothstep(.001,.007,abs(ear-.031)));
  col*=(.72+.28*smoothstep(.87,1.52,length(face)))*(.24+.76*B.x);
  float upperLip=.238-.043*smoothstep(.071,.342,.387-L.x)-.008*smoothstep(.319,.451,L.x);
  float seam=abs(L.y-upperLip);
  col=mix(col,vec3(.235,.178,.085),.81*smoothstep(.102,.189,L.x)*(1.-smoothstep(.0017,.0042,seam)));
  col+=.085*(speckle-.5)+.098*(sidePores-.5)-.14*freckles;
  float fleck=smoothstep(.72,.85,n(L.xy*62.+L.z*vec2(.621,43.))+.05*dust);
  col*=1.-.27*fleck*smoothstep(.081,.163,L.y);
 }else if(part==2.){
  float r=U.y;
  float phi=atan(face.y,face.x);
  float striae=.28+.14*cos(47.*phi+3.*mottling)+.51*dust;
  vec3 iris=mix(vec3(.219,.146,.107),vec3(.755,.592,.403),striae);
  iris*=.71+.39*smoothstep(-.67,.08,-face.y);
  float pupil=length(vec2(face.x*1.601,face.y*2.074));
  col=mix(vec3(.016,.011,.009),iris,smoothstep(.91,1.034,pupil));
  col=mix(col,vec3(.112,.084,.058),smoothstep(.803,.978,r));
  col=mix(col,mix(vec3(.356,.28,.143),green,smoothstep(-.896,.59,face.y)),smoothstep(.96,1.34,r));
  float cornea=1.-smoothstep(.892,1.005,r);
  float blink=1.-smoothstep(.024,.111,abs(mod(age+2.56,6.93)-3.46));
  float lid=smoothstep(.863,.961,face.y+1.81*blink+.42*face.x*face.x);
  col=mix(col,green*(.65+.247*dust),lid);
  cornea*=1.-lid;
  vec2 gate=(face-vec2(.14,.385))*vec2(.69,1.33);
  col+=cornea*(vec3(.093,.131,.153)*smoothstep(.07,.73,shineDir.y)
   +.54*exp(-83.*dot(gate,gate)));
  wet=.52*cornea;
 }else if(part>3.5){
  col=mix(B,green,.63)*(.772+.185*top+shell);
  col=mix(col,belly,.33*(1.-smoothstep(.006,.069,L.y)));
  if(part==4.)col*=.7+.3*smoothstep(.082,.146,L.y);
 }
 col*=.67+.34*smoothstep(.018,.11,L.y);
 col+=.083*freckles*pow(sat(shineDir.y),4.);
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
 // Keep the eyelids, nostrils and jaw together as the head flattens.
 p.y*=1.-.088*smoothstep(.051,.297,p.y);
 p.x+=.026*smoothstep(.261,.457,p.x);
 float tilt=.349*spring-.694*recover;
 mat2 rock=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt));
 p.xy=rock*p.xy;
 norm.xy=rock*norm.xy;
`
export function frogPose(t,out,i=0,cold=0){
 const [x,y,z]=islands[i],a=wrap(t+i*5.137,15)
 const u=pulse(3.1,3.58,10.28,10.76,a)
 return out.set(x-.094+.166*u*(1-cold),y+.134*4*u*(1-u)*(1-cold)+.001*(1-u),z-.12+.159*u*(1-cold))
}
// Widen before takeoff, then let the animal travel through the frame.
// Following the full jump with a long lens yanks the bank upwards.
export function frogFrame(t,out,cold=0){
 const a=wrap(t,15)
 const centre=pulse(2.41,3.09,3.59,4.26,a)+pulse(9.59,10.27,10.77,11.44,a)
 const [x,y,z]=islands[0],jump=centre*(1-cold)
 frogPose(t,out,0,cold)
 out.x+=(x-.011-out.x)*jump
 out.y+=.018+(y+.066-out.y)*jump
 out.z+=(z-.04-out.z)*jump
 return out
}
export function frogLens(t,range,aspect,fov,cold=0){
 const a=wrap(t,15)
 const jump=(pulse(2.16,2.99,3.67,4.67,a)+pulse(9.34,10.17,10.85,11.85,a))*(1-cold)
 return 2*range*Math.tan(fov*PI/360)*Math.min(1/(.131+.162*jump),aspect/(.224+.176*jump))
}
function dragon({surface,V,oval,line,sweep,grid,add}){
 const ochre=[.677,.197,.041],ink=[.114,.081,.049]
 // The abdomen widens slightly at its attachment and has a narrow,
 // nearly continuous keel below the overlapping dorsal tergites.
 surface(36,7,(u,a)=>{
  const r=.0162+.0054*u+.011*ease(.77,1,u)+.0037*(1-ease(.14,.26,u))
  const shell=r*(1-.066*Math.pow(.5+.5*cos(18*PI*u),4))*(.44+.56*ease(0,.037,u))
  return V(-.59+.727*u,.023+.011*cos(u*PI)+shell*sin(a),shell*.87*cos(a))
 },ochre,0)
 sweep([[.075,.013,0,.021,.016],[.109,.019,0,.039,.031],[.148,.022,0,.068,.055],
  [.221,.016,0,.072,.052],[.264,.019,0,.052,.045],[.285,.026,0,.031,.034],
  [.327,.019,0,.044,.056],[.369,.007,0,.036,.043],[.395,.012,0,.019,.029],
  [.398,.016,0,.003,.007]],ochre,3,10,2)
 for(const s of [-1,1]){
  // The compound eyes meet at the crown, above a short yellow face.
  oval(.342,.041,s*.039,.052,.056,.046,[.451,.169,.048],2,-.31,12,9)
  line([[.379,.059,s*.015],[.403,.078,s*.021,.39],[.41,.085,s*.027,.032]],.0036,ink,6,4)
  line([[-.577,.038,s*.007],[-.604,.036,s*.01,.72],[-.618,.039,s*.012,.17]],.0048,ink,7,4)
  // Tarsal claws meet the underside of the twig. The three pairs
  // spread forward and backward, folding under the body at take-off.
  for(let j=0;j<3;j++){
   const x=.144+j*.048,reach=.036+.09*j
   line([[x,-.013,.024*s],[x+.006,-.034,.039*s,1.12],
    [x-.031+.041*j,-.047,(.092-.008*j)*s,.93],
    [reach+.015,-.103-.013*j,s*.056,.61],[reach,-.121-.015*j,s*.013,.47],
    [reach-.013,-.135-.015*j,s*.003,.29]],.0056,ink,4,5)
  }
 }
 // A single corrugated membrane per wing. Both sides share the same
 // interpolated vein coordinates, avoiding doubled alpha at grazing angles.
 for(const s of [-1,1])for(let j=0;j<2;j++){
  const n=22,m=4
  add(grid(n,m,(u,v)=>{
   const swell=Math.pow(Math.max(.00001,sin(PI*u)),.39)
   const width=swell*(j?.126-.012*u:.187-.077*u)
   const front=(j?.231:.151)+(j?.093:-.166)*u+.023*sin(PI*u)
   const y=.074+.017*u+swell*(.009*sin(PI*v)+.0019*cos(v*4*PI))
   return V(front-width*v,y,s*(.027+u*(j?.781:.755)))
  }),(x,y,z,i)=>[i%(n+1)/n,Math.floor(i/(n+1))/m,0],j?1:5)
 }
}
const dragonSkin=`
 float z=abs(L.z);
 if(part==1.||part==5.){
  float span=B.x,chord=B.y;
  // The leading spar splits near the nodus, with arched crossveins
  // and a small dark pterostigma towards the outer tip.
  float arc=sin(4.1*span)+.61*sin(10.*span);
  float fork=smoothstep(.27,.94,span);
  float radius=.158+.09*fork+.037*arc;
  float veinDist=min(abs(chord-.058),min(abs(chord-radius),
    min(abs(chord-(radius+fork*.21)),abs(chord-.544-.071*arc))));
  float rib=1.-smoothstep(.004,.012+fwidth(chord)*.48,veinDist);
  float ribUV=(chord+.039*arc)*(part==5.?10.3:8.6)+chord*span;
  float row=floor(ribUV);
  float cellUV=span*39.+1.29*chord+.25*row+.258*sin(2.7*row+16.*span);
  float fine=min(abs(fract(ribUV)-.5),abs(fract(cellUV)-.5));
  float aa=max(fwidth(ribUV),fwidth(cellUV));
  float net=(1.-smoothstep(.038,.054+.27*aa,fine))*(1.-smoothstep(.43,1.21,aa));
  float rim=1.-smoothstep(.009,.03+.3*fwidth(chord),min(chord,1.-chord));
  float mark=smoothstep(.801,.811,span)*(1.-smoothstep(.873,.88,span))*(1.-smoothstep(.125,.166,chord));
  float base=(1.-smoothstep(.018,.216,span))*(1.-.66*chord);
  float spar=max(.8*rib,rim);
  float silk=pow(sat(shineDir.y),6.);
  col=mix(vec3(.622,.713,.732),vec3(.918,.583,.19),base);
  col=mix(col,vec3(.37,.326,.268),max(.69*net,spar));
  col+=vec3(.367,.412,.457)*spar*(.48+.52*smoothstep(.09,.79,shineDir.y));
  col=mix(col,vec3(.323,.087,.029),mark);
  alpha=max(mark,max(.83*spar,.103+.41*net+.32*base+.103*edgeLight+.167*silk));
  wet=.31;
 }else if(part==2.){
  vec2 lens=vec2(L.x+z*.31,L.y-z*.38)*531.;
  lens.x+=.5*mod(floor(lens.y),2.);
  float facets=.76*n(lens)+.24*(1.-smoothstep(.24,.51,length(fract(lens)-.5)));
  col=mix(vec3(.296,.192,.101),vec3(.469,.166,.072),smoothstep(.015,.076,L.y));
  col*=.63+.23*top+.35*facets;
  col+=vec3(.139,.106,.089)*smoothstep(.21,.75,shineDir.y);
  col+=vec3(.27,.202,.153)*pow(sat(dot(shineDir,vec3(.28,.945,-.17))),32.);
  wet=.64;
 }else if(part==0.){
  float u=(L.x+.59)/.727,h=L.y-.023-.011*cos(3.14159*u);
  float plate=fract(u*9.);
  float join=smoothstep(.006,.051,plate)*(1.-smoothstep(.964,.998,plate));
  vec3 red=mix(vec3(.512,.121,.053),vec3(.821,.238,.104),.35+.54*top+.12*sin(individual*3.4));
  float gold=1.-smoothstep(-.015,.003,h+.004*mottling);
  col=mix(red,vec3(.853,.472,.162),gold);
  float dash=smoothstep(.49,.918,plate)*(1.-smoothstep(.001,.005,abs(h+.008)));
  col=mix(col,vec3(.145,.082,.038),max(dash,(1.-join)*.61));
  col*=.67+.21*top+.204*dust+.131*mottling;
  col+=vec3(.186,.105,.046)*smoothstep(.008,.021,h);
  wet=.45;
 }else if(part==3.){
  float thorax=1.-smoothstep(.262,.304,L.x);
  float line=L.x-.49*L.y+.012*(mottling-.5)+.004*cos(L.y*73.);
  float dist=min(abs(line-.131),min(abs(line-.192),abs(line-.232)));
  float ink=1.-smoothstep(.002,.012,dist+.004*dust);
  float cut=smoothstep(-.039,.012,L.y)*(1.-smoothstep(.029,.058,L.y));
  vec3 honey=mix(vec3(.73,.557,.271),vec3(.352,.184,.107),smoothstep(-.038,.073,L.y));
  vec3 chin=mix(vec3(.263,.157,.076),vec3(.734,.481,.197),smoothstep(-.026,.014,L.y));
  chin*=1.-.56*(1.-smoothstep(.002,.005,abs(L.y+.001)))*smoothstep(.361,.383,L.x);
  col=mix(chin,honey,thorax);
  col=mix(col,vec3(.115,.079,.046),ink*thorax*(.29+.71*cut));
  col*=.51+.328*mottling+.317*dust;
  col+=vec3(.078,.07,.047)*smoothstep(.41,.66,facing);
  wet=.37;
 }else if(part==4.){
  col+=vec3(.221,.151,.096)*smoothstep(-.061,-.024,L.y);
  wet=.27;
 }
`
const beat=`
 float elapsed=mod(brookTime+individual*5.13,20.);
 float fly=(smoothstep(1.87,2.175,elapsed)-smoothstep(19.62,19.967,elapsed))*(1.-treeSeason.w);
 if(part==1.||part==5.){
  float phase=brookTime*79.+1.16*sin(age*4.6)+individual*1.93+(part==5.?1.81:0.)-.61*abs(p.z);
  float angle=sign(p.z)*(-.059+(part==1.?.063:-.017)+fly*(.194+.567*sin(phase)));
  mat2 wing=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
  float socket=sign(p.z)*.027;
  p.y-=.074;
  p.z-=socket;
  p.zy=wing*p.zy;
  p.z+=socket;
  norm.zy=wing*norm.zy;
  p.y+=.074+.017*fly*cos(phase)*(B.y-.5)*smoothstep(.043,.172,abs(p.z));
 }else if(part==4.)p.y+=.043*fly*(1.-smoothstep(-.09,-.014,p.y));
 else if(part==0.||part==7.)p.y+=.012*sin(3.77*age)*smoothstep(.03,.61,-p.x);
`
export function dragonPose(t,out,i=0,cold=0){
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
  o.rotation.y=-.082+(1-cold)*(-.683*pulse(2.17,3.04,3.56,4.39,a)+PI*pulse(8.8,10.12,13.71,14.89,a)-.678*pulse(9.62,10.16,10.81,11.46,a))
 },frogSkin,leap)
  portrait(context,targets,frog,[5.34,.131,.224],[5.183,1.912,-4.632],{
   track:(t,out)=>frogFrame(t,out,context.climate.weights.w),still:[5.34,.385,.565]
  })
  targets.get('tree-frog').flightZoom=(t,range,aspect,fov)=>frogLens(t,range,aspect,fov,context.climate.weights.w)
 const fly=colony(context,'dragonfly',[.13,.117,.125,.103],dragon,(t,o,i)=>{
  const cold=context.climate.weights.w
  dragonPose(t,o.position,i,cold)
  const a=wrap(t+5.13*i,20),u=pulse(2.1,4.2,16.8,19.8,a)*(1-cold)
  const lean=.47*u*cos(a*.781)
  o.rotation.set(-.55+.086*u+.224*u*sin(2.45*a),-.86+u*(.408+.68*sin(a*.795+i)),.049+.146*u*cos(a*1.431)-.19*lean,'YZX')
 },dragonSkin,beat)
 fly.o.material.transparent=true
 fly.o.material.forceSinglePass=true
  portrait(context,targets,fly,[4.91,.208,.326],[-2.731,2.754,-4.19],{
   track:(t,out)=>dragonPose(t,out,0,context.climate.weights.w),still:[4.91,1.062,1.764]
  })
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
