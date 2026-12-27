import {BufferGeometry,Float32BufferAttribute,Matrix4,Sphere,Vector3} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {finishSurface} from './field-detail.js'

const {sin,cos,PI,max,min,round}=Math,tau=2*PI
const levels=new WeakMap()

// The rim folds back towards the centre between the 32 lappets. The
// tentacles arise from the notches, leaving every fourth one clear.
function umbrella(a,u){
 const angle=.003+1.791*u+.180*u**12
 const notch=(.5+.5*cos(32*a))**1.65
 const groove=.0065*cos(16*a)+.004*sin(7*a+.42)+.003*cos(3*a-.31)
 const r=.496*sin(angle)*(1+groove*u*u-.026*notch*u**9)
 const y=.327*cos(angle)+.012*cos(8*a)*u**3+
  u**7*(.039*notch+.004*cos(13*a)+.006*sin(5*a))
 return [r*cos(a),y,r*sin(a)]
}

// The four oral arms are ruffled sheets. Carry smaller folds out of the
// ridged margin, joined to exact samples of the larger sheet.
function ribbon(k,u,v){
 const a=k*PI*.5+.26+3.32*v+.38*sin(7.3*v+1.63*k)
 const flap=v*(39+1.76*k)+1.26*k+2.3*u+.82*sin(13*v+k)
 const twist=sin(flap)+.34*sin(2*flap-.9)
 const spread=(.058+.098*sin(PI*v)**.77)*(1.-v**4)+.004
 const mid=.024+.043*sin(PI*v)+.012*sin(v*17+k)
 const reach=mid+u*spread*(.71+.132*cos(flap)+.059*sin(flap*2.7))
 const across=spread*(.13*sin(21*v+k)+(.053+.254*u*u)*twist)
 const height=.249-v*(1.166+.116*sin(1.87*k))+
  u*u*spread*(.22*cos(flap)+.07*sin(flap*3.1))+.011*sin(12*v+k)
 return [reach*cos(a)-across*sin(a),height,reach*sin(a)+across*cos(a)]
}

