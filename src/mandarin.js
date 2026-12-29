import {Float32BufferAttribute} from 'three'
import {schoolMesh,refine,reefLOD} from './school-mesh.js'

// Synchiropus splendidus, adult male. Measurements are relative to total
// length. The broad, low head carries paired raised orbits. The two large
// lower fans support the body over the substrate, independently of the
// higher, translucent pectorals that scull continuously.
// https://animaldiversity.org/accounts/Synchiropus_splendidus/
// https://www.fishbase.org/summary/Synchiropus_splendidus.html
const {PI,cos,sin,exp}=Math,tau=2*PI
const stations=[
 [.469,-.008,-.062,.039],[.456,.012,-.073,.052],[.439,.033,-.079,.064],
 [.416,.057,-.085,.078],[.392,.079,-.091,.087],[.364,.088,-.095,.096],
 [.332,.09,-.101,.108],[.285,.094,-.105,.113],[.229,.106,-.109,.107],
 [.172,.109,-.103,.099],[.112,.103,-.096,.091],[.053,.098,-.087,.079],
 [-.008,.083,-.073,.065],[-.071,.069,-.059,.051],[-.125,.055,-.045,.039],
 [-.167,.044,-.038,.03],[-.196,.038,-.032,.024],[-.225,.035,-.031,.019],
 [-.246,.036,-.029,.013]
]
function head(x,y,z){
 const cheek=exp(-((x-.341)**2/.0045+(y+.032)**2/.0027))
 const orbit=exp(-((x-.372)**2/.0024+(y-.067)**2/.0012))
 const arch=exp(-((x-.265-1.74*y*y)**2/.00013+y*y/.0038))
 const shoulder=exp(-((x-.202-.31*y)**2/.0012+(y+.008)**2/.0016))
 return z*(1+.113*cheek+.115*orbit-.069*arch+.083*shoulder)
}

// Ease the forehead up around each orbit. The eyes sit in saddles on
// either side of a low central groove.
function brow(p,end){
 for(let i=0;i<end;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  if(x<.235||y<.023)continue
  const rise=exp(-((x-.372)**2/.00222+(Math.abs(z)-.046)**2/.00116))
  const blend=Math.min(1,(y-.023)/.039)
  p.setY(i,y+.016*rise*blend*blend*(3-2*blend))
 }
}

// Tangent axes of the two corneas point anteriorly and upwards. The iris
// shader projects against this same basis, even on a frontal close-up.
const eye=[.375,.055,.06],radius=.035
const yaw=.34,tilt=.46
const right=[cos(yaw),0,-sin(yaw)]
const up=[-sin(yaw)*sin(tilt),cos(tilt),-cos(yaw)*sin(tilt)]
const out=[sin(yaw)*cos(tilt),sin(tilt),cos(yaw)*cos(tilt)]
const lens=[
 [0,.966],[.274,.943],[.468,.886],[.573,.822],[.673,.753],
 [.782,.65],[.83,.563],[.918,.487],[1.028,.461],[1.132,.393],
 [1.194,.142],[1.227,-.266],[1.183,-.571],[.883,-.842],[.064,-1.]
]
function orbital(m,side){
 m.disc(lens.length-1,36,(i,u)=>{
  const [r,d]=lens[i],a=r*cos(tau*u),b=r*sin(tau*u)
  const [x,y,z]=eye.map((center,k)=>center+radius*(a*right[k]+b*up[k]+d*out[k]))
  return [x,y,side*z,7,i/(lens.length-1)]
 })
}

