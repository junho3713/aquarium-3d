import {anatomy,section} from './anatomy.js'
import {shapes} from './marine-forms.js'

const {sin,cos,abs,max,min,PI,pow}=Math
const half=PI*.5
const plate=[.621,.516,.457],ivory=[.784,.691,.547],grey=[.368,.275,.251]
const fold=[.224,.179,.177],flesh=[.516,.381,.325]

// Seven thoracic tergites followed by five shorter abdominal segments.
// The anterior lip of each shield tucks under the previous one.
export function isopod(k){
 const {grid,V,add}=k,{sweep,surface}=anatomy(k),{oval}=shapes(k)
 const back=[
  [.238,.129,.077,.082],[.199,.141,.105,.101],[.14,.15,.119,.116],
  [.046,.154,.126,.118],[-.052,.151,.12,.117],[-.123,.135,.102,.107],
  [-.23,.115,.069,.076],[-.3,.063,.042,.041]
 ]
 const span=x=>{
  let i=1
  while(i<back.length-1&&x<back[i][0])i++
  const w=(back[i-1][0]-x)/(back[i-1][0]-back[i][0])
  return section(back,(i-1+max(0,min(1,w)))/(back.length-1))
 }
 // Radius varies smoothly through the segments, with a lower, wider skirt.
 surface(36,28,(u,a)=>{
  const x=.228-.516*u,[,w,h,y]=span(x)
  return V(x,y*.78+h*(cos(a)>0?.84:.42)*cos(a),w*.88*sin(a))
 },fold)
 const joins=[.235,.167,.114,.062,.013,-.035,-.08,-.12,-.145,-.168,-.189,-.208,-.226]
 for(let j=0;j<12;j++){
  const thorax=j<7
  const x=joins[j],step=x-joins[j+1]
  add(grid(9,38,(u,v)=>{
   const a=(v-.5)*PI,s=sin(a),c=cos(a),side=s**4
   const at=x-step*(u*1.214-.053),[,w,h,y]=span(at)
   const lip=.0032*sin(PI*u)-.021*pow(1-u,4)-.008*u**19
   const flange=side*(.008+.007*sin(PI*u))
   const rib=.003*sin(13*s+.3*j+u)*c+.003*cos(s*7)*sin(PI*u)-.006*sin(a*3.1)**8
   return V(at-(thorax?.034:.024)*side*(.23+u)+.012*sin(2*a)**2+.002*sin(14*s+j),
    .062+.28*(y-.08)+(h+.009+lip+rib)*c-.009*side*u,(w+lip+flange)*s)
  }),(x,y,z,i)=>i%10<3?fold:i%10===9?grey:i%10===8?ivory:i%10===3?flesh:plate)
 }
 // Pleotelson and short marginal spines.
 surface(18,28,(u,a)=>{
  const [x,y,h,w]=section([[-.206,.085,.037,.096],[-.24,.081,.044,.128],
   [-.29,.071,.029,.121],[-.328,.064,.012,.097],[-.345,.062,.002,.027]],u)
  return V(x+.024*sin(a)**2,y+h*cos(a)-.015*sin(a)**2,w*sin(a))
 },plate)
 for(let i=-5;i<=5;i++){
  const q=i*.19,x=-.324+.023*q*q,z=q*.098,y=.062-.014*q*q
  sweep([[x+.01,y,z,.011],[x-.012,y-.001,z*1.02,.007],[x-.029,y-.007,z*1.073,.0001]],ivory,0,6)
 }
 // Broad, nearly flat face, the compound eye beneath the cephalic hood.
 surface(24,36,(u,a)=>{
  const [x,y,h,w]=section([[.176,.122,.046,.096],[.223,.116,.063,.126],
   [.26,.112,.057,.114],[.288,.11,.046,.087],[.303,.102,.031,.059],[.311,.098,.005,.006]],u)
  return V(x+.006*cos(a),y+h*cos(a),w*sin(a))
 },plate)
 for(const side of [-1,1]){
  const row=(x,y,z,r,w=r)=>[x,y,z*side,r,w]
  sweep([row(.208,.128,.11,.005),row(.229,.115,.121,.013,.009),
   row(.255,.108,.113,.016,.008),row(.275,.111,.102,.012,.007),
   row(.287,.111,.087,.003)],[.051,.033,.038],1,12,4)
  sweep([row(.184,.106,.11,.009),row(.215,.143,.113,.013),
   row(.249,.141,.106,.014),row(.277,.132,.095,.009),row(.306,.123,.052,.004)],ivory)
  for(let j=0;j<4;j++){
   const z=.008+.016*j
   sweep([row(.256,.08,z,.015),row(.295,.073,z+.012,.012),row(.309,.056,z,.009),
    row(.297,.049,z*.73,.002)],j%2?flesh:ivory,2,6)
  }
  sweep([row(.293,.1,.046,.009),row(.326,.102,.08,.007),row(.36,.118,.11,.0042),
   row(.423,.109,.168,.0023),row(.483,.071,.236,.0013),row(.518,.027,.26,.00032)],ivory,2,7,4)
  sweep([row(.286,.096,.021,.007),row(.336,.091,.024,.005),
   row(.372,.08,.046,.0028),row(.396,.079,.066,.0003)],plate,2,6,4)
  for(let j=0;j<2;j++){
   const z=.092+j*.036
   sweep([row(-.221,.064,z,.012,.018),row(-.268,.057,z+.021,.017,.035),
    row(-.327,.049,z+.024,.012,.025),row(-.36,.041,z+.011,.001,.001)],j?plate:flesh,0,10)
  }
  for(let i=0;i<7;i++){
   const x=joins[i]-.029,tag=3+i,s=.155+.02*sin(i*.62)
   const reach=[.092,.071,.042,-.021,-.044,-.084,-.127][i]
   // Compressed coxal plates over the walking legs.
   sweep([row(x+.018,.103,s-.041,.009,.006),row(x-.003,.086,s-.016,.026,.015),
    row(x-.034,.076,s+.002,.019,.014),row(x-.074,.061,s+.017,.0005,.0003)],plate,0,9)
   const knee=row(x+reach*.24,.081,s+.023,.011)
   const ankle=row(x+reach*.91,.034,s+.047,.008)
   sweep([row(x,.071,.089,.008),row(x,.067,s-.012,.014),knee],grey,tag,7)
   sweep([knee,row(x+reach*.74,.061,s+.041,.012),ankle],flesh,tag,7)
   sweep([ankle,row(x+reach+.004,.017,s+.045,.006),
    row(x+reach-.005,.004,s+.043,.003),row(x+reach-.015,.001,s+.038,.0002)],ivory,tag,6)
   oval(...knee.slice(0,3),.012,.011,.009,ivory,tag,0,8)
  }
 }
}

