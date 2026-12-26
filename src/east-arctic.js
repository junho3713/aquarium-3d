import {eye,eyeLight,crease,shade} from './east-sculpt.js'
import {trunk,paddle,ramp,bell,scull} from './east-form.js'

const {PI,sin,cos,sqrt}=Math
const milk=[.886,.879,.837],slate=[.241,.281,.32]
const adult=[
 [-.456,.002,.0002,.0002,.0002],[-.444,.002,.013,.028,.011],
 [-.412,.005,.022,.023,.019],[-.367,.006,.036,.024,.034],
 [-.284,.009,.054,.041,.052],[-.172,.011,.077,.063,.077],
 [-.068,.012,.097,.085,.094],[.046,.013,.105,.105,.113],
 [.139,.011,.106,.112,.12],[.204,.007,.102,.109,.118],
 [.254,.004,.094,.103,.11],[.297,-.001,.085,.095,.096],
 [.326,-.004,.082,.087,.083],[.348,-.003,.087,.082,.076],
 [.369,.001,.096,.08,.074],[.398,.003,.1,.077,.071],
 [.426,.001,.098,.071,.066],[.448,-.005,.089,.064,.058],
 [.464,-.014,.071,.056,.046],[.472,-.019,.048,.051,.04],
 [.477,-.02,.028,.048,.037],[.486,-.021,.026,.042,.034],
 [.498,-.022,.022,.034,.027],[.508,-.023,.016,.021,.017],
 [.513,-.024,.009,.012,.009],[.515,-.024,.0001,.0001,.0001]
]
const bull=[
 [-.457,.002,.0002,.0002,.0002],[-.43,.004,.016,.028,.016],
 [-.397,.007,.024,.021,.025],[-.342,.009,.039,.031,.041],
 [-.261,.013,.06,.045,.06],[-.164,.014,.078,.065,.084],
 [-.061,.012,.097,.085,.104],[.047,.009,.111,.098,.121],
 [.139,.006,.119,.11,.128],[.218,.006,.114,.114,.119],
 [.282,.003,.103,.106,.106],[.326,0,.096,.097,.094],
 [.362,.001,.094,.09,.086],[.397,.001,.091,.083,.081],
 [.427,0,.085,.077,.073],[.455,-.002,.074,.068,.065],
 [.477,-.006,.061,.056,.054],[.489,-.009,.046,.045,.041],
 [.496,-.01,.034,.033,.03],[.501,-.011,.017,.021,.019],
 [.503,-.011,.0001,.0001,.0001]
]

// Thin flukes with a deeply swept trailing edge. The two roots close
// at the midline, ahead of the notch. Males have a squarer fluke.
const tail=[
 [-.391,-.45,0,.002,.008,0],[-.383,-.47,.019,.002,.013,.001],
 [-.386,-.477,.046,.003,.014,.004],[-.393,-.469,.079,.005,.012,.005],
 [-.412,-.469,.115,.009,.009,.004],[-.447,-.478,.146,.018,.006,.003],
 [-.475,-.494,.16,.026,.003,.001],[-.507,-.507,.169,.033,.0001,0]
]
const fins=[
 [.283,.209,.063,-.041,.028,.003],[.282,.195,.089,-.057,.022,.008],
 [.273,.17,.117,-.068,.016,.019],[.252,.145,.139,-.077,.013,.02],
 [.226,.12,.161,-.09,.011,.018],[.194,.101,.179,-.098,.009,.016],
 [.16,.094,.19,-.101,.007,.01],[.131,.096,.196,-.1,.004,.006],
 [.11,.108,.199,-.098,.0002,0]
]
const shortFins=[
 [.315,.227,.071,-.039,.026,0],[.312,.217,.098,-.055,.021,.007],
 [.289,.193,.122,-.065,.017,.012],[.26,.17,.146,-.073,.013,.014],
 [.223,.151,.168,-.078,.01,.012],[.185,.144,.181,-.082,.007,.007],
 [.144,.143,.188,-.08,.0002,0]
]

