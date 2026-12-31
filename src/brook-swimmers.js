import {section} from './anatomy.js'

// Body sections in total lengths. The amago has a long maxilla and
// thick caudal wrist. The chub is narrower, with a terminal, upturned lip.
const trout=[
 [.5,.006,.001,.001],[.494,.018,-.012,.023],[.476,.034,-.026,.038],
 [.442,.048,-.043,.05],[.403,.061,-.06,.057],[.361,.074,-.071,.063],
 [.321,.083,-.081,.066],[.28,.094,-.085,.066],[.186,.101,-.094,.069],
 [.094,.105,-.096,.068],[-.018,.092,-.09,.059],[-.132,.071,-.073,.044],
 [-.217,.054,-.058,.034],[-.293,.041,-.044,.024],[-.339,.04,-.043,.014],
 [-.355,.035,-.036,.006],[-.364,.012,-.013,.0001]
]
const chub=[
 [.5,.013,.008,.001],[.494,.026,-.003,.017],[.472,.04,-.024,.031],
 [.442,.053,-.041,.04],[.412,.063,-.05,.047],[.363,.073,-.061,.05],
 [.321,.079,-.069,.052],[.28,.085,-.077,.055],[.193,.093,-.086,.058],
 [.086,.096,-.09,.056],[-.012,.082,-.082,.049],[-.125,.062,-.065,.034],
 [-.201,.045,-.042,.024],[-.263,.034,-.031,.016],[-.315,.035,-.032,.011],
 [-.326,.03,-.031,.006],[-.338,.009,-.01,.0001]
]
const {sin,cos,sqrt,hypot,exp,PI}=Math
const bell=x=>exp(-x*x)
export function swimmerForm({grid,add,V,surface,sweep},species,close=false){
 const salmon=species==='amago',rows=salmon?trout:chub
 const eyeX=salmon?.437:.417,eyeY=salmon?.021:.024,eyeR=salmon?.0186:.0219
 const hinge=salmon?.301:.283,jawEnd=salmon?.387:.441
 const cut=x=>{
  const u=Math.min(1,(.5-x)/(.5-jawEnd))
  return (salmon?.004:.014)-(salmon?.034:.026)*u+.0024*sin(PI*u*1.72)
 }
 const fold=y=>hinge+5.96*(y-.004)**2
 const half=(x,y,c,w)=>{
  const orbit=bell((hypot(x-eyeX,y-eyeY)-eyeR)/.0048)
  const jaw=bell((y-cut(x))/.006)*bell((x-.47)/.061)
  const cheek=bell((x-hinge-.06)/.044)*bell((y+.011)/.036)
  return w*sqrt(Math.max(0,1-c*c))*(1+.087*c*c+.061*orbit+.069*cheek
   +.048*bell((x-fold(y))/.012)-.061*jaw)
 }
 // Surface coordinates for the cornea, labial ridge and opercular flange.
 function depth(x,y){
  let a=0,b=1
  for(let i=0;i<13;i++){
   const u=.5*(a+b)
   if(section(rows,u)[0]>x)a=u
   else b=u
  }
  const [,hi,lo,w]=section(rows,.5*(a+b))
  return half(x,y,(2*y-hi-lo)/(hi-lo),w)
 }
 const n=close?64:28,m=close?28:14
 const body=surface(n,m,(u,a)=>{
  const [x,hi,lo,w]=section(rows,u),c=cos(a)
  const y=.5*(hi+lo+c*(hi-lo))
  return V(x,y,Math.sign(sin(a))*half(x,y,c,w))
 },(x,y,z,i)=>[cos(2*PI*Math.floor(i/(n+1))/m),x-fold(y),y-cut(x)])
 const cap=Array.from(body.index.array)
 for(let i=1;i<m-1;i++){
  const a=i*(n+1),b=a+n+1
  cap.push(0,a,b,n,n+b,n+a)
 }
 body.setIndex(cap)
 for(const side of [-1,1]){
  const radial=close?6:3,rings=close?22:10
  const eye=surface(radial,rings,(u,a)=>{
   const r=1.145*(1-u*.99),x=eyeX+eyeR*r*cos(a),y=eyeY+eyeR*r*sin(a)*.94
   const z=.0013+.0054*sqrt(Math.max(0,1-r*r))+.0012*bell((r-.953)/.118)-.00094*r**12
   return V(x,y,side*(depth(x,y)+z))
  },(x,y)=>[(x-eyeX)/eyeR,(y-eyeY)/(eyeR*.94),side],1)
  const center=Array.from(eye.index.array)
  for(let i=1;i<rings-1;i++)center.push(radial,radial+i*(radial+1),radial+(i+1)*(radial+1))
  eye.setIndex(center)
  for(const band of close?[-1,0,1]:[0]){
   const lip=[]
   const count=close?12:5
   for(let i=0;i<=count;i++){
    const u=i/count,x=.498-u*(.498-jawEnd)
    const y=cut(x)+band*(.0031-.0014*u)
    const r=(band===0?.0011:.002)*(.26+.74*sin(PI*u)**.4)
    lip.push([x,y,side*depth(x,y),r])
   }
   sweep(lip,band===0?[.147,.102,.082]:band<0?[.732,.639,.495]:[.497,.402,.322],2,5,1)
  }
  if(close){
   const flange=[]
   for(let i=0;i<=14;i++){
    const u=i/14,y=.061-.128*u,x=fold(y)+.0035
    flange.push([x,y,side*depth(x,y),.00025+.00175*sin(u*PI)])
   }
   sweep(flange,[.622,.577,.411],2,5,1)
  }
 }
 // The rows pair a base point with the end of its ray. Keep a little
 // scalloping and camber in the web when it folds in the current.
 function fan(part,rays,path,side=1){
  const n=close?3*rays:rays,m=close?5:3
  const web=grid(n,m,(u,v)=>{
   const [x,y,z,xx,yy,zz]=section(path,u)
   const rib=sin(u*rays*PI)**2,t=v*(1-.028*rib*v**4)
   const camber=.006*sin(v*PI)*sin(u*PI)+.001*rib*t
   return V(x+t*(xx-x),y+t*(yy-y),side*(z+t*(zz-z)+camber))
  })
  add(web,(x,y,z,i)=>[i%(n+1)*rays/n,Math.floor(i/(n+1))/m,side],part)
 }
 const root=salmon?-.338:-.305
 fan(3,18,[
  [root+.028,.034,0,-.476,.111,0],[root,.031,0,-.496,.112,0],
  [root-.015,.024,0,-.49,.089,0],[root-.023,.016,0,salmon?-.459:-.437,.045,0],
  [root-.025,.004,0,salmon?-.443:-.397,.002,0],
  [root-.022,-.012,0,salmon?-.458:-.435,-.046,0],[root-.013,-.022,0,-.491,-.091,0],
  [root,-.028,0,-.497,-.112,0],[root+.023,-.032,0,-.473,-.11,0]
 ])
 fan(4,11,[
  [.108,.078,0,.022,.175,0],[.086,.081,0,-.006,.18,0],
  [.055,.078,0,-.048,.159,0],[.013,.074,0,-.079,.135,0],
  [-.018,.069,0,-.096,.109,0],[-.044,.062,0,-.098,.08,0]
 ])
 if(salmon)fan(5,5,[
  [-.206,.047,0,-.212,.057,0],[-.228,.044,0,-.241,.076,0],
  [-.253,.038,0,-.278,.073,0],[-.269,.035,0,-.287,.05,0]
 ])
 fan(6,salmon?10:13,salmon?[
  [-.145,-.061,0,-.205,-.112,0],[-.173,-.052,0,-.231,-.113,0],
  [-.205,-.048,0,-.262,-.092,0],[-.248,-.039,0,-.282,-.054,0]
 ]:[
  [-.092,-.057,0,-.193,-.15,0],[-.12,-.058,0,-.217,-.147,0],
  [-.156,-.049,0,-.256,-.098,0],[-.19,-.032,0,-.278,-.064,0],
  [-.225,-.023,0,-.279,-.038,0]
 ])
 for(const side of [-1,1]){
  fan(7,12,[
   [.303,-.026,.04,.185,-.048,.091],[.301,-.031,.043,.161,-.069,.1],
   [.301,-.04,.041,.154,-.093,.101],[.307,-.047,.037,.174,-.104,.095],
   [.313,-.052,.028,.221,-.095,.078],[.318,-.056,.023,.281,-.072,.054]
  ],side)
  fan(8,8,[
   [.028,-.072,.013,-.054,-.131,.055],[.011,-.068,.016,-.079,-.127,.051],
   [-.014,-.069,.013,-.096,-.11,.039],[-.023,-.064,.009,-.087,-.071,.02]
  ],side)
 }
}

