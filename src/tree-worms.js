import {BufferGeometry,Float32BufferAttribute,Vector3} from 'three'

const {PI,cos,sin,max,min,abs,sqrt}=Math,tau=2*PI
const V=(...p)=>new Vector3(...p)
const mix=(a,b,q)=>a.clone().lerp(b,q)
const noise=x=>{const v=774.231*sin(1.783*x+4.23);return v-Math.floor(v)}
function ease(a,b,x){
 const u=min(1,max(0,(x-a)/(b-a)))
 return u*u*(3-2*u)
}

// The passing fish approaches from the left. The time spent under cover
// is compressed for the exhibit. The return is slower and less ordered.
export const wormCycle=24
export function wormAlarm(t){
 const age=(t%wormCycle+wormCycle)%wormCycle
 return ease(6.4,7.15,age)*(1-ease(8.15,9.4,age))
}

// Local coordinates in metres. Large and small lobes share the same
// height field as the mouths so the calcified rims always sit in tissue.
function surface(x,z,c=sqrt(max(0,1-(x/.19)**2-(z/.143)**2))){
 const lobe=.0118*sin(41*x+.431)*cos(37*z-.46)+.0067*cos(61*z+17*x-.1)
 const fold=cos(94*x+32*z+.72*sin(117*z-47*x))*sin(84*z-31*x+.85*cos(86*x))
 const relief=.0047*fold+.0022*cos(164*z+41*x)+.0019*cos(117*x-109*z)
 // Let the tissue round off immediately at a tube insertion. A sharp
 // local fold here would break through the lowest whorl of a crown.
 let gap=1
 for(const [u,v] of colony)gap=min(gap,(u-x)**2+(v-z)**2)
 return .009+.09*c+(lobe+relief*(.49+.46*c)*ease(0,.00077,gap))*ease(-.18,.67,c)
}

// x, z, size, yaw, tilt in x and z, retreat time, return time,
// then the pigment at the branch root, shaft and distal pinnules.
const colony=[
 [0,.059,1,-.055,-.023,.197,7.49,10.87,
  [.461,.079,.028],[1,.39,.034],[1,.911,.571]],
 [-.055,.011,.865,.318,-.136,.147,7.26,11.89,
  [.031,.069,.209],[.068,.453,.941],[.694,.943,1]],
 [.051,.033,.912,-.353,.19,.173,7.72,10.24,
  [.321,.044,.066],[.936,.16,.108],[1,.871,.739]],
 [-.095,.073,.792,-.461,-.214,.352,7.04,10.32,
  [.181,.072,.026],[.989,.728,.094],[1,.971,.712]],
 [.095,-.008,.779,.461,.209,-.071,7.94,12.1,
  [.117,.043,.187],[.481,.213,.616],[.993,.918,.852]]
]
function opening(row,i){
 const [x,z,size,yaw,slope,tilt,hide,wake,...colors]=row
 const base=V(x,surface(x,z),z),axis=V(slope,1,tilt).normalize()
 const right=V(1,0,0).projectOnPlane(axis).normalize().applyAxisAngle(axis,yaw)
 return {i,base,axis,right,front:V().crossVectors(right,axis),size,hide,wake,
  colors:colors.map(c=>V(...c))}
}

