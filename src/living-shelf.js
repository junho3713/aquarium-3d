import {marineGLSL} from './coastal-surface.js'
import {foliose} from './reef-colonies.js'

// The three seats are part of the limestone. The animal and the bearing
// surface use the same slope, so all five rays can settle on the rock.
export const seats={
 'tree-worms':[0,.018,.367,.035,.178],
 'sea-urchin':[.568,.061,.398,.352,.15],
 'blue-star':[-.545,.047,.451,.792,.144]
}

const {PI,sin,cos,pow,max,min}=Math,turn=2*PI

// Shallow stone shelves. A narrow, flat interior gives way to a crumbling
// rim and undercut layers. Preserve the same vertical section at the seam.
function shelf(k,[x,y,z],rx,rz,h,seed,slope=0,seat=false){
 const {V,grid,add}=k
 const g=grid(seat?39:32,15,(u,v)=>{
  const a=u*turn,m=sin(a*5+seed)+.58*cos(8*a+1.24*seed)+.33*sin(17*a-seed)
  const q=.5-.5*cos(v*PI)
  const r=v<.47?1.99*v:1.02-.37*pow((v-.47)*1.89,1.88)
  const top=min(1,max(0,(v-.31)*5.37))
  const shell=max(0,r*(1+(.045*m+.044*cos(3*a-seed))*(seat?top:1)))
  const chip=sin(a*17+3.4*seed+q*4)+.47*cos(a*25+seed)+.28*sin(a*7+8.7*q)
  const fold=.86+.068*m+.08*cos(4*turn*v+m)+.031*chip
  const edge=seat?top:r
  const width=shell*(seat?1+top*(fold-1):fold)
  const lip=-h*pow(max(0,(q-.32)/.68),.883)
  const y=lip+edge*(seat?.008:.029)*(m+.48*chip)-.072*top*max(0,m-1.1)
  return V(rx*width*cos(a),y,rz*width*sin(a))
 })
 g.rotateX(slope).translate(x,y,z)
 const c=k.pick([[.34,.281,.215],[.338,.291,.269],[.268,.297,.235],[.239,.249,.208]])
 return add(g,c,0,(x,y,z,i)=>.53+.45*cos(min(1,Math.floor(i/(seat?40:33))/15)*1.59))
}

const shelfSkin=marineGLSL+`
 uniform sampler2D microReef;
 vec3 tubeSkin(vec2 uv){
  vec2 texel=1.-abs(mod(uv,2.)-1.);
  return textureGrad(microReef,vec2(.514,.014)+.472*texel,.472*dFdx(uv),.472*dFdy(uv)).rgb;
 }
 float armShade(vec2 uv){
  float branch=mod(floor(.5+(atan(uv.x,uv.y+.00001)-.309)*.795775),5.);
  float az=.309+branch*1.256637;
  float k=sin(az),j=cos(az);
  float radius=branch<.5?.132:branch<1.5?.125:branch<2.5?.128:branch<3.5?.121:.129;
  float curl=branch<.5?-.013:branch<1.5?.015:branch<2.5?-.008:branch<3.5?-.016:.012;
  float reach=dot(uv,vec2(k,j));
  float m=clamp(reach/radius,0.,1.);
  float curve=m*m*(curl+.0042*sin(5.78*m+2.*branch));
  vec2 delta=vec2(reach-min(radius-.009,reach),dot(uv,vec2(j,-k))-curve);
  float w=.023-.008*m;
  float d=dot(delta,delta)/(w*w);
  return (.88-.138*m)*exp(-.86*d);
 }
`