// Each mouth station is [axial position, vertical radius, lateral radius,
// forward extension weight, opening weight].
// A recessed throat and return behind the rolled lip keep this a true cup
// when projected. The rim centre goes from (.499,-.032,0) to
// (.535,-.053,0) in the feeding shader.
const lips=[
 [.478,0,0,.324,0],[.482,.0011,.008,.356,.14],[.487,.0014,.017,.493,.48],
 [.492,.0018,.022,.682,.814],[.496,.0021,.025,.872,.996],[.498,.0033,.027,.982,1],
 [.499,.0057,.029,1,1],[.498,.0091,.033,.983,.994],[.494,.0139,.039,.886,.866],
 [.485,.019,.044,.572,.60],[.474,.026,.051,.234,.32],[.454,.033,.053,.072,.094],
 [.434,.038,.052,0,0]
]
function mouth(m){
 m.disc(lips.length-1,40,(i,u)=>{
  const [x,h,w]=lips[i],s=sin(u*tau),c=cos(u*tau)
  const corner=1.22*w*c*c
  return [x-.37*corner,-.032+h*s-.181*corner,w*c,8.4+.36*s,i/(lips.length-1)]
 })
}
// Store the exact delta of the contact pose in the shared material's
// spare tint attribute. This keeps the centre, the annular cavity and
// its rim in registration across the two resolutions.
function suctionPose(g){
 const {position,uv}=g.attributes
 const delta=new Float32BufferAttribute(new Float32Array(3*position.count),3)
 for(let i=0;i<uv.count;i++)if(uv.getX(i)>=8){
  const [,,,slide,gape]=lips[Math.round(uv.getY(i)*(lips.length-1))]
  const vertical=(uv.getX(i)-8.4)/.36
  delta.setXYZ(i,.036*slide,-.021*slide+.0118*vertical*gape,.067*slide*position.getZ(i))
 }
 g.setAttribute('tint',delta)
 reefLOD(g).setAttribute('tint',delta)
 return g
}

// Two cubic curves define each fin, one under the skin and the second
// along the tips. Scallops and grooves align with the segmented rays.
const bones=[0,3,7,12,18,5,7]
function sheet(m,id,edges,cuts,height,side=1){
 const path=refine(edges,cuts)
 m.patch(path.length-1,height,(u,v,i)=>{
  const [x,y,z,a,b,c]=path[i],rib=.5-.5*cos(u*tau*bones[id])
  const tip=v-(id===1?.029:.018)*v**5*rib
  const crown=sin(PI*v)*sin(PI*u)
  const curl=id===1?.022*sin(PI*v)*(1-u)**2:0
  const bow=id===4?.013:id===5?.014:.0037
  const flare=id===5?.011*sin(PI*v)*(.62+.38*sin(PI*u)):0
  const flute=(.5-rib)*(id===5?.005:.0021)*v*v
  return [x+tip*(a-x)+curl,y+tip*(b-y)+flare,
   side*(z+tip*(c-z)+bow*crown+flute),id+.8*u,v]
 })
}
function dorsal(m){
 // Four supporting spines. The extra length of the leading ray forms
 // a curved filament tapered to a fine tip, clear of the second dorsal.
 sheet(m,1,[
  [.232,.081,0,.066,.343,.009],[.225,.081,0,.124,.245,.009],
  [.212,.086,0,.129,.222,.007],[.195,.087,0,.108,.215,.004],
  [.175,.084,0,.081,.196,.002],[.155,.084,0,.062,.166,.001],
  [.136,.083,0,.058,.142,0],[.118,.086,0,.063,.118,0],
  [.107,.088,0,.071,.094,0]
 ],6,14)
 m.patch(28,8,(v,w)=>{
  const r=.0004+.0048*(1-v)**.94,a=tau*w
  const x=.232-.166*v+.022*sin(PI*v),y=.081+.262*v
  return [x+.765*r*cos(a),y+.627*r*cos(a),.009*v+.00105*v*v+r*sin(a),1,v]
 })
 sheet(m,2,[
  [.067,.078,0,.028,.182,.002],[.038,.073,0,-.014,.21,.005],
  [.004,.063,0,-.074,.206,.008],[-.036,.056,0,-.127,.19,.009],
  [-.08,.046,0,-.183,.17,.006],[-.12,.036,0,-.227,.146,.003],
  [-.154,.03,0,-.241,.106,.001],[-.191,.024,0,-.225,.058,0]
 ],6,12)
}
function pectoral(m,side){
 sheet(m,4,[
  [.233,.027,.071,.109,.083,.184],[.227,.022,.079,.042,.089,.235],
  [.22,.012,.084,-.009,.063,.263],[.21,-.001,.086,-.035,.023,.271],
  [.203,-.016,.084,-.022,-.021,.258],[.199,-.031,.078,.024,-.059,.225],
  [.193,-.042,.066,.116,-.074,.154]
 ],12,12,side)
}
function pelvic(m,side){
 sheet(m,5,[
  [.335,-.052,.038,.231,-.15,.167],[.321,-.058,.053,.174,-.172,.213],
  [.296,-.069,.051,.099,-.164,.224],[.27,-.077,.047,.029,-.142,.196],
  [.241,-.084,.039,.012,-.127,.145],[.215,-.087,.024,.048,-.113,.084]
 ],7,10,side)
}
export function mandarinMesh(){
 const m=schoolMesh({distant:true}),rows=refine(stations,3),rings=36
 m.trunk(rows,[.473,-.032,0],[-.256,.002,0],rings,head)
 mouth(m)
 dorsal(m)
 // Rounded caudal fan and low, receding anal fringe.
 sheet(m,3,[
  [-.207,.027,0,-.397,.124,.003],[-.219,.019,0,-.449,.108,.007],
  [-.228,.011,0,-.485,.058,.005],[-.231,.002,0,-.501,.004,0],
  [-.228,-.009,0,-.49,-.056,-.004],[-.22,-.017,0,-.452,-.096,-.007],
  [-.207,-.025,0,-.393,-.112,-.004]
 ],8,12)
 sheet(m,6,[
  [.024,-.057,0,-.045,-.126,.001],[-.011,-.058,0,-.088,-.131,.003],
  [-.046,-.048,0,-.128,-.123,.004],[-.082,-.039,0,-.161,-.107,.004],
  [-.117,-.032,0,-.195,-.088,.003],[-.153,-.028,0,-.22,-.061,0],
  [-.186,-.021,0,-.232,-.037,0]
 ],6,8)
 for(const side of [-1,1]){
  orbital(m,side)
  pelvic(m,side)
 }
 // With depth writes enabled, draw the translucent fans last so that
 // the pelvic fins remain visible through them at an oblique angle.
 for(const side of [-1,1])pectoral(m,side)
 return suctionPose(m.finish(p=>brow(p,2+rings*rows.length)))
}

