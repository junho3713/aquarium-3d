import * as T from 'three'
import {sculpt,tau,ease} from './brook-kit.js'

const {abs,cos,sin,exp,sqrt,PI,max,min}=Math
const rock=[.31,.315,.28],granite=[.48,.466,.407],wood=[.273,.183,.125]
const vermilion=[.678,.181,.092],iron=[.121,.142,.127],brass=[.775,.53,.219]
const river=-6.52,half=3.13
const crown=x=>2.92-.084*x*x
const moss=[.233,.35,.106]

// The two abutments grow out of the same sloping bed as the swimming
// channel. A low stream continues under the arch, between the banks.
export function gardenBed(x,z,floor){
 const side=ease(1.48,3.17,abs(x+.17*sin(2.46*z)))
 const shore=5.36+.22*cos(x*2.38)+.12*sin(x*5.64)-.56*ease(4.1,6.71,abs(x))
 const slope=ease(shore-1.04,shore+.63,-z)
 const pool=1.21+.14*sin(x*4.1+z)+.04*cos(x*6.36-z*4)
 const mound=2.075+.075*sin(3.07*x+z*2.64)+.096*sin(x*2.2-.93*z)
 const hill=ease(6.89,8.32,-z)*(.35+.48*side+.168*sin(x*2.46))
 const path=exp(-((z-river)**2)*4.7)
 const bank=mound+(2.04-mound)*path
 return floor+slope*(pool+(bank-pool)*side+hill-floor)
}

function bridge(k){
 // Continuous curved stringers and two sets of rails. For the narrow
 // joints between boards, rotate each plank to the local deck tangent.
 const {box,rod,V}=k
 function beam(z,y,w,h,tint){
  const g=new T.BoxGeometry(2*half,h,w,36,1,1),p=g.attributes.position
  for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+crown(p.getX(i)))
  g.computeVertexNormals()
  k.add(g.translate(0,y,z),tint,9)
 }
 const pitch=2*half/42
 for(let j=0;j<42;j++){
  const x=(j-20.5)*pitch
  const plank=new T.BoxGeometry(pitch*sqrt(1+(.168*x)**2)-.004,.084,1.17)
  k.add(plank.rotateZ(Math.atan(-.168*x)).translate(x,crown(x),river),k.tint([.46,.254,.143],k.roll(.85,1.14)),10)
 }
 for(const s of [-1,1]){
  const edge=river+s*.558
  beam(edge,-.086,.114,.217,[.435,.091,.045])
  beam(edge+s*.056,-.159,.029,.032,iron)
  beam(edge,.064,.104,.087,vermilion)
  beam(edge,.268,.053,.064,vermilion)
  beam(edge,.538,.096,.091,vermilion)
  beam(edge,.596,.103,.027,[.31,.069,.034])
  for(let j=-5;j<=5;j++){
   const x=j*.61,y=crown(x),post=j%2!==0,w=post?.105:.063
   box(x,y+.306,edge,w,post?.711:.474,w,vermilion,9)
   if(!post)continue
   for(const lift of [.119,.641])box(x,y+lift,edge,.126,.046,.13,iron,11)
   rod(V(x,y+.664,edge),V(x,y+.723,edge),.069,brass,11,.05,10)
   k.add(new T.SphereGeometry(.065,10,6).scale(1,1.32,1).translate(x,y+.78,edge),iron,11)
   if(s>0)box(x,y-.174,river, .104,.083,1.41,wood,10)
  }
  for(let j=0;j<4;j++){
   const x=s*(2.87+j*.218)
   box(x,1.601,river,.211,.805,1.473,k.tint(rock,k.roll(.9,1.17)),1)
  }
  for(let j=0;j<7;j++){
   const x=s*(3.39+j*.416),z=river-j*j*.028
   const y=gardenBed(x,z,.25)
   const g=new T.CylinderGeometry(.25,.269,.14,7).rotateY(j*1.83).scale(1,1,1.85)
   k.add(g.translate(x,y+.006,z),k.tint(granite,k.roll(.71,1.05)),1)
  }
 }
}