// Sample the same crawl for the feet and the contact shadow.
export const isopodPath=`
 vec3 crawl(float time){
  float a=time*.31;
  return vec3(.723+.155*sin(.64*a),-1.463,-2.96+.049*cos(a));
 }
 float angleAt(float time){return -.54+.184*sin(.31*time);}
`
export const steps=`
 if(U.x>2.5){
  float now=1.26*t+.417*U.x+.5*step(0.,p.z);
  float f=fract(now),a=angleAt(t);
  float first=t+(.295-f)/1.26;
  float phase=smoothstep(.59,1.,f);
  vec2 offset=(mix(crawl(first),crawl(first+1./1.26),phase)-crawl(t)).xz;
  vec2 slide=mat2(cos(a),sin(a),-sin(a),cos(a))*offset;
  float turn=angleAt(t)-mix(angleAt(first),angleAt(first+1./1.26),phase);
  float weight=1.-smoothstep(.005,.077,p.y);
  p.xz+=(slide+vec2(-p.z,p.x)*turn)*weight;
  p.y+=.012*weight*sin(3.141593*phase);
 }else if(U.x>1.5){
  float tip=smoothstep(.301,.48,p.x);
  float wave=1.73*t+1.9*sign(p.z)+p.x*8.;
  p.y+=.019*tip*sin(wave);
  p.z+=.043*tip*sin(wave*.74);
 }
`
export const carapace=`
 vec2 q=L.xy+vec2(.276,-.625)*L.z;
 vec3 shell=habitatTex(vec2(1.,0.),vec2(.52,.43)+q*vec2(1.28,-2.19));
 float calcite=valueOf(shell);
 float wash=n(21.*q+.615*calcite);
 float pore=n(215.*q+vec2(5.4,wash));
 float h=.00132*calcite+.00024*wash-.0001*smoothstep(.69,.93,pore);
 vec3 Nw=microNormal(P,norm,h);
 vec3 key=normalize(vec3(-.54,.76,.39));
 float sky=sat(dot(key,Nw));
 float rim=pow(sat(1.+dot(rd,Nw)),3.);
 float spec=sat(dot(reflect(rd,Nw),key));
 float occ=.45+.55*smoothstep(.018,.104,L.y);
 float under=smoothstep(.095,.21,abs(L.z))*(1.-smoothstep(.065,.094,L.y));
 vec3 hue=mix(shell,vec3(calcite*.963,calcite*.966,calcite*1.03),.36);
 col=B*(.72+.38*wash-.14*pore)*(.45+.54*occ)*hue*1.35;
 col*=vec3(.24,.36,.42)+vec3(.846,.881,1.06)*sky+vec3(.34,.242,.19)*sat(Nw.x);
 col*=.65+.35*smoothstep(.017,.118,L.y)+.16*under;
 col+=vec3(.241,.39,.43)*(.36*rim+.184*pow(spec,18.)+.29*pow(spec,82.))*(.24+.89*calcite);
 if(abs(U.x-1.)<.5){
  vec2 lattice=q*349.;
  lattice.x+=.5*floor(lattice.y);
  float facet=length(fract(lattice)-.5);
  float reflected=sat(dot(reflect(rd,norm),normalize(vec3(-.14,.74,.62))));
  col=B+vec3(.34,.523,.563)*(.104*facet+.67*pow(reflected,14.)+.159*rim);
 }
 col=mix(col,vec3(.002,.071,.101),smoothstep(2.,8.,d));
 col*=vec3(1.)+vec3(1.35,.82,.28)*mood.y;
`