// Extend the throat, lip roll and surrounding cheek by different amounts.
// The contact target is unaffected by steering; body bending starts aft
// of the pectoral girdle. Both index buffers use the same deformation.
export function mandarinStroke(){
 return `
 float part=floor(U.x+.001),u=1.25*(U.x-part),v=U.y;
 float side=sign(L.z),power=clamp(stroke.y,.13,1.23);
 float bite=clamp(nibble,0.,1.);
 float phase=1.93*stroke.x;
 float pulse=t*5.21+.41*sin(t*1.32)+.13*sin(t*2.76);
 float draw=mix(.117*(.5+.5*sin(pulse)),1.,bite);
 float release=.5+.5*sin(pulse-2.195);
 B.xy=vec2(draw,release);
 if(part==8.){
  p+=tint*draw;
 }else if(part==0.){
  float chin=draw*smoothstep(.39,.478,p.x);
  p.x+=.0065*chin;
  p.y-=.011*chin;
  float cover=exp(-1038.*(p.x-.267)*(p.x-.267)-402.*p.y*p.y);
  p.z+=side*cover*(.0049*release+.0046*draw);
 }else if(part==4.){
  // A pressure wave travels from the leading rays to the trailing edge.
  // Each ray rotates about its insertion and cups on the return stroke.
  float lag=mix(u,smoothstep(0.,1.,u),.61);
  float beat=18.28*t+.683*sin(.93*t)+.253*phase+.64*side-5.14*lag-1.02*v;
  float reach=smoothstep(.033,.907,v);
  float sweep=sin(beat-.171*cos(beat));
  float amount=reach*(.734+.252*power+.136*bite);
  float yaw=side*amount*(.085*sweep+.065*stroke.z*side);
  mat2 paddle=mat2(cos(yaw),-sin(yaw),sin(yaw),cos(yaw));
  vec2 pivot=vec2(.211,.083*side);
  p.xz=pivot+paddle*(p.xz-pivot);
  p.y+=.0146*amount*cos(beat-.38);
  p.z+=side*.008*amount*sin(beat+1.06);
  norm.xz=paddle*norm.xz;
  norm.y+=side*.267*amount*sweep;
 }else if(part==5.){
  float kick=t*3.57+.387*phase+1.21*side-1.4*u-.65*v;
  float stepSize=v*v*(.322+.37*power);
  p.y+=stepSize*(.008+.012*sin(kick))+.0067*v*bite;
  p.x+=stepSize*.016*cos(kick);
  p.z+=side*stepSize*(.012*sin(kick)-.008*power);
  norm.y+=.183*stepSize*cos(kick);
 }else if(part==1.){
  float lift=clamp((p.y-.081)/.262,0.,1.);
  float trim=.083+.13*sin(.979*t+.31*sin(1.72*t))+.074*power+.103*bite;
  float tilt=trim*lift;
  mat2 fold=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt));
  vec2 pivot=vec2(.163,.086);
  p.xy=pivot+fold*(p.xy-pivot);
  norm.xy=fold*norm.xy;
  p.z+=lift*.019*sin(.88*phase+7.3*L.y);
 }else if(part==2.||part==6.){
  float fringe=v*v*(1.-smoothstep(.764,.991,u));
  p.z+=fringe*(.007+.009*power)*sin(phase+8.6*p.x-1.64*v);
  p.y-=fringe*(part==2.?1.:-1.)*(.009*power+.0041*sin(t*2.97+3.32*u));
 }
 float bend=max(0.,.124-p.x);
 float angle=phase-6.37*bend;
 float drive=.017+.144*power;
 float arc=min(0.,p.x-.034);
 float waveZ=drive*bend*bend*sin(angle)+.787*stroke.z*arc*arc;
 float tangent=drive*bend*(2.*sin(angle)-6.37*bend*cos(angle))-1.574*stroke.z*arc;
 p.x+=.61*waveZ*waveZ/max(.001,bend)+tangent*p.z;
 p.z+=waveZ;
 norm.x+=tangent*norm.z;
 `
}

