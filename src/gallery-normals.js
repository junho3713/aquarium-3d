import {Triangle,Vector3} from 'three'

// Match ocean.grid's shared longitude in both the full and reduced mesh.
export function smoothLoft(geo,n,m,kind='body'){
 const {normal,position}=geo.attributes,p=new Vector3(),q=new Vector3()
 for(let i=0;i<=n;i++){
  const j=i+(n+1)*m
  p.fromBufferAttribute(normal,i).add(q.fromBufferAttribute(normal,j)).normalize()
  normal.setXYZ(i,...p)
  normal.setXYZ(j,...p)
 }
 if(kind==='body')return
 // Where the membrane closes to zero thickness, its narrow end face
 // must not inherit a normal pointing through the opposite side.
 const tri=new Triangle(),idx=geo.index.array
 function align(a,b,c,limit){
  tri.setFromAttributeAndIndices(position,a,b,c).getNormal(q)
  for(const k of [a,b,c]){
   const d=p.fromBufferAttribute(normal,k).dot(q)
   if(d>=limit)continue
   p.addScaledVector(q,limit+.009-d).normalize()
   normal.setXYZ(k,...p)
   const r=k%(n+1)
   if(k===r||k===r+m*(n+1)){
    normal.setXYZ(r,...p)
    normal.setXYZ(r+m*(n+1),...p)
   }
  }
 }
 for(let pass=0;pass<2;pass++)for(let row=0;row<m;row++){
  const i=6*(row*n+n-1)
  align(idx[i],idx[i+1],idx[i+2],.053)
  align(idx[i+3],idx[i+4],idx[i+5],.053)
 }
 if(kind==='fin'&&m>6){
  // The far grid shares normals. Check the wider cells at both ends,
  // where a grazing face can switch sides as triangles are skipped.
  const rows=4*Math.ceil(m/8),steps=2*Math.round(n/6)
  for(let row=0;row<rows;row++){
   const top=Math.round(row*m/rows)*(n+1),bottom=Math.round((row+1)*m/rows)*(n+1)
   for(const u of [0,steps-1]){
    const l=Math.round(u*n/steps),r=Math.round((u+1)*n/steps)
    align(top+l,top+r,bottom+r,.007)
    align(top+l,bottom+r,bottom+l,.007)
   }
  }
 }
 // At both corners of a flat fold the two sides are almost parallel.
 // Bisect the opposing face directions to keep the edge facing inward.
 if(kind==='mouth')for(const row of [m/4,3*m/4]){
  const i=6*(row*n+n-1),j=i-6*n
  tri.setFromAttributeAndIndices(position,idx[i],idx[i+1],idx[i+2]).getNormal(p)
  tri.setFromAttributeAndIndices(position,idx[j],idx[j+1],idx[j+2]).getNormal(q)
  normal.setXYZ(row*(n+1)+n,...p.add(q).normalize())
 }
}