// Shared bells in two sizes. The subumbrella, gonads and pleated
// oral arms are seen through the outer mesoglea.
export function medusa(k,small=false){
 const {V,grid,add}=k,{sweep,surface}=anatomy(k)
 const blue=[.41,.661,.798],pearl=[.797,.811,.819],amber=[.948,.512,.294]
 const bell=(u,a,inner=false)=>{
  const b=u*1.765
  const flute=.012*cos(16*a+.6*sin(3*a))+.006*sin(8*a+.7*u)
  const r=(inner?.32:.362)*sin(b)*(1+u*u*flute+.024*sin(3*a)*u)
  const y=(inner?.172:.246)*cos(b)+(inner?-.026:0)
  return V(r*cos(a),y+u**6*(1.05*flute+.006*sin(5*a)),r*sin(a))
 }
 surface(small?9:15,small?48:80,bell,blue,20)
 surface(small?6:9,small?32:48,(u,a)=>bell(u,a,true),pearl,21)
 for(let i=0;i<4;i++){
  const a=half*i+.173
  const segments=small?13:23
  const rows=Array.from({length:segments+1},(_,j)=>{
   const b=5.08*(j/segments-.5),r=.103+.062*cos(b),w=.054*sin(b)
   return [r*cos(a)-w*sin(a),.143-.166*r+.004*sin(b*3),r*sin(a)+w*cos(a),
    .003+.012*sin(PI*j/segments),.004+.019*sin(PI*j/segments)]
  })
  sweep(rows,amber,22,small?5:7,1)
  // Folded ribbons with a thin, slightly denser feeding margin.
  const length=.797+.163*sin(i*11.74+.94)
  const steps=small?4:7
  add(grid(steps,small?31:48,(u,v)=>{
   const f=4.25*v+.7*sin(6*v+i),ruffle=67*v+3.4*u+i
   const span=(.031+.052*sin(PI*pow(v,.76)))*pow(1-v,.46)
   const b=a+f,r=.021+.063*v+span*(u*1.4+.355*sin(ruffle)*u)
   const w=span*(.62*cos(ruffle)*u+.31*sin(v*33))
   return V(r*cos(b)-w*sin(b),.143-length*v+.031*sin(ruffle)*u*u,r*sin(b)+w*cos(b))
  }),(x,y,z,j)=>j%(steps+1)>=steps-1?[.935,.664,.564]:[.667,.592,.629],23)
 }
 const arms=small?16:32,pieces=small?11:16
 for(let i=0;i<arms;i++){
  const a=i*2*PI/arms+.014*cos(8*i),p=bell(1,a)
  const len=.132+.641*pow(.5+.5*sin(i*11.1+.27),1.38)
  const rows=Array.from({length:pieces+1},(_,j)=>{
   const v=j/pieces,r=v*(.034*sin(9*v+a*4)+.082*cos(3*v+2.3*i)-.046)
   return [p.x+r*cos(a),p.y-v*len,p.z+r*sin(a),.0025-.0022*v+.00042*sin(11*v)]
  })
  sweep(rows,pearl,24,4,1)
 }
}

