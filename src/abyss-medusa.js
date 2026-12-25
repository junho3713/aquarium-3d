import {section} from './anatomy.js'

const {PI,cos,sin,round}=Math,tau=2*PI

// The two surfaces meet at the rounded, turned-under lip. Keep its
// outline identical at both detail levels so the filaments always fit.
const outer=[[0,.244],[.073,.238],[.15,.223],[.212,.198],[.268,.162],
 [.313,.121],[.337,.086],[.341,.064],[.34,.052],[.355,.018],
 [.357,-.008],[.348,-.039],[.336,-.054]]
const inner=[[0,.155],[.073,.15],[.149,.133],[.22,.106],[.269,.078],
 [.293,.052],[.311,.014],[.322,-.028],[.328,-.047],[.336,-.054]]

export function medusa(k,small=false){
 const {V,grid,add}=k
 // B.x runs along the cross section and U.y down its length. U.x
 // identifies the tissue. Weld the normal but retain both UVs at seams.
 function sheet(n,m,surface,tag,seed=0,pole=0){
  const g=grid(n,m,surface),normal=g.attributes.normal
  if(tag!==23)for(let j=0;j<=m;j++){
   const i=j*(n+1)
   const a=V().fromBufferAttribute(normal,i).add(V().fromBufferAttribute(normal,i+n)).normalize()
   normal.setXYZ(i,...a);normal.setXYZ(i+n,...a)
  }
  if(pole)for(let i=0;i<=n;i++)normal.setXYZ(i,0,pole,0)
  return add(g,(_,y,z,i)=>[i%(n+1)/n,seed,0],tag,(_,y,z,i)=>Math.floor(i/(n+1))/m)
 }
 const sectors=small?48:96
 function bell(i,v,inside=false){
  const a=tau*i/sectors,[radius,height]=section(inside?inner:outer,v)
  const rib=16*a+.18*sin(5*a)
  const scallop=.5+.5*cos(rib)
  const notch=(.5+.5*cos(8*a))**7
  const r=radius*(1+v*v*(.019*sin(3*a+.7*v)+.014*cos(8*a)+.012*cos(rib))-.052*v**7*notch)
  const y=height+v**6*(.031*notch-.018*scallop+.006*sin(5*a))
  return V(r*cos(a),y,r*sin(a))
 }

 // Folded reproductive tissue and a short four-lobed throat. Place the
 // inner organs first in the transparent pass so the bell glazes them.
 for(let i=0;i<4;i++){
  const a=i*PI/2+.197,c=cos(a),s=sin(a)
  sheet(small?5:8,small?12:23,(u,v)=>{
   const arc=(v-.5)*5.04
   const wrinkles=.964+.126*sin(57*v+tau*u+i)
   const size=(.002+.021*sin(PI*v)**.62)*wrinkles
   const lip=size*cos(tau*u)
   const r=.103+(.068+lip)*cos(arc),side=(.057+lip)*sin(arc)
   const y=.148-1.24*r*r+.93*size*sin(tau*u)+.006*cos(7*arc+i)
   return V(c*r-s*side,y,s*r+c*side)
  },22,i)
 }
 sheet(small?16:32,small?4:7,(u,v)=>{
  const a=tau*u,pleat=cos(4*a-.8+.31*sin(7*v))
  const radius=.029+.062*(1-v)**3+.028*v**4+.012*pleat
  return V(radius*cos(a),.168-.132*v+.014*v*v*pleat,radius*sin(a))
 },25)
 for(let i=0;i<4;i++){
  const length=.826+.062*sin(2.16*i+.94)
  sheet(small?4:7,small?26:54,(u,v)=>{
   const a=i*PI/2+.197+2.69*v+.287*sin(6*v+i)
   const fold=(small?42:61)*v+3.33*u+.46*sin(19*v+i)+i
   const span=.002+(.057+.088*sin(PI*v**.82))*(1-v)**.66
   const r=.014+.063*v+span*u*(1.09+.281*sin(fold))
   const side=span*(.429*u*cos(fold)+.117*sin(17*v+i))
   const y=.096-length*v+.029*u*u*sin(fold)*sin(PI*v)**.45
   return V(r*cos(a)-side*sin(a),y,r*sin(a)+side*cos(a))
  },23,i)
 }

 // The ribbon centreline starts on an exact lip vertex. Preserve the
 // transverse offset in B, allowing the shader to turn each fine strand
 // towards the camera while leaving the attachment point stationary.
 const count=small?24:32,pieces=small?13:23
 for(let i=0;i<count;i++){
  const spoke=1+i*sectors/count,a=tau*spoke/sectors,root=bell(spoke,1)
  const length=.146+.579*(.5+.5*sin(11.1*i+.27))**1.28
  const width=(side,v)=>side*(.00051+.00276*(1-v)**1.36)*(.94+.089*sin(22*v+i))
  const offset=(side,v)=>V(-sin(a),0,cos(a)).multiplyScalar(width(side,v))
  const strip=grid(1,pieces,(u,v)=>{
   const r=v*(.021*sin(9*v+4*a)+.041*cos(3.28*v+2.3*i)-.032)
   const w=v*(.024*cos(5*v+i)+.016*sin(12*v+3*a))
   return V(root.x+r*cos(a)-w*sin(a),root.y-v*length,root.z+r*sin(a)+w*cos(a))
    .add(offset(2*u-1,v))
  })
  add(strip,(_,y,z,j)=>offset(j%2?1:-1,Math.floor(j/2)/pieces).toArray(),24,
   (_,y,z,j)=>(j%2?1:-1)*(1+Math.floor(j/2)/pieces))
 }
 if(!small)for(let i=0;i<8;i++){
  const p=bell(i*sectors/8,1)
  sheet(6,4,(u,v)=>{
   const a=u*tau,r=.0075*sin(PI*v)**.67+.0002
   return V(p.x+r*cos(a),p.y+.005-.018*v,p.z+r*sin(a))
  },26,i)
 }

 const outside=small?10:16,inside=small?6:9
 const cap=(u,v)=>bell(round(u*sectors),v)
 const lining=(u,v)=>bell(round(u*sectors),v,true)
 const sub=sheet(sectors,inside,lining,21,0,-1).attributes.normal
 const shell=sheet(sectors,outside,cap,20,0,1).attributes.normal
 // Both patches were drawn pole to rim. Reverse the subumbrella's
 // normal before smoothing the join, including the last repeated vertex.
 for(let j=sectors+1;j<sub.count;j++)sub.setXYZ(j,-sub.getX(j),-sub.getY(j),-sub.getZ(j))
 for(let i=0;i<=sectors;i++){
  const a=inside*(sectors+1)+i,b=outside*(sectors+1)+i
  const n=V().fromBufferAttribute(sub,a).add(V().fromBufferAttribute(shell,b)).normalize()
  sub.setXYZ(a,...n);shell.setXYZ(b,...n)
 }
}

