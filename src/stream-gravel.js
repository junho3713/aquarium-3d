import {BufferGeometry,Float32BufferAttribute} from 'three'

const {PI,sin,cos,abs,min}=Math
// Small pockets where slower water catches silt and fallen leaves.
// x, depth, half-width of the deposit and spread across the current.
const pockets=[
 [-1.67,.276,.25,.042],[-1.427,.631,.18,.091],[-1.983,.549,.186,.103],
 [-.973,1.096,.148,.067],[-.742,.749,.069,.137],[-1.248,.766,.064,.095],
 [-2.784,.546,.217,.069],[-2.682,1.031,.191,.071],[-2.164,.713,.141,.051],
 [-1.77,1.768,.187,.084],[-2.307,1.897,.29,.119],[-3.017,1.321,.178,.091],
 [-1.339,2.069,.217,.103],[1.554,1.243,.158,.069],[2.194,1.931,.139,.061],
 [2.843,2.07,.211,.114],[3.176,.698,.17,.065],[2.396,.303,.184,.066]
]
const crabs=[[-.986,.79],[1.184,.934],[3.523,1.61],[-3.549,1.1],[1.423,1.68]]
const shrimp=[[-2.729,.784],[2.688,.576],[-1.132,1.552],[1.7,1.944],[-3.236,1.781]]
// Leave the paths travelled by toes, tails, crab legs and prawns bare.
function quiet(x,d,r,basking){
 for(const [cx,z,a,size] of basking){
  const along=(x-cx)*cos(a)+(d+z)*sin(a)
  const across=(x-cx)*sin(a)-(d+z)*cos(a)
  if(along>-.96*size-.24-r&&along<.56*size+.38+r&&abs(across)<.311*size+.021+r)return false
 }
 for(const [cx,depth] of crabs){
  if(abs(x-cx)<.184+r&&d>depth-.326-r&&d<depth+.226+r)return false
 }
 for(const [cx,depth] of shrimp){
  if(abs(x-cx)<.354+r&&abs(d-depth)<.137+r)return false
 }
 return d>r&&d+r<2.31
}

// The upper, exposed half of each chip has a tilted, worn crown. Hide
// its open bottom below the level bed. All patches share the terrain
// batch, local crop and contact texture with the larger stones.
export function streamGravel(k,bed,basking,shadow){
 let seed=73192
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const xyz=[],colors=[],parts=[],tones=[],index=[]
 function add(x,y,z,col,tag,light){
  xyz.push(x,bed+y,z)
  colors.push(col);parts.push(tag);tones.push(light)
 }
 function pebble(x,z,r,h,a){
  const start=parts.length,b=r*(.49+.451*rand()),c=cos(a),s=sin(a)
  const warm=rand()-.5,value=.213+.314*rand()
  const dye=[value*(1.04+.42*warm),value,value*(.931-.38*warm)]
  const phase=2*PI*rand(),sides=r<.013?5:6
  for(let ring=0;ring<2;ring++)for(let j=0;j<sides;j++){
   const t=2*PI*j/sides+.131*ring
   const m=(1+.121*sin(3*t+phase)+.057*cos(2*t))*(ring?.704:1)
   const u=r*m*cos(t),v=b*m*sin(t)
   add(x+u*c-v*s,ring?h*(.651+.139*sin(t+phase)):-.0008,z+u*s+v*c,dye,3,ring?.951:.354)
   if(ring){
    const i=start+j,l=start+(j+1)%sides
    index.push(i,i+sides,l,l,i+sides,l+sides,i+sides,start+2*sides,l+sides)
   }
  }
  add(x+.19*r*c,h,z+.19*r*s,dye,3,1.08)
  if(r>.012)shadow(x+.26*r,-z+.14*r,1.62*r,1.41*r,.345)
 }
 function litter(x,z,r,h,a){
  const start=parts.length,c=cos(a),s=sin(a),age=rand()
  for(let j=0;j<=4;j++){
   const u=j/4,w=r*(.037+.377*sin(PI*u)),along=r*(u*1.76-.88)
   for(let side=-1;side<=1;side++){
    const cross=w*side*(.68+.36*rand())+.12*r*sin(u*PI)
    const y=h*(.49*sin(u*PI)+.243*side*side+.181*side*cos(6*u))-.00044
    add(x+along*c-cross*s,y,z+along*s+cross*c,[u,side,age],4,.72+.28*sin(PI*u))
    if(side> -1&&j){
     const i=start+j*3+side+1
     index.push(i-4,i-1,i,i-4,i,i-3)
    }
   }
  }
  shadow(x,-z,r,r*.813,.19)
 }
 function tuft(x,z,r,h,a){
  for(let i=0;i<7;i++){
   const root=parts.length,t=2.4*i+a,c=cos(t),s=sin(t)
   const length=r*(.46+.41*rand()),hue=rand(),height=h*(.35+.64*rand())
   for(let j=0;j<3;j++){
    const u=j*.5,w=r*(j===1?.151:.086)
    for(const side of j===2?[0]:[-1,1]){
     const along=length*(.13+.87*u*u),cross=side*w+.11*r*u
     add(x+along*c-cross*s,.93*height*sin(2.21*u)-.00021,z+along*s+cross*c,[u,side,hue],5,.35+.75*u)
    }
   }
   index.push(root,root+2,root+1,root+1,root+2,root+3,root+2,root+4,root+3)
  }
  shadow(x,-z,1.14*r,r,.28)
 }
 for(const [cx,d,w,b] of pockets){
  const flow=rand()-.5,phase=rand()*2*PI
  for(let i=0;i<14;i++){
   const t=2.4*i+phase+.37*rand(),f=Math.sqrt((i+.4)/14)
   const x=cx+w*f*cos(t),z=-d+b*f*sin(t)+flow*.31*(x-cx)
   const r=i===4?.036:i===7?.029:.005+.019*rand()**2
   if(!quiet(x,-z,1.24*r,basking))continue
   // Scoured low terraces stay below four millimetres. Only the
   // shoulders beyond the walking beds can catch taller debris.
   const high=-z+1.24*r<(x<0?.34:.49)||(x<0&&x-r*1.24>-.84)
   const h=min(high?.014:.00372,r*(.33+.39*rand()))
   if(i===4)litter(x,z,r,h,flow+.76*rand())
   else if(i===7)tuft(x,z,r,h,flow)
   else pebble(x,z,r,h,flow+.94*rand())
  }
 }
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(xyz,3))
 g.setIndex(index)
 g.computeVertexNormals()
 k.add(g,(_x,_y,_z,i)=>colors[i],3,(_x,_y,_z,i)=>tones[i])
 for(let i=0;i<parts.length;i++)g.attributes.uv.setX(i,parts[i])
}