function builder(){
 const xyz=[],kinds=[],dye=[],value=[],foot=[],growth=[],closed=[],index=[],far=[]
 const zero=V(),offset=V()
 let source
 function vertex(p,col,id,u=1,lid=zero,across=0){
  const {base,axis,hide,wake,size}=source
  xyz.push(...p);kinds.push(id);dye.push(col);value.push(u)
  foot.push(...base,hide);growth.push(...axis,wake)
  if(id===0)closed.push(size,0,0)
  else if(id<3)closed.push(...lid)
  else{
   // In the crown this attribute holds size and the radial scale at
   // which the folded feather fits inside its particular tube.
   const radial=offset.subVectors(p,base).cross(axis).length()
   closed.push(size,min(1,.00179*size/max(.00001,radial)),across)
  }
 }
 function loft(n,m,point,start=false,end=false){
  const begin=kinds.length,firstPart=!begin
  let prev=0,pole=false
  for(let j=0;j<=n;j++){
   const first=kinds.length,single=(!j&&start)||(j===n&&end)
   for(let i=0;i<(single?1:m);i++)point(j/n,tau*i/m,j)
   if(j)for(let i=0;i<m;i++){
    const b=(i+1)%m
    if(!pole)index.push(prev+i,prev+b,first+(single?0:b))
    if(!single)index.push(prev+(pole?0:i),first+b,first+i)
   }
   prev=first;pole=single
  }
  // A second, coarser grid over the same positions. It precedes the
  // full indices and is excluded from the high resolution normals.
  const at=(j,i)=>j===0?0:j===n?1+m*(n-1):1+(j-1)*m+i
  if(firstPart)for(let j=3;j<=n;j+=3)for(let i=0;i<m;i+=2){
   const next=(i+2)%m
   if(j>3)far.push(at(j-3,i),at(j-3,next),at(j,next))
   if(j<n)far.push(at(j-3,i),at(j,next),at(j,i))
  }
  return begin
 }
 function tooth(a,b,tip,col,u){
  const first=kinds.length
  vertex(a,col,5,u);vertex(b,col,5,u)
  vertex(tip,col.clone().multiplyScalar(1.108),5,min(1,u+.17))
  index.push(first,first+1,first+2)
 }
 // Inner pinnules overlap to form a pleated vane on either side of a
 // radiole. The finer outer tips remain individually silhouetted.
 function vane(rows,point){
  const first=kinds.length
  for(let j=0;j<=rows;j++)for(let side=-1;side<=1;side++){
   const [p,c]=point(j,side)
   vertex(p,c,6,j/rows,zero,side)
   if(j&&side!==-1){
    const i=first+j*3+side+1
    index.push(i-4,i-3,i,i-4,i,i-1)
   }
  }
 }
 function finish(k,material){
  const g=new BufferGeometry()
  for(const [name,data] of Object.entries({position:xyz,foot,growth,closed}))
   g.setAttribute(name,new Float32BufferAttribute(data,name==='foot'||name==='growth'?4:3))
  g.setIndex(index)
  g.computeVertexNormals()
  g.setIndex(far.concat(index))
  k.add(g,(x,y,z,i)=>dye[i].toArray(),0,(x,y,z,i)=>value[i])
  for(let i=0;i<kinds.length;i++)g.attributes.uv.setX(i,kinds[i])
  const well='flat varying vec4 nearestTube;'
  const o=k.flush(null,false,material(reef,current,{},{},well,
   well+' attribute vec4 foot,growth; attribute vec3 closed;'))
  o.userData.farCount=far.length
  o.geometry.setDrawRange(far.length,Infinity)
  o.geometry.computeBoundingBox()
  o.geometry.computeBoundingSphere()
  o.geometry.boundingSphere.radius+=.004
  return o
 }
 return {use:hole=>{source=hole},vertex,loft,tooth,vane,finish,far}
}

function boulder(batch,holes){
 const {loft,vertex}=batch
 loft(48,96,(u,a)=>{
  const c=cos(PI*u),r=sin(PI*u)
  const swell=1+ease(.79,.99,r)*(.017*cos(7*a-.7)+.009*sin(16*a+.4))
  const x=.19*r*swell*cos(a),z=.143*r*swell*sin(a)
  const p=V(x,surface(x,z,c),z)
  let d=Infinity
  for(const hole of holes){
   const dist=p.distanceTo(hole.base)/hole.size
   if(dist<d){d=dist;batch.use(hole)}
  }
  const stain=.5+.36*sin(32*x+4*c)*cos(48*z+17*x)+.14*sin(91*x+110*z)
  vertex(p,V(stain,c,d),0)
 },true,true)
}

