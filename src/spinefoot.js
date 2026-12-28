import {swimTime} from './swim-rhythm.js'
import {flow} from './habitat-motion.js'
import {BufferGeometry,Float32BufferAttribute,Mesh,Sphere,Vector3,Vector4} from 'three'
import {section} from './anatomy.js'

const {PI,sin,cos,abs,min,max,exp,hypot,tanh,atan2}=Math
const tau=PI*2
// Siganus canaliculatus. X, dorsal and ventral contours, half-beam in
// total lengths. The blunt upper lip overhangs a shorter lower jaw.
const silhouette=[
 [-.352,.003,.003,0],[-.332,.045,-.043,.013],[-.296,.05,-.046,.016],
 [-.248,.066,-.056,.022],[-.194,.093,-.084,.031],[-.121,.126,-.117,.046],
 [-.036,.149,-.145,.059],[.053,.164,-.158,.067],[.138,.161,-.153,.071],
 [.213,.148,-.137,.07],[.269,.133,-.116,.067],[.309,.111,-.099,.062],
 [.354,.078,-.083,.055],[.391,.045,-.069,.044],[.423,.021,-.059,.034],
 [.456,.006,-.047,.025],[.478,-.001,-.037,.019],[.491,-.004,-.028,.013],
 [.497,-.007,-.019,.009],[.5,-.012,-.012,0]
]
const profile=u=>section(silhouette,u/(silhouette.length-1))
const eyeX=.345,eyeY=.031
function beam(x,y,h,w){
 const eye=hypot(x-eyeX,(y-eyeY)*1.068)
 const lid=.117*exp(-(((eye-.034)/.012)**2))
 const gill=.048*exp(-(((x-.224-2.69*y*y)/.021)**2))
 return w*Math.sqrt(max(0,1-h*h))*(1+.146*h*h+lid+gill)
}
function cheek(x,y){
 let a=0,b=silhouette.length-1
 for(let i=0;i<14;i++){
  const c=(a+b)*.5
  if(profile(c)[0]<x)a=c
  else b=c
 }
 const [,hi,lo,w]=profile((a+b)*.5)
 return beam(x,y,(y*2-hi-lo)/(hi-lo),w)
}

