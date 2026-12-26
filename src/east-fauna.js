import {section} from './anatomy.js'
import {tau} from './brook-kit.js'
const {sin,cos,PI}=Math
const ink=[.064,.053,.036],ivory=[.925,.842,.648],slate=[.247,.327,.369]
const umber=[.366,.268,.193],shell=[.386,.417,.163]
function eyes({oval},x,y,z,r,iris,side=1){
 for(const s of [-1,1]){
  oval(x,y,s*z,r*1.11,r,r*.543,iris,9)
  oval(x+r*.056,y,s*(z+.19*r),r*.823,r*.792,r*.51,[.016,.022,.023],10)
  oval(x+.28*r,y+.32*r,s*(z+.64*r),r*.113,r*.098,r*.059,[.827,.884,.862],10,0,7,4)
 }
}

// Fins share a root along each side of the fish. Thin ray membranes
// follow the tail's travelling wave instead of rotating as a rigid plate.
function fish(k,id){
 const {line,oval,surface,add,grid,V}=k
 const shark=id==='reef-pup',mud=id==='mudskipper'||id==='rockskipper',arch=id==='archer',gold=id==='goldfish'
 const h=shark?.084:mud?.101:gold?.157:arch?.141:.135
 const w=mud?.118:arch?.064:.078
 const c=mud?[.356,.342,.196]:shark?[.343,.436,.421]:gold?[1,.487,.125]:[.927,.859,.716]
 const rows=[[.5,.036,.061],[.462,.46,.534],[.396,.713,.816],[.241,1,1],[.077,.996,.913],
  [-.093,.746,.696],[-.234,.492,.436],[-.332,.35,.282]]
 surface(33,22,(u,a)=>{
  const [x,height,b]=section(rows,u)
  const y=(arch?.042:mud?-.029:0)*Math.max(0,x*2)
  return V(x,y+h*height*cos(a),w*b*sin(a))
 },c)
 const fin=gold?[.979,.532,.183]:mud?[.567,.398,.137]:shark?[.268,.321,.309]:[.84,.706,.455]
 for(const s of [-1,1]){
  if(mud)oval(.374,.067,.057*s,.051,.069,.042,c)
  const x=shark?.383:.395,y=mud?.094:arch?.071:h*.27,z=mud?.085:w*.762
  oval(x,y,s*z,.019,.019,.011,[.584,.514,.276],9)
  oval(x+.001,y,s*(z+.006),.014,.014,.009,ink,10)
  const mouth=arch?.042:mud?-.029:0
  line([[.497,mouth,0],[.472,mouth-.009,w*.454*s],[.432,mouth-.013,w*.694*s,.12]],.0032,ink,9,5,3)
  if(!mud)sail(k,[.259,-h*.23,.067*s],[.161,-h*.393,.069*s],[.089,-h*.74,.172*s],[.023,-h*.57,.132*s],fin,3)
  else{
   line([[.261,-.051,.079*s],[.203,-.102,.14*s],[.148,-.107,.187*s,.223]],.026,fin,3,8,3)
   sail(k,[.231,-.061,.12*s],[.197,-.093,.097*s],[.097,-.101,.224*s],[.048,-.111,.151*s],c)
  }
  if(shark)for(let j=0;j<5;j++){
   const x=.295-.018*j
   line([[x,.044,.056*s,.3],[x-.016,0,.076*s],[x-.015,-.041,.061*s,.3]],.0021,ink,9,5,3)
  }
  if(id==='koi')line([[.47,-.009,.038*s],[.449,-.036,.066*s],[.419,-.063,.071*s,.059]],.003,ivory,9)
 }
 sail(k,[.105,h*.86,0],[-.179,h*.451,0],[shark?.031:.081,h+(shark?.134:.077),0],[-.136,h*.89,0],fin)
 if(!shark)sail(k,[-.117,-h*.658,0],[-.198,-h*.408,0],[-.189,-h*.927,0],[-.244,-h*.701,0],fin)
 const l=gold?.363:.206
 for(const s of gold?[-1,1]:[0]){
  add(grid(24,9,(u,v)=>{
   const a=u*2-1,r=shark?.143:gold?.192:mud?.084:.133
   return [-.303-v*l*(mud?1-.23*a*a:.75+.27*Math.abs(a)+(shark?.231*a:0)),
    a*(.033+(r-.033)*v),v*(.016*sin(6*u)+s*.092)]
  }),fin,2)
 }
}
function sail({add,grid},a,b,c,d,color,tag=3){
 add(grid(12,7,(u,v)=>a.map((x,i)=>{
  const root=x+(b[i]-x)*u,tip=c[i]+(d[i]-c[i])*u
  return root+(tip-root)*v*(1-.211*sin(PI*u)*v)
 })),color,tag)
}
function paddle({sweep},x,y,z,l,w,h,c,tag){
 for(const s of [-1,1]){
  sweep([[x,y,z*s,.017,w*.65],[x-.13*l,y-.142*h,(z+l*.326)*s,.018,w],
   [x-.512*l,y-.721*h,(z+.76*l)*s,.014,w*.645],[x-.98*l,y-h,(z+l)*s,.001,.003]],c,tag,10,4)
 }
}