function animal(batch,hole){
 const {i,base,axis,right,front,size,colors}=hole
 const {loft,vertex,tooth,far}=batch
 const at=p=>base.clone().addScaledVector(right,size*p.x)
  .addScaledVector(axis,size*p.y).addScaledVector(front,size*p.z)
 function place(p,color,kind,u,shut){
  vertex(at(p),color,kind,u,shut?at(shut):undefined)
 }
 // A small tube or spine in the local animal frame. The same parameter
 // is used along the peduncle in both its withdrawn and resting poses.
 function sweep(n,m,sample,kind,vanish=false){
  const path=Array.from({length:n+1},(_,j)=>sample(j/n,j))
  function frames(k){
   let up=V(0,0,1)
   return path.map((row,j)=>{
    const aim=path[min(n,j+1)][k].clone().sub(path[max(0,j-1)][k]).normalize()
    if(abs(up.dot(aim))>.99)up=V(1,0,0)
    const side=V().crossVectors(up,aim).normalize()
    up=V().crossVectors(aim,side).normalize()
    return [up,side]
   })
  }
  const free=frames(0),shut=kind===2?frames(4):null
  return loft(n,m,(t,a,j)=>{
   const [p,r,c,v,h]=path[j]
   const around=(p,[up,side])=>p.clone().addScaledVector(up,r*cos(a)).addScaledVector(side,r*sin(a))
   place(around(p,free[j]),c,kind,v,shut?around(h,shut[j]):undefined)
  },false,vanish)
 }
 // The chalk tube continues inwards over its rim. An oval protective
 // plate on a curved stalk can descend into this opening, horns exposed.
 const lip=[[.0071,-.007],[.0053,-.00014],[.0041,.00197],[.00362,.00287],
  [.00316,.00304],[.00254,.00239],[.00228,.00066],[0,.00043]]
 loft(lip.length-1,20,(u,a,j)=>{
  const [r,y]=lip[j],w=r*(1+.067*sin(5*a+i)+.033*cos(8*a))
  const tooth=.00154*max(0,cos(a+1.34))**17
  const shade=[.13,.38,.73,.99,1,.48,.17,.04][j]
  place(V(w*cos(a),y+tooth*sin(PI*u),w*sin(a)),V(.901,.742,.539),1,shade)
 },false,true)
 const horn=V(.835,.683,.447),root=V(.368,.232,.137)
 const free=V(.00013,.0058,.00538),sealed=V(0,.00256,0)
 const plate=(p,closed)=>p.clone().applyAxisAngle(V(1,0,0),closed?.052:1.154)
  .add(closed?sealed:free)
 const stem=V(0,-.001,0)
 sweep(8,7,t=>{
  const p=mix(stem,free,t);p.z+=.00127*sin(PI*t)
  return [p,.00081-.00033*t,mix(root,horn,t),.72,mix(stem,sealed,t)]
 },2)
 const dome=[[0,-.00043],[.81,-.00026],[1,.00008],[.95,.00032],[.65,.00018],[0,.00007]]
 loft(dome.length-1,18,(u,a,j)=>{
  const [r,y]=dome[j],p=V(.00238*r*cos(a),y,.00262*r*sin(a))
  place(plate(p,false),mix(root,horn,.28+.48*r),2,.5+.46*r,plate(p,true))
 },true,true)
 for(const side of [-1,1]){
  const branch=(u,k)=>V(side*(.00087+.00081*u),.00021+.0021*u,-.00062-.00114*u*u+.00066*k)
  for(const fork of [0,1]){
   sweep(fork?3:5,5,t=>{
    const p=branch(fork?.43+.473*t:t,fork*t)
    if(fork)p.x-=side*t*.00081
    return [plate(p,false),.00037*(1-t)**.71,mix(root,horn,.46+.54*t),1,plate(p,true)]
   },2,true)
  }
 }

 const [dark,bright,cream]=colors
 const hero=i===0
 for(const side of [-1,1]){
  // Opposite helices. Radioles are denser near the wide basal whorl.
  // Both crowns and the lid emerge from one opening in the coral.
  const turns=hero?4.24:3.54+.39*noise(i+47)
  const count=hero?96:60
  const start=(side>0?PI:0)+side*(.37+.23*sin(i))
  const height=(.0226+.0016*sin(i*2+side))*(hero?1:1.014)
  function locus(u){
   const q=u+.143*u*(u-1),a=start+side*tau*turns*q
   const radius=.00216*(1-.821*q)
   const middle=.00824+.00243*sin(2.27*q)+.00214*q
   const radial=V(cos(a),0,sin(a)),cross=V(-sin(a),0,cos(a))
   const p=V(side*middle,.00705+height*(1.23*q-.23*q*q)+.00057*cos(a+side*1.4),
    .00114*sin(4*q+1.2*i+side)).addScaledVector(radial,radius)
   return {q,a,p,radial,cross}
  }
  const neck=locus(0).p
  function lobe(t){
   const p=mix(V(.00065*side,.00014,0),neck,t)
   p.y+=.00213*sin(PI*t)
   return p
  }
  const stemStart=sweep(9,7,t=>[lobe(t),.00147-.00063*t,mix(dark,bright,t*.65),t],3)
  for(const j of [0,2,4]){
   const a=stemStart+j,b=stemStart+((j+2)%6)
   far.push(a,b,b+63,a,b+63,a+63)
  }
  // Tiny paired compound eyes nest on the inward faces of the first rays.
  const eye=lobe(4/9).add(V(-side*.000174,0,.001117))
  loft(4,7,(t,a)=>{
   const r=.00051*sin(PI*t)
   place(eye.clone().add(V(r*cos(a),.000662*cos(PI*t),r*sin(a))),
    V(.091,.047,.049),3,.5)
  },true,true)
  sweep(count,4,t=>{
   const {p,q,a}=locus(t)
   return [p,.00063*(1-.73*q),mix(dark,bright,.29+.14*sin(3*a)),q]
  },3)
  let prev
  for(let j=0;j<count;j++){
   const seed=i*231+j*.873+side
   const {q,a,p,radial,cross}=locus(j/count)
   const size=.916+.145*noise(seed+8)
   const bend=.00239*sin(1.88*q+2.14*i+.54*side)+.00147*(noise(seed+13)-.5)
   const inward=-side*radial.x
   const outward=min(.0147*(1-.928*q)**.879*size,
    inward>.01?(side*p.x-.00046)/inward:.03)
   const lift=(.00522+.00176*noise(seed+4))*(1-.49*q)
   const skew=.918+.099*sin(2*a+7*q)+.084*noise(seed+92)
   const countAlong=hero?5:4
   const axis=[]
   for(let n=0;n<=countAlong;n++){
    const t=n/countAlong
    const pt=p.clone().addScaledVector(radial,outward*(1.14*t-.14*t*t))
     .addScaledVector(cross,bend*(1-.63*q)*t*t)
    pt.y+=lift*t*(.16+.84*t)+.00079*sin(PI*t)*cos(2*a+3*q)
    axis.push(pt)
   }
   const flash=noise(seed-81)
   const core=mix(dark,bright,.17+.25*flash)
   const shaft=mix(bright,cream,.046+.43*ease(.889,.999,flash)).multiplyScalar(skew)
   const barred=i===1||i===2||i===4
   const shift=.033*cos(3*a)+.047*(flash-.5)
   function tint(t){
    const u=t+shift
    const ring=ease(.381,.487,u)*(1-ease(.567,.682,u))
    const lit=mix(core,shaft,ease(.034,.286,u))
    lit.lerp(cream,(barred?.78:.51)*ease(.21,.36,u)*(1-ease(.373,.517,u)))
    lit.lerp(dark,(barred?.916:.69)*ring)
    const stripe=ease(.599,.752,u)*(1-ease(.786,.919,u))
    lit.lerp(cream,(barred?.86:.697)*stripe)
    return lit.lerp(cream,(barred?.921:.744)*ease(.952,1.03,u))
   }
   const first=sweep(countAlong,3,(t,k)=>[axis[k],.000376*(1-.34*q)*(1-t*t),tint(t),t],4,true)
   // At distance, a pair of triangles per two radioles preserves the
   // helix and the withdrawal motion while the pinnules are subpixel.
   if(!(j%2)){
    const tip=first+countAlong*3
    if(prev)far.push(prev[0],prev[1],tip,prev[0],tip,first)
    prev=[first,tip]
   }
   // The inner vanes overlap slightly near the base and diminish with
   // the radius of the spiral. Their outermost part fans into free hairs.
   const width=t=>.0005*(1-.56*q)+(.0027*(1-.72*q)+outward*t)*tau*turns*.576/count
   batch.vane(countAlong,(j,side)=>{
    const t=j/countAlong
    const radius=width(t)*(1-.961*t**5)
    const pt=axis[j].clone().addScaledVector(cross,side*radius)
    if(side){
     pt.y+=radius*(.566+.169*cos(2*a+3.87*t))
     pt.addScaledVector(radial,.201*radius)
    }
    return [at(pt),tint(t).multiplyScalar(side?.908:.67)]
   })
   const hairs=hero?12:7
   for(let h=0;h<hairs;h++)for(const sign of [-1,1]){
    const t=(h+.37+.089*sign+.24*noise(seed+h))/(hairs+.13)
    const j0=t*countAlong,m=Math.floor(j0)
    const x=mix(axis[m],axis[m+1],j0-m)
    const v=axis[m+1].clone().sub(axis[m]).normalize()
    const l=width(t)*(1.18+.548*noise(seed+h+sign))*(1-.483*t**7)
    const tip=x.clone().addScaledVector(cross,sign*l).addScaledVector(v,.36*l)
    tip.y+=l*(.716+.239*cos(2*a+3.87*t))+.000194
    const color=tint(t).lerp(cream,.043+.091*noise(h+seed))
    const half=.000218*(1-.34*q)
    tooth(at(x.clone().addScaledVector(v,-half)),at(x.clone().addScaledVector(v,half)),at(tip),color,t)
   }
  }
 }
}

