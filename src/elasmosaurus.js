import {eye,eyeLight,crease,ink,shade} from './east-sculpt.js'
import {trunk,paddle,scull,bell} from './east-form.js'
const {sin,cos,PI}=Math
const mantle=[.183,.247,.236],bone=[.769,.711,.552]

// The girdles are tucked into the thorax. The neck departs with a
// broad base and tapers gradually almost all the way to the occiput.
const spine=[
 [-.608,.009,.0001,.0001,.0001],[-.595,.009,.014,.012,.011],
 [-.566,.005,.017,.017,.016],[-.503,.005,.03,.037,.026],
 [-.456,.004,.046,.059,.039],[-.409,.006,.062,.086,.057],
 [-.361,.008,.074,.108,.073],[-.297,.009,.083,.123,.085],
 [-.237,.011,.089,.134,.091],[-.176,.013,.092,.136,.096],
 [-.122,.014,.087,.125,.094],[-.074,.012,.078,.11,.082],
 [-.026,.009,.062,.083,.063],[.027,.009,.046,.057,.05],
 [.084,.014,.041,.044,.045],[.151,.021,.035,.037,.038],
 [.224,.029,.031,.033,.032],[.308,.038,.027,.029,.028],
 [.386,.048,.022,.023,.023],[.454,.057,.02,.021,.021],
 [.511,.063,.018,.018,.018],[.545,.066,.017,.017,.017],
 [.561,.066,.018,.018,.018],[.574,.066,.022,.022,.02],
 [.585,.065,.025,.024,.021],[.594,.065,.024,.023,.02],
 [.603,.065,.018,.021,.016],[.612,.064,.014,.019,.014],
 [.623,.063,.014,.018,.014],[.636,.063,.013,.017,.012],
 [.648,.062,.01,.016,.01],[.658,.062,.009,.014,.01],
 [.665,.062,.007,.011,.009],[.67,.062,.004,.006,.005],
 [.672,.062,.0001,.0001,.0001]
]
const arm=[
 [-.038,-.137,.063,-.018,.036,.005],[-.024,-.122,.104,-.022,.026,.011],
 [-.021,-.119,.144,-.029,.021,.016],[-.014,-.127,.187,-.037,.017,.021],
 [-.018,-.143,.226,-.045,.015,.024],[-.036,-.162,.266,-.053,.013,.026],
 [-.068,-.179,.305,-.062,.011,.022],[-.115,-.196,.34,-.067,.008,.016],
 [-.164,-.205,.364,-.067,.004,.008],[-.206,-.207,.378,-.064,.0001,0]
]
const leg=[
 [-.327,-.421,.055,-.016,.033,.004],[-.317,-.404,.09,-.021,.023,.008],
 [-.311,-.407,.129,-.024,.02,.011],[-.309,-.421,.166,-.026,.017,.014],
 [-.317,-.444,.207,-.032,.014,.018],[-.342,-.466,.248,-.038,.012,.022],
 [-.382,-.488,.283,-.043,.009,.018],[-.429,-.502,.311,-.045,.006,.011],
 [-.457,-.503,.328,-.044,.004,.006],[-.493,-.494,.333,-.041,.0001,0]
]
function shape(k){
 const cheek=trunk(k,spine,mantle,(x,y,h,w)=>{
  const deltoid=bell((x+.079)/.045)+bell((x+.364)/.046)
  const throat=.034*bell((x-.257)/.261)*bell((h+.64)/.16)
  const jaw=.0024*bell((x-.596)/.018)*bell((y-.056)/.004)
  const brow=.0026*bell((x-.602)/.009)*bell((y-.077)/.003)
  const orbit=.0021*bell((x-.604)/.006)*bell((y-.07)/.005)
  return w*(1+.162*h*h-throat)+.015*deltoid*bell((y+.022)/.028)+jaw+1.6*brow-orbit
   +.0012*cos(451*x+2*h)*bell((x-.012)/.084)*bell((h+.21)/.58)
 })
 for(const s of [-1,1]){
  const hydrofoil=(rows,sweep)=>rows.map(([a,b,z,y,h,r])=>{
   const aft=sweep*(z-.06)
   return [a-aft,b-aft-.019*bell((z-.23)/.069),z,y+.041*(z-.19),h*(1+.27*bell((z-.1)/.05)),r]
  })
  paddle(k,s,hydrofoil(arm,.19),mantle,1,5)
  paddle(k,s,hydrofoil(leg,.134),mantle,2,5)
  eye(k,s,.604,.07,cheek,.00514,mantle,[.71,.498,.201],.836)
  crease(k,s,cheek,[[.579,.076,.05],[.595,.081,.9],[.603,.079,1],
   [.611,.075,.75],[.622,.073,.04]],.00196,shade(mantle,1.26),8)
  const seam=[[.571,.06,.03],[.584,.058,.716],[.604,.057,1],[.623,.058,1],
   [.636,.059,1],[.651,.058,.974],[.665,.059,.824],[.672,.062,.1]]
  crease(k,s,cheek,seam,.00176,ink)
  crease(k,s,cheek,seam.map(([x,y,a])=>[x,y+.002*a,a]),.00124,shade(mantle,1.14),8)
  crease(k,s,cheek,[[.613,.07,.04],[.617,.071,.74],[.621,.071,1],[.623,.07,.05]],.00152,ink)
  // Slender teeth flare outwards, interlocking at the tip of the jaws.
  for(let i=0;i<19;i++){
   const u=i/18,x=.604+.063*u,y=.058+.0006*sin(8*u-2)
   const lower=i%2===1,sign=lower?-1:1
   const len=(.0026+.0044*u*u)*(.84+.17*cos(i*2.4))*(lower?.793:1)
   const w=cheek(x,y)
   k.sweep([[x,y+sign*.0016,s*(w-.00041),.00079],
    [x+.19*len,y,s*(w+.00038),.00066],[x+.41*len,y-sign*len*.45,s*(w+.001),.00044],
    [x+.33*len,y-sign*len*.8,s*(w+.00094),.00006]],bone,9,6,2)
  }
 }
}

