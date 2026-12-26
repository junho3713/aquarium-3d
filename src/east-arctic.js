import {eye,eyeLight,crease,shade} from './east-sculpt.js'
import {trunk,paddle,ramp,bell,scull} from './east-form.js'

const {PI,sin,cos,sqrt}=Math
const milk=[.886,.879,.837],slate=[.241,.281,.32]
const adult=[
 [-.456,.002,.0002,.0002,.0002],[-.444,.002,.013,.028,.011],
 [-.412,.007,.025,.023,.021],[-.367,.012,.035,.024,.036],
 [-.284,.014,.046,.041,.057],[-.172,.012,.068,.065,.088],
 [-.068,.009,.095,.089,.103],[.046,.008,.108,.106,.119],
 [.139,.008,.112,.113,.122],[.204,.007,.109,.11,.119],
 [.254,.004,.099,.103,.107],[.297,.002,.09,.091,.098],
 [.322,.004,.083,.084,.087],[.346,.005,.081,.079,.08],
 [.365,.004,.085,.076,.079],[.397,.002,.091,.074,.076],
 [.426,.001,.089,.068,.07],[.448,-.001,.081,.062,.063],
 [.464,-.005,.074,.054,.058],[.48,-.008,.06,.048,.053],
 [.488,-.012,.047,.044,.048],[.49,-.014,.034,.043,.046],
 [.496,-.016,.024,.042,.042],[.505,-.016,.022,.036,.037],
 [.512,-.018,.019,.03,.031],[.516,-.018,.017,.023,.024],
 [.519,-.018,.012,.014,.016],[.52,-.018,.0001,.0001,.0001]
]
const bull=[
 [-.457,.002,.0002,.0002,.0002],[-.43,.004,.016,.028,.016],
 [-.397,.007,.024,.021,.025],[-.342,.009,.039,.031,.041],
 [-.261,.013,.06,.045,.06],[-.164,.014,.078,.065,.084],
 [-.061,.012,.097,.085,.104],[.047,.009,.103,.096,.111],
 [.139,.006,.11,.105,.117],[.218,.006,.107,.107,.109],
 [.282,.003,.103,.106,.106],[.326,0,.096,.097,.094],
 [.362,.001,.094,.09,.086],[.397,.001,.091,.083,.081],
 [.427,0,.083,.074,.071],[.455,-.002,.076,.069,.066],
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
  const w=(.00016+.0098*t**.784)*(1+.093*sin(g)+.031*sin(2*g+.41))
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
 const c=tusk?slate:milk,ex=tusk?.389:.387,ey=tusk?-.012:-.014
 const side=trunk(k,tusk?bull:adult,c,(x,y,h,w)=>{
  const eye=bell((x-ex)/.013)
  const orbit=.0039*eye*bell((y-ey)/.009)
  const brow=.0028*bell((x-ex+.005)/.019)*bell((y-ey-.009)/.006)
  const cheek=.0047*bell((x-.415)/.03)*bell((y+.017)/.017)
  const jaw=.004*bell((x-.419)/.062)*bell((y+.044)/.018)
  const scapula=.008*bell((x-(tusk?.262:.238)+.39*(y+.05))/.052)*bell((y+.046)/.033)
  const trough=.0043*bell((x-.323-.38*y)/.014)*bell((y+.044)/.045)
  const fold=tusk?0:.0035*bell((x-.328-.43*y)/.007)*bell((y+.022)/.048)
  const lip=tusk?0:.0049*bell((x-.479)/.041)*bell((y+.011-.061*(x-.48))/.007)
  const keel=bell((x+.299)/.136)*bell((Math.abs(h)-.89)/.327)
  return w*(1-.37*keel)+scapula+cheek+jaw-orbit+brow-trough-fold+lip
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
  eye(k,s,ex,ey,side,tusk?.00615:.00618,shade(c,.788),[.157,.132,.097],.738)
  const line=tusk?[[.412,-.023,.03],[.424,-.024,.61],[.448,-.025,.91],
    [.473,-.025,.95],[.491,-.023,.89],[.5,-.019,.61],[.503,-.011,.21]]:
   [[.406,-.025,.03],[.419,-.022,.48],[.438,-.021,.96],[.454,-.023,1],
    [.477,-.025,.97],[.497,-.025,1],[.51,-.024,.92],[.518,-.022,.65],[.52,-.018,.07]]
  crease(k,s,side,line,tusk?.00102:.00149,tusk?[.264,.241,.234]:[.338,.307,.293])
  crease(k,s,side,line.map(([x,y,r])=>[x,y-.0033*r,r]),.0026,tusk?[.54,.518,.491]:shade(c,.941),6)
  crease(k,s,side,[[ex-.025,ey+.004,.03],[ex-.011,ey+.006,.67],
   [ex,ey+.007,1],[ex+.013,ey+.004,.02]],.00165,shade(c,.897),6)
  if(!tusk){
   // A subtle crescent under the eye and a fold behind the mobile neck.
   crease(k,s,side,[[.367,-.017,.04],[.381,-.022,.86],[.389,-.022,1],[.399,-.019,.03]],.00163,shade(c,.872),6)
   crease(k,s,side,[[.301,-.054,.04],[.311,-.039,.84],[.325,-.012,1],[.334,.019,.06]],.00235,shade(c,.907),6)
  }
  const blade=tusk?shortFins:fins.map(([a,b,z,y,h,r])=>
   [a+.32*(z-.065),b+.31*(z-.065),z,y-.26*(z-.065),h,r])
  paddle(k,s,blade,c,1,5)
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
   float nod=joint*(.106*sin(.794*age)-.052*cos(.47*age));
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
    vec2 orbit=(L.xy-vec2(${tusk?'.389,-.012':'.387,-.014'}))*vec2(58.,92.);
    float cheek=length((L.xy-vec2(.436,-.024))*vec2(25.,104.));
    float joint=length((L.xy-vec2(${tusk?'.258':'.238'},-.054))*vec2(14.,35.));
    float fold=L.x-.313-.407*L.y+.003*mottling;
    ${tusk?`
     // A very dark crown, salt-and-pepper sides, and more ivory
     // towards the tailstock. Use the rest coordinates on both flukes.
     vec2 hideUV=139.*L.xy+vec2(81.,-117.)*L.z;
     float pin=n(hideUV+2.*tone);
     float veil=n(hideUV*.431+.24*mottling);
     float pale=smoothstep(.04,.44,-L.x);
     float mantle=smoothstep(-.63,.92,U.y+.34*(mottling-.5));
     float cloud=.257*tone+.336*veil+.417*pin+.118*(dust-.5);
     float threshold=.328+.226*mantle-.146*pale+.052*smoothstep(.32,.47,L.x);
     float width=.115+.124*(1.-detail);
     float white=smoothstep(threshold-width,threshold+width,cloud);
     if(part==2.)white=.477+.47*smoothstep(.32,.73,cloud);
     if(part==1.)white*=.318;
     col=mix(vec3(.178,.179,.203),vec3(.928,.926,.913),white);
     col=mix(col,vec3(.888,.86,.807),.72*ventral);
     col*=.877+.102*dust+.148*mottling;
     wet=.403;
    `:`
     col=mix(B,dermis*vec3(1.043,1.064,1.112),.52);
     col*=mix(vec3(1.),vec3(.527,.594,.692)+.09*(mottling-.5),individual);
     float oldScar=sin(27.*L.x+5.*L.z)*.017+.025;
     float trace=(L.y-oldScar+.001*mottling)*494.;
     col*=1.-.054*exp(-trace*trace)*smoothstep(.33,.644,mottling)*(1.-smoothstep(.16,.32,L.x));
     col*=.945+.083*mottling+.023*U.y;
     col+=vec3(.057,.035,.027)*ventral;
     if(part==1.)col*=.786+.209*smoothstep(.12,.52,U.y);
     if(part==2.)col*=.871+.081*U.y;
     wet=.302;
     dust=mix(.49,dust,.23);
    `}
    if(part==0.){
     col*=1.-.264*exp(-dot(orbit,orbit))-.178*exp(-joint*joint)-.129*exp(-cheek*cheek);
     col*=1.-.082*exp(-pow(abs(101.*fold),2.));
     float creases=L.x-.322-.423*L.y;
     col*=1.-.127*exp(-abs(creases)*291.)*exp(-abs(L.y+.025)*18.);
    }
   }
   if(part==5.){wet=.118;col*=.883+.16*dust+.064*mottling;}
   if(part==7.)wet=.058;
   ${eyeLight}
  `
 }
}