const glVec=a=>'vec3('+a.map(n=>n.toFixed(7)).join(',')+')'

// Staggered curls on the flanks, shorter markings around the cheek.
// The pigment sits under a smooth, scaleless mucus layer.
const coat=`
 vec2 w=vec2(x,y)+.0237*wash+.0033*grain;
 w.y+=.43*w.x*w.x+.103*abs(L.z)-.004;
 float scroll=1.37*sin(29.*w.x-23.*w.y)+.911*cos(65.*w.y+12.*w.x);
 float whorl=sin(121.*w.y+scroll+.74*cos(43.*w.x));
 whorl+=.65*cos(76.*w.x+36.*w.y+1.24*sin(82.*w.y-11.*w.x));
 whorl+=.46*sin(83.*w.x-66.*w.y+1.581*scroll)+.315*wash.x;
 float mark=whorl+.136*grain.x+.069*dust.y;
 float aa=clamp(.585*fwidth(mark),.087,.472);
 float channel=smoothstep(-aa,aa,mark);
 vec3 color=mix(rust,lagoon,channel);
 color=mix(vec3(.054,.078,.112),color,.284+.716*smoothstep(.027-aa,.263+aa,abs(mark)));
 color+=vec3(.021,.121,.114)*smoothstep(.174,.49,mark)*(1.-smoothstep(.574,.86,mark));
 color+=vec3(.108,.05,.017)*smoothstep(.23,.38,-mark)*(1.-smoothstep(.48,.876,-mark));
 // The broader patches above the shoulders break into gold flecks
 // and fine blue lines that flow over the cheek and past each orbit.
 float face=smoothstep(.211,.328,x-.183*y+.024*wash.x);
 float line=sin(185.*(w.y+.56*w.x)+1.46*cos(43.*x-61.*y)+.92*wash.y);
 float hair=smoothstep(.59,.982,line+.148*grain.y);
 vec3 cheek=mix(cobalt,lagoon,.46+.443*wash.y+.517*hair);
 cheek+=vec3(.071,.159,.172)*hair;
 vec2 cell=sheet*vec2(45.,53.)+.46*wash+.072*grain;
 vec3 patchSeed=ns(floor(cell)+79.4).rgb;
 float spot=length(fract(cell)-.5+.549*(patchSeed.xy-.5));
 float fleck=1.-smoothstep(.024,.187+.151*patchSeed.z,spot);
 float field=smoothstep(.182,.249,x)*(1.-smoothstep(.306,.39,x+.414*abs(y)));
 color=mix(color,cheek,face);
 color=mix(color,vec3(.91,.619,.159),field*fleck*smoothstep(.168,.473,patchSeed.z));
 // A narrow blue collar meets the root of the red caudal flag.
 float collar=abs(w.x+.19-.083*y-.47*y*y);
 color=mix(color,ink,.62*(1.-smoothstep(.022,.031,collar)));
 color=mix(color,lagoon,1.-smoothstep(.012,.019,collar));
 color=mix(color,wine,smoothstep(.21,.25,-x+.048*y));
 float pearl=smoothstep(.029,.104,-y+.166*(x-.29)*(x-.29));
 color=mix(color,vec3(.803,.718,.481)+.14*wash.x,.773*pearl*(1.-smoothstep(.108,.178,abs(x-.248))));
 // The orange gill cover expands after the lower lip has closed.
 float slit=x-.265-1.74*y*y;
 float cover=(1.-smoothstep(.016,.079,abs(y+.01)));
 color*=1.-.568*cover*(1.-smoothstep(.001,.006+.004*B.y,abs(slit)));
 color+=vec3(.126,.202,.173)*cover*(1.-smoothstep(.001,.009,abs(slit-.009)));
 float shoulder=length(vec2(x-.203-.27*y,y+.011));
 color*=.648+.352*smoothstep(.021,.078,shoulder);
 float lip=smoothstep(.393,.469,x-.306*abs(y+.037));
 color=mix(color,mix(turquoise,cobalt,.69+.268*wash.y),.83*lip);
 float orbit=length((L.xy-vec2(.375,.055))*vec2(.942,1.046));
 color*=.689+.311*smoothstep(.023,.062,orbit);
 skin=color;
`

