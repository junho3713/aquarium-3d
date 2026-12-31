import {BufferAttribute,BufferGeometry,Vector4} from 'three'
import {gridNormals} from './mesh-build.js'
import {setShadowIndex} from './mesh-lod.js'

const {PI,sin,cos,min,max,exp,abs,sign,hypot}=Math
const tau=2*PI
const bell=x=>exp(-x*x)
function ease(a,b,x){
 const u=max(0,min(1,(x-a)/(b-a)))
 return u*u*(3-2*u)
}

// Nose to tail. Rings start at the inner lip and turn back over the
// jaw. More samples through the throat resolve all five branchial folds.
// x, centre height, half depth, half breadth, lip relief.
const body=[
 [.498,-.005,.0106,.077,0],[.5013,-.005,.0132,.0804,.0014],
 [.5008,-.005,.0173,.0848,.0012],[.497,-.0048,.0198,.0877,-.00037],
 [.489,-.0041,.0235,.0919,.0013],[.477,-.002,.0291,.0956,.00015],
 [.459,0,.0354,.0984,0],[.441,.0015,.039,.0995,0],
 [.423,.002,.044,.100,0],[.402,.003,.051,.099,0],
 [.386,.004,.055,.098,0],[.367,.004,.059,.097,0],
 [.348,.005,.064,.096,0],[.329,.005,.068,.096,0],
 [.31,.006,.072,.095,0],[.292,.006,.075,.094,0],
 [.254,.007,.081,.091,0],[.163,.009,.086,.084,0],
 [.055,.006,.080,.073,0],[-.082,.002,.063,.052,0],
 [-.182,-.004,.046,.038,0],[-.278,-.006,.027,.021,0],
 [-.345,-.004,.016,.012,0],[-.381,.001,.018,.011,0],
 [-.432,.015,0,0,0]
]
function contour(row,c,s){
 const [x,y,h,w,lip]=row
 const face=ease(.414,.5,x),squash=ease(.22,.469,x)
 const z=w*sign(s)*abs(s)**(1-.185*squash)
 const corner=face*(z/.089)**2
 const lower=ease(.03,.78,-c)
 const forward=x-.0198*corner+face*(.00173*c+.0028*lower)
 const height=y+(h+lip*lower)*sign(c)*abs(c)**(1-.345*squash)
 return [forward,height-.0037*corner+.00088*face*cos(z*67.)*lower,z]
}

// The bony keels run in the skin itself and converge on the peduncle.
function trunk(row,c,s,flaps){
 const [x,y,z]=contour(row,c,s)
 const crest=ease(-.359,-.168,x)*(1-ease(.211,.306,x))
 const keel=ease(-.395,-.356,x)*(1-ease(-.291,-.174,x))
 const level=c-.025*sin(8*x+.19)
 const a=bell((level-.726)/.057),b=bell((level-.434)/.054),d=bell((level-.083)/.059)
 const fold=.069*a+.079*b+.087*d
 let depth=abs(z)*(crest*fold+.362*keel*bell((c-.034)/.19))
 let gill=0,lift=0,spread=0
 if(x>.275&&x<.402){
  for(let j=0;j<5;j++){
   const t=c+.066
   const offset=x-(.383-.019*j+(.0102-.00075*j)*t*t-.0048*t)
   const gate=1-ease(.54,.826-j*.021,abs(t))
   const cut=gate*bell(offset/.00242)
   depth+=.00304*gate*bell((offset-.00368)/.0042)-.00375*cut
   // The lip of the slit lifts and the two banks move apart on release.
   lift+=.00268*gate*bell((offset-.00382)/.00476)-.00057*cut
   const h=offset/.0048
   spread+=.00283*gate*h*bell(h)
   gill+=cut
  }
 }
 // Brow and temple. Sink the globe into the cheek, retaining a shelf
 // above it and a soft socket under it.
 if(x>.416&&abs(z)>.069){
  const dx=(x-.449)/.0104,dy=(y-.003-.09*(x-.449))/.0063
  depth+=bell(dx)*(.00185*bell((dy-1.13)/.62)-.0022*bell(dy))
  depth-=.00094*bell((x-.428-.19*y)/.0039)*bell((y-.009)/.0057)
 }
 if(x>.127&&x<.323){
  const root=bell((x-.230)/.061)*bell((y+.037-.15*(x-.230))/.014)
  depth+=.00365*root
 }
 flaps.push(sign(z)*lift,spread)
 return [x,y,z+sign(z)*depth,c,gill]
}