const finish=`
 float kind=floor(U.x+.5);
 vec2 q=L.xy+vec2(.411,-.531)*L.z;
 float v=fb(5.54*q+.84*L.xz);
 float skin=fb(q*51.2+.27*v);
 float grain=n(q*401.81);
 vec3 face=norm;
 float key=.71;
 vec3 color=B;
 float sheen=.0;
 float glow=0.;
 if(kind<.5){
  vec3 rock=surfaceScan(vec2(0.,1.),P*vec3(2.13,2.61,2.19)+.016*v,norm);
  vec3 moss=surfaceScan(vec2(1.),P*vec3(2.72,2.55,2.24)-.012*skin,norm);
  float grainRock=valueOf(rock);
  float grass=smoothstep(.495,.714,.57*v+.336*skin+.11*top+.22*grainRock);
  float groove=sin(74.*L.y+4.*v+2.*skin+3.7*grainRock);
  float pore=n(q*171.+.949*grain);
  float holes=smoothstep(.636,.82,.49*skin+.63*pore);
  float rust=smoothstep(.691,.849,rock.r+.42*v-.17*grass);
  float graphite=1.-smoothstep(.074,.186,abs(groove));
  face=microNormal(P,norm,.008*grainRock+.0028*skin+.0008*grain-.002*holes-.00084*graphite);
  color=(B*(.649+.46*v)+rock*.197)*(.38+1.43*rock);
  color=mix(color,vec3(.466,.228,.307)*(.31+1.86*grainRock),rust);
  color=mix(color,moss*(.64+.63*B),grass*.79);
  color*=U.y*(.66+.38*skin+.21*grain-.158*graphite-.519*holes);
  color+=vec3(.189,.121,.084)*smoothstep(.68,.92,grain)*smoothstep(.51,.8,v);
  // Contact penumbrae on each of the inclined bearing surfaces.
  vec3 e=L-vec3(.568,.061,.398),f=L-vec3(-.545,.047,.451);
  color*=1.-.843*exp(-303.*dot(e,e))-.472*exp(-117.*dot(f,f));
  if(dot(f,f)<.029){
   vec2 plane=vec2(f.x,dot(f.yz,vec2(-.7118,.7024)));
   float contact=armShade(plane);
   color*=1.-contact*(1.-smoothstep(.019,.062,abs(dot(f.yz,vec2(.7024,.7118)))));
  }
  vec3 r=L-vec3(-.89,.208,-.22),s=L-vec3(.84,.144,-.24);
  color*=1.-.641*exp(-68.*min(dot(r,r),dot(s,s)));
  vec3 h=L-vec3(0.,.018,.367);
  color*=1.-.72*exp(-52.*dot(h,h));
 }else if(kind<1.5){
  float outside=1.-smoothstep(.579,.763,U.y);
  float collar=exp(-1920.*pow(abs(U.y-.59),2.));
  vec3 scan=tubeSkin(q*4.26+.028*skin);
  float pulp=valueOf(scan);
  float pore=smoothstep(.612,.862,.58*n(q*445.+.508*skin)+.58*skin);
  color=mix(color,scan,.416)*(.57+.39*skin+.25*grain+.45*pulp-.52*pore);
  color+=vec3(.148,.131,.054)*collar;
  color*=(.081+.919*outside)*(.327+.673*smoothstep(.063,.481,U.y));
  face=microNormal(P,norm,.0028*pulp+.0014*skin-.0011*pore+.00037*grain);
  glow=.089*outside;
 }else if(kind<2.5){
  float stripe=cos(U.y*121.+4.3*skin+grain);
  float rim=smoothstep(.888,.996,U.y);
  float pits=n(q*341.);
  face=microNormal(P,norm,.002*skin+.0006*pits);
  color*=.332+.491*U.y+.053*stripe+.249*skin+.15*pits;
  color+=vec3(.244,.165,.088)*rim;
  glow=.09*U.y;
 }else{
  float rib=.5+.5*cos(113.097*B.y+.54*skin);
  float mouth=1.-smoothstep(.0,.186,B.x);
  vec3 disk=mix(vec3(.44,.298,.102),vec3(.269,.507,.283),B.z);
  color=mix(vec3(.421,.165,.073),disk,smoothstep(.166,.724,B.x));
  color+=vec3(.259,.219,.091)*exp(-344.*pow(abs(B.x-.31),2.));
  color=mix(color,vec3(.618,.809,.419),.712*smoothstep(.868,1.,B.x));
  color*=(.622+.241*rib+.311*skin-.532*mouth)*(.298+.702*U.y);
  color+=vec3(.107,.133,.085)*grain*U.y;
  glow=.163*B.x;
 }
 float light=sat(dot(face,sun));
 float shadow=passingShade(P);
 float ca=caustic(P,2.14);
 key=.437+.37*sat(face.y)+.51*light+.201*sat(dot(-rd,face));
 sheen=.064*pow(sat(1.+dot(rd,face)),3.);
 col=color*(key+.348*ca+.31*glow)*(1.-.489*shadow)+vec3(.193,.429,.574)*sheen;
 col=mist(col,rd,d)+rays(rd,d)*.61;
`

