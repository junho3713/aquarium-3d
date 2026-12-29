import {BufferGeometry,Float32BufferAttribute} from 'three'

// Cross sections from snout to tail. A fin is a set of rays, each with
// a buried root and an exposed tip. The shader uses the span along a ray.
const {PI,sin,cos,sqrt,max,min}=Math
export function refine(rows,n){
 if(n===1)return rows
 const path=[]
 for(let i=0;i<rows.length-1;i++){
  const a=rows[max(0,i-1)],b=rows[i],c=rows[i+1],d=rows[min(rows.length-1,i+2)]
  for(let j=0;j<n;j++){
   const t=j/n
   path.push(b.map((v,k)=>v+(c[k]-v)*t*t*(3-2*t)+.5*t*(1-t)*((1-t)*(c[k]-a[k])-t*(d[k]-v))))
  }
 }
 path.push(rows.at(-1))
 return path
}
// A distant view can use the original vertices, UVs and swimming shader.
// Only the index buffer changes. Grid boundaries and eye discs stay put.
const distantMeshes=new WeakMap()
export const reefLOD=geometry=>distantMeshes.get(geometry)??geometry
export function schoolMesh({distant=false}={}){
 const pos=[],uv=[],faces=[]
 const far=distant?[]:null
 function vertex(x,y,z,u=0,v=0){
  pos.push(x,y,z);uv.push(u,v)
  return pos.length/3-1
 }
 function patch(width,height,point){
  const base=pos.length/3
  for(let i=0;i<=width;i++)for(let j=0;j<=height;j++){
   const k=vertex(...point(i/width,j/height,i))
   if(i&&j)faces.push(k-height-2,k-1,k-height-1,k-height-1,k-1,k)
  }
  if(!far)return
  for(let i=0;i<width;i+=2){
   const a=base+i*(height+1),b=base+min(width,i+2)*(height+1)
   // Keep the central seam of closed lips, including odd half heights.
   for(let j=0;j<height;){
    const k=j<height/2&&height%2===0?min(j+2,height/2):min(j+2,height)
    far.push(a+j,b+j,a+k,a+k,b+j,b+k)
    j=k
   }
  }
 }
 function disc(rings,n,point){
  const from=faces.length
  const hub=vertex(...point(0,0))
  for(let i=1;i<=rings;i++){
   const first=pos.length/3
   for(let j=0;j<n;j++)vertex(...point(i,j/n))
   for(let j=0;j<n;j++){
    const a=first+j,b=first+(j+1)%n
    if(i===1)faces.push(hub,a,b)
    else faces.push(a-n,a,b,b,b-n,a-n)
   }
  }
  if(far)for(let k=from;k<faces.length;k++)far.push(faces[k])
 }
 function trunk(rows,nose,tail,rings=10,sculpt){
  const start=vertex(...nose)
  for(const [x,high,low,w] of rows)for(let i=0;i<rings;i++){
   const a=2*PI*i/rings
   const y=.5*(high+low+(high-low)*cos(a)),z=w*sin(a)
   vertex(x,y,sculpt?Math.sign(z)*sculpt(x,y,Math.abs(z)):z)
  }
  const end=vertex(...tail)
  function connect(index,step){
   for(let j=0;j<rings;j+=step){
    const next=j+step>=rings?0:j+step
    const a=start+1+j,b=start+1+next
    index.push(start,a,b)
    for(let k=0;k<rows.length-1;k+=step){
     const i=a+rings*k,q=b+rings*k
     const stride=rings*min(step,rows.length-1-k)
     if(j<rings/2)index.push(i,i+stride,q,q,i+stride,q+stride)
     else index.push(q,i,q+stride,i,i+stride,q+stride)
    }
    index.push(end,end-rings+next,end-rings+j)
   }
  }
  connect(faces,1)
  if(far)connect(far,2)
  // Surface of the same loft. Used to seat the lens and overlap the
  // edge of the operculum, even on a sharply sloping cheek.
  return (x,y)=>{
   let i=1
   while(i<rows.length-1&&rows[i][0]>x)i++
   const a=rows[i-1],b=rows[i],u=min(1,max(0,(a[0]-x)/(a[0]-b[0])))
   const h=a[1]+(b[1]-a[1])*u,l=a[2]+(b[2]-a[2])*u
   const z=(a[3]+(b[3]-a[3])*u)*sqrt(max(0,1-((2*y-h-l)/(h-l))**2))
   return sculpt?sculpt(x,y,z):z
  }
 }
 function fin(tag,rows,side=1,splits=1,span=1,camber=0){
  const rays=refine(rows,splits)
  patch(rays.length-1,span,(u,v,i)=>{
   const [x,y,z,tip,edge,w]=rays[i]
   const bow=camber*sin(PI*v)*sin(PI*u)
   return [x+(tip-x)*v,y+(edge-y)*v,side*(z+(w-z)*v+bow),tag+.8*u,v]
  })
 }
 function finish(reshape){
  const g=new BufferGeometry().setIndex(faces)
  g.setAttribute('position',new Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new Float32BufferAttribute(uv,2))
  if(reshape)reshape(g.attributes.position)
  g.computeVertexNormals()
  g.computeBoundingBox()
  if(far){
   const low=new BufferGeometry().setIndex(far)
   for(const [key,attr] of Object.entries(g.attributes))low.setAttribute(key,attr)
   low.boundingBox=g.boundingBox
   g.computeBoundingSphere()
   low.boundingSphere=g.boundingSphere
   distantMeshes.set(g,low)
  }
  return g
 }
 return {patch,disc,trunk,fin,finish}
}