const whale=[[-.394,-.034,0,.016,.038],[-.33,-.02,0,.048,.038],[-.209,-.007,0,.079,.056],
 [-.047,.002,0,.104,.079],[.147,.004,0,.112,.092],[.242,.001,0,.089,.071],
 [.319,.002,0,.074,.062],[.376,.01,0,.078,.066],[.424,.022,0,.074,.061],
 [.459,.009,0,.045,.049],[.487,-.018,0,.022,.036],[.499,-.021,0,.001,.008]]
function cetacean(k,id){
 const beluga=id==='beluga',c=beluga?[.849,.879,.87]:[.458,.524,.578]
 const {sweep,line,oval}=k
 const rows=whale.map(([x,y,z,h,w])=>[x,!beluga&&x>.36?y*.29:y,z,!beluga&&x>.31?h*.831:h,w])
 sweep(rows,c,0,28,4)
 for(const s of [-1,1]){
  sweep([[-.369,-.032,0,.014,.055],[-.388,-.033,.068*s,.013,.063],[-.417,-.031,.129*s,.011,.044],
   [-.47,-.016,.189*s,.001,.002]],c,2,12,4)
  line([[.496,-.021,0,.41],[.487,-.026,.031*s],[.454,-.032,.044*s],[.427,-.032,.043*s,.1]],.00196,slate,9,6,3)
 }
 paddle(k,.184,-.039,.068,.139,.042,.09,c,4)
 eyes(k,.36,-.006,.064,.0063,[.247,.263,.257])
 oval(.294,.078,0,.013,.003,.017,slate,9,0,11,5)
 if(!beluga)sweep([[.456,.002,.022,.018],[.533,.013,.023,.016],[.721,.025,.027,.011],[.91,.032,.029,.001]],ivory,7,12,5)
}
function reptiles(k,id){
 const {sweep,line,oval}=k
 const elasmo=id==='elasmo',c=elasmo?[.226,.384,.349]:[.258,.338,.313]
 if(elasmo){
  sweep([[-.636,-.024,0,.002],[-.521,-.018,0,.028,.03],[-.404,0,0,.065,.087],[-.294,.004,0,.077,.114],
   [-.185,.006,0,.069,.103],[-.079,.013,0,.038,.048],[.047,.043,0,.031,.036],
   [.187,.109,0,.026,.029],[.316,.147,0,.023,.024],[.438,.14,0,.021,.021],
   [.529,.118,0,.021,.019],[.567,.117,0,.029,.024],[.592,.111,0,.024,.022],[.637,.103,0,.011,.014],[.645,.102,0,.001,.006]],c,0,20,4)
  paddle(k,-.162,-.018,.064,.221,.051,.064,c,4)
  paddle(k,-.403,-.012,.063,.184,.045,.053,c,5)
  eyes(k,.591,.12,.021,.0043,[.52,.436,.193])
  for(const s of [-1,1])line([[.645,.102,0],[.632,.101,.014*s],[.584,.102,.02*s,.21]],.0017,ink,9,5,3)
 }else{
  sweep([[-.519,-.131,0,.001],[-.463,-.072,0,.037,.012],[-.427,-.021,0,.042,.019],
   [-.347,.003,0,.036,.025],[-.212,0,0,.055,.039],[-.031,0,0,.088,.071],
   [.127,.002,0,.088,.076],[.251,.008,0,.063,.058],[.304,.009,0,.053,.057],
   [.362,.013,0,.049,.057],[.437,.012,0,.029,.038],[.499,.003,0,.023,.024],[.51,.001,0,.003,.014]],c,0,26,4)
  sail(k,[-.397,.012,0],[-.473,-.039,0],[-.486,.102,0],[-.515,.122,0],c)
  paddle(k,.195,-.032,.052,.145,.044,.093,c,4)
  paddle(k,-.177,-.017,.041,.127,.031,.066,c,5)
  eyes(k,.372,.024,.053,.0064,[.492,.451,.287])
  for(const s of [-1,1]){
   line([[.507,.002,0],[.484,-.004,.029*s],[.445,-.007,.036*s],[.393,-.013,.046*s],[.335,-.01,.054*s,.18]],.0033,ink,9,6,4)
   for(let j=0;j<16;j++){
    const x=.481-.00634*j,z=s*(.032+.13*(.484-x)),y=-.004-.078*(.481-x)
    line([[x,y,z,.8],[x-.0015,y-.006-.002*sin(j),z,.01]],.0026,ivory,9,5)
   }
  }
 }
}
function tortoise(k,id){
 const {surface,sweep,line,oval,V}=k
 const ancient=id==='archelon',soft=id==='softshell'
 const c=soft?[.421,.402,.246]:ancient?[.357,.384,.308]:shell
 const skin=soft?[.477,.457,.321]:[.627,.599,.404]
 surface(30,40,(u,a)=>{
  const q=PI*u,r=sin(q),d=cos(q)
  return V(.344*d-.054,r*cos(a)*(cos(a)>0?(soft?.081:.144):.069),.295*r*sin(a)*(1+.163*d))
 },c,1)
 sweep([[.168,.002,0,.049,.068],[.294,.012,0,.057,.067],[.373,.043,0,.061,.067],
  [.428,.054,0,.067,.076],[.486,.043,0,.046,.052],[.506,.036,0,.007,.018]],skin,0,16,4)
 if(soft)sweep([[.481,.065,0,.022],[.531,.076,0,.016],[.568,.078,0,.011]],skin,0,9,3)
 sweep([[-.343,.006,0,.028],[-.497,-.011,0,.001]],skin,0)
 for(const s of [-1,1]){
  line([[.504,.032,0],[.48,.028,.047*s],[.417,.024,.065*s,.13]],.0038,ink,9,6,3)
  if(soft)oval(.561,.082,.009*s,.007,.006,.004,ink,9)
 }
 paddle(k,.13,-.021,.153,soft?.171:ancient?.454:.362,.082,soft?.079:.118,skin,4)
 paddle(k,-.246,-.032,.151,.186,.063,.056,skin,5)
 eyes(k,.451,.074,.06,.014,[.209,.202,.141])
}
function walrus(k){
 const {sweep,oval,line}=k
 sweep([[-.483,-.089,0,.004,.073],[-.393,-.058,0,.1,.117],[-.242,-.009,0,.161,.169],
  [-.03,.021,0,.203,.204],[.133,.047,0,.18,.166],[.223,.124,0,.151,.132],[.274,.222,0,.112,.119],
  [.341,.25,0,.131,.126],[.409,.231,0,.106,.104],[.446,.199,0,.041,.062]],umber,0,24,4)
 eyes(k,.367,.273,.119,.009,[.198,.123,.088])
 for(const s of [-1,1]){
  oval(.426,.198,.061*s,.077,.074,.071,[.568,.392,.26],1)
  oval(.472,.247,.027*s,.018,.014,.011,ink,9,-.73)
  line([[.454,.166,.079*s],[.472,.059,.087*s,.871],[.469,-.021,.091*s,.54],[.448,-.106,.1*s,.084]],.019,ivory,7,10,4)
  for(let j=0;j<29;j++){
   const z=s*(.015+.017*(j%6)),y=.172+.014*Math.floor(j/6)
   line([[.453,y,z],[.504,y-.013,z*1.12,.81],[.527+.014*sin(j),y-.039-.014*cos(j),z*1.36,.066]],.0024,ivory,8,4)
  }
  oval(.142,-.121,.188*s,.15,.051,.085,umber,0,-.16)
  oval(-.434,-.087,.099*s,.146,.029,.074,umber,0,-.103)
 }
}
function ray(k){
 const {sweep,line,oval,add,grid}=k
 const c=[.541,.514,.271]
 for(const s of [-1,1]){
  add(grid(28,18,(u,v)=>[.482-.811*u-.132*v,.073*sin(PI*u)*(1-v)-.043*v+.02*sin(6.*u)*v,
   s*(.061+.416*Math.pow(sin(PI*u),.641))*v]),c,0)
  oval(.334,.057,.064*s,.046,.022,.027,c)
 }
 eyes(k,.349,.069,.077,.012,[.257,.242,.147])
 sweep([[.471,.005,0,.014,.058],[.312,.022,0,.061,.134],[.09,.028,0,.067,.149],[-.253,.0,0,.028,.056],[-.433,-.021,0,.016,.022]],c,0,16,4)
 line([[-.207,.022,0],[-.519,-.027,0,.574],[-.926,-.061,0,.346],[-1.142,-.051,0,.038]],.034,c,2,8,5)
}