function ivory(k){
 // Continuous helical flute. The gum emerges at the left upper lip.
 k.surface(174,24,(u,a)=>{
  const t=1-u,g=a*2+PI*(u*25.7+1.7*u*u)
  const w=(.00016+.0122*t**.734)*(1+.093*sin(g)+.031*sin(2*g+.41))
  return k.V(.478+.431*u,-.005+.009*u-.002*sin(u*PI)+w*sin(a),-.019+w*cos(a))
 },(x,y,z,i)=>{
  const u=(i%175)/174,a=2*PI*Math.floor(i/175)/24
  const grain=sin(2*a+PI*(u*25.7+1.7*u*u))
  return shade([.948,.881,.735],(.61+.39*ramp(u*6))*(.93+.086*grain+.03*cos(a*13)))
 },5)
 k.sweep([[.478,-.005,-.019,.015],[.493,-.005,-.019,.016],[.498,-.005,-.019,.013]],
  [.239,.211,.192],6,24,3)
}

function carveWhale(k,tusk){
 const c=tusk?slate:milk,ex=tusk?.384:.375,ey=tusk?-.012:-.013
 const side=trunk(k,tusk?bull:adult,c,(x,y,h,w)=>{
  const eye=bell((x-ex)/.013)
  const orbit=.0039*eye*bell((y-ey)/.009)
  const brow=.0028*bell((x-ex+.005)/.019)*bell((y-ey-.009)/.006)
  const cheek=.0047*bell((x-.415)/.03)*bell((y+.017)/.017)
  const jaw=.004*bell((x-.419)/.062)*bell((y+.044)/.018)
  const scapula=.008*bell((x-(tusk?.262:.238)+.39*(y+.05))/.052)*bell((y+.046)/.033)
  const trough=.0039*bell((x-.305-.3*y)/.016)*bell((y+.052)/.03)
  const keel=bell((x+.299)/.136)*bell((Math.abs(h)-.89)/.327)
  return w*(1-.37*keel)+scapula+cheek+jaw-orbit+brow-trough
 },{sides:64})
 const ridge=[[-.312,.001],[-.218,.007],[-.129,.011],[-.071,.012],[.009,.006],[.081,.001]]
 k.sweep(ridge.map(([x,h])=>[x,side.dorsal(x)-.006,0,.65*h+.005,.002+2.1*h]),c,6,14,7)
 // A single crescent blowhole, recessed between fleshy lips.
 const air=tusk?.335:.344,top=side.dorsal
 for(const lip of [0,1]){
  const path=Array.from({length:19},(_,i)=>{
   const u=i/9-1,x=air+.008*(1-u*u)+.004*lip,z=.016*u
   return [x,top(x)-5.4*z*z+.00047,z,.15+.85*sqrt(1-u*u)]
  })
  k.line(path,lip?.00248:.00193,shade(c,lip?.973:.36),7,8,1)
 }
 for(const s of [-1,1]){
  eye(k,s,ex,ey,side,tusk?.0063:.006,shade(c,.788),[.157,.132,.097],.738)
  const line=tusk?[[.399,-.024,.03],[.42,-.029,.74],[.449,-.032,1],
    [.475,-.028,.98],[.491,-.022,.93],[.501,-.016,.75],[.503,-.011,.24]]:
   [[.391,-.031,.04],[.413,-.032,.48],[.435,-.034,.86],[.456,-.033,1],
    [.476,-.03,.96],[.498,-.029,1],[.51,-.027,1],[.515,-.024,.35]]
  crease(k,s,side,line,.00128,tusk?[.132,.123,.119]:[.493,.443,.424])
  crease(k,s,side,line.map(([x,y,r])=>[x,y-.0033*r,r]),.0026,shade(c,.941),6)
  crease(k,s,side,[[ex-.025,ey+.004,.03],[ex-.011,ey+.006,.67],
   [ex,ey+.007,1],[ex+.013,ey+.004,.02]],.00165,shade(c,.897),6)
  paddle(k,s,tusk?shortFins:fins,c,1,5)
  const fluke=tusk?tail.map(([x,b,z,y,h,a],i)=>[x,b-.011*sin(i*.45),z*.927,y*.53,h,a]):tail
  paddle(k,s,fluke,c,2)
 }
 if(tusk)ivory(k)
}