export function treeWorms({k,material}){
 const holes=colony.map(opening),batch=builder()
 boulder(batch,holes)
 for(const worm of holes){
  batch.use(worm)
  animal(batch,worm)
 }
 return batch.finish(k,material)
}

const current=`
 float age=mod(t,${wormCycle.toFixed(1)});
 float retreat=smoothstep(foot.w,foot.w+.167,age);
 float rise=smoothstep(growth.w,growth.w+3.76+.247*sin(foot.w*19.),age);
 float extend=1.-retreat+rise;
 nearestTube=vec4(foot.xyz,closed.x);
 if(U.x<.5){
  U.y=extend;
 }else if(U.x>1.5&&U.x<2.5){
  // The operculum swivels clear before the first radioles reappear.
  p=mix(closed,p,smoothstep(.025,.37,extend));
 }else if(U.x>2.5){
  vec3 axis=growth.xyz,delta=p-foot.xyz;
  float h=dot(delta,axis);
  float reach=clamp(29.76*h,0.,1.);
  float stem=1.31*t+foot.w*8.91+18.*p.z;
  float breadth=.039+.961*smoothstep(.166+.17*reach,.891+.074*reach,extend);
  float height=h*(.134+.866*extend)-.0092*closed.x*(1.-extend);
  // Keep the feeding rays together until their roots clear the collar.
  breadth=min(breadth,mix(closed.y,1.,smoothstep(.00226,.00688,height/closed.x)));
  vec3 current=vec3(.00134+.00112*sin(stem-1.81*reach),0.,.000918*cos(stem*.763-reach));
  p=foot.xyz+axis*height+(delta-axis*h)*breadth+current*(reach*reach*breadth);
  if(U.x>3.5){
   float beat=stem*1.643+118.*L.x+183.*L.z-72.*h;
   float flex=.000281*U.y*U.y*breadth;
   p+=flex*vec3(sin(beat),.7*cos(beat*.87),.473*sin(beat+1.));
   if(U.x>5.5)U.x+=.25*closed.z;
  }
 }
`