export const elasmo={
 shape,
 motion:`
  float coast=.5+.5*sin(.419*age+1.13*cos(.204*age));
  float beat=1.251*age+.619*cos(.491*age)-.553*sin(.814*age);
  if(part==1.||part==2.){
   float aft=part-1.;
   float phase=beat-1.16*aft-.79*U.y+.11*sign(p.z);
   float rootX=mix(-.078,-.366,aft),rootY=-.022,rootZ=mix(.095,.082,aft);
   float rate=(.241+.216*coast)*sin(phase)-.061;
   float sweep=.194*cos(phase-.27);
   float chord=p.x-rootX+.106*U.y*U.y;
   float twist=.35*cos(phase)*smoothstep(.12,.71,U.y);
   p.y+=twist*chord;
   norm.x-=norm.y*twist;
   ${scull}
  }
  // The middle of the neck bows independently of the skull. Vanishing
  // end slopes keep the jaw, eyes and small teeth together as it looks up.
  float f=clamp(L.x/.557,0.,1.);
  float q=3.14159265*f;
  float arc=sin(q)*sin(2.*q);
  float height=.014+.005*cos(.437*age);
  float depth=.013*sin(.589*age-.41);
  float slope=5.6402*(cos(q)*sin(2.*q)+2.*sin(q)*cos(2.*q));
  p.yz+=vec2(-height,depth)*arc;
  norm.x+=slope*(height*norm.y-depth*norm.z);
  float u=smoothstep(0.,.557,L.x);
  float yaw=.205*u*sin(.482*age-1.78+.73*(1.-u));
  float dip=u*(.067+.113*cos(.536*age-1.88+.81*(1.-u)));
  mat2 turn=mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw));
  mat2 tilt=mat2(cos(dip),sin(dip),-sin(dip),cos(dip));
  p.xz=turn*p.xz;
  p.xy=tilt*p.xy;
  norm.xz=turn*norm.xz;
  norm.xy=tilt*norm.xy;
  p.z+=.027*smoothstep(.398,.61,-p.x)*cos(beat+4.*p.x);
 `,
 skin:`
  if(part<3.){
   float h=part==0.?U.y:-.42*restAxis.y*sign(L.z);
   vec2 st=mix(L.xy,L.xz,part==0.?abs(restAxis.y)*.62:1.);
   vec3 paint=swatch(vec4(420.,357.,177.,75.),st*vec2(6.87,-12.)+.21*mottling);
   float silver=smoothstep(.319,.653,.73*paint.g+.27*tone);
   float stripe=h+.492*(mottling-.5)+.273*(tone-.5)+.24*(dust-.5)-.19*silver;
   float color=smoothstep(-.581,-.191,stripe);
   float sideMark=1.-smoothstep(.015,.147,abs(stripe+.145));
   float bars=sin(51.*L.x+12.*L.z+2.*mottling+7.4*L.y);
   float network=smoothstep(.52,.693,.6*mottling+.36*tone+.142*bars);
   float speckle=smoothstep(.616,.896,.65*dust+.35*tone);
   vec3 dark=mix(vec3(.054,.123,.231),vec3(.177,.344,.449),mottling+.252*bars);
   dark=mix(dark,paint,.496)+silver*vec3(.207,.19,.141);
   dark+=vec3(.162,.193,.203)*network+vec3(.126,.176,.157)*speckle;
   col=mix(vec3(.828,.841,.768)*(.862+.247*tone),dark,color);
   if(part==0.){
    float throat=smoothstep(.037,.364,L.x);
    float patches=smoothstep(.28,.55,network+.15*bars+.24*silver);
    col+=vec3(.263,.232,.17)*sideMark*(.41+.71*patches);
    col+=.139*patches*exp(-abs(h+.24)*2.54);
    float mask=length((L.xy-vec2(.599,.07))*vec2(33.,112.));
    col*=1.-.413*exp(-mask*mask);
    float jaw=smoothstep(.564,.611,L.x)*(1.-smoothstep(.051,.069,L.y));
    col=mix(col,vec3(.713,.671,.528)*(.66+.49*tone+.17*dust),jaw*.53);
    // Small irregular flecks follow the seam along the neck and jaw.
    float border=1.-smoothstep(.061,.389,abs(h+.133+.176*(tone-.5)));
    col+=vec3(.323,.211,.084)*border*smoothstep(.371,.747,.59*tone+.441*dust);
    float shadow=exp(-pow(abs(L.x+.078)*15.,2.))+exp(-pow(abs(L.x+.369)*17.,2.));
    col*=1.-.447*shadow*exp(-pow(abs(U.y+.371)*4.7,2.));
    col*=1.+.061*throat*sin(477.*L.x+3.*mottling)*(1.-color);
   }else{
    col=mix(col,dark,.42)*(.743+.271*smoothstep(.02,.242,U.y));
    col+=vec3(.13,.107,.081)*smoothstep(.723,1.,U.y);
   }
   col*=.892+.202*tone+.092*dust;
   col+=canopy(norm,rd,caustic(P,1.79))*.67;
   wet=.271;
  }
  if(part==7.||part==9.)wet=.07;
  ${eyeLight}
 `
}