// One bind shape and one open shape, with no runtime geometry updates.
// The two lip edges share a contour. The upper lip rises slightly as the
// lower jaw swings down and back, keeping the eyes and saddle stationary.
function feedingShape(geometry,flaps,m){
 const {position,tint,uv}=geometry.attributes
 const delta=new Int16Array(position.count*4),opened=position.array.slice()
 for(let i=0;i<position.count;i++){
  const part=tint.getX(i),inside=part===6
  if(!inside&&part!==0)break
  if(position.getX(i)<=.28)continue
  const c=inside?tint.getZ(i):tint.getY(i),u=uv.getX(i)
  let dx=.0053*c-.0065,dy=.031*c-.015,dz=0,spread=0
  if(inside){
   // The roof and floor spread into a broad cavity. The five paired
   // pads on each side curl towards the midline at the back.
   const lip=(i-flaps.length/2)%m
   const radius=1-u**3.3,roll=sin(9*PI*u)*exp(-12*u)
   const pad=(u-.244)*7.43+.24*c*c
   const ridge=.0027*(.5+.5*cos(tau*pad))*ease(.216,.397,u)*(1-ease(.816,.944,u))
   const h=(position.getY(lip)+dy+.01956)*(1-.13*roll+.058*sin(PI*u))
   dy=.001*u+radius*(-.01956+.008*u+h-ridge*c)-position.getY(i)
   dx*=1-u
   dz=-ridge*position.getZ(i)*15
  }else{
   const row=u*(body.length-1)
   const corner=c<0?ease(.10,.72,-c):ease(.48,.98,c)
   const amount=(1-ease(1.98,11.82,row))*(1-(1-corner)*ease(.12,3.63,row))
   dx*=amount
   dy*=amount
   dz=flaps[i*2];spread=flaps[i*2+1]
  }
  // 16-bit signed normalised displacements. Pack independent gill
  // spread in w, leaving xy for the jaw and z for relief.
  const j=4*i
  delta[j]=Math.round(dx*32767/.06)
  delta[j+1]=Math.round(dy*32767/.06)
  delta[j+2]=Math.round(dz*32767/.06)
  delta[j+3]=Math.round(spread*32767/.06)
  opened[i*3]+=dx+spread
  opened[i*3+1]+=dy
  opened[i*3+2]+=dz
 }
 const pose=new BufferGeometry().setIndex(geometry.index)
 pose.setAttribute('position',new BufferAttribute(opened,3))
 gridNormals(pose)
 const src=pose.attributes.normal.array,normals=new Int8Array(src.length)
 for(let i=0;i<src.length;i++)normals[i]=Math.round(src[i]*127)
 geometry.setAttribute('intake',new BufferAttribute(delta,4,true))
 geometry.setAttribute('intakeNormal',new BufferAttribute(normals,3,true))
}

// Profile perpendicular to each fin span. Rounded leading edge, muscle at
// the root and a narrow, swept free tip. The paired fins use the rig's
// existing y=-.031, |z|=.062 shoulder and original .222 half span.
const dorsal=[
 [.177,-.004,.056,.021],[.157,.005,.079,.018],[.122,.010,.095,.0142],
 [.089,.008,.123,.0108],[.044,-.008,.162,.0078],[.007,-.022,.182,.0045],
 [-.019,-.036,.187,.0026],[-.029,-.042,.1887,.0014],[-.036,-.036,.18942,0]
]
const second=[
 [-.158,-.258,.018,.010],[-.194,-.236,.042,.0073],[-.229,-.242,.064,.0045],
 [-.247,-.266,.0684,.0022],[-.260,-.260,.070,0]
]
const anal=[
 [-.167,-.245,-.022,.009],[-.205,-.231,-.052,.0056],[-.238,-.251,-.0638,.0033],
 [-.253,-.265,-.0703,.0018],[-.261,-.261,-.072,0]
]
const wing=[
 [.294,.132,.051,.014,-.027],[.304,.126,.069,.020,-.033],
 [.287,.123,.086,.0193,-.041],[.266,.126,.102,.0166,-.048],
 [.229,.127,.128,.0138,-.060],[.180,.108,.161,.0114,-.073],
 [.127,.071,.195,.0084,-.082],[.082,.045,.211,.0054,-.085],
 [.047,.019,.216,.0031,-.083],[.032,.012,.219,.0018,-.081],
 [.021,.021,.222,0,-.080]
]
const pelvic=[
 [-.060,-.126,.015,.007,-.037],[-.082,-.139,.041,.008,-.052],
 [-.108,-.145,.058,.006,-.066],[-.139,-.165,.068,.0035,-.075],
 [-.158,-.176,.0746,.0019,-.079],[-.169,-.169,.076,0,-.079]
]
const tailRoot=[-.343,-.433,0,.0118]
const upperTail=[
 tailRoot,[-.358,-.441,.017,.0117],[-.379,-.442,.043,.0104],
 [-.404,-.452,.079,.0089],[-.435,-.474,.117,.0069],[-.470,-.503,.143,.0044],
 [-.493,-.512,.154,.0029],[-.502,-.516,.157,.0017],[-.511,-.511,.159,0]
]
const lowerTail=[
 tailRoot,[-.369,-.434,-.027,.0098],[-.406,-.446,-.065,.0078],
 [-.440,-.465,-.091,.005],[-.461,-.483,-.1005,.0028],[-.475,-.475,-.104,0]
]

