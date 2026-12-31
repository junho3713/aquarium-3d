import {Box3,Frustum,Matrix4,Sphere,Vector3} from 'three'

// In a close view a single draw may span the entire 16.5 m tank. Put
// neighbouring opaque triangles together without changing their winding,
// vertices or material. Keep the transparent surface in its original order.
function banks(src,p){
 const bins=new Uint8Array(src.length/3),offset=new Uint32Array(16)
 const out=new src.constructor(src.length)
 for(let j=0;j<src.length;j+=3){
  const x=p.getX(src[j])+p.getX(src[j+1])+p.getX(src[j+2])
  const i=Math.max(0,Math.min(15,Math.floor(8+x*16/(3*16.5))))
  bins[j/3]=i
  offset[i]+=3
 }
 for(let i=1;i<16;i++)offset[i]+=offset[i-1]
 for(let j=src.length-3;j>=0;j-=3){
  const group=bins[j/3],at=offset[group]-3
  offset[group]=at
  out[at]=src[j];out[at+1]=src[j+1];out[at+2]=src[j+2]
 }
 return out
}

const chunk=512*3,clip=new Matrix4(),frustum=new Frustum()
function bounds({position,uv,tint},src,padding,ice){
 const boxes=[],point=new Vector3(),thaw=new Vector3()
 for(let j=0;j<src.length;j+=chunk){
  const box=new Box3(),end=Math.min(j+chunk,src.length)
  for(let a=j;a<end;a++){
   const i=src[a]
   box.expandByPoint(point.fromBufferAttribute(position,i))
   // Each icicle shrinks back to its rock anchor. Bound
   // both endpoints of that motion, including fragments near a block cut.
   if(ice&&uv.getX(i)===3)box.expandByPoint(point.sub(thaw.fromBufferAttribute(tint,i)))
  }
  boxes.push(box.expandByScalar(padding))
 }
 return boxes
}

export function cropStream(mesh,{padding=0,sort=false,base=0,ice=false,movingTail=0}={}){
 const g=mesh.geometry,{index,attributes}=g
 const src=index.array
 // Low quality used to draw the original prefix. Sort exactly those
 // triangles separately, retaining an equal-sized slice to undo the swap.
 const low=base?(sort?banks(src.subarray(0,base),attributes.position):src.slice(0,base)):null
 if(sort)src.set(banks(src,attributes.position))
 const full=bounds(attributes,src,padding,ice)
 let boxes=full,length=src.length
 const extent=new Box3()
 for(const box of full)extent.union(box)
 g.boundingSphere=extent.getBoundingSphere(new Sphere())
 g.setDrawRange(0,length)
 mesh.onBeforeRender=(_renderer,_scene,camera)=>{
  clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(mesh.matrixWorld)
  frustum.setFromProjectionMatrix(clip)
  let first=0,last=boxes.length-1
  while(first<=last&&!frustum.intersectsBox(boxes[first]))first++
  // Wind-blown leaves may reach the water while their source branches
  // are wholly outside the camera. Always include the final leaf indices.
  if(movingTail){
   const start=Math.min(first*chunk,length-movingTail)
   g.setDrawRange(start,length-start)
   return
  }
  if(first>last){g.setDrawRange(0,0);return}
  while(last>first&&!frustum.intersectsBox(boxes[last]))last--
  const start=first*chunk
  g.setDrawRange(start,Math.min(length,(last+1)*chunk)-start)
 }
 if(!low)return
 const reduced=bounds(attributes,low,padding,ice),restore=src.slice(0,base)
 return useLow=>{
  const next=useLow?reduced:full
  if(next!==boxes){
   boxes=next
   length=useLow?base:src.length
   src.set(useLow?low:restore)
   index.needsUpdate=true
  }
  g.setDrawRange(0,length)
 }
}