// Match the world-space jet in deepSea.animate. A short contraction
// starts in the bell, travels to the lip, then tugs the trailing tissue.
export const pulse=`
 float size=length(modelMatrix[0].xyz);
 float phase=t*(1.52+.61/size)+15.*size;
 bool filament=abs(U.x-24.)<.5;
 if(filament)p-=B;
 float lag=max(0.,.147-p.y);
 float cycle=phase+1.92*(p.y-.147);
 float pressure=.5+.5*sin(cycle-.247*cos(cycle));
 float effort=pressure*pressure;
 float k=clamp((.192-p.y)/.238,0.,1.);
 float skirt=k*k*(3.-2.*k);
 float stretch=1.038-(.073+.207*skirt)*effort;
 float lift=.014*skirt+effort*(.027-.054*skirt);
 float drag=max(0.,lag-.086);
 float eddy=3.87*drag-.51*phase;
 vec2 drift=drag*(.21+drag)*vec2(.154*sin(eddy+1.41*p.z),
   .122*cos(eddy*1.181+1.19*p.x));
 p.xz=p.xz*stretch+drift;
 p.y+=lift-.021*drag*effort;
 if(abs(U.x-23.)<.5){
  float curl=9.6*U.y-.731*phase+2.23*B.y;
  p.xz+=U.y*vec2(.023*cos(curl),.031*sin(curl));
  p.y+=.011*B.x*B.x*U.y*sin(curl+2.*U.y);
 }
 if(filament){
  float side=sign(U.y),width=length(B);
  U.y=abs(U.y)-1.;
  vec3 along=normalize(cross(norm,side*B));
  along.xz*=stretch;
  vec3 eye=normalize((cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix));
  vec3 crossbar=cross(along,eye);
  crossbar*=inversesqrt(max(.00001,dot(crossbar,crossbar)));
  float span=size*projectionMatrix[1][1]/max(.17,distance(cameraPosition,modelMatrix[3].xyz));
  float halfwidth=max(width,min(.0061,.00107/span));
  p+=crossbar*side*halfwidth;
  B=vec3(side,width/halfwidth,0.);
  norm=eye;
 }else{
  // Inverse transpose for the varying radial squeeze, so grazing
  // reflections follow the shoulder into the contraction.
  float slope=1.92*pressure*cos(cycle-.247*cos(cycle))*(1.+.247*sin(cycle));
  float gradient=-6.*k*(1.-k)/.238;
  float radial=-.207*gradient*effort-(.073+.207*skirt)*slope;
  norm.y=norm.y*stretch-radial*dot(norm.xz,L.xz);
  norm.xz*=1.+(.014-.054*effort)*gradient+(.027-.054*skirt)*slope;
 }
`