function cornea(){
 return `
 vec3 local=(vec3(x,y,abs(L.z))-${glVec(eye)})/${radius};
 vec2 q=vec2(dot(local,${glVec(right)}),dot(local,${glVec(up)}));
 float height=dot(local,${glVec(out)});
 // The globes scan the reef independently, then converge before a peck.
 float search=t*.88+.44*sign(L.z);
 vec2 look=.094*tanh(3.6*vec2(sin(search)+.421*cos(search*2.97),cos(1.49*search)));
 look=mix(look,vec2(.176,-.154),sqrt(clamp(nibble,0.,1.)));
 vec2 iris=q-look*max(.18,height);
 float r=length(iris*vec2(.965,1.043));
 float a=atan(iris.y,iris.x);
 float spokes=.091*sin(a*43.+2.7*r)+.081*cos(78.*a-5.2*r)+.387*grain.x+.213*dust.z;
 vec3 amber=mix(vec3(.135,.057,.048),vec3(.889,.484,.142),sat(.293+spokes-.468*q.y));
 amber+=vec3(.163,.162,.048)*(1.-smoothstep(.018,.083,abs(r-.455)));
 vec3 pupil=vec3(.009,.014,.024)+vec3(.051,.091,.144)*smoothstep(.029,.403,iris.y);
 vec3 irisColor=mix(pupil,amber,smoothstep(.39,.439,r));
 irisColor=mix(irisColor,ink,smoothstep(.629,.81,r+.072*grain.y));
 float crescent=abs(length(q-vec2(-.02,-.166))-.533);
 irisColor+=vec3(.114,.275,.383)*(1.-smoothstep(.009,.084,crescent))*smoothstep(.114,.378,q.y);
 irisColor+=vec3(.763,.869,.936)*(1.-smoothstep(.014,.093,length(q-vec2(.17,.236))));
 irisColor+=vec3(.241,.428,.562)*(1.-smoothstep(.011,.049,length(q-vec2(.278,.194))));
 glass=smoothstep(.496,.706,height+.019*grain.x);
 vec3 lid=mix(skin,ink,.316*smoothstep(.381,.604,height));
 lid+=vec3(.041,.104,.116)*(1.-smoothstep(.031,.164,abs(height-.416)));
 skin=mix(lid,irisColor,glass);
 `
}

