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
 [.426,.001,.092,.069,.07],[.448,-.001,.088,.064,.064],
 [.464,-.005,.079,.059,.059],[.478,-.008,.062,.054,.055],
 [.484,-.012,.049,.052,.051],[.488,-.014,.038,.05,.049],
 [.496,-.016,.031,.047,.046],[.505,-.015,.028,.042,.042],
 [.512,-.016,.023,.035,.034],[.516,-.017,.017,.026,.025],
 [.519,-.017,.009,.015,.013],[.52,-.017,.0001,.0001,.0001]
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

// The beluga's flukes sweep back to a point. The narwhal's leading
// edge is straighter, with a convex trailing edge and upturned tips.
const tail=[
 [-.391,-.45,0,.002,.008,0],[-.383,-.47,.019,.002,.013,.001],
 [-.386,-.477,.046,.003,.014,.004],[-.393,-.469,.079,.005,.012,.005],
 [-.412,-.469,.115,.009,.009,.004],[-.447,-.478,.146,.018,.006,.003],
 [-.475,-.494,.16,.026,.003,.001],[-.507,-.507,.169,.033,.0001,0]
]
const bullTail=[
 [-.39,-.451,0,.002,.008,0],[-.393,-.481,.015,.002,.013,.001],
 [-.401,-.493,.043,.003,.014,.002],[-.414,-.499,.076,.005,.012,.003],
 [-.429,-.5,.109,.008,.009,.003],[-.447,-.494,.135,.013,.006,.002],
 [-.465,-.487,.151,.022,.003,.001],[-.481,-.481,.158,.032,.0001,0]
]
// Rounded paddles, with the elbow buried in the shoulder. Leave the
// trailing edge full through the wrist and curl only the distal blade.
const fins=[
 [.283,.209,.063,-.041,.028,.003],[.286,.204,.089,-.061,.022,.007],
 [.281,.19,.116,-.077,.017,.015],[.269,.171,.139,-.098,.013,.018],
 [.253,.151,.16,-.118,.012,.019],[.23,.14,.177,-.132,.01,.015],
 [.209,.139,.188,-.137,.008,.011],[.188,.146,.195,-.138,.005,.006],
 [.164,.164,.198,-.137,.0002,0]
]
const shortFins=[
 [.315,.227,.061,-.039,.026,0],[.309,.214,.091,-.055,.021,.006],
 [.283,.196,.118,-.069,.017,.011],[.257,.172,.142,-.083,.013,.014],
 [.226,.157,.159,-.093,.01,.012],[.2,.156,.171,-.097,.007,.007],
 [.175,.175,.176,-.098,.0002,0]
]

