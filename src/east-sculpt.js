import {section} from './anatomy.js'
const {cos,sin,sqrt,max,abs,PI}=Math
export const ink=[.052,.041,.037]
export const shade=(c,k)=>c.map(v=>v*k)

// Save one interpolated coordinate for the skin shader, independent
// of the face normals and of any subsequent skeletal deformation.
export function channel(g,value){
 const uv=g.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setY(i,value(i))
}

// Stations run from tail to head. Allow different depth above and
// below the spine. Return the flank so the lips and lids follow it.
export function body(k,rows,color,tag=0,steps=4,sides=36,sculpt){
 const rings=steps*(rows.length-1)
 const profile=Array.from({length:rings+1},(_,i)=>section(rows,i/rings))
 const mesh=k.surface(rings,sides,(u,a)=>{
  const [x,y,up,w,down=up]=profile[Math.round(rings*u)]
  const p=k.V(x,y+sin(a)*(sin(a)>0?up:down),cos(a)*w)
  return sculpt?sculpt(p,a,u):p
 },color,tag)
 channel(mesh,i=>sin(2*PI*Math.floor(i/(rings+1))/sides))
 return (x,y)=>{
  let j=1
  while(j<rings&&profile[j][0]<x)j++
  const l=profile[j-1],r=profile[j],f=(x-l[0])/max(.00001,r[0]-l[0])
  const [,cy,h,w,b=h]=r.map((v,i)=>l[i]+(v-l[i])*f)
  const t=(y-cy)/max(.0001,y>cy?h:b)
  return w*sqrt(max(0,1-t*t))
 }
}

// A cambered blade, closed at both edges. Each rib specifies
// leading and trailing x, distance from midline, height, thickness, pitch.
export function foil(k,s,rows,color,tag=1,steps=3,sides=16){
 const rings=(rows.length-1)*steps
 const mesh=k.surface(rings,sides,(u,a)=>{
  const [lead,trail,z,y,h,twist=0]=section(rows,u)
  const t=.5-.5*cos(a)
  return k.V(lead+(trail-lead)*t,y+sin(a)*h*(1.36-.72*t)+twist*(t-.5),s*z)
 },color,tag)
 channel(mesh,i=>i%(rings+1)/rings)
}

// A recessed cornea and asymmetric rim follow the head. The lid masks
// more iris dorsally and narrows to a crease at either corner.
export function eye(k,s,x,y,flank,r,skin,iris=[.249,.18,.088],aspect=.92){
 const depth=typeof flank==='function'?flank:()=>flank
 const radii=[.001,.34,.517,.572,.677,.797,.846,.911,1.015,1.154,1.348,1.69,1.92]
 const height=[.412,.371,.311,.285,.238,.162,.128,.107,.189,.238,.096,-.065,-.33]
 const pupil=[.016,.023,.024],limbus=shade(iris,.27)
 const colors=[pupil,pupil,pupil,limbus,iris,shade(iris,.77),limbus,
  shade(skin,.415),shade(skin,.692),shade(skin,.932),shade(skin,.946),skin,skin]
 const n=radii.length-1,m=24
 const mesh=k.surface(n,m,(u,a)=>{
  const j=Math.round(n*u),t=radii[j],lid=max(0,t-.63)
  const dx=r*(t+.294*lid)*cos(a)
  const dy=r*(t*aspect*sin(a)*(1-.209*lid*abs(cos(a)))-.087*lid+.072*cos(a)*t)
  const tuck=(.146*max(0,sin(a))-.062*abs(cos(a)))*max(0,1-abs(t-1.1)*3)
  return k.V(x+dx,y+dy,s*(depth(x+dx,y+dy)+r*(height[j]+tuck)))
 },(x,y,z,i)=>{
  const j=i%(n+1),a=2*PI*Math.floor(i/(n+1))/m
  const striae=j===4||j===5?.13*cos(43*a):0
  return shade(colors[j],1+striae-.39*max(0,sin(a))*(j<9?1:.21))
 },21)
 channel(mesh,i=>radii[i%(n+1)])
}

export const eyeLight=`
 if(part==21.){
  float glass=1.-smoothstep(.765,.906,U.y);
  float lid=smoothstep(.89,1.18,U.y);
  wet=.052+.101*lid;
  float glint=pow(sat(dot(shineDir,normalize(vec3(-.27,.91,.26)))),138.);
  float rim=smoothstep(.58,.882,shineDir.y);
  col*=.82+lid*(.093+.21*dust);
  col+=glass*(vec3(.05,.078,.089)*rim+.413*glint);
 }`

export function crease(k,s,flank,rows,r,c=ink,tag=7){
 const path=Array.from({length:(rows.length-1)*5+1},(_,i)=>{
  const [x,y,w]=section(rows,i/((rows.length-1)*5))
  return [x,y,s*(flank(x,y)+.05*r),w]
 })
 k.line(path,r,c,tag,6,1)
}

// Rotate around a root with a compliant tip. Normals follow the bone.
export const stroke=`
 float bend=rate*sign(p.z);
 mat2 turn=mat2(cos(bend),sin(bend),-sin(bend),cos(bend));
 vec2 joint=vec2(rootY,sign(p.z)*rootZ);
 p.yz=joint+turn*(p.yz-joint);
 norm.yz=turn*norm.yz;
`