function fish(k,skin,hero){
 // Wrap the rings on a common seam, but leave the edge of each web
 // open. B.xy on fins is the ray number and distance from its root.
 const xyz=[],tag=[],tint=[],index=[]
 function loft(n,m,type,point,{sheet=false,start=false,end=false}={}){
  const stride=sheet?m+1:m
  let row=0,lastPole=false
  for(let i=0;i<=n;i++){
   const first=tag.length,pole=(start&&!i)||(end&&i===n)
   for(let j=0;j<(pole?1:stride);j++){
    const [x,y,z,r=0,s=0,c=0]=point(i/n,j/m)
    xyz.push(x,y,z);tag.push(type);tint.push([r,s,c])
   }
   if(i)for(let j=0;j<m;j++){
    const next=(j+1)%stride
    if(!lastPole)index.push(row+j,row+next,first+(pole?0:next))
    if(!pole)index.push(row+(lastPole?0:j),first+next,first+j)
   }
   row=first;lastPole=pole
  }
 }
 loft(hero?76:38,hero?40:24,0,(u,v)=>{
  const [x,hi,lo,w]=section(silhouette,u),h=cos(tau*v)
  const y=.5*(hi+lo+h*(hi-lo))
  return [x,y,Math.sign(sin(tau*v))*beam(x,y,h,w)]
 },{start:true,end:true})

 for(const side of [-1,1]){
  // Raised orbital rim flowing into a domed cornea.
  loft(hero?11:6,hero?32:16,1,(u,v)=>{
   const a=tau*v,r=1.19*cos(PI*u*.5)
   const x=eyeX+.0305*r*cos(a),y=eyeY+side*.028*r*sin(a)
   const rim=.0029*exp(-(((r-1.02)/.081)**2))
   const bulge=.0145*Math.sqrt(max(0,1-r*r))+.0021+rim-.00054*r**20
   return [x,y,side*(cheek(x,y)+bulge),r*cos(a),side*r*sin(a),side]
  },{end:true})
  function lip(n,line,colour){
   loft(n,hero?6:4,2,(u,v)=>{
    const [x,y,w,dx,dy]=line(u),a=v*tau
    return [x+dx*w*cos(a),y+dy*w*cos(a),side*(cheek(x,y)+w*sin(a)),...colour]
   })
  }
  lip(hero?22:11,u=>{
   const y=.09-.189*u
   return [.217+3.22*y*y+.016*u**6,y,.0004+.0027*sin(PI*u),1,6.44*y]
  },[.126,.135,.092])
  const mouth=x=>{
   const u=(.4996-x)/.061
   return -.013-.014*u+.002*sin(PI*u)
  }
  lip(hero?16:8,u=>{
   const x=.4996-.061*u
   return [x,mouth(x),.00045+.00152*sin(PI*u),0,1]
  },[.122,.079,.055])
  if(hero){
   lip(9,u=>[.427-.011*u,.004+.006*u,.0004+.0024*sin(PI*u),.62,1],[.183,.155,.103])
   for(const rim of [-1,1]){
    lip(14,u=>{
     const x=(rim===1?.499:.495)-.044*u
     return [x,mouth(x)+rim*(.0021+.002*sin(PI*u)),.0004+.0021*sin(PI*u),0,1]
    },rim===1?[.644,.488,.323]:[.68,.581,.449])
   }
  }

  // Thirteen anterior dorsal spines, seven anal. Both fins grade
  // into softer, rounder fans. Each spine tents the membrane behind it.
  const dorsal=side>0,count=dorsal?13:7,rays=dorsal?23:16
  const lead=dorsal?9.88:7.69,split=dorsal?4.84:4.61
  function base(ray,v){
   const f=min(1,ray/count),g=max(0,(ray-count)/(rays-count))
   const [x,top,bottom]=profile(lead+(split-lead)*f+(2.64-split)*g)
   const h=(dorsal?top:bottom)*side
   const sweep=.029+.024*sin(PI*f)+.023*f+.009*g
   const rim=.013+.036*sin(PI*f)**.68+.009*f+.013*sin(PI*g)-.008*g**3
   const notch=(ray<count?.013:.004)*abs(sin(PI*ray))
   const endY=h+rim-notch-.025*g
   return [x-v*sweep,side*(h-.013+v*(endY-h+.013)),.004*v*sin(ray*.55)]
  }
  loft(hero?7:4,rays*(hero?4:2),dorsal?3:4,(v,u)=>{
   const ray=u*rays
   return [...base(ray,v),ray,v,0]
  },{sheet:true})
  for(let i=0;i<count;i++){
   loft(hero?5:3,hero?6:4,dorsal?3:4,(v,u)=>{
    const [x,y,z]=base(i,v*1.08),r=.00265*(1-v)**.77
    return [x+r*cos(tau*u),y+side*r*cos(tau*u),z+r*sin(tau*u),i,v,1]
   },{end:true})
  }
  // Tiny, forward-directed spine just ahead of the dorsal membrane.
  if(dorsal&&hero)loft(5,7,3,(v,u)=>{
   const [x,y]=base(0,0),r=.003*(1-v)
   return [x+.018*v+r*cos(tau*u),y+.021*v-r*cos(tau*u),r*sin(tau*u),0,v,1]
  },{end:true})
  loft(hero?8:4,hero?32:16,6,(v,u)=>{
   const span=.04+.101*u+.057*sin(PI*u)
   return [.199-.016*u-span*v,-.049+.044*u+(.077*u-.031)*v,
     side*(.062+.004*u+.045*v+.017*sin(PI*v)),16*u,v,side]
  },{sheet:true})
  loft(hero?5:3,hero?15:7,7,(v,u)=>[
    .156-.048*u-v*(.078+.021*sin(PI*u)),
    -.133-.007*u-v*(.062-.023*u),side*(.016+.029*v+.012*v*u),5*u,v,side
  ],{sheet:true})
 }
 // Forked caudal fan, longer upper lobe.
 loft(hero?9:4,hero?40:20,5,(v,u)=>{
  const a=2*u-1,h=abs(a),reach=.077+.103*h**1.58-.003*sin(36*PI*u)**2
  return [-.32-v*reach,.003+a*(.036+(.087+.004*a)*v),
    .004*v*sin(7.3*a),18*u,v,0]
 },{sheet:true})
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(xyz,3))
 g.setIndex(index)
 g.computeVertexNormals()
 k.add(g,(x,y,z,i)=>tint[i])
 tag.forEach((type,i)=>g.attributes.uv.setX(i,type))
 const o=k.flush(null,false,skin)
 // Include the swept tail, flared fins and turn bend in the culling volume.
 o.geometry.boundingSphere=new Sphere(new Vector3(),.56)
 return o
}