export function nettleGeometry(grid){
 const pieces=[],grids=[],indices=[[],[],[]]
 let offset=0
 // Each level indexes the very same surfaces. Steps are anatomical:
 // preserve every tentacle and every notch even on a distant animal.
 function part(id,n,m,fn,medium,far,cap=false){
  const colors=new Float32Array(3*(n+1)*(m+1))
  const g=grid(n,m,(u,v)=>{
   const [x,y,z,b=0,c=0]=fn(u,v)
   const j=3*(round(n*u)+(n+1)*round(m*v))
   colors[j]=id;colors[j+1]=b;colors[j+2]=c
   return [x,y,z]
  })
  g.setAttribute('tint',new Float32BufferAttribute(colors,3))
  function tessellate(index,[width,height]){
   if(!width)return
   const at=(i,j)=>offset+round(i*n/width)+round(j*m/height)*(n+1)
   for(let j=0;j<height;j++)for(let i=0;i<width;i++){
    const a=at(i,j),b=at(i+1,j),c=at(i+1,j+1),d=at(i,j+1)
    index.push(a,b,c,a,c,d)
   }
   if(cap)for(let i=1;i<width-1;i++)index.push(offset,at(i+1,0),at(i,0))
  }
  tessellate(indices[0],[n,m])
  tessellate(indices[1],medium)
  tessellate(indices[2],far)
  pieces.push(g)
  grids.push([n,m])
  offset+=g.attributes.position.count
  return g
 }

 // Four folded gastric pockets under the dome. Draw the internal organs
 // first and glaze them with the transparent bell in the same draw call.
 for(let k=0;k<4;k++){
  const a=PI*.5*k+.28,c=cos(a),s=sin(a)
  part(3,6,32,(u,v)=>{
   const q=(v-.5)*5.33,fold=13*q+.37*k+u*1.8
   const width=.009+.043*sin(v*PI)**.52
   const shell=(u-.5)*width*(1+.2*cos(fold))
   const r=.138+(.078+shell)*cos(q)
   const z=(.071+shell)*sin(q)*(1+.29*cos(q))
   const y=.251-.27*r+.014*sin(fold)*(.27+.73*u)+.013*cos(4*q)
   return [r*c-z*s,y,r*s+z*c,u,k]
  },[4,16],[2,10])
 }
 part(4,32,8,(u,v)=>{
  const a=tau*u
  const r=.056+.1*v*v+.016*sin(PI*v)+.011*cos(4*a)
  return [r*cos(a),.144+.164*v-.009*sin(v*7+3*a),r*sin(a),v]
 },[16,5],[8,4])
 for(let k=0;k<4;k++){
  part(2,8,96,(u,v)=>[...ribbon(k,u,v),u,k],[4,48],[3,24])
  part(6,4,96,(u,v)=>{
   const [x,y,z]=ribbon(k,0,v)
   const stem=k*PI*.5+.26+3.32*v+.38*sin(7.3*v+1.63*k)
   const flow=v*(67+2.1*k)+u*2.81+.81*sin(19*v+k)
   const q=stem+1.65+.79*sin(flow)
   const width=(.037+.034*sin(PI*v))*(1.-v**3)+.002
   const reach=u*width*(.795+.14*sin(flow*.74))
   return [x+reach*cos(q),y+reach*.36*cos(flow),z+reach*sin(q),u,k]
  },[2,48],[1,24])
  for(let j=0;j<13;j++){
   const row=10+6*j+2*(k%2),v=row/96
   const a=k*PI*.5+.26+3.32*v+.38*sin(7.3*v+1.63*k)
   const scale=(.037+.018*sin(3.61*j+k))*(1-.61*v*v)
   part(5,4,4,(u,w)=>{
    const t=v+u/24
    const [x,y,z]=ribbon(k,1,t)
    const q=a+.33+1.28*sin(4.16*j+k)+.68*w
    const spread=w*scale*(.146+.808*sin(PI*u)**.67+.068*cos(11*u))
    return [x+spread*cos(q),y-spread*(.69+.27*sin(8*u+3*w)),z+spread*sin(q),w,k]
   },[2,2],[0,0])
  }
 }

 // Thin trailing strands are ribbons with a real centreline. Their signed
 // half-width lives in tint.y; the vertex shader turns the strip towards
 // the eye, including when the current is seen directly along its axis.
 for(let i=0;i<32;i++){
  if(i%4===0)continue
  const a=tau*i/32,c=cos(a),s=sin(a)
  const [x,y,z]=umbrella(a,1)
  const length=.674+.466*(.5+.5*cos(i*5.46))+.062*sin(i*2.2)
  const seed=i*2.399963
  function strand(v){
   const drag=v*(.207+.074*sin(seed+4.6*v))+.025*sin(v*12+i)*v
   const twist=v*(.083*sin(6*v+seed)+.048*cos(11*v+i))
   const dy=length*v-.012*v*v*sin(13*v+i)
   return [x-drag*c-twist*s,y-dy,z-drag*s+twist*c]
  }
  const g=part(1,2,36,(u,v)=>{
   const [x,y,z]=strand(v)
   const w=(2*u-1)*(.0059-.0047*v**.76)*(1+.13*sin(29*v+seed))
   return [x-w*s,y,z+w*c,w,a]
  },[1,18],[1,11])
  const normal=g.attributes.normal
  const tangent=new Vector3(),other=new Vector3()
  for(let j=0;j<=36;j++){
   tangent.set(...strand(j/36+.001)).sub(other.set(...strand(j/36-.001))).normalize()
   for(let i=0;i<3;i++)normal.setXYZ(j*3+i,...tangent)
  }
 }
 const bell=part(0,192,22,(u,v)=>[...umbrella(tau*u,v),v],[128,12],[64,8],true)
 const normal=bell.attributes.normal
 for(let i=0;i<=192;i++)normal.setXYZ(i,0,1,0)

 const high=finishSurface(mergeGeometries(pieces),grids)
 high.setIndex(indices[0])
 high.computeBoundingBox()
 // Keep the sorting centre on the umbrella while enclosing a full stroke
 // and the bent tips. Switching LOD must never change transparency order.
 high.boundingSphere=new Sphere(new Vector3(0,0,0),1.58)
 high.userData.species='jelly'
 const reduced=indices.slice(1).map(index=>{
  const g=new BufferGeometry().setIndex(index)
  for(const [name,attr] of Object.entries(high.attributes))g.setAttribute(name,attr)
  g.boundingBox=high.boundingBox
  g.boundingSphere=high.boundingSphere
  g.userData=high.userData
  return g
 })
 levels.set(high,reduced)
 return high
}

