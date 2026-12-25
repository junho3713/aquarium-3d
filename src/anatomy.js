import {Vector3} from 'three'

const {PI,cos,sin,floor,min}=Math
// Interpolate sections, keeping the end tangent of an open contour.
// The rows can contain any number of scalar measurements.
export function section(rows,t){
 if(!(t>=0&&t<=1))throw new RangeError('Section parameter outside [0,1]')
 const u=t*(rows.length-1),i=min(rows.length-2,floor(u)),q=u-i
 const a=rows[i-1]||rows[i],b=rows[i],c=rows[i+1],d=rows[i+2]||c
 return b.map((v,j)=>v+.5*q*(c[j]-a[j]+q*(2*a[j]-5*v+4*c[j]-d[j]+q*(3*(v-c[j])+d[j]-a[j]))))
}

export function anatomy({grid,add,V}){
 // Join the normal at the parametric seam without welding the UV tags.
 function surface(n,m,point,color,tag=0){
  const g=grid(n,m,(u,v)=>point(u,v*2*PI)),norm=g.attributes.normal
  const a=V(),b=V()
  for(let i=0;i<=n;i++){
   const j=i+m*(n+1)
   a.fromBufferAttribute(norm,i).add(b.fromBufferAttribute(norm,j)).normalize()
   norm.setXYZ(i,...a);norm.setXYZ(j,...a)
  }
  return add(g,color,tag)
 }
 // Sweep variable elliptical sections along a centreline. Transport the
 // axes from one ring to the next to avoid twists on sharply bent limbs.
 function sweep(rows,color,tag=0,sides=8,steps=2){
  const n=steps*(rows.length-1)
  const rings=Array.from({length:n+1},(_,i)=>{
   const [x,y,z,h,w=h]=section(rows,i/n)
   return {p:V(x,y,z),h,w}
  })
  let up=V(0,1,0)
  for(let i=0;i<=n;i++){
   const r=rings[i],axis=(rings[i+1]||r).p.clone().sub((rings[i-1]||r).p).normalize()
   if(Math.abs(axis.dot(up))>.999)up.set(1,0,0)
   const side=new Vector3().crossVectors(axis,up).normalize()
   up=V().crossVectors(side,axis)
   r.y=up.clone().multiplyScalar(Math.max(.00006,r.h))
   r.z=side.multiplyScalar(Math.max(.00006,r.w))
  }
  return surface(n,sides,(u,a)=>{
   const r=rings[Math.round(u*n)]
   return r.p.clone().addScaledVector(r.y,cos(a)).addScaledVector(r.z,sin(a))
  },color,tag)
 }
 return {surface,sweep}
}