// The trunk and throat each run from a shared lip contour to a single
// tip. Keep every lip edge for the moving jaw, then use alternate rows
// and meridians for the light pass. Wrap around the last meridian.
function shadowShell(index,first,n,m){
 for(let i=0;i<n;i+=2){
  const prev=first+i*m,row=first+min(n,i+2)*m,tip=i+2>=n
  for(let j=0;j<m;j+=2){
   const q=(j+2)%m,c=tip?row:row+j
   if(!i)index.push(prev+j,prev+j+1,c,prev+j+1,prev+q,c)
   else index.push(prev+j,prev+q,c)
   if(!tip)index.push(prev+q,row+q,c)
  }
 }
}

export function buildWhaleShark({line,common,lateral,material}){
 const xyz=[],tint=[],uv=[],index=[],shadow=[]
 // One indexed sheet per anatomical surface. Share the longitude seam
 // and fan into one vertex at each tip so the normals stay continuous.
 function loft(tag,n,m,point,capStart=false,capEnd=true){
  if(tag===0||tag===6)shadowShell(shadow,xyz.length/3,n,m)
  let last
  for(let i=0;i<=n;i++){
   const u=i/n,count=(i===n&&capEnd||i===0&&capStart)?1:m
   const row=xyz.length/3
   for(let j=0;j<count;j++){
    const a=j*tau/m,c=cos(a),s=sin(a)
    const [x,y,z,b,d,v=c]=point(u,c,s,i,j)
    xyz.push(x,y,z);tint.push(tag,b,d);uv.push(u,v)
   }
   if(i)for(let j=0;j<m;j++){
    const q=(j+1)%m
    if(row-last>1)index.push(last+j,last+q,count===1?row:row+j)
    if(count>1)index.push(row-last===1?last:last+q,row+q,row+j)
   }
   last=row
  }
 }
 const n=(body.length-1)*7,m=104,flaps=[]
 const stations=Array.from({length:n+1},(_,i)=>line(body,i/n))
 loft(0,n,m,(_u,c,s,i)=>trunk(stations[i],c,s,flaps))
 // Signed length of each meridian. This keeps the markings the same
 // physical size around the shoulders and across the flattened crown.
 // The only coordinate cut is down the unmarked centre of the belly.
 for(let i=0;i<n;i++){
  const root=i*m
  uv[root*2+1]=0
  for(const side of [-1,1]){
   let prev=3*root,arc=0
   for(let j=1;j<=m/2;j++){
    const v=root+(side===1?j:m-j),p=3*v
    arc+=hypot(xyz[p]-xyz[prev],xyz[p+1]-xyz[prev+1],xyz[p+2]-xyz[prev+2])
    uv[2*v+1]=side*arc
    prev=p
   }
  }
 }
 // The mouth uses exactly the first contour of the surface. Two rolled
 // folds lead into the pleated interior and then the dark pharynx.
 loft(6,25,m,(u,c,s,_i,j)=>{
  const x=xyz[j*3],y=xyz[j*3+1],z=xyz[j*3+2]
  const r=1-u**3.3
  const lip=sin(9*PI*u)*exp(-12*u)
  const pleat=.00121*ease(.11,.36,u)*(1-ease(.65,.91,u))*cos(53*s)
  return [x*(1-u)+.372*u,.001*u+r*(y*(1-.172*lip+.63*sin(PI*u))+pleat),r*z*(1-.043*lip-.118*u),u,c]
 })
 const detailStart=index.length

 // Interpolate the outermost skin at the eye and nasal flaps, from
 // the actual head vertices. Each rim turns back into that skin.
 function breadth(x,y){
  function point(i){
   let a=i*m,b=a+m/2
   while(b-a>1){
    const j=(a+b)>>1
    if(xyz[3*j+1]>y)a=j
    else b=j
   }
   const k=3*a,h=(y-xyz[k+1])/(xyz[k+4]-xyz[k+1])
   return [xyz[k]+h*(xyz[k+3]-xyz[k]),xyz[k+2]+h*(xyz[k+5]-xyz[k+2])]
  }
  let lo=9,hi=66
  while(hi-lo>1){
   const i=(hi+lo)>>1
   if(point(i)[0]>x)lo=i
   else hi=i
  }
  const [ax,az]=point(lo),[bx,bz]=point(hi)
  return az+(bz-az)*(ax-x)/(ax-bx)
 }
 for(const side of [-1,1]){
  loft(7,20,32,(u,c,s)=>{
   const r=3.1*u,dx=.00446*r*c
   const x=.449+dx,y=.003+.00349*r*s*(1-.18*c*c)+.095*dx
   const lens=.00273*max(0,1-r*r)+.00109*bell(r/1.35)
   const edge=.0013*bell((r-1.19)/.21)+.00061*bell((r-1.91+.106*s)/.25)
   const z=breadth(x,y)+lens+edge*(1+.25*s)-.0015*ease(2.42,3.1,r)
   return [x,y,z*side,r*c,r*s]
  },true,false)
  loft(8,12,22,(u,c,s)=>{
   const r=u*1.94,dx=.00491*c*r
   const x=.472+dx,y=.0016+.00294*r*s+.25*dx-.00024*c*c*r
   const h=.00039+.00104*bell((r-.935)/.29)+.00128*bell((r-.63)/.24)*max(0,-s)
   return [x,y,side*(breadth(x,y)+h-.0021*ease(1.2,1.94,r)),r*c,r*s]
  },true,false)
 }
 function fin(rows,n,m,id,side=0){
  const rings=Array.from({length:n+1},(_,i)=>line(rows,i/n))
  loft(1,n,m,(u,c,s,i)=>{
   const [front,back,reach,r,heel=0]=rings[i]
   const x=back+(front-back)*(.5+.5*c)
   const camber=r*s*(.91+.416*c)
   if(!side)return [x,reach,camber,s,id]
   const twist=(.027-.054*u)*c*(front-back)
   const arch=(id===4?.0029:.0018)*(1-c*c)*sin(u*PI)
   return [x,heel+camber+twist+arch,side*reach,s,id]
  })
 }
 fin(dorsal,32,20,1)
 fin(second,20,16,2)
 fin(anal,20,16,3)
 for(const side of [-1,1]){
  fin(wing,40,22,4,side)
  fin(pelvic,20,16,5,side)
 }
 // A single uninterrupted foil across the caudal notch, both tips capped.
 const tail=Array.from({length:57},(_,i)=>i<24?line(lowerTail,1-i/24):line(upperTail,(i-24)/32))
 loft(1,56,18,(_u,c,s,i)=>{
  const [front,back,y,r]=tail[i]
  return [back+(front-back)*(.5+.5*c),y,r*s*(.91+.416*c),s,6]
 },true)
 const geometry=new BufferGeometry()
 geometry.setIndex(index)
 // Append the original eye, nose, flipper and caudal surfaces verbatim.
 const full=geometry.index.array,faces=new full.constructor(shadow.length+full.length-detailStart)
 faces.set(shadow)
 faces.set(full.subarray(detailStart),shadow.length)
 setShadowIndex(geometry,new BufferAttribute(faces,1))
 geometry.setAttribute('position',new BufferAttribute(new Float32Array(xyz),3))
 geometry.setAttribute('tint',new BufferAttribute(new Float32Array(tint),3))
 geometry.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2))
 gridNormals(geometry)
 feedingShape(geometry,flaps,m)
 geometry.userData.species='whaleshark'
 const companions={value:Array.from({length:3},()=>new Vector4())}
 const feast={value:new Vector4(0,0,0,0)}
 return [geometry,material(common+spotted,feed+lateral,{},{companions,feast},hide,rig)]
}