// Parr marks narrow into the tail, while the two populations of
// freckles (fine dorsal, vermilion flank) vary independently.
const parr=`
 float offset=(L.x-.289)*14.2+.19*L.y+.09*sin(21.*L.x+1.8*individual)+.063*(mottling-.5);
 float key=floor(offset);
 vec2 scatter=ns(vec2(key,2.3*individual)).xy;
 float dx=fract(offset)-.5+.175*(scatter.x-.5);
 float fy=y-.073*sin(23.*L.x+individual)-.16*(scatter.y-.5);
 float oval=length(vec2(dx*(1.5+.59*scatter.y),fy*.94));
 float pigment=(1.-smoothstep(.39,.624,oval))*(.51+.16*scatter.x);
 col=mix(col,vec3(.219,.161,.152),pigment*(1.-smoothstep(.254,.296,L.x)));
 vec2 base=L.xy+vec2(.00083,.0013)*(dust-.5);
 for(int row=0;row<2;row++){
  vec2 coords=base*(row==0?vec2(30.,36.):vec2(22.,28.))+float(row)*.392;
  vec2 cell=floor(coords)+individual*5.78;
  vec2 f=fract(coords)-.5+.579*(ns(cell).xy-.5);
  float seed=n(cell+10.2);
  float r=length(f)*(.99+.28*seed);
  float dotMask=(1.-smoothstep(.068,.143,r))*smoothstep(.26,.46,seed);
  if(row==0){
   float black=smoothstep(.39,.636,y)+.64*(1.-smoothstep(.01,.25,abs(y+.63)));
   col=mix(col,vec3(.101,.087,.067),dotMask*black*(1.-smoothstep(.25,.385,L.x)));
  }else{
   float scarlet=(1.-smoothstep(.43,.72,abs(y)))*(1.-smoothstep(.233,.311,L.x));
   col=mix(col,vec3(.977,.335,.049),scarlet*dotMask*.862);
  }
 }
`
// Most chubs remain silver. Some adults show broken turquoise and
// copper patches behind the operculum, with stronger colour on the anal fin.
const bars=`
 float stripe=1.-smoothstep(.04,.31,abs(y+.067));
 col=mix(col,vec3(.263,.348,.35),stripe*.35);
 float fade=(1.-smoothstep(.283,.732,abs(y)))*smoothstep(-.342,-.19,L.x)
  *(1.-smoothstep(.207,.283,L.x));
 float band=L.x*76.+L.y*24.+.66*sin(L.x*42.+individual)+3.7*mottling;
 float copper=smoothstep(.253,.997,sin(band))*(1.-smoothstep(-.064,.272,y));
 vec3 gloss=mix(vec3(.138,.466,.464),vec3(.963,.481,.242),copper);
 col=mix(col,gloss,display*fade*(.597+.227*dust));
 col+=vec3(.091,.144,.137)*display*fade*sat(shineDir.y);
`
export function swimmerSkin(species){
 const salmon=species==='amago'
 return `
 float display=${salmon?'0.':'(mod(individual,6.)==0.?.94:(mod(individual,3.)==0.?.63:.038))'};
 float gleam=exp(-11.6*pow(abs(shineDir.y-.708),2.));
 // The colour study uses different eye sizes and body depths. Each
 // landmark is registered in rest space before the body bends or rolls.
 vec2 center=${salmon?'vec2(133.,217.)':'vec2(106.,616.)'};
 vec2 axis=${salmon?'vec2(.437,.021)':'vec2(.417,.024)'};
 vec2 faceUV=center+vec2(-1.)*(L.xy-axis)*vec2(1221.,1210.);
 vec2 dx=-dFdx(L.xy)*.96,dy=-dFdy(L.xy)*.96;
 if(part==0.){
  float y=B.x+.127*(mottling-.5)+.035*(dust-.5);
  float silver=1.-smoothstep(-.93,-.221,y);
  float cheek=smoothstep(-.018,.022,B.y);
  float mantle=smoothstep(.139,.986,y);
  vec3 brown=${salmon?'vec3(.783,.565,.371)':'vec3(.713,.698,.601)'};
  vec3 back=${salmon?'vec3(.321,.235,.117)':'vec3(.091,.147,.131)'};
  col=mix(mix(brown,vec3(.944,.881,.776),silver),back,mantle);
  // Keep the belly free of the reference's folded pelvic and pectoral
  // fins. Use a changing, tapered field for each fish, not the back of
  // another fish's eye on the rounded top of its skull.
  float gate=smoothstep(.259,.325,L.x);
  float width=mix(.35,1.,smoothstep(-.324,-.07,L.x));
  vec2 skin=vec2(${salmon?'88.+1149.*(.5-L.x)':'24.+1211.*(.5-L.x)'},
   ${salmon?'224.-103.*B.x*width':'624.-95.*B.x*width'});
  skin.x+=16.*sin(individual*3.97)*sin(9.4*L.x)+3.7*(mottling-.5);
  skin.y+=11.*sin(individual*4.7)*cos(14.*L.x);
  skin.y=min(skin.y,${salmon?'289.':'672.'}+smoothstep(.0,.17,-L.x)*15.);
  vec3 coat=textureGrad(brookStudy,skin/1254.,dx,dy).rgb;
  float flank=(1.-smoothstep(.63,.959,abs(y)))*(1.-gate);
  float wash=dot(coat,vec3(.277,.636,.087));
  ${salmon?`if(individual>.5){
   ${parr}
  }
  col=mix(col,coat*vec3(1.168,1.062,.94),flank*(individual<.5?.94:.082));
  col+=vec3(.091,.076,.063)*flank;`:`
  ${bars}
  vec3 scaleColor=mix(wash*vec3(.98,1.,1.02),coat,display);
  col=mix(col,scaleColor,flank*.46);
  col*=1.+.25*flank*(wash-.52);`}
  // Overlapping curved scale edges. Fade the structure at school sizes.
  vec2 tile=vec2(L.x+L.y*.19,L.y-.007*sin(12.*L.x))*${salmon?'vec2(169.,192.)':'vec2(87.,104.)'};
  float detail=1.-smoothstep(.41,1.12,max(fwidth(tile.x),fwidth(tile.y)));
  tile.x+=.5*mod(floor(tile.y),2.);
  float glimmer=n(floor(tile)+3.71*individual);
  vec2 flake=fract(tile)-.5;
  float arc=flake.x-.83*flake.y*flake.y+.222+.269*(dust-.5);
  float edge=1.-smoothstep(.013,.127,abs(arc));
  float lip=1.-smoothstep(.019,.179,abs(arc-.137));
  float flash=lip*smoothstep(.56,.92,glimmer)*(1.-smoothstep(.06,.4,abs(flake.y)));
  float relief=detail*(1.-cheek)*(1.-smoothstep(.58,.97,abs(y)));
  col*=.905+.136*dust+.072*mottling+relief*(.101*lip-.104*edge);
  col+=vec3(.273,.309,.309)*relief*flash*(.31+.61*gleam);
  col+=vec3(.221,.224,.178)*(1.-smoothstep(.004,.033,abs(y+.016)))*(1.-cheek)*(.24+.43*dust);
  // Multi-plane cheek shine and the recessed seam behind the gill cover.
  float hinge=abs(B.y);
  float plate=length((L.xy-vec2(.329,.013))*vec2(13.4,17.9));
  float plateRim=(1.-smoothstep(.019,.127,abs(plate-.73+.158*(mottling-.5))))
    *(1.-smoothstep(-.011,.021,L.y))*smoothstep(.322,.367,L.x);
  float foil=n(L.xy*136.+individual);
  float lid=length((L.xy-vec2(.397,-.005))*vec2(47.,32.));
  float lower=abs(L.y+.019+.74*(L.x-.386));
  float jawPlane=(1.-smoothstep(.353,.405,L.x))*(1.-smoothstep(.005,.017,lower));
  vec3 gold=mix(vec3(.261,.148,.072),vec3(.962,.761,.421),.46*foil+.391*gleam);
  col=mix(col,gold,.42*cheek);
  col+=cheek*(vec3(.192,.171,.143)*plateRim+.168*(mottling-.5));
  col+=cheek*vec3(.091,.132,.152)*(1.-smoothstep(.034,.258,abs(lid-.914)))*smoothstep(.37,.397,L.x);
  col+=vec3(.154,.18,.171)*jawPlane*cheek;
  col+=vec3(.132,.103,.074)*smoothstep(.466,.497,L.x);
  float orbit=length((L.xy-axis)*vec2(1.,1.074));
  float lidR=${salmon?'.0186':'.0219'};
  vec2 radial=faceUV-center;
  faceUV=center+radial*max(1.,34./max(.0001,length(radial)));
  vec3 gills=textureGrad(brookStudy,faceUV/1254.,dx,dy).rgb;
  float bone=gate*(1.-smoothstep(.57,.92,abs(B.x)));
  bone*=smoothstep(.103,.244,gills.g)*(1.-smoothstep(.458,.484,L.x));
  bone*=smoothstep(.002,.012,abs(B.z))+.81*(1.-smoothstep(.369,.405,L.x))*(1.-smoothstep(.002,.012,abs(B.z)));
  col=mix(col,gills*vec3(1.09,1.067,.98),.796*bone);
  col*=1.-.401*exp(-abs(orbit-lidR)*249.);
  float wrist=1.-smoothstep(${salmon?'-.364,-.3':'-.327,-.261'},L.x);
  float rays=cos(457.*L.y/(1.+.47*wrist)+2.*dust);
  col=mix(col,vec3(.532,.449,.276)*(.87+.22*dust),wrist);
  col*=1.+wrist*.119*rays;
  col*=1.-.412*(1.-smoothstep(.0005,.0059,hinge))*(1.-smoothstep(.57,.875,abs(y)));
  col*=1.-.678*(1.-smoothstep(.0006,.0034,abs(B.z)))*smoothstep(${salmon?'.385,.401':'.442,.457'},L.x);
  col+=vec3(.187,.23,.255)*gleam*(.634+.366*dust);
  wet=.452;
 }else if(part==1.){
  vec2 disk=B.xy;
  float r=length(disk);
  float fleck=n(disk*17.+individual);
  float fibre=sin(56.*atan(disk.y,disk.x+.00001)+4.*fleck);
  vec3 iris=mix(vec3(.214,.152,.091),vec3(.952,.804,.491),.317+.53*fleck+.13*fibre);
  iris=mix(iris,vec3(.737,.806,.806),smoothstep(.23,.73,disk.y)*.74);
  col=mix(vec3(.016,.019,.021),iris,smoothstep(.476,.561,length(disk-vec2(.053,-.024))));
  col=mix(col,vec3(.23,.196,.134),smoothstep(.729,.957,r));
  col=mix(col,vec3(.561,.519,.357)*(.67+.41*fleck),smoothstep(.849,1.073,r));
  vec3 lens=textureGrad(brookStudy,(center-28.7*disk)/1254.,dx,dy).rgb;
  col=mix(col,lens,.662*(1.-smoothstep(.76,1.1,r)));
  col*=1.-.344*smoothstep(.43,.85,disk.y);
  col+=vec3(.073,.105,.133)*smoothstep(.078,.62,disk.y)
    +vec3(.517,.603,.713)*(1.-smoothstep(.034,.16,length(disk-vec2(.212,.315))));
  wet=.913;
 }else if(part==2.){
  col=B*(.783+.284*dust+.132*mottling);
 }else{
  float s=B.x+.05*(dust-.5);
  float blur=clamp(.46*fwidth(s),.02,.48);
  float ray=(1.-smoothstep(.036,.148+blur,abs(fract(s+.5)-.5)))*(1.-1.63*blur);
  float fork=(1.-smoothstep(.034,.144+blur,abs(fract(s*2.+.5)-.5)))*smoothstep(.343,.78,B.y);
  float tip=smoothstep(.811,.997,B.y);
  float rim=smoothstep(.054,.103,abs(L.y));
  float paired=part>6.5?1.:0.;
  float pigment=part==3.?rim:part>=6.?1.:.027;
  vec3 honey=${salmon?'vec3(.868,.492,.122)':'mix(vec3(.69,.52,.341),vec3(.985,.321,.132),display)'};
  col=mix(vec3(.378,.341,.234),honey,pigment*(.246+.375*rim));
  col+=vec3(.212,.202,.179)*(.81*ray+.46*fork+.153*tip+.23*dust);
  col+=vec3(.159,.176,.183)*gleam;
  if(part==3.){
   col=mix(col,vec3(.639,.531,.329),.68*(1.-smoothstep(.12,.64,B.y)));
   col=mix(col,vec3(.799,.352,.112),.555*smoothstep(.092,.114,abs(L.y)));
   vec2 fan=${salmon?'vec2(1096.+92.*B.y,227.-963.*L.y)':'vec2(1040.+158.*B.y,619.-1096.*L.y)'};
   vec3 fin=textureGrad(brookStudy,fan/1254.,dx,dy).rgb;
   col=mix(col,fin,.58*smoothstep(.162,.289,fin.g));
  }
  alpha=clamp(.562+.243*ray+.106*tip+.192*(1.-B.y)-.148*paired,.428,.954);
  if(part==3.)alpha=mix(alpha,.946,1.-smoothstep(.03,.58,B.y));
  if(part==7.)col+=vec3(.197,.162,.113)*(.38+.62*ray);
  if(part==5.){
   col=mix(vec3(.457,.423,.237),vec3(.867,.498,.18),tip);
   alpha=.877;
  }
  wet=.182;
 }
 `
}

