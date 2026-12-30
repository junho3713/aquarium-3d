// The opaque water sphere follows the eye. Anything entirely beyond it
// loses the depth test, even when inside the camera's longer far plane.
// Cache world boxes only for rigid scenery; never alter the shared camera
// frustum used by the animals, the annex or picking.
export function sceneryCulling(meshes,skyRadius,glass,walkway){
 const sections=meshes.map(mesh=>{
  mesh.updateWorldMatrix(true,false)
  const g=mesh.geometry
  if(!g.boundingBox)g.computeBoundingBox()
  const bounds=g.boundingBox.clone().applyMatrix4(mesh.matrixWorld).expandByScalar(.015)
  // Acrylic has zero alpha past 39 m. Its overhead shader measures
  // vertical distance instead, so retain the full deck view there.
  const tunnel=mesh.material===glass||mesh.material===walkway
  return {mesh,bounds,tunnel,fade:mesh.material===glass?39:skyRadius}
 })
 return (eye,frustum,overhead,focus)=>{
  for(const {mesh,bounds,tunnel,fade} of sections){
   if(tunnel&&focus?.school){mesh.visible=false;continue}
   const limit=(overhead?skyRadius:fade)+.25
   mesh.visible=(focus?focus.reaches(bounds):bounds.distanceToPoint(eye)<limit)&&frustum.intersectsBox(bounds)
  }
 }
}