export const jellySkin=`
 float rim=pow(sat(1.+dot(rd,norm)),2.21);
 float r=length(L.xz);
 float angle=atan(L.z,L.x+.000001);
 float blend=.5+.5*sin(P.x*.72+P.z*1.5);
 vec2 tissue=L.xy*vec2(27.,35.)+L.z*vec2(13.,21.);
 float haze=.67*n(tissue)+.33*n(tissue*2.07);
 float dots=n((L.xy+L.z*vec2(.71,.34))*294.);
 vec3 cold=mix(vec3(.306,.615,.779),vec3(.473,.593,.746),blend);
 vec3 warm=mix(vec3(.893,.563,.423),vec3(.713,.449,.462),blend);
 float falloff=1.-smoothstep(3.,8.7,d);
 if(U.x<21.5){
  float inner=step(20.5,U.x);
  float phase=8.*angle+.18*sin(3.*angle+8.*r)+.057*sin(93.*r+3.*angle);
  float split=.82*smoothstep(.17,.33,r);
  float veins=pow(sat(1.-abs(abs(sin(phase))-split)),16.);
  veins*=smoothstep(.05,.18,r);
  float speck=smoothstep(.83,.965,dots)*smoothstep(.23,.35,r);
  float edge=1.-smoothstep(-.037,.061,L.y);
  float skin=.18+.53*haze+.23*dots;
  col=cold*(.66+.52*skin)+vec3(.226,.239,.193)*(rim+veins);
  col+=mix(warm,cold,.48)*(.53*speck+.23*edge);
  col=mix(col,warm,.47*inner*(1.-smoothstep(.08,.29,r)));
  alpha=(.094+.56*rim+.17*veins+.23*speck+.12*edge)*skin*(1.-.46*inner);
  if(picking>.5&&inner<.5)alpha=1.;
 }else if(U.x<22.5){
  col=mix(warm,B,.41)*(.56+.32*top+.39*haze)+.18*rim;
  alpha=.33+.21*haze;
 }else if(U.x<23.5){
  col=mix(B,cold,.41)*(.53+.24*rim+.51*haze+.12*dots);
  alpha=(.134+.25*rim+.154*haze)*smoothstep(-.86,-.27,L.y);
 }else{
  col=mix(cold,B,.44)*(.58+.49*haze+.24*rim);
  alpha=.64*smoothstep(-.86,-.118,L.y);
 }
 col*=vec3(1.)+vec3(1.22,.85,.21)*mood.y;
 if(picking<.5)alpha*=.136+.864*falloff;
`
export const pulse=`
 float size=length(modelMatrix[0].xyz);
 float phase=t*(1.52+.61/size)+size*15.;
 float lag=max(0.,.138-p.y);
 float beat=sin(phase-2.82*lag);
 float effort=pow(.5+.5*beat,2.);
 float skirt=1.-smoothstep(-.056,.203,p.y);
 p.xz*=1.047-(.084+.23*skirt)*effort;
 p.y*=.94+.144*effort;
 p.y+=.053*skirt*(1.-effort);
 p.x+=.196*sin(6.*lag-phase*.74)*lag;
 p.z+=.126*cos(8.*lag-phase*.68+L.x*4.)*lag;
 norm.y*=1.07-.28*effort;
`

