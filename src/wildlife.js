import {dolphinJointCount,dolphinFlex} from './dolphins.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const {sin,cos,PI,sqrt}=Math,tau=2*PI
// Each section is [x,centre height,vertical radius,lateral radius].
// Fins have closed, tapered airfoil sections, with independent trailing edges.
export function wildLife({grid,paint,material,ellip,tube,atlas,includeMosa}){
 const pieces=[]
 function surface(n,m,fn,tag=0){
  pieces.push(paint(grid(n,m,fn),[tag,0,0]))
 }
 function line(rows,u){
  const t=u*(rows.length-1),k=Math.min(Math.floor(t),rows.length-2),a=t-k
  const p=rows[Math.max(0,k-1)],q=rows[k],r=rows[k+1],s=rows[Math.min(rows.length-1,k+2)]
  return q.map((x,i)=>x+a*(.5*(r[i]-p[i])+a*(p[i]-2.5*x+2*r[i]-.5*s[i]+a*(1.5*(x-r[i])+.5*(s[i]-p[i])))))
 }
 function body(rows,flatten=0,shapePoint=null){
  surface(rows.length*6,52,(u,v)=>{
   const [x,y,h,w]=line(rows,u),a=v*tau
   const shape=b=>Math.sign(b)*Math.pow(Math.abs(b),1-flatten*(1-u)**3)
   const p=[x,y+h*shape(cos(a)),w*shape(sin(a))]
   return shapePoint?shapePoint(p,a,u):p
  })
 }
 function blade(rows,side=0,tag=1){
  surface(38,18,(u,v)=>{
   const [front,back,reach,r,heel=0]=line(rows,u),a=v*tau
   const x=(front+back+(front-back)*cos(a))/2
   const z=r*sin(a)*(1+.35*cos(a))
   return side?[x,heel+z,reach*side]:[x,reach,z]
  },tag)
 }
 function eyes(x,y,z,r,wide=1){
  for(const d of [-1,1]){
   // Recessed iris, dark cornea and a raised hood instead of painted dots.
   ellip(pieces,x,y,z*d,1.46*r*wide,1.14*r,.51*r,[2,0,0])
   ellip(pieces,x+.02*r,y,(z+.23*r)*d,r*wide,.92*r,.49*r,[3,0,0])
   ellip(pieces,x+.08*r,y,(z+.51*r)*d,.76*r*wide,.7*r,.28*r,[4,0,0])
   surface(28,9,(u,v)=>{
    const a=PI*(u*1.14-.07),w=r*(.045+.24*sin(PI*u))
    return [x+1.21*r*wide*cos(a),y+r*.86*sin(a)+w*sin(tau*v),d*(z+r*.32+w*cos(tau*v))]
   })
  }
 }
 // Open jaws share a hinge, with a recessed palate and tapered curved teeth.
 function jaw(rows,lower,teeth,lip,tag){
  const sign=lower?-1:1
  surface(55,26,(u,v)=>{
   const [x,y,h,w]=line(rows,u)
   return [x,y+sign*h*sin(v*PI),w*cos(v*PI)]
  },tag)
  surface(55,20,(u,v)=>{
   const [x,y,h,w]=line(rows,u)
   return [x,y+sign*h*.31*sin(v*PI),w*cos(v*PI)]
  },tag+1)
  for(const d of [-1,1]){
   for(let j=0;j<teeth;j++){
    const t=(j+(lower?.7:.28))/teeth
    const [x,y,h,w]=line(rows,.132+t*.704)
    const length=lip*(1-.52*t)*(.88+.17*cos(2.6*j))*(lower?.71:1)
    surface(8,8,(u,v)=>{
     const r=length*.265*(1-u)**.72
     return [x-length*.34*u*u+r*cos(tau*v),y+sign*(.0025-u*length),d*(w*.82+r*sin(tau*v)-.001*u)]
    },tag+2)
   }
  }
 }
 const finish=(name,skin,flex,extra={})=>{
  const geo=mergeGeometries(pieces)
  pieces.length=0
  geo.userData.species=name
  const lighting=name==='dolphin'?dolphinLight:name==='moray'?finishSkin+denShade:finishSkin
  const mat=material(common+skin+lighting,flex,extra,{dermis:{value:atlas}},'uniform sampler2D dermis;')
  return [geo,mat]
 }
 const whaleShark=()=>{
  body([[.5,-.003,0,0],[.497,-.003,.012,.062],[.49,-.002,.023,.081],[.472,0,.029,.095],[.426,.002,.044,.1],[.377,.004,.057,.098],[.331,.005,.068,.096],[.261,.007,.08,.092],[.163,.009,.086,.084],[.055,.006,.08,.073],[-.082,.002,.063,.052],[-.182,-.004,.046,.038],[-.278,-.006,.027,.021],[-.345,-.004,.016,.012],[-.381,.001,.018,.011],[-.432,.015,0,0]],.61,([x,y,z],a,u)=>{
   const rise=sin(PI*Math.max(0,Math.min(1,(u-.32)/.6)))
   const ridges=[.78,1.14,1.51].reduce((h,b)=>h+Math.exp(-(((Math.min(a,tau-a)-b)/.055)**2)),0)
   return [x-.019*(z/.088)**2*Math.max(0,1-u*5),y,z*(1+.062*rise*ridges)]
  })
  blade([[.168,.013,.06,.015],[.103,.019,.099,.013],[.04,-.012,.159,.008],[-.018,-.041,.188,.003],[-.044,-.044,.185,0]])
  blade([[-.16,-.258,.029,.009],[-.206,-.24,.049,.006],[-.253,-.262,.07,.002],[-.268,-.268,.067,0]])
  for(const d of [-1,1]){
   blade([[.305,.129,.054,.013,-.032],[.23,.134,.117,.013,-.053],[.143,.08,.183,.007,-.074],[.052,.031,.218,.003,-.082],[.012,.012,.222,0,-.08]],d)
   blade([[-.063,-.147,.024,.009,-.047],[-.112,-.162,.057,.005,-.069],[-.177,-.177,.076,0,-.079]],d)
   // Recessed vertical slits with folded rims behind the flattened head.
   for(let k=0;k<5;k++){
    surface(23,8,(u,v)=>{
     const x=.383-.019*k+.018*(u-.53)**2
     const a=.74+(1.82-.058*k)*u
     const z=(.098-.00067*k)*sin(a)
     return [x+(.0034+.0015*sin(u*PI))*cos(v*tau),.006+(.055+.0045*k)*cos(a),
      d*(z+.002*sin(v*tau)-.001)]
    },2)
   }
  }
  blade([[-.343,-.437,-.003,.012],[-.382,-.443,.047,.009],[-.423,-.471,.102,.007],[-.481,-.503,.15,.003],[-.516,-.516,.159,0]])
  blade([[-.343,-.435,.002,.011],[-.384,-.436,-.043,.009],[-.432,-.466,-.086,.005],[-.483,-.483,-.104,0]])
  eyes(.448,.009,.099,.0054)
  surface(64,18,(u,v)=>{
   const z=2*u-1,h=Math.sqrt(1-z*z)
   return [.496-.012*z*z+.007*h*cos(v*tau),-.005-.004*z*z+.012*h*sin(v*tau),z*.081]
  },2)
  for(const d of [-1,1])ellip(pieces,.479,.008,d*.087,.004,.002,.003,[2,0,0])
  return finish('whaleshark',spotted,lateral)
 }
 const dolphin=()=>{
  // Profile the beak, melon, rib cage, narrowing peduncle and fluke root.
  // The mouth crease runs on the same surface all the way around the beak.
  const rows=[
   [.5,-.032,0,0],[.498,-.032,.007,.009],[.493,-.031,.012,.016],
   [.481,-.031,.016,.022],[.459,-.03,.018,.026],[.443,-.029,.020,.03],
   [.431,-.028,.022,.033],[.424,-.026,.024,.036],[.42,-.023,.027,.038],
   [.417,-.018,.033,.041],[.41,-.009,.043,.046],[.398,.000,.053,.052],
   [.382,.006,.061,.059],[.361,.009,.067,.064],[.339,.009,.071,.069],
   [.313,.007,.075,.073],[.274,.004,.081,.079],[.219,.001,.087,.084],
   [.15,-.001,.091,.087],[.063,.001,.089,.084],[-.022,.003,.082,.075],
   [-.099,.003,.071,.063],[-.167,.001,.061,.05],[-.235,-.003,.05,.037],
   [-.302,-.007,.038,.024],[-.358,-.01,.026,.015],[-.39,-.011,.018,.014],
   [-.414,-.01,.009,.019],[-.426,-.01,0,0]]
  const bump=x=>Math.exp(-x*x)
  body(rows,.11,([x,y,z])=>{
   const lip=-.032+.014*bump((x-.354)/.048)-.0027*bump((x-.419)/.036)
   const fold=bump((y-lip)/.0026)*Math.min(1,Math.max(0,(x-.334)*62))
   const orbit=bump((x-.329)/.018)*bump((y+.007)/.012)
   const ridge=bump((x-.332)/.024)*bump((y-.003)/.007)
   const vent=bump((x-.298)/.013)*bump(z/.018)
   const jaw=bump((x-.393)/.054)*bump((y+.034)/.012)
   return [x-.0012*fold,y-(y>.06?.0028*vent:0),
    z*(1-.073*fold-.06*orbit+.034*ridge+.035*jaw)]
  })
  // Broad roots inset into the shoulder and back. The trailing edges
  // curve back towards the body before tapering to a rounded point.
  blade([[.114,-.137,.059,.019],[.072,-.117,.084,.015],[.031,-.095,.099,.012],
   [-.008,-.078,.128,.009],[-.038,-.077,.154,.0055],[-.068,-.085,.166,.0028],
   [-.088,-.092,.169,.001],[-.093,-.093,.168,0]])
  for(const side of [-1,1]){
   blade([[.269,.123,.044,.015,-.027],[.254,.131,.071,.014,-.039],
    [.224,.119,.096,.012,-.055],[.185,.1,.124,.009,-.073],
    [.14,.081,.151,.006,-.094],[.091,.062,.168,.003,-.106],
    [.058,.051,.174,.001,-.109],[.049,.049,.174,0,-.109]],side,7)
   blade([[-.356,-.43,0,.01,-.011],[-.363,-.452,.019,.012,-.012],
    [-.373,-.458,.05,.012,-.013],[-.39,-.456,.097,.009,-.014],
    [-.414,-.457,.14,.006,-.01],[-.45,-.472,.173,.003,-.005],
    [-.485,-.492,.191,.001,.002],[-.499,-.499,.194,0,.004]],side,8)
  }
  // The cornea sits behind the lids, with the outer canthus slightly lower.
  for(const side of [-1,1]){
   surface(32,16,(u,v)=>{
    const q=2*u-1,b=2*v-1,h=1-q*q
    const y=-.007+.0016*q+.0048*b*h**.85
    const z=.0667-.0018*q+.00275*h*(1-b*b)
    return [.329+.01*q,y,side*z]
   },6)
   for(const sign of [-1,1])surface(28,10,(u,v)=>{
    const q=2*u-1,h=1-q*q,a=tau*v
    return [.329+.0122*q,-.007+.0016*q+sign*(.0053+.0017*cos(a))*h**.78,
      side*(.0669-.0018*q+.0018*sin(a)*h)]
   },9)
  }

  // Crescent at the crown. The slight recess is in the body itself.
  surface(24,8,(u,v)=>{
   const z=(2*u-1)*.013,r=.0012*sin(PI*u)
   return [.298+.0035*cos(tau*u)+r*cos(tau*v),.0796-5.9*z*z+r*sin(tau*v),z]
  },2)
  const model=finish('dolphin',silk,dolphinFlex)
  model[1].uniforms.joints={value:null}
  model[1].vertexShader='uniform mat4 joints['+dolphinJointCount+'];\n'+model[1].vertexShader
  return model
 }
 const mosasaur=()=>{
  body([[.383,.003,0,0],[.363,.007,.035,.037],[.342,.008,.048,.05],[.301,.005,.049,.048],[.25,.003,.051,.053],[.137,0,.071,.072],[.054,0,.072,.069],[-.094,.002,.056,.048],[-.228,.003,.04,.031],[-.322,-.004,.026,.017],[-.379,-.018,.019,.012],[-.438,-.062,.011,.006],[-.488,-.098,0,0]])
  for(const d of [-1,1]){
   for(const x of [.233,-.061]){
    const scale=x<0?.83:1
    blade([[.038,-.047,.029,.018,-.025],[.017,-.067,.08,.014,-.038],[-.03,-.122,.122,.012,-.049],[-.077,-.153,.158,.007,-.052],[-.157,-.157,.184,0,-.055]].map(([a,b,z,r,y])=>[x+a*scale,x+b*scale,z*scale,r,y]),d)
   }
  }
  jaw([[.5,.001,0,0],[.495,.001,.013,.012],[.47,.002,.022,.023],[.435,.003,.031,.033],[.396,.004,.04,.043],[.356,.001,.049,.05],[.323,-.005,.047,.047],[.294,-.009,.024,.031]],false,15,.0095,10)
  jaw([[.493,-.019,0,0],[.487,-.019,.009,.009],[.463,-.018,.016,.021],[.43,-.015,.019,.032],[.394,-.012,.024,.041],[.354,-.006,.033,.049],[.317,-.003,.036,.048],[.288,-.007,.025,.036]],true,14,.0081,13)
  for(const d of [-1,1]){
   ellip(pieces,.422,.027,d*.028,.008,.002,.003,[2,0,0],-.12)
   tube(pieces,[[.39,.026,d*.037],[.37,.032,d*.041],[.335,.026,d*.048],[.291,.019,d*.048]],.0032,[0,0,0])
   for(let i=0;i<3;i++)tube(pieces,[[.336-.007*i,.001,d*.049],[.313-.01*i,-.019,d*.045],[.282-.014*i,-.027,d*.038]],.0012,[0,0,0])
  }
  eyes(.372,.017,.047,.0069,1.23)
  blade([[-.344,-.438,-.023,.011],[-.382,-.438,.015,.009],[-.416,-.458,.061,.005],[-.471,-.471,.087,0]])
  blade([[-.348,-.437,-.013,.012],[-.393,-.446,-.057,.009],[-.437,-.472,-.091,.004],[-.499,-.499,-.109,0]])
  return finish('mosasaur',scales,reptile)
 }
 const squid=()=>{
  // The point of the mantle leads during jet propulsion. Eight arms and
  // two longer feeding tentacles trail from the head, with expanded clubs.
  body([[.5,.008,0,0],[.485,.007,.012,.012],[.449,.003,.022,.023],[.394,.001,.034,.033],[.34,0,.037,.037],[.305,0,.038,.036],[.295,.002,.04,.037],[.29,.002,.037,.036],[.285,.001,.027,.025],[.269,0,.029,.026],[.25,-.001,.031,.029],[.231,-.004,.025,.026],[.212,-.004,.019,.02],[.196,-.003,0,0]])
  for(const d of [-1,1]){
   blade([[.498,.399,.003,.008,.006],[.481,.388,.028,.006,.005],[.453,.394,.053,.004,-.001],[.424,.408,.065,.002,-.004],[.409,.409,.066,0,-.005]],d)
  }
  eyes(.248,-.002,.0295,.0142)
  // A small ventral siphon is visible under the collar.
  ellip(pieces,.282,-.029,0,.024,.009,.011,[0,0,0],.31)
  ellip(pieces,.263,-.035,0,.004,.005,.008,[2,0,0])
  for(let k=0;k<10;k++){
   const a=k*tau/10+.25,club=k===0||k===5
   const len=club?.724:.211+.043*cos(k*2.74)
   surface(club?88:48,10,(u,v)=>{
    const r=.016+.035*u+.015*sin(6.2*u+a)*u
    const h=(club?.0058:.0094)*(1-u)**.76+(club?.0092*Math.exp(-(((u-.926)/.047)**2)):0)
    const y=-.004+sin(a)*r+.023*u*sin(6*u+k)+.012*u
    return [.224-u*len,y+cos(tau*v)*h,cos(a)*r+.019*u*cos(8*u+k)+sin(tau*v)*h]
   },club?8:7)
  }
  const model=finish('squid',copper,'L=rest;')
  model[1].vertexShader='attribute vec3 rest;\n'+model[1].vertexShader
  return model
 }
 function moray(){
  // A continuous dorsal fold follows the body down into the crevice.
  body([[.364,-.004,0,0],[.345,.003,.043,.044],[.321,.008,.052,.05],[.264,.012,.051,.049],[.148,.006,.057,.046],[.04,-.008,.055,.043],[-.08,-.021,.051,.036],[-.22,-.031,.042,.03],[-.39,-.052,.024,.017],[-.50,-.069,0,0]])
  blade([[.32,-.48,-.038,.006],[.254,-.439,.002,.006],[.179,-.341,.024,.005],[.153,-.196,.051,.004],[.096,-.122,.062,.002],[.04,.04,.064,0]])
  jaw([[.5,.002,0,0],[.495,.003,.011,.015],[.472,.006,.021,.024],[.441,.005,.032,.034],[.405,.002,.047,.044],[.372,-.005,.061,.048],[.339,-.011,.064,.05],[.298,-.008,.033,.029]],false,12,.011,10)
  jaw([[.496,-.007,0,0],[.488,-.009,.012,.012],[.463,-.009,.017,.021],[.424,-.009,.022,.032],[.385,-.01,.029,.043],[.351,-.009,.036,.047],[.311,-.008,.022,.027]],true,10,.009,13)
  for(const d of [-1,1]){
   // A flared rim folds back down into each anterior nostril.
   const rings=[[.012,.0046],[.017,.0036],[.022,.0028],[.024,.0033],[.0245,.0026],[.024,.0019],[.019,.0013],[.018,0]]
   surface(14,16,(u,w)=>{
    const [h,r]=line(rings,u)
    return [.479+(h-.014)*.56+r*cos(tau*w),h,d*(.014+.19*(h-.012)+r*sin(tau*w))]
   },6)
   ellip(pieces,.256,.004,d*.048,.005,.009,.0024,[2,0,0])
  }
  // Follow the slope of the upper jaw around each orbit.
  const orbit=pieces.length
  eyes(.419,.021,.034,.0066,1.06)
  for(const g of pieces.slice(orbit)){
   const pos=g.attributes.position
   for(let i=0;i<pos.count;i++){
    const z=pos.getZ(i)
    pos.setZ(i,z-Math.sign(z)*(.386*(pos.getX(i)-.419)+.514*(pos.getY(i)-.021)))
   }
   g.computeVertexNormals()
  }
  return finish('moray',leopard,breathe)
 }
 function jelly(){
  // Fluted umbrella, curled oral arms and four looping internal lobes.
  surface(80,23,(a,b)=>{
   const angle=a*tau,theta=b*1.91
   const r=.497*sin(theta)*(1+.019*cos(angle*20)*b*b)
   return [cos(angle)*r,.325*cos(theta)+.026*b**5*cos(angle*20),sin(angle)*r]
  })
  for(let k=0;k<32;k++){
   const a=tau*k/32,h=.59+.47*(.5+.5*sin(7*k))
   surface(18,3,(u,v)=>{
    const r=.46-.15*u+.061*u*cos(k+u*9),w=.0037*(1-u*.84)
    return [r*cos(a)+w*sin(v*tau),-.095-h*u,r*sin(a)+w*cos(v*tau)]
   },1)
  }
  for(let k=0;k<4;k++){
   const a=k*PI/2
   surface(44,6,(u,v)=>{
    const r=.089+.035*sin(u*17)+.074*v*(1.-u*.74)
    const f=a+4*u+sin(51*u)*v*.39
    return [cos(f)*r,.22-u*1.13+.053*v*cos(49*u),sin(f)*r]
   },2)
   surface(30,6,(u,v)=>{
    const p=tau*u,r=.134+.074*cos(p)+.012*cos(v*tau)+.012*sin(3*p+k),w=.063*sin(p)*(1+.29*cos(p))
    return [r*cos(a)-w*sin(a),.253-r*.28+.02*sin(v*tau),r*sin(a)+w*cos(a)]
   },3)
  }
  const geo=mergeGeometries(pieces)
  pieces.length=0
  geo.userData.species='jelly'
  const mat=material(bellSkin,pulse,{transparent:true,depthWrite:false})
  mat.forceSinglePass=true
  return [geo,mat]
 }
 return {whaleShark:whaleShark(),dolphin:dolphin(),mosa:includeMosa?mosasaur():null,squid:squid(),jelly:jelly(),moray:moray()}
}
const common=`
 vec2 uv=L.xy*vec2(1.,1.3)+vec2(.01,.73)*abs(L.z);
 float grain=fb(uv*213.);
 float blotch=fb(uv*36.)-.5;
 float stripe=1.-smoothstep(-.043,-.011,L.y+blotch*.018);
 float limb=step(.5,B.x);
`
const spotted=`
 // Wrap the dorsal pattern over the back rather than projecting it through the fins.
 vec2 q=vec2(.5-.92*L.x,.106-.76*L.y+.46*abs(L.z));
 if(B.x>.5)q.y=.13-.52*L.y-.28*abs(L.z);
 // Mirror every other repeat to keep the edges of the spot rows joined.
 vec2 tiled=vec2(q.x*2.78,(q.y-.019)*9.9);
 vec2 patchUV=.5-abs(fract(tiled*.5)-.5);
 vec3 mottled=texture(dermis,vec2(.023,.012)+patchUV*vec2(1.91,.448)).rgb;
 mottled*=.97+.18*blotch;
 float seam=smoothstep(.014,.041,-L.y+.02*blotch+.003*sin(40.*L.x));
 col=mix(mottled*vec3(1.1,1.16,1.17),vec3(.83,.86,.811)+.19*blotch,seam*(1.-.82*limb));
 col*=.91+.16*grain;
`
const silk=`
 // Dark dorsal cape, lighter saddle and a soft grey-ivory belly.
 float x=L.x,y=L.y;
 float dorsal=.014+.018*cos(9.*x+.74)-.017*exp(-pow(abs((x-.281)/.084),2.));
 float cape=smoothstep(-.021,.023,y-dorsal+.009*blotch);
 float chin=smoothstep(.339,.427,x);
 float belly=1.-smoothstep(-.068,-.027,y-.016*chin+.012*blotch-.008*cos(17.*x));
 vec3 flank=vec3(.477,.506,.51);
 vec3 slate=vec3(.156,.184,.207);
 col=mix(mix(flank,slate,cape),vec3(.806,.779,.717),belly);
 col+=.058*exp(-abs(y-dorsal+.018)*89.)*(1.-chin);
 // A narrow dark wash follows the eye socket towards the flipper.
 vec2 socket=(L.xy-vec2(.329,-.007))*vec2(37.,87.);
 float band=y+.007-.343*(x-.329)+.002*blotch;
 float width=.008+.009*smoothstep(.02,.14,.33-x);
 float mask=(1.-smoothstep(.003,width,abs(band)))*smoothstep(.184,.242,x)*(1.-smoothstep(.341,.39,x));
 col*=1.-.49*exp(-dot(socket,socket))-.26*mask;
 float lip=-.032+.014*exp(-pow(abs((x-.354)/.048),2.))-.0027*exp(-pow(abs((x-.419)/.036),2.));
 float margin=smoothstep(.334,.368,x);
 float edge=y-lip;
 float line=1.-smoothstep(.00042,.0016+.49*fwidth(edge),abs(edge));
 vec3 muzzle=mix(vec3(.815,.762,.707),vec3(.321,.348,.359),smoothstep(-.004,.005,edge));
 muzzle*=1.-.26*smoothstep(.464,.5,x);
 col=mix(col,muzzle,chin*.85);
 col*=1.-margin*(.6*line+.18*exp(-abs(edge)*168.));
 col+=vec3(.086,.071,.056)*margin*exp(-abs(edge+.003)*480.);
 col*=1.-.29*exp(-length((L.xy-vec2(.419,-.002))*vec2(109.,99.)));
 // Warm grey mottling, a few faint rake marks and shading at the fin roots.
 vec2 derm=vec2(x,abs(L.z))+.52*y;
 float spots=fb(derm*365.);
 col+=.083*blotch+.062*(grain-.5)+.04*(spots-.5);
 vec2 r=L.xy-vec2(.079,-.001);
 float scars=abs(sin(360.*(r.x-.61*r.y+2.5*r.y*r.y)));
 col+=.083*(1.-smoothstep(.02,.31,scars))*(1.-smoothstep(.006,.037,length(r)))*step(.01,L.z);
 if(B.x<.5){
   vec2 socketFin=vec2((x-.196)/.071,(y+.043+.15*(.196-x))/.021);
   col*=1.-.28*exp(-dot(socketFin,socketFin));
 }else if(B.x>5.5&&B.x<6.5){
   vec2 eye=(L.xy-vec2(.329,-.007))*vec2(131.,227.);
   eye.y-=eye.x*.22;
   float ring=smoothstep(.54,.89,length(eye))*(1.-smoothstep(.89,1.14,length(eye)));
   float glint=exp(-47.*dot(eye-vec2(.35,.46),eye-vec2(.35,.46)));
   col=vec3(.009,.016,.022)+ring*vec3(.113,.079,.045)+vec3(.36,.48,.51)*glint;
 }else if(B.x>8.5){
   col=mix(col,vec3(.117,.121,.122),.45);
 }else if(B.x<1.5||B.x>6.5){
   float fin=B.x<1.5?smoothstep(.064,.103,L.y):smoothstep(.041,.087,abs(L.z));
   vec3 foil=mix(vec3(.117,.158,.178),vec3(.32,.352,.36),smoothstep(-.1,.83,-norm.y));
   col=mix(col,foil+.057*blotch+.05*(grain-.5),fin*.95);
 }

`
const scales=`
 vec2 q=vec2(.49-.94*L.x,.37-L.y*.96+.36*abs(L.z));
 if(B.x>.5&&B.x<1.5)q.y=.37-.61*L.y+.32*abs(L.z);
 vec3 scute=texture(dermis,vec2(q.x,clamp(q.y,.259,.492))).rgb;
 float throat=smoothstep(.016,.051,-L.y+.033*blotch);
 float bars=pow(.5+.5*cos(L.x*62.+sin(52.*L.y)*1.13+blotch*2.),2.);
 col=scute*vec3(.80,.99,1.04)*(.96+.19*grain-.31*bars);
 col=mix(col,vec3(.73,.721,.63)+.17*blotch,throat*.81*(1.-.85*float(B.x==1.)));
 col+=.12*exp(-abs(L.y+.015)*280.)*smoothstep(.38,.43,L.x);
`
const leopard=`
 vec2 q=vec2(.5-L.x*.97,.621-L.y*1.37+.33*abs(L.z));
 col=texture(dermis,vec2(q.x,clamp(q.y,.508,.742))).rgb;
 col=mix(col,vec3(.807,.66,.43),.46*stripe);
 col*=vec3(.89,.91,.77)*(.23+.83*smoothstep(-.12,.27,L.x));
 if(U.y>1.)col*=vec3(1.31,1.17,1.08);
 vec2 socket=(L.xy-vec2(.419,.021))*vec2(77.,88.);
 col*=1.-.33*exp(-dot(socket,socket));
 float pores=valueOf(habitatTex(vec2(0.,0.),L.xy*vec2(4.1,5.7)+abs(L.z)*2.));
 col*=.88+.39*pores+.076*blotch;
 if(abs(B.x-6.)<.5)col*=1.-.9*smoothstep(.61,.76,U.x);
`
// The body recedes into shade where it enters the port or basalt fissure.
// Fade the reflected rim as well so the neck does not look cut off.
const denShade=`
 // Recess the throat behind the upper palate and moving lower jaw.
 if(B.x<.5&&L.x>.32){
  float throat=smoothstep(.317,.351,L.x)*(1.-smoothstep(.037,.047,abs(L.z)));
  col=mix(col,vec3(.036,.031,.038),throat);
 }
 if(abs(B.x-11.)<.5||abs(B.x-14.)<.5)
  col=mix(vec3(.041,.027,.033),col,smoothstep(.353,.49,L.x));
 if(B.x>2.5&&B.x<4.5){
  float pin=pow(sat(dot(reflect(rd,norm),normalize(vec3(.16,1.,.36)))),59.);
  col=col*vec3(.71,.58,.49)+vec3(.26,.39,.45)*pin;
 }
 if(abs(U.y)>1.){
  float exposure=smoothstep(-.009,.258,L.x);
  if(U.y>1.)col*=1.+wideView(d)*vec3(.59,.51,.26);
  col=mix(vec3(.009,.046,.067),col,exposure);
 }
`
const copper=`
 vec2 q=vec2(.49-.96*L.x,.877-1.08*L.y+.32*abs(L.z));
 vec3 pigment=texture(dermis,vec2(q.x,clamp(q.y,.76,.991))).rgb;
 col=pigment*vec3(1.24,1.04,.83)+vec3(.054,.028,.038);
 float edge=1.-smoothstep(.0,.0035,abs(L.x-.291));
 col*=1.-edge*.27;
 if(B.x>6.5){
  float suckers=pow(max(.0,cos(L.x*671.)),7.);
  col+=vec3(.41,.27,.19)*suckers*smoothstep(.14,.95,norm.y);
 }
`
const finishSkin=`
 if(B.x>1.5&&B.x<5.5){
  float fres=pow(1.-abs(dot(norm,rd)),2.);
  float lamp=pow(sat(dot(reflect(rd,norm),normalize(vec3(.16,1.,.36)))),16.);
  col=B.x<2.5?vec3(.065,.058,.051):B.x<3.5?vec3(.449,.405,.285)*(.86+.28*grain):vec3(.009,.021,.026);
  if(B.x>2.5)col+=vec3(.51,.83,.93)*(fres*.25+lamp*.92);
 }
 if(abs(B.x-11.)<.5||abs(B.x-14.)<.5)col=vec3(.176,.071,.063)*(.65+grain*.56);
 if(abs(B.x-12.)<.5||abs(B.x-15.)<.5)col=vec3(.831,.779,.605)*(.73+.45*grain);
 float glint=pow(sat(dot(reflect(rd,norm),sun)),23.);
 float rim=pow(1.-abs(dot(rd,norm)),3.);
 col*=vec3(.46,.59,.62)+vec3(.63,.71,.73)*(facing+.27*top)+caustic(P,1.57)*(.27+facing);
 col+=vec3(.37,.67,.78)*(.6*glint+.32*rim);
 col=mist(bounceLight(col,norm,rd),rd,d)+rays(rd,d)*.63;
`
const dolphinLight=`
 if(B.x>1.5&&B.x<2.5)col=vec3(.057,.067,.071);
 float rim=pow(1.-abs(dot(norm,rd)),3.);
 float spec=pow(sat(dot(reflect(rd,norm),sun)),36.);
 float k=caustic(P,1.57);
 float wet=B.x>5.5&&B.x<6.5?.045:.13;
 col*=vec3(.53,.632,.691)+vec3(.68,.68,.695)*(.77*facing+.32*top)+k*(.16+.67*facing);
 col+=vec3(.54,.72,.79)*(.27*spec+wet*rim)*(.42+.58*top);
 col=mist(bounceLight(col,norm,rd),rd,d)+rays(rd,d)*.57;
`
const lateral=`
 float u=max(.0,.33-p.x);
 float a=t*1.42-.16*sin(t*.57)-u*6.;
 a+=swimMotion.x;
 float swing=.151*swimMotion.y*u*u*sin(a);
 p.z+=swing;
 norm.x+=norm.z*.151*swimMotion.y*u*(2.*sin(a)-u*6.*cos(a));
 p.x+=.23*u*swing*swing;
`
const reptile=`
 float u=max(.0,.31-p.x);
 float a=t*1.23-.27*sin(t*.63)-u*6.85;
 float swing=.192*u*u*sin(a);
 p.z+=swing;
 norm.x+=norm.z*.192*u*(2.*sin(a)-u*6.85*cos(a));
 if(B.x==1.&&abs(p.z)>.034&&p.x>-.29){
  float paddle=smoothstep(.032,.167,abs(p.z));
  float stroke=t*1.26+step(p.x,.05)*1.94+sign(p.z)*.33;
  p.y+=paddle*.031*sin(stroke);
  p.x-=paddle*.016*cos(stroke);
 }
`
const breathe=`
 // Independent gill pumping and a lateral neck bend at the new dens.
 float breath=t+stroke.z;
 U.y=stroke.z;
 float pull=.5-.5*cos(breath*2.83+.32*sin(breath*1.21));
 if(B.x>12.5){
  float jaw=.045+.266*mix(pull,1.18,stroke.x);
  vec2 pivot=vec2(.349,-.014);
  p.xy-=pivot;
  p.xy=mat2(cos(jaw),-sin(jaw),sin(jaw),cos(jaw))*p.xy+pivot;
 }
 p.y+=.032*sin(breath*.71)*smoothstep(-.09,.48,L.x)+.049*smoothstep(-.018,.41,L.x);
 p.z-=.151*(1.-smoothstep(-.32,.13,L.x))+.028*sin(breath*.53+L.x*4.)*smoothstep(-.1,.48,L.x);
 p.x+=.034*sin(breath*.61)*smoothstep(-.21,.34,L.x);
 if(abs(stroke.z)>.01){
  float bend=-sign(stroke.z)*(.61+.19*sin(.57*breath));
  float reach=max(0.,L.x);
  p.z+=bend*reach*reach;
  norm.x-=norm.z*2.*bend*reach;
 }
`
const pulse=`
 float a=t*2.22+modelMatrix[3].z;
 float u=max(0.,-p.y);
 float pull=pow(.5+.5*sin(a-p.y*2.8),2.);
 p.xz*=1.06-.255*pull;
 p.y+=.073*sin(a+.43)+.22*max(0.,p.y)*pull;
 p.xz+=u*vec2(.145*sin(a*.71+u*4.4),.123*cos(a*.85+u*5.1));
`
const bellSkin=`
 float rim=pow(1.-abs(dot(rd,norm)),2.3);
 float angle=atan(L.z,L.x);
 float ribs=angle*16.+.27*sin(L.y*18.);
 float veins=pow(.5+.5*cos(ribs),36.);
 float thread=pow(.5+.5*cos(ribs*4.+6.*L.y),17.);
 float ring=1.-smoothstep(.006,.037,abs(L.y+.109-.026*cos(20.*angle)));
 float tint=.5+.5*cos((P.z-L.z)*.68);
 vec3 emit=mix(vec3(.23,.82,1.),vec3(.78,.55,.94),tint);
 float speck=pow(sat(texture(randomMap,L.xz*.58).b),9.);
 col=emit*(.49+.31*veins+.65*rim+.34*ring+.43*speck)+vec3(.21,.31,.34)*ring;
 alpha=.13+.53*rim+.127*veins+.55*ring+.05*thread+.26*speck;
 if(B.x>.5){
  col=emit*(.96+.35*rim)+vec3(.33,.19,.05)*smoothstep(2.5,3.,B.x);
  alpha=B.x<1.5?.44:B.x>2.5?.32+.14*rim:.26+.13*sin(58.*L.y);
 }
 col=mist(col,rd,d*.4)+rays(rd,d)*.15;
`
