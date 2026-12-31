import {section} from './anatomy.js'

const {cos,sin,exp,abs,PI}=Math
// Cottus pollux. Stations from the short upper lip through the cheek
// and the tapering nape. Depth on each side of the centreline is
// independent of the beam, leaving a broad, flattened ventral surface.
const sections=[
 [.5,-.005,-.009,.002],[.492,.008,-.037,.042],[.473,.021,-.059,.074],
 [.449,.033,-.074,.091],[.418,.054,-.082,.108],[.385,.063,-.089,.119],
 [.342,.073,-.092,.131],[.289,.077,-.093,.133],[.246,.081,-.094,.116],
 [.204,.086,-.094,.111],[.13,.093,-.093,.097],[.061,.09,-.087,.083],
 [-.042,.08,-.076,.065],[-.128,.066,-.063,.048],[-.211,.05,-.05,.034],
 [-.29,.039,-.041,.022],[-.342,.037,-.036,.013],[-.373,.009,-.01,.003]
]
const e=(x,width)=>exp(-((x/width)**2))
const stations=sections.length-1

export function sculpinForm({surface,grid,V,add,sweep},close=false){
 // Tilt the eye sockets upwards. The central groove between them
 // continues forwards, flattening into the bridge of the nose.
 function body(u,a){
  const [x,hi,lo,w]=section(sections,u),c=cos(a),s=sin(a)
  const socket=e(x-.403,.051)*e(abs(s)-.603,.295)*Math.max(0,c)
  const gill=e(x-.256,.014)*s*s
  const y=(hi+lo)*.5+(hi-lo)*.5*c*(1+.15*s*s)
  return V(x,y+.023*socket-.0035*gill,
   s*(w*(1+.102*c*c-.071*c)+.008*gill+.013*socket))
 }
 const n=close?68:34,m=close?36:14
 const trunk=surface(n,m,body,(x,y,z,i)=>[cos(2*PI*Math.floor(i/(n+1))/m),0,0])
 const caps=Array.from(trunk.index.array)
 for(let i=1;i<m-1;i++){
  const j=i*(n+1)
  caps.push(0,j,j+n+1,n,j+2*n+1,j+n)
 }
 trunk.setIndex(caps)

 for(const side of [-1,1]){
  const around=close?32:12,rings=close?12:5
  const eye=surface(rings,around,(v,a)=>{
   const r=1.22*(1-v*.998),x=r*cos(a),y=r*sin(a)
   const p=body((4.5-.794*x)/stations,side*(.797-.306*y))
   const iris=V(.402+.026*x,.057+.021*y-.003*x,side*(.086-.014*y-.006*x))
   const rise=.007*Math.sqrt(Math.max(0,1-r*r))+.0021*e(r-.89,.094)
   iris.addScaledVector(V(.24,.537,side*.804),rise)
   const t=Math.min(1,Math.max(0,(r-.817)/.403))
   return iris.lerp(p,t*t*(3-2*t))
  },(x,y,z,i)=>{
   const r=1.22*(1-.998*(i%(rings+1))/rings)
   const a=2*PI*Math.floor(i/(rings+1))/around
   return [r*cos(a),r*sin(a),side]
  },3)
  const iris=Array.from(eye.index.array)
  for(let i=1;i<around-1;i++)iris.push(rings,rings+i*(rings+1),rings+(i+1)*(rings+1))
  eye.setIndex(iris)
  // Trace individual folds on the existing skin so both lips wrap the
  // blunt nose and meet at a jaw angle below the back of the eye.
  function fold(start,end,angle,radius,color,offset=0){
   const curve=[],count=close?16:7
   for(let i=0;i<=count;i++){
    const t=i/count,a=angle(t)+offset
    const p=body((start+(end-start)*t)/stations,a*side)
    curve.push([p.x,p.y,p.z,radius*(.12+.88*sin(PI*t)**.6)])
   }
   sweep(curve,color,2,close?7:4,close?2:1)
  }
  const jaw=t=>1.46+.619*t+.024*sin(PI*t)
  fold(0,5.64,jaw,.00225,[.086,.052,.038])
  fold(0,5.48,jaw,.0044,[.603,.453,.253],-.077)
  fold(0,5.41,jaw,.0053,[.744,.644,.457],.079)
  fold(7.01,8.55,t=>.83+1.52*t,.0021,[.23,.13,.081])
  fold(6.84,8.38,t=>.83+1.52*t,.0023,[.633,.477,.279])
  // Low anterior nasal papilla, partly buried in the bridge.
  if(close){
   const p=body(2.43/stations,.727*side)
   sweep([[p.x,p.y-.005,p.z,.007],[p.x+.002,p.y+.001,p.z+.001*side,.005],
    [p.x+.005,p.y+.004,p.z+.001*side,.0027]],[.41,.292,.159],2,9,2)
  }
 }

 // Span coordinates follow the rays out to a lightly fluted membrane.
 // z of the tint encodes the fin family, allowing a shared draw.
 function fan(rays,type,rows,side=1){
  const count=close?rays*3:rays,steps=close?6:2
  const g=grid(count,steps,(u,v)=>{
   const [x,y,z,a,b,c]=section(rows,u)
   const notch=sin(PI*rays*u)**2
   const f=v*(1-.027*notch*v**5)
   const arch=sin(PI*u)*(.002*notch*v+(type===1?.022:.005)*sin(PI*v))
   return V(x+(a-x)*f,y+(b-y)*f,side*(z+(c-z)*f+arch))
  })
  add(g,(x,y,z,i)=>[i%(count+1)*rays/count,Math.floor(i/(count+1))/steps,type],1)
 }
 // Rounded paddle tail, then the two separate dorsal sails.
 fan(14,0,[
  [-.313,.026,0,-.444,.095,0],[-.334,.024,0,-.473,.089,0],
  [-.346,.017,0,-.495,.052,0],[-.347,0,0,-.5,.003,0],
  [-.346,-.017,0,-.496,-.049,0],[-.334,-.025,0,-.476,-.083,0],
  [-.314,-.028,0,-.448,-.092,0]
 ])
 fan(8,2,[
  [.218,.073,0,.19,.124,0],[.181,.075,0,.159,.149,0],
  [.144,.081,0,.122,.153,0],[.099,.083,0,.078,.148,0],
  [.06,.076,0,.038,.137,0],[.031,.076,0,.012,.089,0]
 ])
 fan(15,2,[
  [.021,.073,0,-.013,.143,0],[-.039,.066,0,-.075,.159,0],
  [-.089,.053,0,-.145,.145,0],[-.157,.05,0,-.213,.119,0],
  [-.218,.034,0,-.27,.089,0],[-.27,.025,0,-.307,.046,0]
 ])
 fan(11,3,[
  [-.072,-.059,0,-.111,-.092,0],[-.146,-.047,0,-.205,-.092,0],
  [-.221,-.036,0,-.276,-.073,0],[-.263,-.031,0,-.294,-.047,0]
 ])
 for(const s of [-1,1]){
  // Broad pectorals cup backwards, with the stout bottom rays resting
  // at the gravel rather than passing through it during a stroke.
  fan(13,1,[
   [.232,.013,.102,.037,.06,.18],[.228,.003,.099,-.005,.047,.212],
   [.228,-.014,.101,-.041,.007,.233],[.225,-.032,.101,-.042,-.04,.241],
   [.219,-.047,.089,-.015,-.075,.239],[.213,-.059,.079,.034,-.091,.22],
   [.213,-.068,.063,.094,-.096,.188],[.221,-.073,.058,.155,-.091,.148]
  ],s)
  fan(4,3,[
   [.224,-.069,.054,.133,-.096,.108],[.213,-.074,.049,.09,-.096,.089],
   [.209,-.08,.037,.117,-.094,.062]
  ],s)
 }
}
export const sculpinSkin=`
 // Irregular saddles stop at the pale underside. Two oblique projections
 // break up the markings where the top of the head turns into the cheek.
 vec2 gravel=L.xy+L.z*vec2(.274,.824)+individual*3.9;
 vec4 silt=ns(178.*gravel);
 float sand=.34*dust+.311*silt.g+.349*n(425.*L.xz+169.*L.y);
 vec2 dx=-dFdx(L.xy)*.96,dy=-dFdy(L.xy)*.96;
 if(part!=1.){
  float flanks=.53*mottling+.47*fb(L.xz*39.+L.y*vec2(13.,31.)-individual);
  float sepia=.567+.266*cos(individual*2.7);
  vec3 soot=mix(vec3(.234,.163,.116),vec3(.157,.118,.083),sepia);
  vec3 umber=mix(vec3(.555,.423,.22),vec3(.563,.349,.196),sepia);
  vec3 ochre=vec3(.811,.678,.426);
  float smudge=.356*flanks+.28*sand+.19*n(gravel*107.)+.174*n(137.*L.xz+62.*L.y);
  float shelf=L.x+.069*(mottling-.5)+.16*L.y+.019*sin(11.*L.x+individual);
  float saddle=max(max(1.-smoothstep(.018,.051,abs(shelf+.301)),
                      1.-smoothstep(.013,.057,abs(shelf+.181))),
                   max(1.-smoothstep(.026,.068,abs(shelf+.036)),
                       1.-smoothstep(.014,.071,abs(shelf-.113))));
  float saddleTone=saddle*smoothstep(-.072,.029,L.y+.156*(flanks-.5));
  float throat=part==0.?1.-smoothstep(-.946,-.187,B.x+.48*(flanks-.5)+.081*(dust-.5)):0.;
  vec3 hide=mix(soot,umber,smoothstep(.294,.489,smudge-.118*saddleTone));
  hide=mix(hide,ochre,smoothstep(.492,.648,smudge-.15*saddleTone));
  hide*=.859+.301*sat(silt.r)+.086*flanks;
  hide=mix(hide,vec3(.86,.739,.531),throat*.91);
  float fleck=smoothstep(.663,.818,.48*silt.a+.31*sand+.21*flanks);
  hide+=vec3(.382,.322,.262)*fleck+vec3(.182,.14,.096)*smoothstep(.661,.803,sand);
  hide*=1.-.51*smoothstep(.623,.773,.5*silt.b+.22*dust+.28*(1.-smudge));
  // Independent pigments on the cheek and the saddle. The area under
  // the moving fan is filled with skin from the middle of the flank.
  if(part==0.){
   vec2 offset=(vec2(.402,.057)-L.xy)*vec2(1210.,1117.);
   vec2 face=vec2(145.,995.)+offset*max(1.,35./max(.001,length(offset)));
   vec2 flank=vec2(625.-1108.*L.x+42.*sin(3.18*individual),1021.-57.*B.x);
   flank.x=clamp(flank.x,572.,988.);
   float jaw=smoothstep(.223,.272,L.x);
   vec2 patchUV=L.x>.247?face:flank;
   vec3 skin=textureGrad(brookStudy,patchUV/1254.,dx,dy).rgb;
   float zone=max(jaw,1.-smoothstep(.015,.073,L.x));
   zone*=smoothstep(.125,.268,skin.g)*(1.-smoothstep(.62,.92,abs(B.x)));
   zone*=smoothstep(-.353,-.283,L.x)*(1.-smoothstep(.455,.485,L.x));
   hide=mix(hide,skin*vec3(1.06,1.014,.889),zone*(.47+.23*jaw));
  }
  // Dark diagonal fold from the orbit under the cheek.
  float crease=L.x-.355-.72*L.y+.027*(mottling-.5);
  float cheek=(1.-smoothstep(.004,.031,abs(crease)))*smoothstep(.052,.11,abs(L.z));
  hide*=1.-.48*cheek;
  float orbit=length((abs(L)-vec3(.402,.057,.086))*vec3(1.,1.1,1.));
  hide*=1.-.28*(1.-smoothstep(.027,.043,orbit))*step(.0,L.y);
  col=part==2.?mix(B,hide,.22+.22*dust):hide;
  col*=.69+.31*smoothstep(-.102,-.03,L.y);
  wet=.41+.22*flanks;
 }else{
  float reach=B.y;
  float phase=B.x+.057*(dust-.5);
  float f=abs(fract(phase+.5)-.5);
  float aa=clamp(.55*fwidth(phase),.014,.41);
  float vein=(1.-smoothstep(.014,.165+aa,f))*(1.-aa*1.48);
  float rim=1.-smoothstep(.011,.054,min(reach,1.-reach));
  float club=1.-smoothstep(.019,.183,reach);
  float cells=.48*n(vec2(B.x*.691,B.y*9.)+individual*1.91)+.24*sand+.28*mottling;
  float dots=smoothstep(.472,.734,cells)*(.213+.567*vein);
  float branches=smoothstep(.39,.91,reach)*(1.-smoothstep(.015,.091+aa,abs(f-.231)));
  vein+=.41*branches*(1.-aa);
  vec3 membrane=mix(vec3(.382,.299,.18),vec3(.653,.53,.327),.24+.65*mottling);
  vec3 ray=mix(vec3(.953,.836,.677),vec3(.993,.598,.252),club);
  col=mix(membrane,ray,.91*vein+.22*rim+.042*B.z);
  col=mix(col,vec3(.171,.115,.066),.913*dots);
  col*=.872+.217*sand;
  alpha=clamp(.391+.121*sand+.46*vein+.21*dots+.265*club+.253*rim,.32,.98);
  if(B.z<1.5){
   // Anchor the texture along the bent rays, including their tips
   // when they rotate out towards the glass.
   float arc=2.39*(B.x/13.-.5)+.226;
   vec2 pectoral=vec2(321.,1068.)+vec2(222.*cos(arc),164.*sin(arc))*(.24+.76*reach);
   vec2 caudal=vec2(1048.+184.*reach,1032.-1121.*L.y);
   vec3 web=textureGrad(brookStudy,(B.z>.5?pectoral:caudal)/1254.,dx,dy).rgb;
   float weight=smoothstep(.159,.267,web.r);
   col=mix(col,web*vec3(1.04,1.016,.938),weight*.65);
   alpha+=weight*(.056+.098*vein);
  }
  wet=.247;
 }
 if(part==3.){
  vec2 disk=B.xy;
  float r=length(disk);
  float slit=length((disk-vec2(.041,-.12))*vec2(.876,1.126));
  float fiber=n(27.*normalize(disk+vec2(.00001)));
  vec3 iris=mix(vec3(.13,.095,.056),vec3(.761,.565,.272),.38*fiber+.34*sand+.28*mottling);
  col=mix(iris,col,smoothstep(.69,.965,r));
  col=mix(col,vec3(.024,.022,.018),1.-smoothstep(.519,.598,slit));
  vec3 lens=textureGrad(brookStudy,(vec2(145.,995.)-vec2(33.,31.)*disk)/1254.,dx,dy).rgb;
  col=mix(col,lens,.65*(1.-smoothstep(.67,1.06,r)));
  col+=vec3(.094,.101,.103)*smoothstep(.33,.891,shineDir.y)*(1.-smoothstep(.62,.953,r));
  col+=vec3(.617,.708,.721)*(1.-smoothstep(.01,.101,length(disk-vec2(.21,.33))));
  wet=.47+.317*(1.-smoothstep(.481,.874,r));
 }
`

export function sculpinMotion(live){
 return `
 float beat=${live?'brookStroke[int(individual)].x':'5.8*age'};
 float drive=${live?'brookStroke[int(individual)].y':'.24'};
 float tail=smoothstep(.01,.65,.11-p.x);
 float strokeSize=.0036+.038*drive;
 float phase=beat+7.05*p.x;
 float pump=sin(5.14*age+.27*sin(2.37*age));
 float cover=1.-smoothstep(.019,.068,abs(p.x-.242));
 p.z+=sign(p.z)*cover*(.0021+.002*pump);
 if(part==1.&&abs(B.z-1.)<.1){
  float flap=B.y*B.y;
  float roll=sin(4.08*age+2.2*B.y+sign(p.z)*.79);
  p.z+=sign(p.z)*flap*(.009*roll-.046*drive);
  p.y+=flap*((roll+.72)*.004+.014*drive);
  p.x-=flap*.022*drive;
 }
 p.z+=strokeSize*tail*tail*sin(phase);
 norm.x-=norm.z*7.05*strokeSize*tail*tail*cos(phase);
 `
}
