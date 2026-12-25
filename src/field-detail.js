// The loft is indexed as (n+1) vertices per row. Its last row wraps to
// its first on the body, fins and individual crowns. A shark's divided
// jaw instead joins the two skin patches only behind the lip corners.
export function finishSurface(geometry,grids){
 const {position,normal,jawNormal,jawTravel,jawArc}=geometry.attributes
 const same=(a,i,j)=>Math.abs(a.getX(i)-a.getX(j))+Math.abs(a.getY(i)-a.getY(j))+Math.abs(a.getZ(i)-a.getZ(j))<1e-7
 function join(attr,i,j){
  const x=attr.getX(i)+attr.getX(j),y=attr.getY(i)+attr.getY(j),z=attr.getZ(i)+attr.getZ(j)
  const size=Math.hypot(x,y,z)
  if(size<1e-7)return
  attr.setXYZ(i,x/size,y/size,z/size)
  attr.setXYZ(j,x/size,y/size,z/size)
 }
 function seam(i,j){
  if(!same(position,i,j))return
  // Some vertices coincide with the jaw shut but separate in a bite.
  if(jawTravel&&(!same(jawTravel,i,j)||!same(jawArc,i,j)))return
  join(normal,i,j)
  if(jawNormal)join(jawNormal,i,j)
 }
 let offset=0
 for(const [n,m] of grids){
  for(let i=offset;i<=offset+n;i++)seam(i,i+(n+1)*m)
  // On spherical eyes the closed parameter runs across columns.
  for(let j=0;j<=m;j++)seam(offset+j*(n+1),offset+j*(n+1)+n)
  offset+=(n+1)*(m+1)
 }
 if(jawNormal){
  const [[head,rows],[chin]]=grids
  const lower=(head+1)*(rows+1)
  for(let i=0;i<=chin;i++){
   const a=head-chin+i,b=lower+i
   seam(a,b+rows*(chin+1))
   seam(a+rows*(head+1),b)
  }
 }
 return geometry
}