const rig=`
 uniform vec4 feast;
 attribute vec4 intake;
 attribute vec3 intakeNormal;
`

const feed=`
 if(L.x>.28&&(B.x<.5||B.x==6.)&&feast.x+feast.y+feast.z>0.){
  vec4 move=.06*intake;
  float bend=feast.x;
  if(B.x==6.){
   p+=move.xyz*feast.x;
   p.y+=feast.y*B.y*(1.-B.y)*(.0042*B.z-.002);
  }else{
   float vent=feast.z*(.951+.049*sin(feast.w*5.1+51.*L.x));
   p.xy+=move.xy*feast.x;
   p.xz+=move.wz*vent;
   float throat=smoothstep(.349,.398,L.x)*(1.-smoothstep(.418,.481,L.x));
   p.y-=.0034*feast.y*throat*smoothstep(.27,.94,-B.y);
   bend=mix(feast.x,vent,1.-smoothstep(.383,.412,L.x));
  }
  norm=normalize(mix(norm,intakeNormal,bend));
 }
`

// Work in the animal's rest frame. A cell's random offset, size, aspect
// and pigmentation are fixed to the animal, including during turns.
// Fade to the average coverage when a whole cell is subpixel.
const hide=`
 uniform vec4 companions[3];
 uniform vec4 feast;
 float rhBell(float q){return exp(-q*q);}
 float freckles(vec2 p,float grain,float scale){
  vec4 pick=ns(floor(p)+vec2(31.,73.));
  vec2 dp=fract(p)-.5-.415*(pick.xy-.5);
  dp.y+=.218*(pick.a-.5)*dp.x;
  dp*=vec2(.872+.172*pick.x,1.003+.189*pick.y);
  float radius=(.142+.122*pick.z+.083*(grain-.49))*scale;
  float span=max(fwidth(p.x),fwidth(p.y));
  float aa=.045+.37*min(.45,span);
  float mark=1.-smoothstep(radius-aa,radius+aa,length(dp));
  float average=3.067*radius*radius;
  return mix(mark,average,smoothstep(.23,.91,span))*(.764+.236*pick.a);
 }
`