function crustacean(k,fiddler){
 const {line,oval,surface,V}=k
 const c=fiddler?[.56,.213,.113]:[.689,.326,.149]
 oval(.008,.173,0,.193,.119,.239,c,0,0,16,9)
 if(!fiddler){
  surface(92,15,(u,a)=>{
   const r=.249*(1-.924*u),theta=u*tau*3.1
   return V(-.116-.428*u+r*.731*sin(a),.327+.351*u+cos(theta)*r*(1+.641*cos(a)),sin(theta)*r*(1+.641*cos(a)))
  },[.802,.597,.38],1)
 }
 for(const s of [-1,1]){
  line([[.094,.226,.115*s],[.189,.361,.148*s,.683]],.019,umber)
  oval(.191,.358,.15*s,.026,.037,.024,ink,10)
  if(!fiddler)line([[.142,.231,.092*s],[.28,.316,.134*s,.746],[.643,.345,.264*s,.13]],.008,ivory)
  for(let j=0;j<4;j++){
   const x=.138-j*.089
   const knee=[x*2.3,.204,s*(.354-.014*j)]
   line([[x,.144,.124*s],knee],.027,c,3+j,6)
   line([knee,[x*2.5,.126,s*.414,.714],[x*2.86,.001,s*.486,.04]],.021,c,3+j,6,2)
  }
  const big=fiddler&&s>0,red=big?[.954,.316,.067]:c,r=big?.124:.064
  line([[.076,.137,.188*s],[.175,.121,.281*s],[.26,.191,.229*s]],.047,red,2,7,2)
  oval(.264,.221,.201*s,r,r*.96,r*.847,red,2)
  for(const a of [-1,1])line([[.327,.221+a*.046,.187*s],[.324+r,.219+a*r*.72,.157*s,.721],[.37+r,.213+a*.012,.118*s,.062]],r*.361,ivory,2,7,3)
 }
}

