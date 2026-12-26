import {eye,eyeLight,crease,ink,shade,channel} from './east-sculpt.js'
import {trunk,paddle,bell,scull,ramp} from './east-form.js'
const {PI,sin,cos,abs,pow}=Math
const olive=[.269,.283,.228],umber=[.307,.285,.219],horn=[.536,.435,.296]

// Arched ribs support a flexible hide. Their ends break up the margin,
// and the skirt rolls back underneath into a shallow plastron.
function shell(k){
 const rings=64
 const cover=k.surface(rings,112,(u,a)=>{
  const top=u<=.5
  const r=sin(PI*u),z=r*sin(a),x=r*cos(a)
  const rib=9.5*PI*(x-.128*z*z+.021*sin(7*z))
  const lobes=r**9*(.014*cos(rib)+.009*sin(6*a)+.025*bell((x+.837)/.051))
  const taper=1+.199*x-.098*x*x-.119*bell((x-.764)/.144)
  const crown=pow(abs(cos(PI*u)),top?1.525:1.29)
  const spine=bell(z/.065)
  const lift=(.122+.024*spine+.0065*cos(rib)*abs(z))*(1+.134*x)
  const rim=.009*sin(4*a+.24)*r**5+.0047*lobes
  const y=.008+.012*x+rim+crown*(top?lift:-.082)-.023*ramp((-x-.737)*4)
  return k.V(-.079+.368*x*(1+lobes),y,.319*z*taper*(1+lobes))
 },umber,3)
 channel(cover,i=>cos(PI*(i%(rings+1))/rings))
}
const head=[
 [.09,-.016,.065,.103,.068],[.153,-.014,.074,.117,.079],
 [.201,-.008,.063,.095,.072],[.249,.001,.054,.079,.063],
 [.281,.01,.057,.074,.056],[.305,.017,.065,.075,.058],
 [.326,.024,.074,.077,.064],[.35,.028,.079,.079,.069],
 [.374,.03,.077,.078,.07],[.398,.031,.072,.074,.072],
 [.42,.032,.065,.068,.07],[.441,.032,.054,.06,.062],
 [.456,.031,.044,.051,.052],[.47,.028,.035,.043,.041],
 [.481,.026,.032,.036,.034],[.491,.023,.024,.027,.022],
 [.5,.017,.018,.017,.014],[.504,.012,.006,.009,.006],[.505,.011,.0001,.0001,.0001]
]
const wing=[
 [.228,.062,.104,-.022,.047,.005],[.238,.084,.184,-.021,.043,.008],
 [.254,.114,.245,-.019,.035,.011],[.277,.136,.298,-.014,.029,.009],
 [.299,.125,.356,-.014,.024,.011],[.302,.093,.421,-.023,.021,.018],
 [.287,.059,.486,-.044,.019,.026],[.25,.028,.554,-.073,.016,.027],
 [.193,-.016,.609,-.086,.014,.022],[.115,-.062,.661,-.09,.011,.017],
 [.036,-.105,.698,-.09,.009,.011],[-.048,-.136,.721,-.088,.006,.008],
 [-.113,-.149,.738,-.081,.003,.003],[-.152,-.153,.745,-.074,.0002,0]
]
const rudder=[
 [-.19,-.344,.092,-.041,.044,.006],[-.251,-.405,.158,-.054,.035,.011],
 [-.296,-.461,.204,-.062,.022,.014],[-.329,-.486,.246,-.066,.017,.017],
 [-.384,-.499,.271,-.069,.012,.013],[-.44,-.489,.287,-.069,.006,.01],
 [-.473,-.474,.291,-.068,.0001,0]
]
function build(k){
 shell(k)
 const side=trunk(k,head,olive,(x,y,h,w)=>{
  const temple=.008*bell((x-.361)/.024)*bell((y-.033)/.029)
  const orbit=.006*bell((x-.426)/.015)*bell((y-.058)/.013)
  const keel=.0048*bell((x-.422)/.025)*bell((y-.074)/.007)
  const fold=.004*cos(239*(x-.36*y))*bell((x-.277)/.044)
  return w*(1+.182*h*h)+temple+keel+fold-orbit
 },{sides:56})
 k.sweep([[-.287,-.025,0,.049,.092],[-.383,-.041,0,.033,.061],
  [-.441,-.052,0,.021,.024],[-.491,-.074,-.006,.002,.002]],olive,4,18,6)
 // A cutting edge projects past the lower jaw and turns down into
 // the hook. The sides roll into the horny sheath ahead of the nares.
 k.sweep([[.451,.036,0,.027,.049],[.473,.034,0,.025,.044],
  [.49,.03,0,.021,.037],[.504,.024,0,.019,.028],
  [.516,.012,0,.014,.019],[.521,-.004,0,.009,.012],
  [.52,-.017,0,.006,.007],[.513,-.031,0,.0003,.0003]],horn,5,32,5)
 for(const s of [-1,1]){
  eye(k,s,.426,.058,side,.0107,olive,[.319,.241,.12],.847)
  const seam=[[.354,.013,.04],[.383,.008,.81],[.415,.007,1],[.435,.014,1],
   [.45,.019,.991],[.467,.014,.83],[.481,.01,.763],[.497,.005,.06]]
  crease(k,s,side,seam,.00231,ink)
  crease(k,s,side,seam.map(([x,y,w])=>[x,y-.0048*w,w]),.0031,shade(olive,1.12),6)
  crease(k,s,side,[[.43,.043,.08],[.45,.048,.79],[.456,.061,.57],[.454,.069,.02]],.00143,shade(olive,.463))
  k.line([[.47,.051,s*.033,.1],[.476,.054,s*.028,.87],
   [.481,.054,s*.023,1],[.485,.053,s*.018,.11]],.00365,ink,7,9,3)
  // Pleats in the neck entering the shell.
  for(let j=0;j<4;j++){
   const x=.239+.021*j
   crease(k,s,side,[[x+.012,.047,.09],[x,.023,.91],[x-.006,.002,1],
    [x-.011,-.024,.7],[x-.025,-.047,.03]],.0036,shade(olive,.79),6)
  }
  paddle(k,s,wing.map(([a,b,z,y,h,r])=>[a,b-.041*bell((z-.443)/.151),z*.953,y*.706,h*1.122,r]),olive,1,5)
  paddle(k,s,rudder,olive,2,5)
 }
}

