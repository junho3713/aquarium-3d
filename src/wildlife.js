import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const {sin,cos,PI,sqrt}=Math,tau=2*PI
// Each section is [x,centre height,vertical radius,lateral radius].
// Fins have closed, tapered airfoil sections, with independent trailing edges.
export function wildLife({grid,paint,material,ellip,tube}){
 const pieces=[]
 function surface(n,m,fn,tag=0){
  pieces.push(paint(grid(n,m,fn),[tag,0,0]))
 }
 function line(rows,u){
  const t=u*(rows.length-1),k=Math.min(Math.floor(t),rows.length-2),a=t-k
  const p=rows[Math.max(0,k-1)],q=rows[k],r=rows[k+1],s=rows[Math.min(rows.length-1,k+2)]
  return q.map((x,i)=>x+a*(.5*(r[i]-p[i])+a*(p[i]-2.5*x+2*r[i]-.5*s[i]+a*(1.5*(x-r[i])+.5*(s[i]-p[i])))))
 }
 function body(rows,flatten=0){
  surface(rows.length*6,52,(u,v)=>{
   const [x,y,h,w]=line(rows,u),a=v*tau
   const shape=b=>Math.sign(b)*Math.pow(Math.abs(b),1-flatten*(1-u)**3)
   return [x,y+h*shape(cos(a)),w*shape(sin(a))]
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
 function eyes(x,y,z,r){
  for(const sign of [-1,1]){
   ellip(pieces,x,y,z*sign,1.55*r,1.28*r,.55*r,[2,0,0])
   ellip(pieces,x+.04*r,y,z*sign+sign*.24*r,r,r,.59*r,[3,0,0])
   ellip(pieces,x+.16*r,y,z*sign+sign*.72*r,.57*r,.61*r,.17*r,[4,0,0])
   ellip(pieces,x+.33*r,y+.3*r,z*sign+sign*.84*r,.2*r,.19*r,.09*r,[5,0,0])
  }
 }
 const finish=(name,skin,flex,extra={})=>{
  const geo=mergeGeometries(pieces)
  pieces.length=0
  geo.userData.species=name
  const mat=material(common+skin+finishSkin,flex,extra)
  return [geo,mat]
 }
 const whaleShark=()=>{
  body([[.5,-.004,0,0],[.493,-.003,.021,.065],[.468,-.002,.037,.086],[.421,.002,.054,.094],[.335,.007,.07,.097],[.223,.008,.084,.093],[.117,.007,.086,.083],[-.016,.003,.076,.065],[-.174,-.004,.051,.041],[-.271,-.007,.029,.023],[-.352,-.003,.015,.013],[-.388,0,.015,.011],[-.429,.014,0,0]],.53)
  blade([[.168,.013,.06,.015],[.103,.019,.099,.013],[.04,-.012,.159,.008],[-.018,-.041,.188,.003],[-.044,-.044,.185,0]])
  blade([[-.16,-.258,.029,.009],[-.206,-.24,.049,.006],[-.253,-.262,.07,.002],[-.268,-.268,.067,0]])
  for(const d of [-1,1]){
   blade([[.305,.129,.054,.013,-.032],[.23,.134,.117,.013,-.053],[.143,.08,.183,.007,-.074],[.052,.031,.218,.003,-.082],[.012,.012,.222,0,-.08]],d)
   blade([[-.063,-.147,.024,.009,-.047],[-.112,-.162,.057,.005,-.069],[-.177,-.177,.076,0,-.079]],d)
   for(let k=0;k<5;k++){
    const x=.376-.017*k,z=.094+.00048*k
    tube(pieces,[[x,.031,z*d*.91],[x-.003,.012,z*d],[x-.002,-.012,z*d*.98],[x+.005,-.035,z*d*.82]],.0017,[2,0,0])
   }
  }
  blade([[-.343,-.437,-.003,.012],[-.382,-.443,.047,.009],[-.423,-.471,.102,.007],[-.481,-.503,.15,.003],[-.516,-.516,.159,0]])
  blade([[-.343,-.435,.002,.011],[-.384,-.436,-.043,.009],[-.432,-.466,-.086,.005],[-.483,-.483,-.104,0]])
  eyes(.442,.009,.093,.0051)
  ellip(pieces,.494,-.006,0,.007,.009,.067,[2,0,0])
  return finish('whaleshark',spotted,lateral)
 }
 const dolphin=()=>{
  body([[.5,-.032,0,0],[.485,-.029,.014,.014],[.438,-.027,.017,.022],[.407,-.02,.025,.033],[.383,.001,.053,.049],[.342,.006,.068,.067],[.24,.004,.082,.082],[.122,.003,.086,.084],[-.024,.003,.075,.067],[-.135,-.004,.057,.043],[-.26,-.014,.039,.024],[-.37,-.026,.022,.014],[-.433,-.028,.012,.014],[-.461,-.029,0,0]])
  blade([[.075,-.105,.059,.014],[.021,-.078,.095,.011],[-.035,-.083,.152,.006],[-.103,-.12,.178,.002],[-.128,-.128,.173,0]])
  for(const d of [-1,1]){
   blade([[.274,.167,.046,.014,-.036],[.216,.131,.097,.01,-.068],[.145,.098,.13,.007,-.112],[.084,.067,.152,.003,-.122],[.062,.062,.155,0,-.119]],d)
   blade([[-.35,-.451,.001,.011,-.029],[-.377,-.465,.047,.01,-.031],[-.401,-.461,.101,.007,-.03],[-.449,-.484,.158,.004,-.022],[-.498,-.498,.18,0,-.018]],d)
   tube(pieces,[[.493,-.029,d*.012],[.444,-.032,d*.021],[.406,-.032,d*.031],[.371,-.027,d*.051],[.327,-.019,d*.067]],.0019,[2,0,0])
  }
  eyes(.314,.002,.073,.008)
  return finish('dolphin',silk,vertical)
 }
 const mosasaur=()=>{
  body([[.5,.005,0,0],[.489,.002,.018,.02],[.447,.004,.028,.033],[.382,.006,.04,.048],[.344,.009,.05,.056],[.31,.004,.047,.052],[.25,.003,.051,.053],[.137,0,.071,.072],[.054,0,.072,.069],[-.094,.002,.056,.048],[-.228,.003,.04,.031],[-.322,-.004,.026,.017],[-.379,-.018,.019,.012],[-.438,-.062,.011,.006],[-.488,-.098,0,0]])
  for(const d of [-1,1]){
   for(const x of [.233,-.061]){
    const scale=x<0?.83:1
    blade([[.038,-.047,.029,.018,-.025],[.017,-.067,.08,.014,-.038],[-.03,-.122,.122,.012,-.049],[-.077,-.153,.158,.007,-.052],[-.157,-.157,.184,0,-.055]].map(([a,b,z,r,y])=>[x+a*scale,x+b*scale,z*scale,r,y]),d)
   }
   for(let i=0;i<14;i++){
    const u=i/14,x=.485-.114*u
    const z=d*(.02+.031*u)
    const h=.004+.003*sin(i*.9)**2
    pieces.push(paint(new T.ConeGeometry(.0026,h,8).rotateZ(PI-.23).translate(x,-.006-h*.35,z),[6,0,0]))
   }
   tube(pieces,[[.497,-.005,0],[.48,-.005,.023*d],[.436,-.006,.036*d],[.395,-.007,.046*d],[.366,-.011,.05*d],[.341,-.009,.053*d]],.0031,[2,0,0])
  }
  eyes(.375,.014,.051,.007)
  blade([[-.344,-.438,-.023,.011],[-.382,-.438,.015,.009],[-.416,-.458,.061,.005],[-.471,-.471,.087,0]])
  blade([[-.348,-.437,-.013,.012],[-.393,-.446,-.057,.009],[-.437,-.472,-.091,.004],[-.499,-.499,-.109,0]])
  return finish('mosasaur',scales,lateral)
 }
 const squid=()=>{
  // The point of the mantle leads during jet propulsion. Eight arms and
  // two longer feeding tentacles trail from the head, with expanded clubs.
  body([[.5,.01,0,0],[.462,.009,.017,.018],[.391,.005,.031,.03],[.302,.003,.041,.04],[.213,.001,.038,.036],[.201,0,.027,.026],[.166,-.005,.036,.032],[.137,-.004,.03,.029],[.115,0,.021,.017],[.099,0,0,0]])
  for(const d of [-1,1])blade([[.499,.363,.003,.01,.007],[.466,.348,.035,.008,.005],[.411,.365,.072,.004,0],[.374,.374,.079,0,-.003]],d)
  eyes(.159,.001,.032,.015)
  for(let k=0;k<10;k++){
   const a=k*.314159*2,club=k===2||k===7
   const len=club?.627:.236+.048*cos(k*2.74)
   surface(65,9,(u,v)=>{
    const r=(.023+.089*u+.022*sin(9*u+a)*u)*(.84+.24*sin(6*u+k))
    const h=(club?.007:.012)*(1-u)**.78+(club?.0105*Math.exp(-(((u-.92)/.047)**2)):0)
    return [.127-u*len,sin(a)*r+.03*u*sin(7*u+k)+cos(tau*v)*h,
     cos(a)*r+.036*u*cos(9*u+k)+sin(tau*v)*h]
   },club?8:7)
  }
  return finish('squid',copper,jet)
 }
 function jelly(){
  surface(64,28,(a,b)=>{
   const theta=b*1.64,r=.49*sin(theta)*(1+.024*sin(a*tau*16)*b)
   return [cos(a*tau)*r,.34*cos(theta)+.033*b*b*cos(a*tau*16),sin(a*tau)*r]
  })
  for(let k=0;k<24;k++){
   const a=tau*k/24,h=.53+.51*(.5+.5*sin(7*k))
   surface(26,5,(u,v)=>{
    const r=.456-.195*u+.051*u*cos(k+u*9),w=.006*(1-u*.76)
    return [r*cos(a)+w*sin(v*tau),-.008-h*u,r*sin(a)+w*cos(v*tau)]
   },1)
  }
  for(let k=0;k<4;k++){
   const a=k*PI/2
   surface(48,6,(u,v)=>{
    const r=.133+.048*sin(u*17)+.058*v
    const f=a+3*u+sin(39*u)*v*.23
    return [cos(f)*r,.22-u*1.13+.048*v*cos(33*u),sin(f)*r]
   },2)
  }
  const geo=mergeGeometries(pieces)
  pieces.length=0
  geo.userData.species='jelly'
  const mat=material(bellSkin,pulse,{transparent:true,depthWrite:false})
  mat.forceSinglePass=true
  return [geo,mat]
 }
 return {whaleShark:whaleShark(),dolphin:dolphin(),mosa:mosasaur(),squid:squid(),jelly:jelly()}
}
const common=`
 vec2 uv=L.xy*vec2(1.,1.3)+vec2(.01,.73)*abs(L.z);
 float grain=fb(uv*213.);
 float blotch=fb(uv*36.)-.5;
 float stripe=1.-smoothstep(-.043,-.011,L.y+blotch*.018);
 float limb=step(.5,B.x);
`
const spotted=`
 vec2 skin=vec2(L.x,L.y+abs(L.z)*.72);
 vec2 cell=skin*vec2(40.,58.);
 cell+=.25*ns(floor(cell)).xy;
 float spot=length(fract(cell)-.5);
 float dots=1.-smoothstep(.112,.192,spot+blotch*.1);
 float bars=pow(abs(cos(skin.x*78.+sin(38.*skin.y)*.29)),27.);
 float grooves=pow(abs(sin((L.y+L.x*.034)*56.)),9.);
 col=vec3(.124,.257,.311)+blotch*.12+grain*.091+bars*.119+grooves*.055;
 col+=vec3(.61,.638,.53)*dots*(.61+.4*grain);
 col=mix(col,vec3(.77,.806,.735)+.12*blotch,stripe*(1.-.84*limb));
`
const silk=`
 float cape=smoothstep(-.02,.062,L.y+.022*sin(14.*L.x));
 float band=smoothstep(-.021,.0,L.y+.02*sin(9.*L.x+.57));
 col=mix(vec3(.819,.865,.866),vec3(.413,.514,.588),band);
 col=mix(col,vec3(.134,.241,.33),cape*.95);
 col*=1.-.44*limb;
 col+=.042*(grain-.5)+.05*blotch;
`
const scales=`
 float scales=smoothstep(.3,.5,length(fract(uv*vec2(174.,208.))-.5));
 float bars=pow(.5+.5*cos(L.x*89.+sin(52.*L.y)*1.13+blotch*2.),2.);
 col=vec3(.247,.34,.289)*(.91+.66*blotch+.33*grain-.24*scales-.44*bars);
 col=mix(col,vec3(.647,.669,.533)+.17*blotch,stripe*(1.-.82*limb));
`
const copper=`
 col=mix(vec3(.466,.09,.08),vec3(.937,.55,.336),grain*.72+blotch*.46);
 col+=vec3(.12,.14,.09)*pow(abs(sin(300.*L.y+11.*L.x)),9.);
 if(B.x>6.5)col+=vec3(.23,.18,.15)*pow(abs(sin(195.*L.x)),4.);
`
const finishSkin=`
 if(B.x>1.5&&B.x<5.5){
  col=B.x<2.5?vec3(.052,.067,.073):B.x<3.5?vec3(.42,.354,.203):B.x<4.5?vec3(.009,.024,.026):vec3(.96);
 }
 if(B.x>5.5&&B.x<6.5)col=vec3(.78,.72,.53);
 float glint=pow(sat(dot(reflect(rd,norm),sun)),23.);
 float rim=pow(1.-abs(dot(rd,norm)),3.);
 col*=vec3(.46,.59,.62)+vec3(.63,.71,.73)*(facing+.27*top)+caustic(P,1.57)*(.27+facing);
 col+=vec3(.37,.67,.78)*(.6*glint+.32*rim);
 col=mist(bounceLight(col,norm,rd),rd,d)+rays(rd,d)*.63;
`
const lateral=`
 float u=max(.0,.33-p.x);
 float a=t*1.42-.16*sin(t*.57)-u*6.;
 float swing=.151*u*u*sin(a);
 p.z+=swing;
 norm.x+=norm.z*.151*u*(2.*sin(a)-u*6.*cos(a));
 p.x+=.23*u*swing*swing;
`
const vertical=`
 float u=max(.0,.31-p.x);
 float a=t*3.37+modelMatrix[3].x*.12-u*5.2;
 p.y+=.158*u*u*sin(a);
 norm.x+=norm.y*.158*u*(2.*sin(a)-5.2*u*cos(a));
`
const jet=`
 float u=max(0.,.14-p.x);
 float a=t*1.89-u*13.;
 p.z+=.077*u*sin(a+L.y*17.);
 p.y+=.084*u*cos(a+L.z*15.);
 p.yz*=1.+.041*sin(1.65*t-4.*p.x);
`
const pulse=`
 float a=t*2.31+modelMatrix[3].z;
 float u=max(0.,-p.y);
 p.xz*=1.+.12*sin(a-p.y*2.5);
 p.y+=.067*sin(a+.43)+.08*max(0.,p.y)*cos(a);
 p.xz+=u*vec2(.19*sin(a*.79+u*4.),.17*cos(a*.85+u*5.1));
`
const bellSkin=`
 float rim=pow(1.-abs(dot(rd,norm)),1.6);
 float radial=atan(L.z,L.x);
 float veins=pow(.5+.5*cos(radial*16.+sin(L.y*17.)),11.);
 float ring=1.-smoothstep(.006,.049,abs(L.y));
 float tint=.5+.5*cos((P.z-L.z)*.68);
 vec3 emit=mix(vec3(.22,.91,1.),vec3(.86,.48,1.),tint);
 col=emit*(.54+.41*veins+.78*rim+.38*ring);
 alpha=.32+.42*rim+.2*veins+.24*ring;
 if(B.x>.5){
  col=emit*(.94+.32*rim);
  alpha=B.x<1.5?.72:.47+.22*sin(58.*L.y);
 }
 col=mist(col,rd,d*.48)+rays(rd,d)*.28;
`