// Match SwimSpace's t*2.22 + world Z pressure cycle and its bulk flow.
// Below the bell a delayed, weaker contraction travels down the arms.
export const nettlePulse=`
 float cycle=t*2.22+modelMatrix[3].z;
 bool filament=B.x>.5&&B.x<1.5;
 float diameter=length(modelMatrix[0].xyz);
 if(filament)p.xz-=B.y*vec2(-sin(B.z),cos(B.z));
 float fall=max(0.,-p.y);
 float trail=smoothstep(.117,1.19,fall);
 float pulseAngle=cycle-p.y*2.8;
 float pull=.5+.5*sin(pulseAngle);
 pull*=pull;
 float canopy=1.06-.255*pull;
 float lagged=cycle-3.45*fall;
 float stretch=mix(canopy,.861+.061*sin(lagged),trail);
 float rise=.073*sin(cycle+.43-1.49*trail)+.22*max(0.,p.y)*pull;
 vec2 flow=vec2(.145*sin(cycle*.71+fall*4.4),.123*cos(cycle*.85+fall*5.1));
 p.xz=p.xz*stretch+fall*flow;
 p.y+=rise;
 if(filament){
  float wave=lagged-5.1*fall+2.7*B.z;
  p.xz+=trail*vec2(.052*sin(wave),.046*cos(.8*wave+1.3*B.z));
  vec3 tangent=normal;
  tangent.xz+=trail*.28*vec2(cos(wave),-sin(.8*wave+1.3*B.z));
  vec3 eye=normalize((cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix));
  vec3 axis=cross(tangent,eye);
  axis*=inversesqrt(max(.00001,dot(axis,axis)));
  float size=diameter*projectionMatrix[1][1]/max(.03,distance(modelMatrix[3].xyz,cameraPosition));
  float radius=max(abs(B.y),min(.009,.00153/size));
  p+=axis*sign(B.y)*radius;
  norm=eye;
 }else if(B.x<.5){
  float slope=.357*(1.+sin(pulseAngle))*cos(pulseAngle);
  norm.y=norm.y*stretch-dot(norm.xz,L.xz)*slope;
  norm.xz*=1.+.22*pull-.31*max(0.,L.y)*(1.+sin(pulseAngle))*cos(pulseAngle);
 }else{
  float drift=lagged-4.*fall+1.64*B.z;
  p.xz+=trail*vec2(.036*sin(drift),.021*cos(.84*drift));
  p.y+=trail*.024*sin(drift+2.1);
  norm.y*=stretch;
 }
`

