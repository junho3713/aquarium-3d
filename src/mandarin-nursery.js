import {BufferGeometry,Float32BufferAttribute,Mesh} from 'three'
import {marineGLSL} from './coastal-surface.js'
import {ledgeHeight} from './mandarin-hunt.js'

const {sin,cos,PI,pow,max,sqrt}=Math
const tau=2*PI

// Surfaces of revolution with a shared seam. The first UV component
// identifies the material, and the second runs from the foot to the tip.
function sculpture(){
 const p=[],b=[],uv=[],idx=[]
 function ring(n,segments,kind,color,profile,cap=0){
  const base=p.length/3
  for(let j=0;j<=segments;j++)for(let i=0;i<n;i++){
   const u=j/segments,a=i*tau/n
   const [x,y,z,f]=profile(a,u)
   p.push(x,y,z);uv.push(kind,u)
   for(const c of color)b.push(f*c)
   if(j>0){
    const k=base+n*j+i,l=base+n*j+(i+1)%n
    idx.push(k-n,k,l,k-n,l,l-n)
   }
  }
  if(cap){
   const k=base+(cap>0?n*segments:0)
   for(let i=1;i<n-1;i++)idx.push(k,k+i+(cap<0?1:0),k+i+(cap>0?1:0))
  }
 }
 function finish(){
  const g=new BufferGeometry()
  for(const [name,ar,len] of [['position',p,3],['uv',uv,2],['tint',b,3]])
   g.setAttribute(name,new Float32BufferAttribute(ar,len))
  g.setIndex(idx)
  g.computeVertexNormals()
  g.computeBoundingBox()
  g.computeBoundingSphere()
  return g
 }
 return {ring,finish,count:()=>idx.length}
}

