import {buildDolphin} from './dolphin-detail.js'
import {buildWhaleShark} from './whale-shark.js'
import {buildMosasaur} from './mosasaur.js'
import {buildMoray} from './moray.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const {sin,cos,PI,sqrt}=Math,tau=2*PI
// Each section is [x,centre height,vertical radius,lateral radius].
// Fins have closed, tapered airfoil sections, with independent trailing edges.
export function wildLife({grid,paint,material,ellip,tube,atlas}){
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
 const finish=(name,skin,flex,extra={})=>{
  const geo=mergeGeometries(pieces)
  pieces.length=0
  geo.userData.species=name
  const mat=material(common+skin+finishSkin,flex,extra,{dermis:{value:atlas}},'uniform sampler2D dermis;')
  return [geo,mat]
 }
 const whaleShark=()=>buildWhaleShark({grid,paint,material,atlas,line,common,lateral})
 const dolphin=()=>buildDolphin({grid,paint,material,line})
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
 const moray=()=>buildMoray({grid,paint,material,atlas})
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
 return {whaleShark:whaleShark(),dolphin:dolphin(),mosa:buildMosasaur({grid,paint,material,ellip,tube,atlas}),squid:squid(),jelly:jelly(),moray:moray()}
}
const common=`
 vec2 uv=L.xy*vec2(1.,1.3)+vec2(.01,.73)*abs(L.z);
 float grain=fb(uv*213.);
 float blotch=fb(uv*36.)-.5;
 float stripe=1.-smoothstep(-.043,-.011,L.y+blotch*.018);
 float limb=step(.5,B.x);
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
const lateral=`
 float u=max(.0,.33-p.x);
 float a=t*1.42-.16*sin(t*.57)-u*6.;
 a+=swimMotion.x;
 float swing=.151*swimMotion.y*u*u*sin(a);
 p.z+=swing;
 norm.x+=norm.z*.151*swimMotion.y*u*(2.*sin(a)-u*6.*cos(a));
 p.x+=.23*u*swing*swing;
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
