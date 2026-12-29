import {BufferGeometry,Float32BufferAttribute} from 'three'
const tau=2*Math.PI

// Surfaces of revolution with a shared seam. The first UV component
// identifies the material, and the second runs from the foot to the tip.
export function sculpture(){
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