function lantern(k,x,y,z,scale){
 // A flared stone roof with lifted corners, a turned pedestal, and
 // a recessed lamp inside a pierced granite housing.
 const {add,grid,box,rod,V}=k
 const at=h=>V(x,y+h*scale,z)
 const drum=(lo,hi,r,b=r,n=12)=>rod(at(lo),at(hi),r*scale,granite,13,b*scale,n)
 drum(-.21,.106,.367,.347,8)
 drum(.106,.217,.297,.158)
 drum(.214,.764,.119,.098,8)
 drum(.653,.722,.137,.139)
 drum(.763,.887,.139,.351,8)
 drum(.882,.963,.353,.34,8)
 drum(.959,.996,.284,.239,8)
 box(x,y+1.173*scale,z,.307*scale,.348*scale,.302*scale,[1,.694,.315],7)
 for(const a of [-1,1])for(const b of [-1,1]){
  box(x+.198*a*scale,y+1.17*scale,z+.198*b*scale,.074*scale,.372*scale,.074*scale,granite,13)
 }
 for(const i of [-1,0,1]){
  box(x+.081*i*scale,y+1.174*scale,z+.168*scale,.014*scale,.359*scale,.014*scale,iron,11)
 }
 drum(1.333,1.376,.25,.32,8)
 for(let j=0;j<4;j++){
  const a=j*PI/2
  add(grid(10,7,(u,v)=>{
   const r=.436*(1-.93*v),d=(2*u-1)*r
   return [x+scale*(cos(a)*d-sin(a)*r),y+scale*(1.382+.337*v*v+.42*d*d),z+scale*(sin(a)*d+cos(a)*r)]
  }),granite,13)
 }
 drum(1.357,1.408,.444,.473,8)
 drum(1.605,1.702,.118,.087)
 drum(1.701,1.781,.064,.119)
 drum(1.78,1.935,.119,.013)
}

// Hundreds of small plants and sprays share an indexed vertex buffer.
// Each takes a different direction, including when seen straight down.
function foliage(k){
 const {roll}=k
 const positions=[],colors=[],indices=[],shade=[]
 function quad(a,b,c,d,tint,value){
  const i=shade.length
  positions.push(...a,...b,...c,...d)
  colors.push(...tint,...tint,...tint,...tint)
  shade.push(value*.54,value*.54,value,value)
  indices.push(i,i+1,i+2,i,i+2,i+3)
 }
 function tuft(x,y,z,height,c,blades=16){
  for(let j=0;j<blades;j++){
   const a=j*2.4+roll(-.3,.3),ca=cos(a),sa=sin(a),h=height*roll(.53,1.25)
   const w=h*roll(.031,.094),bend=roll(.28,1.04)
   const px=x+.132*h*ca,pz=z+.132*h*sa
   const color=k.tint(c,roll(.72,1.23))
   const leaf=(u,l)=>[px+u*u*h*bend*ca-l*w*sa,y+h*(u-.397*u*u*bend),pz+u*u*h*bend*sa+l*w*ca]
   const a1=leaf(.58,1),b1=leaf(.58,-1)
   quad(leaf(0,.47),leaf(0,-.47),b1,a1,color,.79)
   quad(a1,b1,leaf(1,-.02),leaf(1,.02),color,1.24)
  }
 }
 function finish(){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setIndex(indices)
  g.computeVertexNormals()
  k.add(g,(x,y,z,i)=>colors.slice(i*3,i*3+3),14,(x,y,z,i)=>shade[i])
 }
 return {tuft,finish}
}