const membranes=`
 float count=part==1.?3.:part==2.||part==6.?7.:part==3.?12.:part==4.?18.:5.;
 float fan=count*u;
 float fork=.139*smoothstep(.378,.819,v);
 float rib=abs(abs(fract(fan+.5)-.5)-fork);
 float aa=clamp(.44*fwidth(fan),.019,.326);
 float ray=(1.-smoothstep(.033-aa,.116+aa,rib))*(1.-smoothstep(.32,.72,fwidth(fan)));
 float ends=.5+.5*sin(137.*v+2.84*floor(fan+.5));
 float edge=1.-smoothstep(.794,.996,u);
 float reach=smoothstep(.038,.532,v);
 if(part==4.){
  // Pearl-blue rays with nearly clear membranes between them.
  vec3 clearFin=mix(vec3(.086,.241,.293),vec3(.213,.486,.467),.42+.36*wash.x+.29*v);
  float lace=sin(32.*u+v*5.44+.781*wash.y);
  clearFin+=vec3(.039,.053,.073)*lace;
  skin=mix(cobalt,clearFin,smoothstep(.066,.543,v));
  skin=mix(skin,vec3(.398,.758,.917),ray*reach*(.561+.181*ends));
  alpha=mix(.719,.331+.433*ray+.104*wash.x,reach);
 }else if(part==5.){
  float bars=sin(38.*u+2.74*v+2.14*wash.y)+.618*sin(32.*v-17.*u);
  bars+=.461*sin(36.*v-7.*u+.78*wash.x)+.248*grain.y;
  skin=mix(mix(wine,rust,.52),lagoon,smoothstep(-.314,.081,bars));
  skin=mix(skin,ink,.581*(1.-smoothstep(.042,.307,abs(bars+.182))));
  skin=mix(skin,mix(cobalt,rust,.42),1.-smoothstep(.119,.436,v));
  skin=mix(skin,cobalt,smoothstep(.818,.936,v));
  skin=mix(skin,turquoise,smoothstep(.923,.984,v));
 }else if(part==3.){
  float flags=abs(fract(fan*.674+.139*sin(9.*v+13.*u)+.213*wash.y+.041*grain.x)-.5);
  float stripe=(1.-smoothstep(.041,.202+.11*wash.x,flags))*(1.-smoothstep(.512,.948,v));
  skin=mix(wine,rust,.087+.54*v+.176*wash.x);
  skin=mix(skin,ink,.77*(1.-smoothstep(.116,.184,flags))*(1.-smoothstep(.62,.97,v)));
  skin=mix(skin,lagoon,stripe*(.681+.306*sin(v*38.+u*19.+2.83*wash.x)));
  skin=mix(skin,cobalt,smoothstep(.856,.917,v));
  skin=mix(skin,turquoise,smoothstep(.923,.978,v));
 }else{
  // Broken arabesques and fine dark outlines on both dorsal sails.
  vec2 sail=vec2(x,y)+.018*wash+.004*grain;
  float pulse=cos(121.*sail.y+1.48*sin(76.*sail.x))+.796*sin(111.*sail.x+65.*sail.y);
  pulse+=.47*sin(48.*sail.x-51.*sail.y)+.199*grain.y;
  float blur=clamp(.51*fwidth(pulse),.053,.326);
  vec3 pattern=mix(rust,lagoon,smoothstep(.092-blur,.092+blur,pulse));
  pattern=mix(ink,pattern,.316+.684*smoothstep(.027-blur,.242+blur,abs(pulse-.092)));
  skin=mix(skin,pattern,smoothstep(.237,.716,v));
  skin=mix(skin,cobalt,.843*edge*smoothstep(.843,.902,v));
  skin=mix(skin,turquoise,edge*smoothstep(.911,.978,v));
  if(part==1.){
   float mast=1.-smoothstep(.009,.054,u);
   skin=mix(skin,mix(cobalt,lagoon,.37+.294*v),.864*mast);
  }
 }
 skin*=1.-.102*reach+.176*reach*ray;
 skin+=vec3(.151,.162,.168)*reach*ray*detail*(.74+.26*ends);
 relief=.316*ray*reach*detail;
`

