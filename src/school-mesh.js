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
export function schoolMesh(){
 const pos=[],uv=[],faces=[]
 function vertex(x,y,z,u=0,v=0){
  pos.push(x,y,z);uv.push(u,v)
  return pos.length/3-1
 }
 function patch(width,height,point){
  for(let i=0;i<=width;i++)for(let j=0;j<=height;j++){
   const k=vertex(...point(i/width,j/height,i))
   if(i&&j)faces.push(k-height-2,k-1,k-height-1,k-height-1,k-1,k)
  }
 }
 function disc(rings,n,point){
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
 }
 function trunk(rows,nose,tail,rings=10,sculpt){
  const start=vertex(...nose)
  for(const [x,high,low,w] of rows)for(let i=0;i<rings;i++){
   const a=2*PI*i/rings
   const y=.5*(high+low+(high-low)*cos(a)),z=w*sin(a)
   vertex(x,y,sculpt?Math.sign(z)*sculpt(x,y,Math.abs(z)):z)
  }
  const end=vertex(...tail)
  for(let j=0;j<rings;j++){
   const a=start+1+j,b=start+1+(j+1)%rings
   faces.push(start,a,b)
   for(let k=0;k<rows.length-1;k++){
    const i=a+rings*k,q=b+rings*k
    if(j<rings/2)faces.push(i,i+rings,q,q,i+rings,q+rings)
    else faces.push(q,i,q+rings,i,i+rings,q+rings)
   }
   faces.push(end,end-rings+(j+1)%rings,end-rings+j)
  }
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
  return g
 }
 return {patch,disc,trunk,fin,finish}
}