export const archelon={
 shape:build,
 motion:`
  if(part==1.||part==2.){
   float rear=part-1.;
   float cycle=1.228*age+.21*sin(.53*age)-1.22*rear+.082*sign(p.z);
   float phase=cycle-1.056*U.y;
   float rootX=mix(.17,-.277,rear),rootZ=mix(.176,.117,rear),rootY=-.025;
   float rate=mix(.41,.207,rear)*sin(phase)*(.872+.128*sin(.946*age));
   float sweep=mix(.231,.106,rear)*cos(phase-.35);
   float twist=mix(.41,.155,rear)*cos(phase)*smoothstep(.063,.528,U.y);
   float centre=rootX+.156*U.y-.43*U.y*U.y;
   p.y+=twist*(p.x-centre);
   norm.x-=norm.y*twist;
   ${scull}
  }else if(part==4.)p.z+=.02*smoothstep(.31,.49,-L.x)*sin(age*1.52);
  else if(part!=3.){
   float head=smoothstep(.203,.349,p.x);
   float yaw=head*.201*sin(.697*age);
   float pitch=head*.133*sin(1.055*age+.3);
   mat2 a=mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw));
   mat2 b=mat2(cos(pitch),sin(pitch),-sin(pitch),cos(pitch));
   p.x-=.267;
   p.xz=a*p.xz;
   p.xy=b*p.xy;
   p.x+=.267;
   norm.xz=a*norm.xz;
   norm.xy=b*norm.xy;
  }
 `,
 skin:`
  wet=.294;
  if(part==3.){
   float x=(L.x+.079)/.368,z=L.z/.319;
   float ridge=cos(29.845*(x-.128*z*z+.021*sin(7.*z)));
   float border=1.-smoothstep(.067,.258,abs(U.y)+.048*(mottling-.5));
   float grain=n(16.*L.xz+vec2(.061,.173)*mottling);
   float amber=smoothstep(.23,.87,.218*tone+.321*mottling+.318*grain+.078+.021*ridge);
   float fleck=smoothstep(.582,.811,.63*dust+.45*mottling);
   vec3 carapace=mix(vec3(.078,.086,.091),vec3(.466,.303,.182),amber);
   carapace+=vec3(.091,.083,.058)*fleck+.006*ridge*abs(z);
   carapace+=vec3(.106,.101,.071)*exp(-abs(z)*22.);
   vec3 chest=mix(vec3(.434,.372,.258),vec3(.808,.746,.589),.61*mottling+.42*tone);
   col=mix(chest,carapace,smoothstep(-.149,.054,U.y));
   col=mix(col,vec3(.737,.642,.436),border*(.428+.326*tone));
   col*=.871+.111*dust+.153*tone;
   wet=.359;
  }else if(part==5.){
   col*=.658+.28*dust+.472*tone-.053*sin(L.x*748.+116.*L.y+2.*dust);
   col=mix(col,vec3(.176,.145,.118),smoothstep(.0,.027,-L.y));
  }else if(part<7.){
   float blade=(part==1.||part==2.)?1.:0.;
   float h=mix(U.y,-.36*restAxis.y*sign(L.z),blade);
   float light=1.-smoothstep(-.772,-.207,h+.32*(mottling-.5));
   float freckle=smoothstep(.521,.704,.54*mottling+.31*dust+.172*tone);
   col=mix(vec3(.34,.267,.191),dermis*vec3(1.24,1.093,.922),.34);
   float piebald=fb(L.xy*32.+L.z*vec2(44.,13.)+.12*mottling);
   col*=.76+.46*piebald;
   col+=vec3(.237,.201,.144)*freckle;
   col=mix(col,vec3(.849,.678,.409),.79*light*(1.-.42*blade));
   col*=.93+.179*tone+.091*dust;
   if(blade>.5){
    col*=.678+.361*smoothstep(.089,.48,U.y);
    col+=vec3(.128,.099,.052)*smoothstep(.56,.74,.46*piebald+.54*mottling);
    float knuckle=sin(122.*L.x+39.*abs(L.z)+1.1*piebald+27.*L.z*L.z);
    col*=1.-.139*pow(sat(knuckle),5.)*smoothstep(.231,.63,U.y);
    col+=vec3(.157,.133,.089)*smoothstep(.882,.989,U.y);
   }else if(part==0.){
    vec2 orbit=(L.xy-vec2(.426,.058))*vec2(38.,59.);
    col*=1.-.459*exp(-dot(orbit,orbit));
    col*=.546+.46*smoothstep(.209,.319,L.x);
    col=mix(col,vec3(.514,.362,.201),.764*smoothstep(.442,.481,L.x));
   }
  }else if(part==7.)wet=.05;
  ${eyeLight}
 `
}