// The deep visitor shares the main tank squid's immutable rest attribute.
// Let the mantle empty before the pulse travels down the arms.
export const jet=`
 p=rest;L=rest;
 float stroke=t*1.95;
 float squeeze=pow(.5+.5*sin(stroke),3.);
 float sac=smoothstep(.288,.318,p.x)*(1.-smoothstep(.379,.476,p.x));
 p.yz*=1.+(.031-.14*squeeze)*sac;
 float wing=smoothstep(.026,.066,abs(p.z))*smoothstep(.38,.423,p.x);
 p.y+=.014*wing*sin(62.*p.x+stroke*1.17+sign(p.z)*.41);
 float flex=max(0.,.221-p.x);
 float a=stroke+10.*p.x+smoothstep(.19,.4,flex)*1.5;
 p.y+=.081*flex*sin(a)+.045*flex*sin(43.*p.z+6.*p.x+t*1.09);
 p.z+=.089*flex*cos(.7*a+20.*p.y);
`
export const squidSkin=`
 vec2 q=L.xy+L.z*vec2(.37,.53);
 float blotch=fb(q*84.);
 float fleck=n(q*376.+blotch*1.7);
 float rim=pow(sat(1.+dot(norm,rd)),2.);
 vec3 lamp=normalize(vec3(.173,-.71,.65));
 float light=sat(dot(lamp,norm));
 float sheen=sat(dot(reflect(rd,norm),lamp));
 float belly=smoothstep(-.011,.032,-L.y);
 vec3 base=mix(vec3(.168,.046,.047),vec3(.571,.242,.136),blotch);
 base*=.67+.38*fleck;
 base+=vec3(.26,.227,.195)*belly;
 base*=.63+.37*smoothstep(.0007,.004,abs(L.x-.29));
 if(B.x>6.5){
  float cups=pow(sat(cos(L.x*670.)),5.);
  base+=vec3(.266,.195,.131)*cups*smoothstep(.13,.77,norm.y);
 }
 col=base*(vec3(.189,.224,.294)+vec3(.714,.771,.86)*light);
 col+=vec3(.31,.512,.608)*(.61*rim+.44*pow(sheen,19.)+.13*top);
 if(B.x>1.5&&B.x<4.5){
  col=B.x>2.5&&B.x<3.5?vec3(.321,.279,.204):vec3(.017,.019,.022);
  col+=vec3(.377,.676,.814)*(.47*rim+pow(sheen,9.));
 }
 col=mix(col*vec3(.74,.79,.836),vec3(.004,.071,.116),smoothstep(3.65,14.4,d)*.89);
 col*=vec3(1.)+vec3(1.12,.73,.25)*mood.y;
`
