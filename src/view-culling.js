// The opaque water sphere follows the eye. Anything entirely beyond it
// loses the depth test, even when inside the camera's longer far plane.
// Cache world boxes only for rigid scenery; never alter the shared camera
// frustum used by the animals, the annex or picking.
export function sceneryCulling(meshes,skyRadius){
 const sections=meshes.map(mesh=>{
  mesh.updateWorldMatrix(true,false)
  const g=mesh.geometry
  if(!g.boundingBox)g.computeBoundingBox()
  const bounds=g.boundingBox.clone().applyMatrix4(mesh.matrixWorld).expandByScalar(.015)
  return {mesh,bounds}
 })
 const limit=skyRadius+.25
 return (eye,frustum)=>{
  for(const {mesh,bounds} of sections){
   mesh.visible=bounds.distanceToPoint(eye)<limit&&frustum.intersectsBox(bounds)
  }
 }
}