export const jellySkin=`
 float rim=pow(sat(1.+dot(norm,rd)),2.14);
 float v=U.y;
 float nearLens=smoothstep(.126,1.07,projectionMatrix[1][1]/max(.2,d));
 float farWater=smoothstep(3.35,8.73,d);
 float tintShift=.5+.5*sin(.721*P.x+1.53*P.z);
 vec3 blue=mix(vec3(.293,.709,.876),vec3(.499,.528,.915),tintShift);
 vec3 opal=mix(vec3(.713,.931,1.),vec3(.939,.879,1.),tintShift);
 vec3 rose=mix(vec3(1.,.579,.346),vec3(.969,.469,.557),tintShift);
 vec3 glow=vec3(.246,1.114,1.231);
 vec2 tissue=L.xy+L.z*vec2(.67,.71);
 vec4 cell=ns(32.*tissue);
 float grain=n(237.*tissue);
 float frost=.66*cell.x+.34*grain;
 if(U.x<21.5){
  float inside=step(20.5,U.x);
  float a=B.x*6.283185;
  float gate=smoothstep(.139,.358,v);
  float edge=smoothstep(.648,.977,v);
  // Main canals split above the shoulder. Narrower branches remain on
  // the inner lining instead of painting the same two patterns in depth.
  float path=8.*a+.137*sin(5.*a+11.*v)+.081*sin(3.*a-34.*v)+.053*(cell.g-.5);
  float s=sin(path);
  float offshoot=abs(s)-.715*smoothstep(.323,.633,v);
  float fork=abs(abs(offshoot)-.172*smoothstep(.657,.839,v));
  float branch=mix(min(fork,abs(s)),abs(s),smoothstep(-.06,.06,cos(path)));
  float vessel=mix(abs(s),branch,inside);
  float aa=clamp(fwidth(s)*.533,.016,.86);
  float canal=(1.-smoothstep(.018,.069+aa,vessel))*.113/(.098+aa);
  canal*=gate*(1.-smoothstep(.898,.978,v));
  float margin=1.-smoothstep(.005,.013+fwidth(v),abs(v-.942));
  float muscle=.5+.5*sin(v*219.+1.54*sin(8.*a+4.53*v)+.434*cell.b);
  muscle*=edge*(1.-smoothstep(.907,.958,v))*nearLens;
  float fleck=smoothstep(.819,.947,grain)*gate*nearLens;
  float vein=canal*(.21+.79*inside);
  float wash=.5+.5*sin(2.*a-1.17*t+.661*sin(3.*a+.82*t)+P.z);
  float spark=wash*wash*(.41+.59*cell.y);
  float trace=.5+.5*sin(11.*v-2.23*t+.671*cos(3.*a+.272*t));
  float flare=vein*(.168+.594*trace)+margin*(.078+.969*spark);
  float lamp=sat(dot(reflect(rd,norm),normalize(vec3(-.54,.772,.354))));
  float shine=(.271*pow(lamp,11.)+.543*pow(lamp,83.))*(1.-inside);
  vec3 skin=mix(blue,opal,.079+.328*rim+.191*cell.r+.176*vein);
  skin*=.689+.254*frost+.093*top;
  skin=mix(skin,rose,.416*inside*(1.-smoothstep(.13,.51,v)));
  col=skin+glow*(.61*flare+.088*edge+.119*muscle)+opal*(.312*rim+.256*fleck+shine);
  float density=.063+.051*frost+.349*rim+.063*edge+.139*fleck+.073*muscle;
  alpha=density*(1.-.53*inside)+.282*vein+.148*margin+.179*flare+.38*shine;
  if(picking>.5&&inside<.5)alpha=1.;
 }else if(U.x<22.5){
  float folds=.5+.5*sin(93.*v+6.283185*B.x+1.51*cell.g+B.y);
  col=mix(rose,opal,.263+.093*rim)*(.736+.277*folds+.163*frost);
  alpha=.34+.223*folds+.094*rim;
 }else if(U.x<23.5){
  float fringe=smoothstep(.618,.967,B.x);
  float vein=1.-smoothstep(.013,.124,abs(B.x-.106));
  float fold=.5+.5*sin(76.*v+12.*B.x+B.y+2.19*cell.z);
  float flicker=.5+.5*cos(19.*v-.84*t+B.y+1.718*cell.g);
  vec3 silk=mix(blue,opal,.362+.348*frost);
  col=mix(silk,rose,.477*fringe+.251*fold)*(.674+.284*frost+.211*rim);
  col+=glow*(.131*vein+.156*fringe*flicker);
  alpha=(.127+.116*fold+.157*rim+.138*fringe+.103*vein)*(1.-smoothstep(.76,1.04,v));
 }else if(U.x<24.5){
  float cable=1.-smoothstep(.211,1.,abs(B.x));
  float sheen=.5+.5*cos(85.*v+51.*L.x+6.1*L.z);
  col=mix(blue,opal,.314+.36*sheen)+.115*cable;
  alpha=(.329+.371*cable)*(.351+.649*B.y)*(1.-smoothstep(.661,1.041,v));
 }else if(U.x<25.5){
  float fluting=.5+.5*cos(50.26548*B.x+3.1*v);
  col=mix(rose,opal,.39+.261*fluting)*(.713+.349*frost);
  alpha=.18+.116*fluting+.171*rim;
 }else{
  float signal=.5+.5*sin(1.571*B.y-1.17*t+P.z);
  col=mix(opal,glow,signal)+.147*rim;
  alpha=.39+.46*signal*signal;
 }
 col*=vec3(1.)+vec3(1.23,.927,.311)*mood.y;
 if(picking<.5)alpha=min(.931,alpha)*(1.-.854*farWater);
`
