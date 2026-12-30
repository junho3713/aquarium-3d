// A world-aligned box around a rotated slab contains large empty corners.
// Group local vertices once and keep six directional extrema per occupied
// cell. All rotations and both index LODs reuse the same positions.
const columns=6,layers=3,epsilon=.00025
function support(g,scratch){
 const {position,uv}=g.attributes
 const p=position.array,tag=uv.array
 const {min:lo,max:hi}=g.boundingBox
 const sx=(columns-.001)/(hi.x-lo.x||1),sy=(layers-.001)/(hi.y-lo.y||1),sz=(columns-.001)/(hi.z-lo.z||1)
 scratch.fill(Infinity)
 let margin=0
 for(let i=0,j=0;i<p.length;i+=3,j+=2){
  const x=p[i],y=p[i+1],z=p[i+2]
  const a=Math.floor((x-lo.x)*sx),b=Math.floor((y-lo.y)*sy),c=Math.floor((z-lo.z)*sz)
  const k=6*((a*layers+b)*columns+c)
  // The fan shader adds reach² times (.047*flow, 0, .024*flow+.012*sin).
  // The local horizontal projection is bounded for every yaw and phase.
  const r=tag[j]<-.5 ? .0593*tag[j+1]*tag[j+1] : 0
  if(r>margin)margin=r
  if(scratch[k]===Infinity){
   scratch[k]=x-r;scratch[k+1]=y;scratch[k+2]=z-r
   scratch[k+3]=x+r;scratch[k+4]=y;scratch[k+5]=z+r
  }else{
   if(x-r<scratch[k])scratch[k]=x-r
   if(y<scratch[k+1])scratch[k+1]=y
   if(z-r<scratch[k+2])scratch[k+2]=z-r
   if(x+r>scratch[k+3])scratch[k+3]=x+r
   if(y>scratch[k+4])scratch[k+4]=y
   if(z+r>scratch[k+5])scratch[k+5]=z+r
  }
 }
 let n=0
 for(let i=0;i<scratch.length;i+=6)if(scratch[i]!==Infinity){
  for(let j=0;j<6;j++)scratch[n++]=scratch[i+j]
 }
 return {cells:new Float32Array(scratch.subarray(0,n)),margin}
}

// A triangle can cross the view even if none of its corners is inside.
// Reject only if every cell lies outside the SAME plane. Empty corners
// usually occur on one side of the view, so skip all interior planes.
function visible(patch,planes){
 const {x,y,z,w,h,d,m,cells}=patch
 for(let j=0;j<planes.length;j++){
  const {normal:n,constant}=planes[j]
  const distance=n.x*x+n.y*y+n.z*z+constant
  const radius=Math.abs(n.x)*w+Math.abs(n.y)*h+Math.abs(n.z)*d
  if(distance< -radius)return false
  if(distance>=radius)continue
  // Transform the plane into the patch's local space. All placements
  // are rigid rotations about Y plus a translation.
  const a=n.x*m[0]+n.z*m[2],b=n.y,c=n.x*m[8]+n.z*m[10]
  const limit=-(constant+n.x*m[12]+n.y*m[13]+n.z*m[14]+epsilon)
  const dx=a<0?0:3,dy=b<0?1:4,dz=c<0?2:5
  let i=0
  for(;i<cells.length;i+=6){
   if(a*cells[i+dx]+b*cells[i+dy]+c*cells[i+dz]>=limit)break
  }
  if(i===cells.length)return false
 }
 return true
}

export function reefCulling(windows){
 const profiles=new WeakMap(),scratch=new Float64Array(columns*layers*columns*6)
 const patches=windows.map(({batch,bounds,center})=>{
  if(batch.matrixAutoUpdate)batch.updateMatrix()
  const g=batch.geometry,key=g.attributes.position
  if(!profiles.has(key)){
   if(!g.boundingBox)g.computeBoundingBox()
   profiles.set(key,support(g,scratch))
  }
  const {cells,margin}=profiles.get(key)
  const {min:lo,max:hi}=bounds
  return {batch,bounds,center,cells,m:batch.matrix.elements,
   extent:margin?bounds.clone().expandByScalar(margin):bounds,
   x:(lo.x+hi.x)/2,y:(lo.y+hi.y)/2,z:(lo.z+hi.z)/2,
   w:(hi.x-lo.x)/2+margin+epsilon,h:(hi.y-lo.y)/2+epsilon,d:(hi.z-lo.z)/2+margin+epsilon}
 })
 return (eye,frustum,offshore,focus)=>{
  for(let i=0;i<patches.length;i++){
   const p=patches[i]
   const close=focus?focus.reaches(p.extent):offshore?p.bounds.distanceToPoint(eye)<25.2:p.center.distanceToSquared(eye)<28*28
   p.batch.visible=close&&visible(p,frustum.planes)
  }
  // The cleaning ledge and anemone garden are appended later. They
  // have their own shader deformations, so retain their usual box test.
  for(let i=patches.length;i<windows.length;i++){
   const {batch,bounds,center}=windows[i]
   const close=focus?focus.reaches(bounds):offshore?bounds.distanceToPoint(eye)<25.2:center.distanceToSquared(eye)<28*28
   batch.visible=close&&frustum.intersectsBox(bounds)
  }
 }
}