const spotted=`
 float x=L.x,y=L.y,z=abs(L.z);
 float fleck=grain-.49;
 vec2 pores=L.xy+vec2(.297,-.742)*L.z;
 vec4 skin=ns(pores*96.+vec2(-1.08,2.37)*blotch);
 float grit=(n(pores*907.)+n((L.yz+x*.264)*1160.)-1.);
 float footprint=max(length(dFdx(L)),length(dFdy(L)));
 float nearField=1.-smoothstep(.00039,.00161,footprint);
 float spots=0.,bars=0.,pale=0.,shade=1.,gloss=.107;
 float height=(.00174*fleck+.00085*(skin.x-.5)+.00037*nearField*grit);
 vec3 slate=vec3(.135,.203,.239)+vec3(.153,.131,.126)*blotch+.064*fleck;
 vec3 ivory=vec3(.902,.884,.781)+.087*blotch+.051*fleck;
 vec3 pearl=vec3(.808,.804,.741)+vec3(.204,.192,.138)*blotch+.056*fleck;
 if(B.x<.5){
  float arc=U.y,c=B.y;
  float stem=1.-smoothstep(-.321,-.136,x);
  float head=smoothstep(.302,.442,x);
  // About four irregular columns of spots between curved crossbars.
  // Signed arc runs over the back and onto the other side with no mirror.
  float warp=.089*sin(24.*arc-9.*x)+.042*sin(51.*arc+12.*x);
  float belt=(.532-x)*14.07+.174*sin(21.*x)+warp+.081*blotch+.47*stem;
  float across=arc*(58.3+10.*stem+7.*head)+.31*sin(39.*x+19.*arc)+.238*blotch;
  float radius=.976-.173*head-.085*stem;
  vec2 cells=vec2(4.*belt+.089*sin(across*2.65)+.062*fleck,across+.095*fleck);
  spots=freckles(cells,grain,radius);
  float crossbar=abs(fract(belt+.5)-.5);
  float aa=min(.114,fwidth(belt)*.45);
  float width=.018+.009*skin.z+.012*blotch;
  bars=1.-smoothstep(width*.42-aa,width*1.6+aa,crossbar);
  bars*=.436*(1.-.904*head)*(.365+.635*smoothstep(.084,.624,skin.b+.39*blotch));
  // Three paler ridges and a faint longitudinal pattern below them.
  float level=c-.025*sin(8.*x+.19);
  float ridge=rhBell((level-.726)*31.)+rhBell((level-.434)*32.)+rhBell((level-.083)*30.);
  float rise=smoothstep(-.36,-.15,x)*(1.-smoothstep(.215,.301,x));
  bars=max(bars,.228*ridge*rise*(.72+.46*skin.y));
  bars+=.139*rhBell((level+.171+.029*blotch)*44.)*rise;
  float border=c+.429-.126*head+.054*sin(32.*x+14.*arc)+.117*blotch+.074*fleck;
  pale=1.-smoothstep(-.084,.093,border);
  float reach=smoothstep(-.167,-.032,border);
  // Fade the last row into the paler boundary zone.
  float ink=smoothstep(.063,.216,U.x)*reach;
  vec3 deep=mix(slate,slate*vec3(.65,.756,.834),smoothstep(.11,.82,c));
  deep+=vec3(.052,.043,.026)*skin.b;
  col=mix(deep,pearl,pale);
  col=mix(col,ivory,max((.821+.179*skin.r)*spots,bars)*ink);
  float veil=rhBell((border+.176)*6.42);
  col-=veil*(.061+.092*smoothstep(.53,.84,skin.y));
  // Curved mottling along the throat and a subdued pale median line.
  float cheek=smoothstep(.217,.411,x);
  float sweep=x+.93*z*z+.005*blotch;
  float fold=rhBell((sweep-.474)/.0032)+.65*rhBell((sweep-.464)/.0034);
  float pit=smoothstep(.66,.89,n(pores*493.+7.*blotch))*nearField;
  float throat=pale*cheek;
  col*=1.-throat*(.033+.16*fold+.143*pit+.063*smoothstep(.62,.886,skin.a));
  col+=pale*(.068*rhBell(z/.026)-.063*rhBell((z-.052-.003*blotch)/.018));
  float band=1.-smoothstep(.075,.22,U.x);
  vec3 labial=mix(pearl*.79,vec3(.109,.142,.148),smoothstep(-.29,.14,c));
  col=mix(col,labial,.914*band);
  float welt=rhBell((U.x-.087)/.029);
  col+=band*welt*vec3(.128,.099,.081);
  shade*=1.-.45*exp(-37.*U.x)-.162*rhBell((U.x-.142)/.017);
  // Pale labial folds roll out from under the raised lip.
  float exposed=feast.x*rhBell((U.x-.024)*37.);
  col+=vec3(.164,.136,.104)*exposed;
  gloss+=.036*exposed;
  float aperture=B.z;
  aperture+=feast.z*.84*aperture*(1.-aperture);
  col=mix(col,vec3(.075,.061,.057),.819*aperture);
  shade*=1.-feast.z*.32*aperture;
  height-=.0031*aperture+.0022*throat*fold;
  vec2 socket=(L.xy-vec2(.449,.003))*vec2(57.,96.);
  float eye=exp(-dot(socket,socket))*smoothstep(.077,.094,z);
  vec2 temple=(L.xy-vec2(.428,.009))*vec2(319.,464.);
  float pitBehind=exp(-dot(temple,temple))*smoothstep(.073,.091,z);
  col=mix(col,vec3(.086,.115,.134),.85*eye+.68*pitBehind);
  // Incoming light is blocked at the sockets and at the broad fins.
  vec2 muscle=(L.xy-vec2(.223,-.043))*vec2(14.,41.);
  muscle.y-=.46*muscle.x;
  float root=exp(-dot(muscle,muscle))*smoothstep(.05,.082,z);
  shade*=1.-.39*root-.158*rhBell((x-.066)*14.)*rhBell(z*49.)*smoothstep(.71,.96,c);
  if(c<-.57&&x>-.06&&x<.39)for(int i=0;i<3;i++){
   vec4 rider=companions[i];
   vec2 offset=(L.xz-rider.xy)*vec2(2.58,8.2)/max(.031,rider.z);
   shade*=1.-rider.w*.46*exp(-dot(offset,offset));
  }
 }else if(B.x<1.5){
  float kind=floor(B.z+.5),span=kind==6.?abs(y)/(y>0.?.159:.104):U.x,chord=U.y;
  bool paired=kind>3.5&&kind<5.5;
  // Use the vertical camber as a third coordinate around the thick
  // edge of each pectoral, where a planar projection smears the spots.
  float side=paired?L.z+sign(L.z)*(.012*B.y-.32*y):y;
  float scale=paired?65.:69.;
  vec2 q=vec2(x+.084*side,side+.18*x);
  float field=q.x*14.6+.11*sin(35.*q.y+12.*x)+.081*blotch;
  vec2 cells=q*scale+vec2(.176*sin(41.*side),.254*sin(33.*x))+.218*blotch+.061*fleck;
  spots=freckles(cells+kind*6.18,grain,.881);
  bars=.23*(1.-smoothstep(.008,.048,abs(fract(field+.5)-.5)));
  float leading=smoothstep(.736,1.,chord);
  float trailing=1.-smoothstep(-1.,-.702,chord);
  float distal=smoothstep(.576,.967,span+.054*blotch);
  float fringe=trailing*distal;
  float ruffle=sin(343.*x+61.*side+1.75*grain);
  col=mix(slate*.91,ivory,max(spots*.977,bars));
  if(paired){
   float under=smoothstep(-.097,.581,-B.y+.074*blotch);
   pale=under*(1.-.82*distal)*(.75+.226*smoothstep(-1.,-.73,chord));
   col=mix(col,pearl*(.842+.089*skin.z),pale);
   shade=.69+.31*smoothstep(.098,.39,span);
  }else{
   shade=.655+.345*smoothstep(.018,.326,span);
   if(kind==3.)col=mix(col,pearl*.827,.59*(1.-distal));
  }
  col*=1.-.212*trailing-.075*distal+.048*ruffle*trailing;
  col+=vec3(.083,.087,.082)*leading+.035*fringe;
  height+=.00135*ruffle*trailing*span;
  gloss=.076;
 }else if(B.x<6.5){
  float depth=B.y;
  vec3 gum=mix(vec3(.257,.161,.136),vec3(.032,.021,.026),smoothstep(.014,.481,depth));
  float pleat=.47+.53*cos(1437.*L.z+3.*blotch);
  gum*=.744+.201*grain+.175*pleat+.092*sin(119.*depth);
  col=mix(gum,mix(pearl*.621,vec3(.093,.117,.13),smoothstep(-.27,.19,B.z)),exp(-31.*depth));
  gloss=.009+.22*exp(-21.*depth);
  if(feast.x>0.){
   // The filtering surface is a set of spongy pads on each side of the
   // pharynx. Dark seams separate five above and five below the raphe.
   float c=B.z,level=abs(c),opened=smoothstep(.01,.71,feast.x);
   float arch=(depth-.215)*7.35+.34*c*c+.077*blotch;
   arch+=.116*sin(4.6*c+1.17*arch)+.068*sin(7.3*c+2.*arch)+.057*sin(141.*L.z+29.*c);
   float pad=smoothstep(-.16,.31,arch)*(1.-smoothstep(4.65,5.,arch));
   float banks=smoothstep(.027,.21,level)*(1.-smoothstep(.65,.942,level));
   float join=abs(fract(arch+.5)-.5);
   float seam=rhBell(join*8.2);
   float ridge=.5+.5*cos(6.2831853*arch);
   // Mottled fine mesh fades to its average rather than sparkling when
   // viewed across the tunnel. Coordinates stay on the flexing surface.
   vec2 sieve=vec2(.124*depth+.008*c*c,c*(.044+.31*z));
   float screen=max(length(dFdx(sieve)),length(dFdy(sieve)));
   float fine=1.-smoothstep(.000136,.00048,screen);
   float spore=n(sieve*3180.+.45*skin.xy);
   float rough=fb(sieve*646.);
   float pore=(smoothstep(.37,.84,spore)-.36)*fine;
   float screenTone=.776+.30*rough+.12*pore+.056*fleck;
   vec3 tissue=mix(vec3(.594,.472,.392),vec3(.436,.339,.275),smoothstep(.22,.84,c));
   float folds=sin(251.*z+2.3*sin(c*6.1+depth*17.)+.81*blotch);
   tissue*=.919+.083*folds+.081*grain+.081*pleat*exp(-depth*7.);
   vec3 filterPad=vec3(.328,.231,.18)*screenTone*(.886+.17*ridge-.496*seam);
   filterPad+=vec3(.093,.078,.067)*rhBell((join-.135)*9.6);
   float raphe=rhBell(c*16.)*pad;
   vec3 throat=mix(tissue,filterPad,pad*(.108+.892*banks));
   throat+=vec3(.021,.014,.011)*raphe;
   // Light falls quickly into the throat, leaving a pale inner lip.
   float entrance=exp(-depth*7.9);
   float daylight=(.821+.172*entrance-.226*c)*(1.-.65*smoothstep(.11,.842,depth));
   throat*=daylight*(.91+.144*rough);
   throat=mix(throat,vec3(.036,.028,.025),smoothstep(.53,.978,depth+.033*blotch));
   throat+=vec3(.054,.049,.039)*entrance*pleat;
   col=mix(col,throat,opened*smoothstep(.002,.042,depth));
   height=mix(height,.00012*pore-.00066*seam*banks,opened*pad);
   height*=1.-.62*opened;
   gloss+=.026*opened*exp(-depth*4.2);
  }
 }else if(B.x<7.5){
  float radius=length(B.yz);
  float rim=rhBell((radius-1.18)*5.);
  float crease=rhBell((radius-1.54)*5.8);
  col=mix(vec3(.041,.051,.061),slate*.831,smoothstep(1.22,2.57,radius));
  col+=vec3(.171,.157,.119)*rim-.052*crease;
  height*=smoothstep(1.,2.3,radius);
  gloss=.166;
 }else{
  float radius=length(B.yz);
  float slit=abs(B.z+.11*sin(3.1*B.y));
  float pore=(1.-smoothstep(.084,.409,slit))*(1.-smoothstep(.53,.92,radius));
  col=mix(vec3(.153,.172,.167)+.071*fleck,vec3(.017,.024,.028),pore);
  col+=vec3(.108,.085,.073)*rhBell((radius-.93)*4.9);
  gloss=.12;
 }
 norm=microNormal(P,norm,height*(1.-smoothstep(.0018,.0057,footprint)));
 top=sat(norm.y);
 facing=sat(dot(norm,sun));
 float edge=pow(1.-sat(dot(-rd,norm)),3.);
 float glint=pow(sat(dot(reflect(rd,norm),sun)),27.);
 float pool=caustic(P,1.58);
 vec3 fill=vec3(.483,.563,.614)+vec3(.624,.647,.644)*(.74*facing+.34*top);
 fill+=(.112+.712*facing+.114*top)*pool;
 if(B.x>5.5&&B.x<6.5){
  // Light scattered off the pale floor of the mouth reaches both banks.
  // Deep inside, the projected sun pattern gives way to diffuse light.
  float indirect=smoothstep(.01,.68,feast.x)*smoothstep(.042,.38,B.y);
  fill=mix(fill,vec3(.818,.798,.786)+.143*facing,indirect);
 }
 col*=fill*shade*(.926+.139*grain+.039*grit*nearField);
 col+=vec3(.021,.045,.052)*pale*sat(-norm.y);
 col+=vec3(.526,.797,.856)*gloss*(.63*edge+.747*glint+.39*top*top);
 if(B.x>6.5&&B.x<7.5){
  // Smooth, small cornea with a clear curved water reflection.
  float r=length(B.yz);
  float iris=smoothstep(.42,.614,r)*(1.-smoothstep(.747,.924,r));
  vec3 pupil=vec3(.008,.014,.019)+vec3(.149,.104,.053)*iris*(.65+.64*grain);
  vec3 sky=reflect(rd,norm);
  float flash=pow(sat(dot(sky,sun)),72.);
  float window=.184*smoothstep(.13,.88,sky.y)+.231*rhBell((sky.y-.51)/.053);
  pupil+=vec3(.517,.755,.873)*(window+.82*flash+.05*edge);
  col=mix(pupil,col,smoothstep(.78,.952,r));
 }
 col=mist(bounceLight(col,norm,rd),rd,d)+rays(rd,d)*.63;
`