const skin=`
 if(part==10.)wet=1.31;
 else if(part==9.)wet=.11;
 else if(part==7.){
  col*=.821+.096*sin(477.*L.x+atan(L.y,L.z))+.18*dust;
 }else{
  float grain=.817+.137*dust+.174*mottling;
  float back=L.y+.029*(mottling-.5);
  vec2 point=L.xy+vec2(.48,.39)*L.z;
  float spots=fb(point*16.2+individual*6.);
  float filaments=.5+.5*sin(303.*(L.y+L.z)-117.*L.x);
  col*=grain;
  PATTERN
 }
`
const fishSkin=`
 if(part==2.||part==3.){
  col*=.724+.24*filaments+.16*mottling;
 }else{
  vec2 q=vec2(L.x*52.,L.y*84.);
  q.x+=mod(floor(q.y),2.)*.5;
  float scaleEdge=length(fract(q)-.5);
  col*=.94+.121*smoothstep(.291,.51,scaleEdge);
 }
`
const shellSkin=`
 if(part==1.){
  vec2 uv=L.xz*vec2(7.,9.);
  uv.x+=.5*mod(floor(uv.y),2.);
  vec2 p=abs(fract(uv+.046*mottling)-.5);
  float edge=max(p.x,.91*p.y+.41*p.x);
  col*=.816+.291*spots+.271*mottling+.108*sin(27.*edge);
  col*=1.-.534*smoothstep(.42,.475,edge);
  col+=vec3(.231,.136,.041)*smoothstep(.356,.422,edge);
  if(L.y<0.)col=mix(col,vec3(.766,.653,.424),.776);
 }else{
  col*=.42+.659*smoothstep(.314,.463,mottling);
 }
`
const pattern={
 'island-turtle':shellSkin,archelon:shellSkin,
 softshell:'col*=.686+.437*spots+.183*mottling; col+=.237*smoothstep(.687,.79,mottling);',
 'mosa-pass':`col=mix(vec3(.657,.673,.529),col,smoothstep(-.057,-.007,back));
  col*=.669+.521*mottling+.169*sin(93.*L.x+5.*spots);
  col+=.118*smoothstep(.691,.82,spots);`,
 elasmo:`col*=.63+.74*spots;
  col+=vec3(.224,.198,.118)*smoothstep(.76,.92,mottling);
  col=mix(col,vec3(.751,.719,.583),1.-smoothstep(-.043,.013,back-.123*smoothstep(-.068,.438,L.x)));`,
 beluga:`col*=.994+.054*spots; col-=.136*smoothstep(.26,.57,-L.x);
  col=mix(col,vec3(.438,.579,.668),.34*individual);wet=.88;`,
 narwhal:`col=mix(vec3(.839,.846,.804),vec3(.119,.173,.229),
  smoothstep(.309,.653,.57*mottling+.559*spots+L.y*3.4));`,
 walrus:`float folds=sin(L.x*141.+L.y*27.+mottling*5.);
  col*=.617+.41*spots+.059*folds+.24*dust;col+=vec3(.137,.082,.046)*mottling;`,
 'lagoon-ray':`vec2 q=L.xz*12.;
  vec2 p=fract(q)-.5+.427*(ns(floor(q)).xy-.5);
  float disc=length(p);
  col=mix(col,vec3(.036,.148,.223),1.-smoothstep(.134,.194,disc));
  col=mix(col,vec3(.051,.778,1.13),1.-smoothstep(.092,.141,disc));`,
 archer:fishSkin+`float stripe=sin(37.*L.x+3.3*L.y+mottling*.746);
  col*=1.-.836*smoothstep(.285,.83,stripe)*smoothstep(-.079,.041,back+.039*sin(L.x*27.));
  col*=1.-.314*smoothstep(.046,.141,back);`,
 mudskipper:`col*=.73+.43*spots+.171*sin(L.x*49.+2.*mottling);
  vec2 q=L.xy*vec2(23.,34.);
  float dotA=length(fract(q)-.5+.493*(ns(floor(q)).xy-.5));
  col=mix(col,vec3(.181,.857,1.),.884*(1.-smoothstep(.083,.171,dotA)));`,
 rockskipper:`col*=.513+.867*spots+.174*sin(37.*L.x);
  col+=vec3(.29,.212,.119)*smoothstep(.617,.794,mottling);`,
 'reef-pup':`col=mix(vec3(.792,.843,.771),col,smoothstep(-.024,.014,back));
  col*=1.-.768*smoothstep(.138,.164,abs(L.y));`,
 hermit:`col*=.611+.437*spots+.148*sin(103.*L.y+37.*L.x)+.212*dust;`,
 fiddler:'col*=.68+.391*spots+.226*dust;',
 koi:fishSkin+`
  if(part==0.){
   float koiPatch=fb(L.xy*7.42+L.z*vec2(4.12,6.98)+individual*7.1)+.113*mottling;
   vec3 red=mod(individual,4.)==1.?vec3(.989,.649,.076):vec3(1.,.204,.047);
   col=mix(col,red*grain,smoothstep(.454,.503,koiPatch));
   if(mod(individual,3.)!=1.)col=mix(col,vec3(.064,.068,.072),smoothstep(.697,.732,spots+.152*koiPatch));
  }`,
 goldfish:fishSkin+`col*=vec3(1.23,.874,.664);col=mix(col,vec3(1.,.828,.555),1.-smoothstep(-.108,-.031,back));`
}
const stroke=`
 float tail=1.-smoothstep(-.6,.239,p.x);
 float beat=age*SWIM_RATE+6.7*p.x;
 p.z+=.082*tail*tail*sin(beat);
 norm.x-=.54*tail*tail*norm.z*cos(beat);
`
const fins=`
 if(part==4.||part==5.){
  float sweep=age*2.681+part*2.;
  p.y+=max(.0,abs(p.z)-.094)*.534*sin(sweep);
  p.x+=.057*abs(p.z)*cos(sweep);
  norm.z+=.437*norm.y*sin(sweep)*sign(p.z);
 }
`
export function species(id){
 let shape=k=>fish(k,id),motion=stroke.replace('SWIM_RATE','10.41')
 if(id==='mosa-pass'||id==='elasmo'){
  shape=k=>reptiles(k,id)
  motion=fins+(id==='elasmo'?
   'p.y+=.041*smoothstep(.0,.61,p.x)*sin(1.33*age+5.8*p.x);':stroke.replace('SWIM_RATE','2.71'))
 }else if(id==='narwhal'||id==='beluga'){
  shape=k=>cetacean(k,id)
  motion=fins+`
    float tail=1.-smoothstep(-.531,.119,p.x);
    p.y+=.086*tail*tail*sin(2.94*age+4.1*p.x);
    norm.x-=.29*tail*norm.y*cos(2.94*age+4.1*p.x);
  `
 }else if(id==='island-turtle'||id==='softshell'||id==='archelon'){
  shape=k=>tortoise(k,id)
  motion=fins+'p.x+=.024*smoothstep(.201,.41,p.x)*sin(age*1.72);'
 }else if(id==='fiddler'||id==='hermit'){
  shape=k=>crustacean(k,id==='fiddler')
  motion=`if(part==2.&&p.z>0.)p.y+=.198*(.5+.5*sin(3.87*age))*smoothstep(.124,.324,p.x);
   if(part>=3.&&part<=6.)p.y+=.041*max(.0,sin(12.*age+part*3.14159))*(1.-smoothstep(.0,.206,p.y));`
 }else if(id==='lagoon-ray'){
  shape=ray
  motion=`float edge=smoothstep(.073,.493,abs(p.z));
   p.y+=.133*edge*sin(3.57*age+6.935*p.x);
   norm.x-=.883*norm.y*edge*cos(3.57*age+6.935*p.x);
   p.z+=.143*smoothstep(.36,1.19,-p.x)*sin(1.7*age+p.x*3.);`
 }else if(id==='walrus'){
  shape=walrus
  motion='p.y+=.011*(1.+sin(1.57*age))*smoothstep(.12,.364,p.x);'
 }
 return {shape,motion,skin:skin.replace('PATTERN',pattern[id])}
}