export const nettleSkin=`
 float fresnel=pow(sat(1.+dot(norm,rd)),2.17);
 float tone=.5+.5*cos(.92*P.z-.73*L.z);
 vec3 shell=mix(vec3(.965,.673,.344),vec3(.975,.554,.247),tone);
 vec3 amber=mix(vec3(.702,.252,.082),vec3(.832,.323,.095),tone);
 vec3 rust=vec3(.554,.159,.051);
 vec3 silk=vec3(.99,.883,.717);
 vec3 cold=vec3(.541,.797,.841);
 if(B.x<.5){
  // Wide amber chevrons taper into a clear centre. Thinner canals fork
  // between them, following the curved surface down to the ring canal.
  float radius=length(L.xz);
  float a=6.283185*U.x;
  float cloud=n(33.*L.xz+19.*L.y);
  float fleck=n(209.*L.xz+137.*L.y);
  float u=U.y;
  float angle=8.*a+.072*sin(7.*a-8.*u)+.091*sin(3.*a+6.*u)+.086*(cloud-.5);
  float bar=abs(sin(angle));
  float width=.068+.397*smoothstep(.147,.88,u)+.049*cos(13.*a);
  float blur=clamp(.66*fwidth(sin(angle)),.008,1.);
  float flare=smoothstep(.139,.334,radius);
  float pigment=(1.-smoothstep(width-blur,width+blur+.067,bar))*flare;
  float division=.59*smoothstep(.32,.69,u);
  float channel=min(bar,abs(abs(cos(angle))-division));
  float fork=1.-smoothstep(.013,.044+blur,channel);
  fork*=.093/(.088+blur)*flare;
  float vein=1.-smoothstep(.016,.058+blur,abs(bar-width));
  vein*=.116/(.11+blur)*flare;
  float lobe=sin(16.*a);
  float rim=1.-smoothstep(.008,.018+fwidth(u),abs(u-.963+.008*lobe*lobe));
  float skirt=smoothstep(.784,1.,u);
  float threads=.5+.5*sin(u*172.+.68*sin(8.*a));
  float crisp=1.-smoothstep(.003,.018,fwidth(u));
  float freckles=smoothstep(.717,.926,fleck)*crisp;
  float membrane=smoothstep(.16,.69,u);
  float shine=pow(sat(dot(reflect(rd,norm),normalize(vec3(.36,.91,.16)))),46.);
  float scatter=sat(.39+.43*norm.y+.28*dot(sun,norm));
  vec3 honey=mix(shell,silk,.19+.38*fresnel);
  col=mix(honey,amber,.57*pigment+.24*skirt);
  col=mix(col,rust,.53*vein+.29*rim);
  col=mix(col,silk,.42*fork+.27*freckles+.22*rim);
  col*=.817+.16*scatter+.104*cloud+.048*threads*crisp;
  col+=cold*(.126*fresnel+.32*shine)+shell*.11*caustic(P,2.);
  float gel=.114+.082*membrane+.038*cloud+.35*fresnel;
  alpha=gel+.285*pigment+.124*skirt+.3*rim+.20*vein+.145*fork+.191*freckles+.211*shine;
 }else if(B.x<1.5){
  float soft=1.-smoothstep(.16,.51,abs(U.x-.5));
  float bead=.5+.5*sin(167.*U.y+B.z*3.);
  col=mix(amber,silk,.29+.43*U.y+.093*bead);
  alpha=(.41+.34*soft)*(.97-.51*U.y)*(1.-smoothstep(.932,1.,U.y));
 }else if(B.x>2.5&&B.x<3.5){
  float fold=.5+.5*cos(91.*U.y+7.*U.x+B.z);
  float band=1.-smoothstep(.07,.27,abs(U.x-.75));
  col=mix(amber,shell,.27+.51*fold)+.147*fresnel;
  alpha=.35+.15*fold+.146*band+.073*fresnel;
 }else if(B.x>3.5&&B.x<4.5){
  col=mix(shell,silk,.74*U.y);
  alpha=.26+.13*fresnel;
 }else{
  bool fringe=B.x>4.5;
  float edge=fringe?1.:smoothstep(.21,.98,U.x);
  float ridge=.5+.5*sin(71.*U.y+3.7*U.x+B.z);
  float web=n(169.*(L.xy+vec2(.28,.73)*L.z));
  float line=1.-smoothstep(.0,.07+fwidth(U.x),min(U.x,1.-U.x));
  col=mix(shell,silk,.29+.54*edge);
  col=mix(col,amber,.41*line+.18*ridge);
  col*=.856+.174*web+.129*fresnel+.094*top;
  alpha=.213+.114*fresnel+.185*line+.09*web+.103*ridge;
  if(fringe)alpha*=.87-.38*U.y;
  if(B.x>5.5){col=mix(col,amber,.17);alpha*=.82;}
 }
 // A translucent umbrella must remain pickable, including clear patches.
 if(picking>.5)alpha=1.;
 else{
  alpha=min(.86,alpha)*(.61+.39*(1.-smoothstep(9.,26.,d)));
  col=mist(col,rd,d*.65);
  // A soft amber exhibit light passes through the tissue at night.
  col+=mood.y*exp(-.064*d)*(.34+.66*fresnel)*vec3(.59,.246,.093);
  col*=1.+mood.y*vec3(1.13,.67,.32);
 }
`

export function nettle({grid,material}){
 const geometry=nettleGeometry(grid)
 const mat=material(nettleSkin,nettlePulse,{transparent:true,depthWrite:false,forceSinglePass:true})
 return [geometry,mat]
}

// A study view only promotes the individual being watched. All three
// resolutions use the same vertex data, bounds, material and pick keys.
export function nettleLOD(jelly,individuals){
 const [high]=jelly,[medium,far]=levels.get(high)
 const swarm=individuals.filter(info=>info?.model===jelly)
 const view=new Matrix4()
 return (camera,height=900,focus)=>{
  const pixels=.5*min(1320,max(480,height))*camera.projectionMatrix.elements[5]
  let group
  for(const info of swarm){
   const {o,length}=info
   if(!o.visible)continue
   if(group!==o.parent){
    group=o.parent
    if(group)view.multiplyMatrices(camera.matrixWorldInverse,group.matrixWorld)
    else view.copy(camera.matrixWorldInverse)
   }
   const {x,y,z}=o.position,e=view.elements
   const depth=camera.isOrthographicCamera?1:-(e[2]*x+e[6]*y+e[10]*z+e[14])
   const span=length*pixels/max(.02,depth)
   o.geometry=info===focus||span>(o.geometry===high?141:164)?high:
    span>(o.geometry===far?64:55)?medium:far
  }
 }
}