function ivory(k){
 // Continuous helical flute. The gum emerges at the left upper lip.
 k.surface(174,24,(u,a)=>{
  const t=1-u,g=a*2+PI*(u*25.7+1.7*u*u)
  const w=(.00051+.0107*t**.702)*(1+.094*sin(g)+.023*sin(2*g+.41))
  return k.V(.478+.431*u,-.005+.009*u-.002*sin(u*PI)+w*sin(a),-.019+w*cos(a))
 },(x,y,z,i)=>{
  const u=(i%175)/174,a=2*PI*Math.floor(i/175)/24
  const grain=sin(2*a+PI*(u*25.7+1.7*u*u))
  return shade([.996,.934,.793],(.68+.32*ramp(u*5))*(.983+.102*grain+.024*cos(a*11)))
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
  // Roll the upper lip down over a recessed seam. The pigment follows
  // the same profile on the skin, including the centre of the muzzle.
  const seam=-.02-.0045*ramp((x-.41)/.054)+.0075*ramp((x-.466)/.054)
  const lip=tusk?0:ramp((x-.407)/.032)*ramp((.52-x)/.009)*
   (.0046*bell((y-seam-.009)/.009)+.0017*bell((y-seam+.009)/.008)-.0021*bell((y-seam)/.004))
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
   return [x,top(x)-5.4*z*z-.00051,z,.15+.85*sqrt(1-u*u)]
  })
  k.line(path,lip?.00248:.00193,shade(c,lip?.973:.36),7,8,1)
 }
 for(const s of [-1,1]){
  eye(k,s,ex,ey,side,tusk?.00615:.00618,tusk?[.452,.469,.468]:shade(c,.788),[.157,.132,.097],.738)
  if(tusk){
   const line=[[.412,-.023,.03],[.424,-.024,.61],[.448,-.025,.91],
    [.473,-.025,.95],[.491,-.023,.89],[.5,-.019,.61],[.503,-.011,.21]]
   crease(k,s,side,line,.00102,[.264,.241,.234])
   crease(k,s,side,line.map(([x,y,r])=>[x,y-.0036*r,r]),.00235,[.54,.518,.491],6)
   crease(k,s,side,[[ex-.025,ey+.004,.03],[ex-.011,ey+.006,.67],
    [ex,ey+.007,1],[ex+.013,ey+.004,.02]],.00165,shade(c,.897),6)
  }
  paddle(k,s,tusk?shortFins:fins,c,1)
  paddle(k,s,tusk?bullTail:tail,c,2)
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
   ${tusk?'':`
   if(calf<.5){
    nod=joint*belugaFace[0];
    turn=joint*belugaFace[1];
    // The lips narrow and purse first. Move the mouth crease with
    // the snout, leaving the melon, eye socket and jaw hinge still.
    vec2 lip=vec2(p.y+.017,p.z);
    float effort=belugaFace[2]*smoothstep(.477,.519,p.x);
    float pout=effort*exp(-dot(lip,lip)*1134.);
    p.x+=.009*pout;
    p.z*=1.-.187*effort;
    norm.yz+=20.4*lip*pout*norm.x;
   }`}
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
     // Broad grey islands with a finer broken edge. Keep the dark
     // stippling on the flukes even as the tailstock lightens.
     vec2 hideUV=89.*L.xy+vec2(55.,-77.)*L.z;
     float pin=n(hideUV+.58*mottling);
     float veil=n(hideUV*.37+.29*tone);
     float mantle=smoothstep(-.61,.88,U.y+.52*(mottling-.5));
     float cloud=.23*tone+.4*veil+.37*pin+.071*(dust-.5)*detail;
     float threshold=.337+.205*mantle-.089*smoothstep(.04,.44,-L.x)+.028*smoothstep(.308,.458,L.x);
     if(part==1.)threshold=.531+.054*U.y;
     if(part==2.)threshold=.431+.106*U.y;
     float width=.158+.119*(1.-detail);
     float white=smoothstep(threshold-width,threshold+width,cloud);
     // The pale grey hollow surrounding the eye leaves its rim legible
     // even when a large dark patch crosses the side of the head.
     float socket=1.-smoothstep(.46,1.97,dot(orbit,orbit));
     white=mix(white,.49+.26*(mottling-.5),.87*socket);
     col=mix(vec3(.223,.245,.266),vec3(.884,.875,.841),white);
     col=mix(col,vec3(.899,.877,.84),.675*ventral);
     col*=.892+.082*dust+.143*mottling;
     wet=.365;
    `:`
     col=mix(B,dermis*vec3(1.043,1.064,1.112),.52);
     // The calf is slate grey, lightening first along the underside.
     // Keep the thin skin at the neck warmer on the mature whale.
     vec3 calfTone=vec3(.42,.485,.56)+.129*ventral+.105*(mottling-.5);
     col*=mix(vec3(1.),calfTone,individual);
     float neck=1.-smoothstep(.009,.078,abs(fold));
     col+=vec3(.047,.013,.004)*neck*(1.-individual);
     col*=.927+.104*mottling+.035*U.y;
     col+=vec3(.057,.035,.027)*ventral;
     if(part==0.){
      float seam=-.02-.0045*smoothstep(.41,.464,L.x)+.0075*smoothstep(.466,.52,L.x);
      float dy=L.y-seam+.00057*(mottling-.5);
      float reach=smoothstep(.401,.43,L.x);
      float softness=max(.0007,.66*fwidth(dy));
      if(reach>0.){
       float line=1.-smoothstep(.00037,.00136+softness,abs(dy));
       float trough=exp(-abs(dy)*212.);
       float dimple=length((L.xy-vec2(.415,-.02))*vec2(119.,245.));
       col*=1.-.174*exp(-2.*dimple*dimple);
       col*=1.-reach*(.34*trough+.34*line*min(1.,.002/softness));
       col+=reach*vec3(.041,.017,.008)*exp(-abs(dy+.008)*146.);
       if(individual<.5&&L.x>.501){
        float lip=length(vec2(1.09*(L.y+.017),L.z));
        float open=belugaFace[2];
        float radius=.0068*open;
        col*=1.-.83*open*(1.-smoothstep(radius*.61,radius+.0016,lip));
       }
      }
      // Short folds following the socket, fading towards the temple.
      float lid=abs(orbit.y+.041-.209*orbit.x*orbit.x);
      col*=1.-.18*exp(-abs(lid-.659)*13.)*exp(-1.73*orbit.x*orbit.x);
      col*=1.-.089*exp(-abs(orbit.y+.827-.11*orbit.x)*18.)*exp(-1.28*orbit.x*orbit.x);
      // Two short, fading healed scratches above the flank.
      float track=L.x+.041+.079*L.z;
      float arc=L.y-.042+track*(.192+.81*track)+.0013*mottling;
      float trace=abs(abs(arc)-.0028);
      col+=.063*detail*(1.-individual)*(1.-smoothstep(.015,.082,abs(track)))
           *(1.-smoothstep(.00028,.00159,trace));
     }
     if(part==1.)col*=.798+.19*smoothstep(.1,.49,U.y)-.085*smoothstep(.74,1.,U.y);
     if(part==2.)col*=.867+.069*U.y;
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
   if(part==5.){
    wet=.164;
    col*=.941+.083*dust+.07*mottling;
    col+=vec3(.085,.068,.041)*smoothstep(.537,.87,L.x);
   }
   if(part==7.)wet=.058;
   ${eyeLight}
  `
 }
}