export function limestoneWall(k,material){
 const {V,add,grid,roll,pick}=k
 for(const [x,y,z,w,r,h] of [
  [0,-.14,-.19,1.69,1.02,3.72],[-1.19,-.21,-.3,.851,.73,3.49],
  [1.14,-.135,-.366,.918,.88,3.67],[.84,.181,-.24,.747,.519,.688],
  [-.89,.236,-.22,.68,.536,.764],[-.262,.037,-.087,.613,.551,.482],
  [.224,-.091,.41,.625,.344,.561],[1.24,.023,.294,.55,.437,.65],
  [-1.216,.005,.26,.566,.451,.709],[-.933,-.172,.363,.33,.337,.441],
  [-1.686,.093,.155,.468,.343,.626],[1.77,.108,.249,.427,.385,.782]
 ])shelf(k,[x,y,z],w,r,h,roll(0,8))
 for(const [x,y,z,tilt,r] of Object.values(seats)){
  // Lift the back edge of the sloping shelves inside the body of stone.
  shelf(k,[x,y,z],1.99*r,1.79*r,.44,roll(0,13),tilt,true)
 }
 const sponge=[[.878,.263,.098],[.836,.375,.133],[.612,.249,.291],[.843,.501,.19]]
 function tubes(x,y,z,count,scale){
  const tint=pick(sponge)
  for(let i=0;i<count;i++){
   const angle=i*2.4,r=scale*roll(.019,.047)
   const h=scale*roll(.143,.294),reach=.037*scale*Math.sqrt(i)
   const ax=cos(angle)*reach,az=sin(angle)*reach
   const n=25,m=16,crest=roll(.79,1.16)
   const g=grid(n,m,(u,v)=>{
    const a=turn*u,row=Math.round(v*m)
    const s=[0,.146,.257,.39,.52,.627,.734,.856,.928,.989,1,.97,.904,.807,.655,.49,.445][row]
    const rim=[.72,.79,.87,.93,1,1.07,1.08,1.02,.954,.923,.849,.731,.689,.64,.573,.383,0][row]
    const fold=sin(3*a+2.9*i+s)+.47*sin(7*a-i)+.357*cos(12*a-4*s)
    const w=r*rim*(1+.077*fold+.031*sin(4*a+8*s)+s*(crest-1))
    const height=y+h*s+r*s*(.061*fold+.186*cos(a+angle)+.056*sin(2*a-i))
    return V(x+ax*(1+.837*s)+w*cos(a)+.17*r*sin(s*5),height,z+az*(1+.766*s)+w*sin(a))
   })
   add(g,k.tint(tint,roll(.563,1.066)),1,(_,y,z,i)=>Math.floor(i/(n+1))/m)
  }
 }
 tubes(-.35,-.14,.135,7,.99);tubes(1.208,-.121,.369,8,1.37)
 tubes(.314,-.107,.271,5,.811);tubes(-1.31,-.127,.318,9,1.52)
 tubes(-.118,-.149,-.065,5,.753)
 const plates=[[.677,.243,.169],[.718,.435,.168],[.396,.51,.26],[.544,.247,.297]]
 for(const [x,z] of [[-.855,.31],[.856,.296],[-1.5,.132],[1.589,.244]]){
  const color=pick(plates)
  for(let i=0;i<8;i++){
   const ang=roll(-2,2)
   const p=V(x+.079*cos(ang)+.042*i*Math.sign(x),-.173+.038*i,z+.096*sin(ang))
   const g=foliose(grid,p,roll(.136,.281),ang+2.37*i,.133*ang,35,8)
   const uv=g.attributes.uv
   add(g,k.tint(color,roll(.731,1.091)),2,(x,y,z,j)=>uv.getY(j))
  }
 }
 const rock=k.flush(null,false,material(finish,'',{},{},shelfSkin))
 // Curved, fringed oral discs in small mats on the unoccupied top edges.
 for(const [x,y,z] of [[-.286,.004,.437],[.285,-.013,.443],[-.848,-.028,.39],[.967,.012,.441]]){
  // A colony grows on a common encrusting pad. Each tilted disc carries
  // two ranks of tapering tentacles, one upright and one curving down.
  const hue=roll(.28,.98)
  shelf(k,[x,y-.014,z+.022],.186,.161,.269,roll(0,12),.29,true)
  for(let j=0;j<15;j++){
   const cx=x+.026*Math.sqrt(j)*cos(2.4*j),cz=z+.024*Math.sqrt(j)*sin(2.4*j)
   const cy=y+roll(.006,.052)-j*.00087,r=roll(.013,.023),n=36
   const angle=roll(.44,1.26),twist=roll(-.579,.615)
   const radial=[0,.126,.238,.617,.73,.635,.561,.74],h=[-.064,.016,.074,.108,.081,-.189,-.59,-2.87]
   const p=(u,i)=>{
    const a=turn*u,w=r*radial[i],z=w*sin(a),x=w*cos(a)
    const f=sin(a*4+j)*.069+cos(a*7-2*j)*.027
    const l=i<6?1:i===6?.679:.067
    const y=r*(h[i]+f*radial[i])+min(0,h[i]+.737)*.011
    const t=angle*l,s=twist*l
    const dx=x*cos(s)-y*sin(s),dy=x*sin(s)+y*cos(s)
    return V(cx+dx,cy+dy*cos(t)-z*sin(t),cz+dy*sin(t)+z*cos(t))
   }
   const g=grid(n,7,(u,v)=>p(u,Math.round(v*7)))
   add(g,(_,y,z,i)=>[radial[Math.floor(i/(n+1))],i%(n+1)/n,hue],3,(_,y,z,i)=>1-Math.max(0,Math.floor(i/(n+1))-4)*.324)
   const base=V(cx,cy,cz),axis=V(-sin(twist),cos(twist)*cos(angle),cos(twist)*sin(angle))
   const fringe=grid(n*2,2,(u,v)=>{
    const a=Math.round(u*n*2),root=p(Math.floor(a/2)/n,4)
    const d=root.clone().sub(base).normalize(),side=d.clone().cross(axis)
    return root.addScaledVector(d,v*r*(.27+.15*sin(a*2.74)))
     .addScaledVector(axis,v*r*((a%4<2?.391:-.05)+.116*v+.092*sin(a)))
     .addScaledVector(side,r*(a%2-.5)*.127*(1-v))
   })
   const idx=[]
   for(let a=0;a<n*2;a+=2)for(let i of [a,a+2*n+1])idx.push(i,i+1,i+2*n+1,i+1,i+2*n+2,i+2*n+1)
   fringe.setIndex(idx);fringe.computeVertexNormals()
   add(fringe,(_,y,z,i)=>[.827+.105*Math.floor(i/(2*n+1)),i%(2*n+1)/(2*n),hue],3)
  }
 }
 const mat=k.flush(null,false,rock.material)
 return {rock,mat}
}