export function swimmerMotion(live){
 return `
 float tail=1.-smoothstep(-.56,.288,p.x);
 float phase=age*(14.7+.85*sin(individual))+.79*sin(age*2.17)+7.05*p.x;
 float strokeSize=.088,effort=.52;
 ${live?`
 vec3 pulse=brookStroke[int(individual)];
 phase=pulse.x+7.05*p.x;
 effort=sqrt(pulse.y);
 strokeSize*=.092+1.108*effort;
 p.z+=pulse.z*tail*tail;
 norm.x+=norm.z*2.36*pulse.z*tail;`:''}
 if(part==0.||part==2.){
  float cover=1.-smoothstep(.008,.036,abs(p.x-.296-5.96*(p.y-.004)*(p.y-.004)));
  p.z+=sign(p.z)*.00159*cover*sin(5.41*age+individual);
 }else if(part==7.||part==8.){
  float flex=B.y*B.y*(1.-.762*effort);
  p.z+=B.z*.022*flex*sin(5.71*age+.534*B.z);
  p.y+=.015*flex*cos(5.71*age);
 }else if(part==3.){
  p.z+=.013*B.y*B.y*effort*sin(phase-.467);
 }else if(part==4.){
  p.xy-=vec2(.013,.024)*effort*B.y;
 }
 p.z+=strokeSize*tail*tail*sin(phase);
 norm.x-=norm.z*7.05*strokeSize*tail*tail*cos(phase);
 p.x+=.11*strokeSize*tail*sin(phase*2.);
 `
}