// Petals are carried by twigs, with their own planes of growth. Encode
// the two local coordinates of each blossom in the tint attribute.
function cherryTrees(k){
 const {line}=sculpt(k)
 const {roll}=k
 const xyz=[],indices=[],coords=[],lights=[]
 function spray(x,y,z,w,h,d){
  for(let j=0;j<58;j++){
   const a=j*2.39996,alt=roll(-1,1),r=sqrt(1-alt*alt)*roll(.43,1.1)
   const px=x+r*w*cos(a),py=y+h*alt,pz=z+r*d*sin(a)
   const axis=roll(0,tau),pitch=roll(-.24,1.65),size=roll(.043,.115)
   const c=size*cos(axis),s=size*sin(axis),up=cos(pitch),out=sin(pitch)
   const tone=roll(.09,.91),light=roll(.87,1.05)*(.85+.156*alt+.09*r)
   const i=xyz.length/3
   for(let n=0;n<4;n++){
    const u=n===0||n===3?-1:1,v=n<2?-1:1
    xyz.push(px+c*u-s*v*out,py+size*v*up,pz+s*u+c*v*out)
    coords.push(u,v,tone);lights.push(light)
   }
   indices.push(i,i+1,i+2,i,i+2,i+3)
  }
 }
 const bark=[.242,.173,.144]
 for(const side of [-1,1]){
  const x=side<0?-5.26:5.64,z=side<0?-6.03:-6.74
  const at=([dx,y,dz,r])=>[x-side*dx,y,z+dz,r]
  const trunk=side<0?
    [[0,1.73,0,1.66],[.124,2.28,.029,1.07],[.038,2.69,.026,.87],[.235,3.14,-.058,.68],[.203,3.61,-.114,.44],[.673,4.23,-.34,.06]]:
    [[0,1.65,0,1.63],[-.018,2.29,.117,1.03],[.254,2.76,.169,.88],[.469,3.27,.073,.55],[.387,3.76,.229,.39],[.553,4.138,.634,.05]]
  line(trunk.map(at),.219,bark,3,10,4)
  for(let j=0;j<6;j++){
   const a=tau*j/6
   line([trunk[1],[.364*cos(a),2.032,.338*sin(a),.74],[.757*cos(a+.16),1.93,.673*sin(a+.16),.1]].map(at),.11,bark,3,6,2)
  }
  // Alternate a long branch leaning towards the span and shorter
  // upright leaders. Leave an opening above each lantern.
  const tips=side<0?
   [[2,1.3,3.3,-.38,2.84,3.99,-.32],[3,.998,3.92,.18,1.96,4.62,.33],
    [2,-.82,3.25,.63,-1.35,3.55,1.28],[3,-.65,3.67,-.47,-1.12,4.4,-.59],
    [4,.49,4.3,-.12,.32,4.83,-.35],[3,.24,3.787,.65,.68,4.11,1.06],
    [3,.99,3.64,-.89,1.15,4.21,-1.56],[2,-.28,2.94,1.1,-.84,3.1,1.64]]:
   [[2,1.73,3.13,-.47,3.32,3.57,-.63],[3,1.49,3.85,.53,2.71,4.18,1.17],
    [4,1.18,4.18,-.37,1.74,4.73,-.68],[3,-.27,3.68,-.44,-.92,4.2,-.78],
    [2,-.68,3.12,.766,-1.055,3.67,1.49],[4,.264,4.3,.64,.69,4.72,1.16],
    [2,.14,3.03,1.11,.29,3.52,2.29],[3,.81,3.82,-.68,1.22,4.16,-1.22]]
  for(const [start,u,h,v,X,Y,Z] of tips){
   const [a,b,c]=trunk[start]
   const limb=[[a,b,c,1],[.58*a+.42*u,b+(h-b)*.62,.52*c+.48*v,.833],[u,h,v,.573],
    [u*.51+X*.49,h+(Y-h)*.35,.58*v+.42*Z,.311],[X,Y,Z,.047]]
   line(limb.map(at),start===2?.118:.083,bark,3,7,3)
   for(let j=0;j<8;j++){
    const [ax,ay,az]=limb[j<2?2:3]
    const f=roll(.35,1.21)
    const tx=ax+f*(X-ax)+roll(-.51,.468),ty=min(4.93,ay+f*(Y-ay)+roll(-.34,.301)),tz=az+f*(Z-az)+roll(-.63,.634)
    const twig=at([tx,ty,tz,.17])
    line([at([ax,ay,az,1]),at([.47*ax+.53*tx,ty+roll(-.22,.07),.4*az+.6*tz,.59]),twig],.026,bark,3,4,2)
    spray(twig[0],ty,twig[2],roll(.268,.465),roll(.129,.239),roll(.251,.393))
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setIndex(indices)
 g.computeVertexNormals()
 k.add(g,(x,y,z,i)=>coords.slice(i*3,i*3+3),12,(x,y,z,i)=>lights[i])
}

function waterLilies(k){
 const {roll,grid,add}=k
 for(const [cx,cz,count] of [[-4.87,-4.198,12],[-3.04,-4.95,7],[4.61,-4.31,11],[5.87,-2.93,6],[-5.67,-2.21,5]]){
  for(let j=0;j<count;j++){
   const a=2.39996*j,x=cx+.317*sqrt(j)*cos(a),z=cz+.243*sqrt(j)*sin(a)
   const r=roll(.108,.24),h=1.847+.006*sin(2.74*j),seed=roll(-PI,PI)
   add(grid(15,2,(u,v)=>{
    const t=seed+u*5.98,dist=r*(.024+v)*(.951+.042*cos(7*t))
    return [x+cos(t)*dist,h+.012*v*v+.005*sin(t*3),z+sin(t)*dist]
   }),[.243,roll(.353,.535),.112],4)
  }
  if(count<7)continue
  for(let j=0;j<16;j++){
   const a=j*2.4,r=.132-j*.004,h=.037+j*.0044
   add(grid(3,3,(u,v)=>{
    const w=.047*(2*v-1)*sin(PI*u),l=r*u
    return [cx+l*cos(a)-w*sin(a),1.866+h*u*u+.006*abs(2*v-1),cz+l*sin(a)+w*cos(a)]
   }),(x,y)=>[.981,.616+1.62*(y-1.85),.701+1.356*(y-1.85)],5)
  }
 }
}

export function garden(k){
 const {roll,grid,add}=k
 const leaf=foliage(k)
 function stone(x,y,z,w,h,d,shade){
  // Wide fractured shoulders, slanted seams and flattened tops.
  const cut=roll(-.4,.4),phase=roll(0,tau)
  add(grid(9,5,(u,v)=>{
   const a=u*tau,b=a+phase,t=2*v-1
   const radius=(1-.61*t*t+.108*cos(5*b+.33*v)+.086*sin(3*a+phase)-.047*t)*min(1,5*v,5*(1-v))
   return [x+w*(radius*cos(a)+.22*t*sin(phase)),y+h*(t+radius*(cut*cos(b)+.12*sin(3*b))),z+d*(radius*sin(a)+.13*t*cos(phase))]
  }),k.tint(rock,shade),15,(x,H)=>.744+.381*min(1,(H-y)/h))
 }
 // Protect the open channel and the lane above the turtle tracks.
 for(let j=0;j<53;j++){
  const x=roll(-6.85,6.85),z=roll(-6.22,-5.046),y=gardenBed(x,z,.24)
  const r=roll(.092,.412)
  if(abs(x)<1.2&&j%4!==0)continue
  stone(x,y-.071,z,r,r*roll(.46,.91),r*.77,roll(.89,1.46))
  if(j%2===0)leaf.tuft(x,y-.026,z+.132,roll(.161,.492),[.185,.362,.116],11)
 }
 for(let j=0;j<41;j++){
  const x=roll(-6.91,6.91),z=roll(-8.14,-7.71)
  if(abs(x)<1.42)continue
  const r=roll(.4,.89)
  stone(x,gardenBed(x,z,.25)-.04,z,r,r*roll(.63,1.45),.55,roll(.5,.95))
 }
 for(const s of [-1,1]){
  for(let j=0;j<27;j++){
   const x=s*roll(2.05,6.96),z=roll(-6.12,-4.99)
   const y=gardenBed(x,z,.251)
   const r=roll(.203,.669)
   stone(x,y-.049,z,r,.72*r,.69*r,roll(.76,1.19))
   leaf.tuft(x+.156,y,z-.171,roll(.241,.601),moss,13)
  }
  for(let j=0;j<45;j++){
   const x=s*roll(1.46,6.965),z=roll(-8.29,-7.136),y=gardenBed(x,z,.25)
   leaf.tuft(x,y-.068,z,roll(.26,.913),[.23,.378,.082],12)
  }
  for(let j=0;j<31;j++){
   const x=s*roll(5.283,6.95),z=roll(-4.93,-.518)
   // Low runners below the fish, taller blades behind the back turn.
   const tuft=roll(.232,.964)*(.302+.698*ease(4.04,4.88,-z))
   leaf.tuft(x,gardenBed(x,z,.23)-.047,z,tuft,[.158,.356,.135],8)
  }
  // Build up a broad seat under each stone lantern.
  const x=s<0?-3.762:3.891,z=s<0?-5.421:-5.617
  stone(x,1.745,z,.688,.382,.569,1.055)
  lantern(k,x,2.095,z,s<0?.786:.683)
 }
 // A narrow stepped runnel behind the span. The two lips land on
 // separate rock shelves, and the last sheet ends inside the pool.
 stone(.22,2.09,-8.21,.841,.707,.466,.81)
 stone(-.11,1.856,-7.854,.802,.473,.431,.73)
 for(const s of [-1,1]){
  stone(.19+s*.757,2.038,-8.051,.473,s>0?1.186:1.011,.462,.67)
  stone(-.04+s*.68,1.892,-7.597,.418,.561,.516,.77)
  stone(-.17+s*.525,1.646,-7.303,.357,.453,.44,.87)
 }
 function spill(x,y,z,dx,drop,distance,width,seed){
  const face=grid(23,9,(u,v)=>{
   const a=u*2-1,w=width*(1.-.157*v+.132*sin(v*5.8+seed))
   const thread=.016*sin(34*u+seed)+.012*sin(83*u)
   return [x+dx*v+w*a,y-drop*v*v+thread*(.84-v)+.019*cos(u*9+seed),
    z+distance*v+thread-.062*a*a]
  })
  add(face,(_,y,z,j)=>[j%24/23,Math.floor(j/24)/9,seed],16)
 }
 spill(.165,2.816,-8.275,-.21,.546,.656,.365,1)
 spill(-.081,2.326,-7.809,-.133,.541,.713,.39,2)
 // Scattered flat pebbles, with a channel through the middle of the bed.
 for(let j=0;j<88;j++){
  const x=roll(-5.2,5.2),z=roll(-5.681,-4.007)
  const r=roll(.044,.169)
  if(abs(x)<1.12&&j%3!==0)continue
  const y=gardenBed(x,z,.238)
  const g=new T.IcosahedronGeometry(1,0).scale(r,.41*r,.76*r)
  g.rotateY(x*6).translate(x,y+.006,z)
  add(g,k.tint(granite,roll(.53,1.22)),1)
 }
 leaf.finish()
 bridge(k)
 waterLilies(k)
 cherryTrees(k)
}

// Part tags travel with the existing terrain mesh, including when the
// visitor switches to an orthographic camera or the picking pass.
export const cherrySurface=`
  if(type==12.){
   // Serrated outer petals and a darker centre. The edges are holes
   // in the same depth pass as the branches, never transparent layers.
   vec2 petal=B.xy;
   float r=length(petal);
   float petalAngle=atan(petal.y,petal.x+.00001)*5.+B.z*12.;
   float tip=.814+.127*cos(petalAngle)-.093*pow(sat(cos(petalAngle)),12.);
   if(r>tip)discard;
   float pink=sat(.56*B.z+.53*r);
   col=mix(vec3(.71,.243,.376),vec3(1.126,.981,.954),pink);
   col=mix(vec3(.972,.618,.263),col,smoothstep(.08,.247,r));
   col*=U.y*(.922+.131*lit+.091*speck);
  }else
`

export const gardenSurface=`
  if(type==16.){
   vec2 water=vec2(B.x*15.+B.z*21.,B.y*3.84-t*3.7);
   float thread=n(water)+.36*n(water*vec2(2.9,1.63));
   float film=smoothstep(.236,.94,thread+.16*B.y);
   if(abs(B.x-.5)>.323+.189*thread)discard;
   vec3 foam=mix(vec3(.116,.217,.172),vec3(.658,.813,.789),film);
   col=foam*(.61+.343*speck+.227*grain)+vec3(.244,.21,.185)*smoothstep(.88,1.,thread);
   col*=1.-.38*smoothstep(.2,.5,abs(B.x-.5));
  }else if(type==9.||type==10.){
   vec2 timber=type==9.?vec2(L.x,L.y+.084*L.x*L.x+L.z):vec2(L.z,L.x+L.y);
   float grainLine=n(timber*vec2(4.,109.)+noiseA*2.);
   col*=.726+.193*noiseA+.266*grainLine+.052*speck;
   col+=vec3(.163,.078,.041)*pow(sat(top+.21*lit),6.)*grain;
  }else if(type==11.){
   col=B*(.54+.71*lit+.28*top)+vec3(.355,.273,.139)*pow(sat(dot(reflect(rd,norm),sun)),7.);
  }else if(type==13.){
   col*=.46+.327*noiseA+.571*speck+.16*grain;
   col=mix(col,vec3(.183,.266,.079)*(.73+.59*grain),.79*top*smoothstep(.354,.759,patina));
  }else if(type==14.)col*=U.y*(.72+.41*lit+.32*grain);
  else if(type==15.){
   float weather=smoothstep(.22,.78,patina+.28*noiseA-.14);
   float line=sin(42.*(L.y+L.x*.193+.047*noiseA)+2.31*grain);
   col*=.492+.384*noiseA+.458*grain+.153*speck+.067*line;
   float covering=smoothstep(1.782,2.074,L.y+.069*grain)*smoothstep(.39,.97,top+.28*weather);
   vec3 green=mix(vec3(.101,.173,.043),vec3(.382,.49,.153),weather);
   col=mix(col,green*(.617+.55*speck+.297*grain),covering);
   col*=U.y;
   col*=mix(1.,.82+.5*smoothstep(.19,1.87,L.y),sub);
  }else if(type==0.){
   float green=smoothstep(1.73,2.21,L.y+.127*noiseA);
   col=mix(col,vec3(.218,.317,.089)*(.53+.549*noiseA+.46*speck),green);
   float bridgeShade=1.-smoothstep(.462,1.098,abs(L.z+6.199));
   col*=1.-.52*bridgeShade*(1.-smoothstep(2.64,3.44,abs(L.x)));
   float stream=1.-smoothstep(.21,1.27,abs(L.x+.14+.252*sin(5.*L.z)));
   col*=.784+.283*noiseA+.112*grain+.26*stream*smoothstep(3.,5.,-L.z);
   col*=1.-.21*smoothstep(4.,5.5,-L.z)*(1.-stream);
  }
  if(type!=7.){
   float leafLight=n(vec2(L.x+.137*L.y,L.z-.231*L.y)*1.89+vec2(.013*t,0.));
   float shade=smoothstep(1.88,4.64,abs(L.x))*(1.-smoothstep(2.4,4.18,L.y));
   col*=1.-shade*(.326-.296*smoothstep(.18,.64,leafLight));
   vec3 a=L-vec3(-3.762,3.017,-5.421),b=L-vec3(3.891,2.896,-5.617);
   float lamp=1./(1.+5.33*min(dot(a,a),dot(b,b)));
   col+=vec3(1.,.36,.058)*lamp*(.084+.534*mood.x+.863*mood.y);
   if(type==9.||type==10.)col+=mood.y*B*vec3(.6,.24,.09);
  }else{
   col=vec3(1.,.779,.467)*(.88+.11*speck+.33*mood.x);
   col+=mood.y*vec3(2.31,.63,.014);
  }
`
