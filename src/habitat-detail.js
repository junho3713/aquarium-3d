import {BufferGeometry,Float32BufferAttribute} from 'three'
import {gridNormals} from './mesh-build.js'

// Local relief belongs to the existing opaque pass. Use the tank's own
// material ids when available, otherwise 60 is bark, 61 leaf and 62 reef.
export const detailSkin=body=>`
 if(U.x>59.5){
  vec2 plane=L.xy+L.z*vec2(.71,-.42);
  float grain=n(plane*78.);
  float mottling=n(plane*vec2(7.,12.));
  float edge=1.-abs(dot(rd,norm));
  float sunlit=.59+.39*top+.23*facing;
  col=B*U.y*(.64+.32*grain+.37*mottling)*sunlit;
  if(U.x<60.5){
   vec2 bark=vec2(L.x+.65*L.z,L.y-.42*L.z);
   float split=n(bark*vec2(33.,3.8)+.47*mottling);
   float ridge=n(bark*vec2(4.6,51.)+.51*split);
   col*=.39+.72*split+.52*ridge;
   col=mix(col,vec3(.24,.301,.176),.32*smoothstep(.58,.91,grain*mottling+.26*top));
  }else if(U.x<61.5){
   col+=B*(.14+.21*edge)*U.y;
  }else if(U.x>61.5){
   col+=vec3(.034,.14,.159)*(.42+.43*edge+.46*top);
  }
 }else{
  ${body}
 }
`

const {cos,sin,PI,hypot}=Math
// A single indexed buffer per exhibit. No private clock, scene nodes or
// new textures. The independent seed leaves the residents' paths intact.
export function relief(k,seed){
 const xyz=[],colors=[],ids=[],shade=[],index=[]
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function strip(n,m,tag,color,fn,loop=false){
  const base=ids.length,w=loop?n:n+1
  for(let v=0;v<=m;v++)for(let u=0;u<w;u++){
   const [x,y,z,ao=1]=fn(u/n,v/m,u,v)
   xyz.push(x,y,z);colors.push(color);ids.push(tag);shade.push(ao)
   if(v<m&&u<n){
    const i=base+v*w+u,j=u+1===w?i+1-w:i+1
    index.push(i,j,i+w,j,j+w,i+w)
   }
  }
 }
 // Each station has its own radius. Cross sections stay normal to the
 // centreline as it bends, including the underside of wind-bent limbs.
 function stem(path,color,tag=60,n=5){
  let ax=0,ay=0,az=1,bx,by,bz
  strip(n,path.length-1,tag,color,(u,v,i,j)=>{
   const [x,y,z,r]=path[j]
   if(!i){
    const a=path[Math.max(0,j-1)],b=path[Math.min(j+1,path.length-1)]
    let dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2]
    const l=hypot(dx,dy,dz)
    dx/=l;dy/=l;dz/=l
    if(!j&&Math.abs(dz)>.9){ay=1;az=0}
    bx=dy*az-dz*ay;by=dz*ax-dx*az;bz=dx*ay-dy*ax
    const len=hypot(bx,by,bz)
    bx/=len;by/=len;bz/=len
    ax=by*dz-bz*dy;ay=bz*dx-bx*dz;az=bx*dy-by*dx
   }
   const c=r*cos(2*PI*u),s=r*sin(2*PI*u)
   return [x+ax*c+bx*s,y+ay*c+by*s,z+az*c+bz*s,.78+.18*v+.15*cos(2*PI*u)]
  },true)
 }
 function frond(x,y,z,a,len,rise,bow,width,color,tag=61){
  const c=cos(a),s=sin(a)
  strip(2,5,tag,color,(u,v)=>{
   const w=width*(2*u-1)*(.045+sin(PI*v))
   return [x+c*v*len-s*w,y+rise*v+bow*4*v*(1-v)-.45*Math.abs(w),
    z+s*v*len+c*w,.45+.53*v+(u===.5?.22:0)]
  })
 }
 function finish(){
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(xyz,3))
  g.setIndex(index)
  gridNormals(g)
  k.add(g,(x,y,z,i)=>colors[i],0,(x,y,z,i)=>shade[i])
  const uv=g.attributes.uv
  for(let i=0;i<ids.length;i++)uv.setX(i,ids[i])
 }
 return {random,strip,stem,frond,finish}
}