// The calf has a lower melon, proportionally deeper trunk and shorter
// caudal stock. Drive the entire head as a rigid unit, including the tusk.
export function whale(tusk){
 return {
  shape:k=>carveWhale(k,tusk),
  motion:`
   float calf=individual;
   if(calf>.5){
    float young=smoothstep(.24,.423,L.x);
    p.y*=1.092-.214*young*smoothstep(-.012,.079,L.y);
    p.z*=1.087;
    p.x+=.033*smoothstep(.1,.412,-L.x)-.014*young;
   }
   float cycle=age*(${tusk?'1.542':'1.764'}+.397*calf)+.378*sin(.714*age);
   float impulse=.68+.32*cos(.748*age+calf);
   float joint=smoothstep(.207,.365,p.x);
   float nod=joint*(.079*sin(.981*age)-.046*cos(.531*age));
   float turn=joint*${tusk?'.079':'.175'}*sin(.67*age+.43*sin(.393*age));
   mat2 tilt=mat2(cos(nod),sin(nod),-sin(nod),cos(nod));
   mat2 swivel=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
   vec2 pivot=vec2(.284,0.);
   p.xy=pivot+tilt*(p.xy-pivot);
   p.xz=pivot+swivel*(p.xz-pivot);
   norm.xy=tilt*norm.xy;
   norm.xz=swivel*norm.xz;
   if(part==1.){
    float rootX=.251,rootY=-.053,rootZ=.093;
    float rate=.221*sin(.714*cycle+.395*sign(p.z)-.69*U.y);
    float sweep=.174*cos(.621*cycle+.2*sign(p.z));
    ${scull}
   }
   float reach=max(0.,.127-p.x);
   float phase=cycle-5.43*reach;
   float swing=.264*impulse;
   float dy=swing*reach*reach*sin(phase);
   p.y+=dy;
   norm.x+=norm.y*swing*reach*(2.*sin(phase)-5.43*reach*cos(phase));
   p.x+=.91*dy*dy;
   if(part==2.){
    float tip=smoothstep(.014,.164,abs(p.z));
    float feather=.26*cos(cycle-3.07)*tip;
    p.y+=feather*(p.x+.424)+.019*tip*sin(cycle-3.928);
    norm.x-=norm.y*feather;
   }
  `,
  skin:`
   if(part<3.||part==6.){
    float ventral=1.-smoothstep(-.86,-.07,U.y);
    if(part!=0.)ventral=0.;
    vec2 orbit=(L.xy-vec2(${tusk?'.384,-.012':'.375,-.013'}))*vec2(58.,92.);
    float cheek=length((L.xy-vec2(.428,-.033))*vec2(25.,104.));
    float joint=length((L.xy-vec2(${tusk?'.258':'.238'},-.054))*vec2(14.,35.));
    float fold=L.x-.313-.407*L.y+.003*mottling;
    ${tusk?`
     float mantle=smoothstep(-.094,.092,L.y+.063*(mottling-.476));
     float grain=n(L.xy*98.+L.z*57.);
     float islands=smoothstep(.125,.871,tone-.21*mantle+.176*(grain-.5)+.175);
     float brow=smoothstep(.27,.43,L.x);
     islands=mix(islands,.63+.3*(mottling-.5),.57*brow);
     col=mix(vec3(.192,.227,.257),vec3(.789,.782,.737),islands);
     col=mix(col,vec3(.876,.843,.771),.62*ventral);
     col*=.867+.154*dust+.139*mottling;
     if(part>0.)col=mix(col,vec3(.125,.157,.187),.454);
     wet=.364;
    `:`
     col=mix(B,dermis*vec3(.991,1.021,1.055),.71);
     col*=mix(vec3(1.),vec3(.527,.594,.692)+.09*(mottling-.5),individual);
     float oldScar=sin(27.*L.x+5.*L.z)*.017+.025;
     float trace=(L.y-oldScar+.001*mottling)*494.;
     col*=1.-.054*exp(-trace*trace)*smoothstep(.33,.644,mottling)*(1.-smoothstep(.16,.32,L.x));
     col*=.945+.083*mottling+.023*U.y;
     col+=vec3(.057,.035,.027)*ventral;
     if(part==1.)col*=.786+.209*smoothstep(.12,.52,U.y);
     if(part==2.)col*=.871+.081*U.y;
     wet=.251;
     dust=mix(.49,dust,.23);
    `}
    if(part==0.){
     col*=1.-.264*exp(-dot(orbit,orbit))-.178*exp(-joint*joint)-.129*exp(-cheek*cheek);
     col*=1.-.077*exp(-pow(abs(101.*fold),2.));
    }
   }
   if(part==5.){wet=.118;col*=.883+.16*dust+.064*mottling;}
   if(part==7.)wet=.058;
   ${eyeLight}
  `
 }
}