// Tail phase, signed turning curvature, individual pattern seed and effort.
const declaration='uniform vec4 shoal;'
const swim=`
 float beat=shoal.x,id=shoal.z;
 float breath=sin(4.79*t+id);
 float jaw=smoothstep(.431,.499,p.x)*(1.-smoothstep(-.028,-.012,p.y));
 p.y-=.0026*jaw*(1.+breath);
 p.z*=1.+.032*(1.-breath)*exp(-1111.*(p.x-.228)*(p.x-.228));
 if(U.x>5.5){
  float fan=sin(beat*.76+B.z*.63+.123*B.x);
  float reach=(U.x<6.5?.032:.009)*B.y;
  p.z+=B.z*reach*fan;
  p.x+=reach*.62*fan;
  p.y+=reach*.29*cos(beat*.76+B.z*.63+.123*B.x);
 }else if(U.x>2.5&&U.x<4.5){
  p.z+=.009*B.y*sin(beat*.49+3.4*p.x);
 }
 float tail=max(0.,.248-p.x),wave=beat-5.64*tail;
 float amp=.098+.079*shoal.w;
 p.z+=amp*tail*tail*sin(wave);
 norm.x-=amp*tail*(-2.*sin(wave)+5.64*tail*cos(wave))*norm.z;

 // Arc bend about the actual path, also through the caudal peduncle.
 float q=shoal.y*p.x;
 float s=sin(q),c=cos(q);
 p.xz=vec2(p.x*(1.-q*q/6.),.5*p.x*q*(1.-q*q/12.))+vec2(-s,c)*p.z;
 norm.xz=mat2(c,s,-s,c)*norm.xz;
`
const scales=`
 float x=L.x,y=L.y,id=shoal.z;
 vec2 p=L.xy+.093*L.z+vec2(1.07,.79)*id;
 float speck=n(p*493.),cloud=fb(p*23.);
 float sheen=.076,rim=pow(sat(1.+dot(norm,rd)),3.);
 vec3 lamp=normalize(vec3(-.35,.893,.41));
 float direct=sat(dot(norm,lamp));
 float sideLight=sat(.58+norm.y*.64-.12*rd.y);
 vec3 olive=mix(vec3(.291,.306,.176),vec3(.172,.253,.199),.51+.37*sin(id));
 vec3 silver=vec3(.831,.854,.751)+vec3(-.114,.012,.103)*sideLight;
 if(U.x<.5){
  float chin=smoothstep(.268,.494,x);
  float line=.087-.084*(1.-smoothstep(-.332,.043,x))-.021*chin;
  float tone=y-.012*(cloud-.5)+.067*chin;
  col=mix(silver,vec3(.482,.548,.438),smoothstep(-.138,.019,tone));
  col=mix(col,olive,smoothstep(-.03,.121,tone));
  vec2 tile=vec2(x-.164*y-.46*y*y,y-.23*line)*vec2(96.,107.);
  float fine=1.-smoothstep(.38,1.32,length(fwidth(tile)));
  tile+=.16*(ns(p*67.).ga-.5);
  tile.x+=.5*mod(floor(tile.y),2.);
  vec2 a=fract(tile)-.5;
  float edge=exp(-106.*pow(abs(a.x+.75*a.y*a.y-.121),2.))*(1.-smoothstep(.27,.49,abs(a.y)));
  float glint=n(floor(tile)+id)-.5;
  float flank=1.-smoothstep(.198,.26,x);
  col*=.992+(.303*glint-.169*edge)*fine*flank+.201*(speck-.5)+.36*(cloud-.5);
  col+=vec3(.036,.126,.195)*fine*edge*flank*sideLight;
  float canal=exp(-57413.*pow(abs(y-line+.0018*cloud),2.));
  col*=1.-.264*canal*flank;

  // A broken pearl pattern, denser on the nape. Draw the spots
  // before the dark shoulder mark and opercular creases.
  vec2 cell=vec2(x*30.+.64*y+(x>.215?min(.78,5.4*(x-.215)):0.),(y-.57*line)*40.);
  cell.x+=.5*mod(floor(cell.y),2.);
  vec4 jitter=ns(floor(cell)+id+sign(L.z)*8.);
  vec2 off=fract(cell)-.5+.43*(jitter.rg-.5);
  float r=length(off*vec2(1.04,.93))+.057*(speck-.5);
  float radius=(.142+.089*jitter.b)*(1.-.417*smoothstep(.189,.333,x));
  float aa=clamp(length(fwidth(L.xy))*12.,.032,.21);
  float spots=(1.-smoothstep(radius-aa,radius+aa,r))*smoothstep(.021,.142,jitter.a);
  spots*=smoothstep(-.125,-.036,y)*(1.-smoothstep(.22,.32,x-.59*y));
  col=mix(col,vec3(.828,.932,.94),spots*(.676+.22*jitter.r));
  vec2 spot=(L.xy-vec2(.198,.064))*vec2(33.,39.);
  col*=1.-.829*(1.-smoothstep(.53,1.18,length(spot)+.34*(cloud-.5)));
  float arc=x-.217-3.22*y*y;
  float operculum=1.-smoothstep(.086,.117,abs(y));
  col+=vec3(.136,.163,.158)*operculum*exp(-4608.*pow(abs(arc-.015),2.));
  col*=1.-.41*operculum*exp(-5281.*arc*arc);
  float faceShade=exp(-699.*pow(abs(x-.341-.229*y),2.));
  col*=1.-.27*faceShade*smoothstep(-.07,.041,y);
  col+=vec3(.13,.128,.093)*exp(-2851.*pow(abs(x-.396+1.03*y),2.))*chin;
  float pore=length((L.xy-vec2(.416,.009))*vec2(1.,1.47));
  col*=1.-.87*exp(-39216.*pore*pore);
  col=mix(col,vec3(.552,.404,.266),smoothstep(.456,.505,x)*.67);
  col+=vec3(.021,.073,.099)*sideLight;
  sheen+=.147*fine*edge;
 }else if(U.x<1.5){
  vec2 disk=B.xy-.058*vec2(cos(2.16*t+id),sin(1.39*t+id));
  float r=length(disk*vec2(.958,1.03));
  float stria=sin(48.*atan(disk.y,disk.x+.0001)+2.73*speck);
  float iris=smoothstep(.48,.56,r)*(1.-smoothstep(.78,.933,length(B.xy)));
  col=vec3(.012,.021,.023)+vec3(.52,.385,.144)*iris*(.79+.217*stria-.32*B.y);
  col=mix(col,olive*.81,smoothstep(.954,1.125,length(B.xy)));
  col+=vec3(.069,.137,.167)*smoothstep(.3,.92,reflect(rd,norm).y);
  sheen=1.37;
 }else if(U.x<2.5){
  col=B*(.82+.306*speck);
 }else{
  bool caudal=U.x>4.5&&U.x<5.5;
  bool pectoral=U.x>5.5&&U.x<6.5;
  float ray=abs(fract(B.x+.5)-.5);
  float rib=1.-smoothstep(.033,.183,ray);
  float hem=smoothstep(.919,.997,B.y);
  float spine=U.x<4.5?B.z:0.;
  vec3 base=mix(olive,vec3(.658,.689,.548),.63-.25*B.y);
  col=mix(base,vec3(.262,.391,.36),.324+.241*B.y);
  col*=.878+.302*rib+.238*(cloud-.5)+.182*(speck-.5);
  if(caudal){
   float bars=smoothstep(.31,.89,sin(29.54*B.y+2.61*cloud+.27*B.x));
   col+=vec3(.173,.204,.186)*bars*smoothstep(.096,.68,cloud);
  }
  col+=vec3(.151,.149,.103)*(hem+.961*spine);
  alpha=clamp((pectoral?.37:.59)+.32*rib+.17*hem+.33*spine+.27*(1.-B.y),.36,1.);
 }
 float gloss=pow(sat(dot(reflect(rd,norm),lamp)),58.);
 float pool=caustic(P,1.75);
 col*=vec3(.663,.776,.816)+vec3(.391,.356,.275)*direct+.121*top+.238*pool;
 col+=vec3(.849,.942,1.)*(sheen*gloss+.063*rim);
 col=mix(col,vec3(.027,.329,.372),.125*smoothstep(1.45,6.17,d));
`

