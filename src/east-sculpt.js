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
export function foil(k,s,rows,color,tag=1,steps=3){
 const rings=(rows.length-1)*steps
 const mesh=k.surface(rings,16,(u,a)=>{
  const [lead,trail,z,y,h,twist=0]=section(rows,u)
  const t=.5-.5*cos(a)
  return k.V(lead+(trail-lead)*t,y+sin(a)*h*(1.36-.72*t)+twist*(t-.5),s*z)
 },color,tag)
 channel(mesh,i=>i%(rings+1)/rings)
}

// Cornea, iris, lid and socket share the same curved surface. Project
// the perimeter onto the cheek to prevent a floating bead in profile.
export function eye(k,s,x,y,flank,r,skin,iris=[.249,.18,.088],aspect=.92){
 const depth=typeof flank==='function'?flank:()=>flank
 const ring=[0,.32,.55,.62,.78,.86,.96,1.08,1.24,1.58,1.91]
 const lift=[.56,.53,.47,.44,.35,.24,.1,.22,.23,.055,-.26]
 const palette=[ink,ink,ink,iris,iris,ink,shade(skin,.41),shade(skin,.79),skin,skin,skin]
 const n=ring.length-1
 const mesh=k.surface(n,20,(u,a)=>{
  const j=Math.round(n*u),dx=r*ring[j]*cos(a),dy=r*ring[j]*aspect*sin(a)
  return k.V(x+dx,y+dy,s*(depth(x+dx,y+dy)+r*lift[j]))
 },(x,y,z,i)=>palette[i%(n+1)],21)
 channel(mesh,i=>ring[i%(n+1)])
}

export const eyeLight=`
 if(part==21.){
  wet=.13;
  float lens=1.-smoothstep(.78,1.,U.y);
  col*=1.-lens*.43;
  col+=lens*(.048*top+pow(sat(dot(shineDir,normalize(vec3(-.26,.9,.26)))),67.)*.68);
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