export function mandarinSkin(){
 return `
 float part=floor(U.x+.001),u=1.25*(U.x-part),v=U.y;
 float x=L.x,y=L.y;
 float pixel=max(fwidth(x),max(fwidth(y),fwidth(L.z)));
 float detail=1.-smoothstep(.0019,.011,pixel);
 vec2 sheet=L.xy+vec2(.067*L.z,.166*abs(L.z));
 sheet+=smoothstep(.249,.385,x)*vec2(.336*abs(L.z),.491*abs(L.z));
 vec2 wash=ns(26.43*sheet).xy-.5;
 vec2 grain=ns(122.17*sheet).xy-.5;
 vec3 dust=ns(489.31*sheet).rgb-.5;
 vec3 ink=vec3(.029,.027,.053);
 vec3 wine=mix(vec3(.243,.042,.091),vec3(.604,.106,.091),.534+.62*wash.x);
 vec3 rust=mix(vec3(.412,.138,.071),vec3(.943,.491,.138),sat(.443+.826*wash.y+.263*grain.x+1.18*y));
 vec3 cobalt=vec3(.034,.191,.367);
 vec3 turquoise=mix(vec3(.043,.394,.681),vec3(.135,.816,.796),sat(.51+.814*wash.x+.31*grain.y));
 vec3 lagoon=mix(cobalt,turquoise,sat(.679+.414*wash.x+.241*sin(27.*x+46.*y)));
 lagoon+=vec3(.008,.062,-.019)*smoothstep(-.24,.42,wash.y);
 float glass=0.,relief=0.;
 vec3 skin=ink;
 if(part==0.||part==7.||part==8.||part==1.||part==2.||part==6.){
  ${coat}
  relief=detail*(.24*grain.x+.123*dust.y);
 }
 if(part==7.){
  ${cornea()}
 }else if(part==8.){
  vec3 throat=mix(vec3(.014,.009,.026),vec3(.131,.052,.093),smoothstep(.062,.397,v));
  vec3 roll=mix(cobalt,turquoise,.146+.263*smoothstep(.421,.617,v));
  roll=mix(roll,skin,smoothstep(.514,.834,v));
  skin=mix(throat,roll,smoothstep(.281+.107*B.x,.47+.03*B.x,v));
 }else if(part>0.){
  ${membranes}
 }
 if(part==0.||part==8.){
  float curve=y+.032+.014*smoothstep(.432,.493,.924-x)+.00064*grain.x;
  float cheek=smoothstep(.424,.461,x)*smoothstep(.006,.024,abs(L.z));
  skin=mix(skin,ink,.693*cheek*(1.-smoothstep(.00038,.00271,abs(curve))));
  skin+=vec3(.084,.089,.074)*cheek*(1.-smoothstep(.00071,.00351,abs(curve-.00352)));
 }
 skin+=detail*dust*vec3(.115,.109,.107)*(1.-glass);
 // A wet, granular sheen with no scale pattern.
 vec3 dx=dFdx(P),dy=dFdy(P);
 vec3 rx=cross(dy,norm),ry=cross(norm,dx);
 float det=dot(dx,rx);
 vec3 slope=dFdx(relief)*rx+dFdy(relief)*ry;
 norm=normalize(norm-sign(det)*slope*min(3200.,.000057/max(.000000001,abs(det))));
 vec3 wet=reflect(rd,norm);
 float shine=pow(sat(dot(wet,normalize(vec3(-.34,.94,.23)))),27.);
 float rim=pow(sat(1.+dot(rd,norm)),3.9);
 float gleam=smoothstep(.286,.89,wet.y);
 float beam=caustic(P,2.61);
 float cover=.512+.236*top+.327*facing+.252*beam;
 if(part>=1.&&part<=6.)cover=mix(.661+.192*beam+.117*top,cover,.532);
 col=skin*cover;
 col+=vec3(.571,.808,.992)*((.187+.407*glass)*shine+.108*rim+.078*gleam+.037*detail*grain.x);
 float seam=0.;
 if(part==0.)seam=(1.-smoothstep(.009,.041,abs(L.z)))*(1.-smoothstep(.218,.285,x));
 if(part==1.||part==2.||part==6.)seam=1.-smoothstep(.189,.579,v);
 vec3 scatter=skin*(.43+.319*smoothstep(-.083,.117,y)+.154*beam)+vec3(.021,.037,.049);
 col=mix(col,scatter,seam);
 col=mist(mix(col,bounceLight(col,norm,rd),.334),rd,max(0.,d-1.391));
 `
}