// Stations in the moving band: lateral offset, height over sand datum,
// specimen length and the delay before following its neighbour's turn.
const rows=[
 [0,1.011,.23,0],[-.421,.859,.168,-.168],[.386,1.21,.203,.179],
 [-.832,1.11,.188,-.395],[.822,.866,.18,.516],[-1.226,.89,.194,-.632],
 [1.23,1.132,.169,.759],[-1.634,1.144,.207,-.844],[1.698,.992,.153,1.066],
 [-.367,1.343,.156,-.363],[.861,1.342,.154,.507]
]
// A turn in the grass can lead across the shoal or around it. Choose
// the farthest blade and the side of the next turn once per leg. Each
// follower reaches the same bend on its own clock.
function blade(i){
 return (i%2?1:-1)*(.625+.124*cos(1.813*i+1.29*sin(1.16*i)))
}
function approach(i){
 return sin(2.037*i+.93*cos(1.421*i))>0?1:-1
}
function cruise(o,i){
 const [station,y,length,delay]=rows[i],seed=i*2.39996
 const before=new Vector3(),after=new Vector3(),v=new Vector3()
 function at(t,out){
  t=swimTime(t,12,'passage')
  t=flow(t,12,.41)+.052*(flow(t,seed)-t)
  const a=.276*t+.045*sin(.463*t)+delay+.028*sin(.524*t+seed)+PI/2
  const leg=Math.floor(a/PI),f=a-leg*PI,u=-cos(f)
  const start=blade(leg),finish=blade(leg+1)
  const x=start+(finish-start)*.5*(1+u*(.9+.1*u*u))
  const sign=approach(leg),cross=sign===approach(leg+1)
  const z=sign*tanh(2.24*sin(f))*(cross?-u:1)
  const drift=sin(.39*t+seed*.53)
  return out.set(station*(1+.023*sin(.26*t)+.274*station**2*(.14+.124*sin(.106*t+seed)))+x+.012*drift,
    y+.021*sin(.614*t)+.017*sin(.78*t+seed)+.033*sin(.207*t),
    -.73+(.179+.009*cos(seed))*z+.009*drift+.032*sin(seed))
 }
 return t=>{
  at(t,o.position)
  at(t-.123,before)
  at(t+.123,after)
  v.subVectors(after,before)
  before.subVectors(o.position,before)
  after.sub(o.position)
  const span=hypot(v.x,v.z)
  const cross=before.x*after.z-before.z*after.x
  const turn=1.09*tanh(2.*length*cross/(hypot(before.x,before.z)*hypot(after.x,after.z)*span))
  const effort=min(1,v.length()/(length*.304))
  const cycle=t*(8.63+.91*sin(seed))+.64*sin(1.58*t+seed)+seed
  const yaw=atan2(-v.z,v.x)+.019*sin(cycle)
  o.rotation.set(.043*sin(1.29*t+seed)+.108*turn,yaw,.746*atan2(v.y,span),'YZX')
  o.material.uniforms.shoal.value.set(cycle,turn,seed,effort)
 }
}

export function spinefoot({k,material,residents,motion}){
 let companion,hero
 for(let j=0;j<rows.length;j++){
  const skin=material(scales,swim,{alphaToCoverage:true,defines:{LANTERNS:1}},
    {shoal:{value:new Vector4()}},declaration,declaration)
  const o=j>1?new Mesh(companion.geometry,skin):fish(k,skin,j===0)
  if(j===1)companion=o
  if(j>1)companion.parent.add(o)
  const length=rows[j][2],info={o,model:'rabbitfish',length,featured:j===0}
  const pose=cruise(o,j)
  o.scale.setScalar(length)
  residents.push(info)
  motion.push(pose)
  pose(0)
  if(!j)hero={info,pose}
 }
 return hero
}