// An outcrop above the saddle on the emperor reef. The central table is
// kept free of hard protrusions for the fish and its moving prey.
export function nurseryRock(){
 let seed=2933
 const rand=()=>(seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296
 const {ring,finish,count}=sculpture()
 const crest=(x,z,r)=>ledgeHeight(x,z)-.065*pow(max(0,r-.72)*3,2)
 ring(88,32,0,[.59,.52,.4],(a,u)=>{
  const r=u<=.81?.003+1.23*u:1-(u-.81)*1.43
  const f=r*(1+(.044*sin(6*a)+.025*cos(13*a-7*u)+.019*sin(27*a+4*u))*r*r)
  const x=.26*f*cos(a),z=.164*f*sin(a)
  const y=u<.81?crest(x,z,r):-.041-2.76*(u-.81)+.014*sin(9*a+28*u)
  return [x,y,z,(.92+.08*sin(17*a)*r)*max(.36,1+2.3*y)]
 },-1)
 // At corridor distances the shelf spans only a few dozen pixels.
 const shelf=count()
 // Encrusted reef fragments are clustered at the rim, so there is
 // open sand between them rather than evenly spaced pebbles.
 for(let i=0;i<70;i++){
  const x=.154*cos(i*.68)+.019*sin(i*11),z=.102*sin(i*.68)
  const w=.009+.016*rand(),h=.003+.01*rand()
  const y=crest(x,z,Math.hypot(x/.26,z/.164))-.003
  if(z>.053&&Math.abs(x)<.128)continue
  ring(13,7,0,[.56,.51,.47],(a,u)=>{
   const k=w*(.043+sin(.977*PI*u))*(.91+.069*sin(a*3+i)+.066*cos(a*5+u))
   return [x+k*cos(a)+.19*w*u,y+h*(.29+.84*cos(PI*u)+.092*sin(a*4+i)*sin(PI*u)),z+k*sin(a)*.63,.88-.19*u]
  },-1)
 }
 for(let i=0;i<490;i++){
  const a=rand()*tau,r=.35+rand()*.495
  let x=.26*r*cos(a),z=.164*r*sin(a)
  const table=Math.abs(x)<.114&&Math.abs(z)<.051
  const y=crest(x,z,r),w=table?.00026+.00042*rand():.0006+rand()**2*.0048,s=rand()
  ring(5,3,1,s<.19?[.67,.35,.32]:s<.56?[.43,.39,.3]:[.84,.77,.62],(a,u)=>{
   const k=(.063+sin(u*PI))*(.82+.33*rand())*w
   return [x+k*cos(a),y+(u-.55)*w*1.5,z+k*sin(a)*.77,.16+.92*u]
  })
 }
 // Small colonies of button polyps with flared mouths and separate
 // tentacles. Unequal heights leave glimpses of open water between them.
 for(const [cx,cz,hue] of [[-.119,-.086,1],[.023,-.091,0],[.12,-.078,1],[-.161,.024,0],[.142,.067,0],[-.074,.09,1]]){
  for(let i=0;i<7;i++){
   const x=cx+.011*sqrt(i)*cos(i*2.4),z=cz+.009*sqrt(i)*sin(i*2.4)
   const y=crest(x,z,Math.hypot(x/.26,z/.164))-.004
   const h=(cz>0?.009:.013)+.011*rand(),w=.004+.002*rand()
   const pigment=hue?[.91,.382,.156]:[.425,.734,.39]
   const tilt=.26+.41*rand(),bend=.42*rand()-.21
   ring(14,7,2,pigment,(a,u)=>{
    const k=w*(.704+.41*u+.152*cos(9*u))*(u>.95?.08:1)
    return [x+k*cos(a)+bend*h*u,y+h*u-(u>.95?h*.169:0)-tilt*k*sin(a),z+k*sin(a),u>.95?.27:.31+.73*u]
   },1)
   for(let j=0;j<13;j++){
    const a=j*tau/13,dy=.0015+.004*rand()
    ring(4,2,3,pigment,(b,u)=>{
     const k=w*(.96+.38*u)+.00071*cos(b)*(.37+sin(2.87*u))
     return [x+k*cos(a)+bend*h*.86,y+h*.84+dy*u+.00046*sin(b)-tilt*k*sin(a),z+k*sin(a),.74+.61*u]
    })
   }
  }
 }
 // Tufts of curved blades on the back of the ledge.
 for(let i=0;i<89;i++){
  const x=.068*(i%5-2)+.047*(rand()-.5),z=-.086-.024*rand()
  const h=.014+.035*rand()**2,dx=.029*(rand()-.47)
  const y=crest(x,z,Math.hypot(x/.26,z/.164))-.007
  const tint=rand()<.38?[.183,.42,.242]:[.325,.49,.194]
  ring(5,6,4,tint,(a,u)=>{
   const w=.0037*(.19+sin(PI*u**1.47))*(.73+.24*cos(21*u))
   return [x+dx*u*u+w*cos(a),y+h*u,z+.00041*sin(a)+.0026*sin(5*u-90*x),.21+.92*u]
  })
 }
 const g=finish()
 g.userData.shelf=shelf
 return g
}

const terrain=marineGLSL+'uniform vec4 forager;'
const light=`
 vec2 q=L.xz+L.y*vec2(.62,.71);
 vec3 rubble=surfaceScan(vec2(0.,1.),P*15.,norm);
 vec3 speck=ns(1573.*q).rgb;
 float vein=fb(73.*q+1.72*rubble.gb);
 float pit=smoothstep(.07,.29,rubble.g+.13*speck.r);
 float grit=ns(q*542.).g;
 float height=.0011*rubble.r+.00021*grit+.000033*speck.g;
 vec3 face=microNormal(P,norm,height);
 if(U.x<.5){
  // Neither a downward-facing interpolated normal at a silhouette nor
  // a grazing-angle height derivative should draw ink around a pebble.
  vec3 plane=normalize(cross(dFdx(P),dFdy(P)));
  face=normalize(mix(plane,face,smoothstep(.016,.43,dot(-rd,norm))*.81));
  float moss=smoothstep(.46,.83,vein+.16*grit);
  float crust=smoothstep(.68,.75,fb(51.*q+2.3*vein)+.16*rubble.r);
  col=mix(col,vec3(.33,.432,.273),moss);
  col=mix(col,vec3(.538,.326,.383),crust);
  col*=(.48+.77*rubble+.31*speck.r+.19*grit)*(.61+.43*pit);
  col+=.136*smoothstep(.69,.79,grit+.13*speck.r);
 }else{
  col*=.75+.32*grit+.23*speck.r;
  if(U.x>1.5)face=normalize(mix(norm,face,.21));
  if(U.x>1.5&&U.x<2.5){
   float rim=smoothstep(.79,.87,U.y)*(1.-smoothstep(.87,.94,U.y));
   col=mix(col,vec3(.96,.713,.392),rim*.42);
   col*=.78+.28*U.y+.12*sin(57.*U.y+5.*grit);
  }
 }
 vec2 dir=vec2(cos(forager.w),-sin(forager.w));
 vec2 offset=L.xz-forager.xz+sun.xz*(forager.y-L.y)*.38;
 vec2 ellipse=vec2(dot(dir,offset),dot(vec2(-dir.y,dir.x),offset))/vec2(.033,.0145);
 float shadow=exp(-dot(ellipse,ellipse))*(1.-smoothstep(.004,.033,L.y));
 float ca=min(1.28,caustic(P,1.84));
 col*=(.46+.19*max(0.,face.y)+sat(dot(face,sun))*(.31+.29*ca))*(1.-.64*shadow);
 col+=vec3(.028,.064,.072)*(.34+.58*top);
`
export function livingLedge(material,forager){
 return new Mesh(nurseryRock(),material(light,`
  if(uv.x>1.5){
   float wave=sin(t*1.87+position.x*68.+position.z*21.);
   p.x+=wave*uv.y*uv.y*(uv.x>3.5?.004:uv.x>2.5?.0007:.0001);
  }`,{},{forager:{value:forager}},terrain))
}

// One jointed copepod, instanced at the simulated prey positions. Its
// dark eye, paired antennae and forked caudal rami are visible in macro.
export function copepod(){
 const {ring,finish}=sculpture()
 const amber=[.99,.617,.212],cream=[1,.9,.58]
 const egg=(x,y,z,l,w,kind,color)=>ring(8,6,kind,color,(a,u)=>{
  const k=(.05+sin(PI*u))*w
  return [x+l*(u-.5),y+k*cos(a),z+k*sin(a),.77+.25*cos(a)]
 })
 egg(.125,0,0,.57,.154,0,amber)
 egg(.32,.094,0,.098,.046,0,[.142,.041,.036])
 for(let i=0;i<4;i++)egg(-.163-i*.069,0,0,.105,.097-i*.016,1,i%2?amber:cream)
 for(const side of [-1,1]){
  for(let j=0;j<6;j++){
   const tail=j===0,feel=j===5
   const start=tail?-.34:feel?.32:.215-.09*j
   ring(4,4,2,cream,(a,u)=>{
    const w=.016*(1-.81*u)
    return [start+u*(feel?.37:tail?-.22:-.18)+w*cos(a),w*sin(a)+(feel?.106:-.07)*sin(2*u),
     side*(feel?.043+.29*u+.091*sin(3*u):tail?.09*u:.06+.168*u),1.1-.24*u]
   })
  }
 }
 return finish()
}

export function planktonSkin(material){
 return material(`
  if(picking>.5)discard;
  col=col*(.83+.35*top+.17*facing)+vec3(.29,.193,.116)*pow(sat(dot(-rd,reflect(-sun,norm))),7.);
 `,`
  float beat=sin(t*21.+float(gl_InstanceID)*3.);
  p.z+=beat*(.12*max(0.,-p.x)+.082*step(1.5,uv.x)*uv.y);
  p=(instanceMatrix*vec4(p,1.)).xyz;
  norm=mat3(instanceMatrix)*norm;
 `)
}