const reef=`
 float kind=U.x;
 float passing=passingShade(P);
 float pool=caustic(P,1.74)*(1.-.91*passing);
 float lighting=.802+.293*pool;
 float edge=pow(sat(1.+dot(rd,norm)),3.);
 float shine=pow(sat(dot(reflect(rd,norm),sun)),22.);
 vec2 spot=L.xz+L.y*vec2(.753,-.342);
 float grain=n(913.*spot);
 if(kind<.5){
  // Project a nearly equal-area grid over the Porites dome. Distort both
  // coordinates before choosing the nearest offset hexagonal corallite.
  vec3 local=normalize((L-vec3(0.,.009,0.))/vec3(.19,.09,.143));
  vec2 dome=local.xz*vec2(.19,.143)/sqrt(max(.13,.5+.5*local.y));
  vec2 plane=dome*624.+1.231*ns(167.*dome).rg+3.19*ns(59.*dome).ba+4.33*ns(22.*dome).br;
  float scale=max(length(dFdx(plane)),length(dFdy(plane)));
  float crisp=1.-smoothstep(.19,.737,scale);
  vec2 spacing=vec2(1.,1.732051);
  vec2 a=mod(plane,spacing)-.5*spacing;
  vec2 b=mod(plane+.5*spacing,spacing)-.5*spacing;
  vec2 q=dot(a,a)<dot(b,b)?a:b;
  vec4 polyp=ns((plane-q)*2.34);
  q+=(polyp.xy-.5)*.149;
  float radius=length(q)*(.786+.491*polyp.z);
  float ridges=.5+.5*cos(12.*atan(q.y,q.x+.00001)+7.*polyp.a+grain*1.69);
  float ring=smoothstep(.157,.341,radius)*(1.-smoothstep(.344,.491,radius));
  float pore=(1.-smoothstep(.032,.214,radius))*(.41+.65*polyp.y);
  float polyps=(ring*(.119+.343*ridges)-.362*pore)*crisp;
  float patchy=fb(25.32*dome+grain*.052);
  float stain=n(93.*dome+vec2(patchy,2.3*B.x));
  float scaleNoise=n(253.*dome+1.67*stain);
  float film=smoothstep(.41,.689,.351*B.x+.381*patchy+.27*stain-.079*B.y);
  float lime=smoothstep(.587,.737,.61*patchy+.237*stain+.153*scaleNoise);
  vec3 skin=mix(vec3(.161,.161,.098),vec3(.473,.428,.324),.49*stain+.51*patchy);
  skin=mix(skin,vec3(.177,.289,.229),film);
  skin=mix(vec3(.224,.116,.157),skin,smoothstep(-.26,.42,B.y+.42*(patchy-.5)));
  skin+=vec3(.131,.111,.054)*lime;
  vec3 bump=microNormal(P,norm,.00041*polyps+.000271*grain+.00251*patchy+.00162*stain+.000681*scaleNoise);
  float sky=.478+.264*sat(bump.y)+.419*sat(dot(bump,sun));
  // Resolve the contact at the actual rim, even when the tube is
  // narrower than a triangle in the host. The broader shadow recedes
  // as the two crowns are drawn in.
  float throat=length(L-nearestTube.xyz)/nearestTube.w;
  float shade=.236+.764*smoothstep(.00379,.01014,throat);
  shade*=1.-.396*U.y*(1.-smoothstep(.005,.034,B.z));
  col=skin*(.673+.183*grain+.73*polyps+.209*patchy+.273*scaleNoise)*sky*shade;
  col+=vec3(.057,.06,.044)*ring*crisp*shade*polyp.y;
 }else if(kind<2.5){
  float stain=n(472.*spot);
  col=B*U.y*(.51+.31*stain+.219*facing+.327*top);
  col+=vec3(.091,.121,.108)*edge*U.y;
 }else{
  float hair=smoothstep(3.5,5.,kind);
  float scatter=.088*hair+.087*edge;
  float lit=.647+.147*top+.262*facing+.117*grain;
  col=B*lit*(.916+.175*U.y)+sqrt(B)*scatter*vec3(.54,.711,.849);
  if(kind>5.5){
   // Fine parallel combs on the pleated vane. The pale distal edge
   // is interrupted by the separate rows of tapered pinnules.
   float across=abs(kind-6.)*4.;
   float row=16.3*U.y-.914*across+.114*grain;
   float comb=cos(6.283185*row)*(1.-smoothstep(.17,.61,fwidth(row)));
   col*=.863+.136*across+.11*comb;
  }
  col+=vec3(.117,.116,.092)*shine+.031*edge;
  col*=1.+.172*mood.y;
 }
 col*=lighting*(1.-.313*passing)*(.769+.231*smoothstep(-1.871,2.164,P.y));
 col=mist(bounceLight(col,norm,rd),rd,d)+rays(rd,d);
`
