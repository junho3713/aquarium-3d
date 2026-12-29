import {Box3,BufferAttribute,Vector3} from 'three'

// Long walls, ledges and the arch each span several viewing windows.
// Pack the static triangles once, after Seabed.add has sampled them.
// The school uses shader positions and must keep its own moving bounds.
function pack(mesh){
 const g=mesh.geometry,src=g.index.array,p=g.attributes.position.array
 const cells=[],bins=new Map(),ids=new Uint16Array(src.length/3)
 const step=3,scale=1/(3*step)
 const a=new Vector3(),b=new Vector3(),c=new Vector3()
 for(let i=0,j=0;i<src.length;i+=3,j++){
  a.fromArray(p,3*src[i]);b.fromArray(p,3*src[i+1]);c.fromArray(p,3*src[i+2])
  const x=Math.floor((a.x+b.x+c.x)*scale)
  const y=Math.floor((a.y+b.y+c.y)*scale)
  const z=Math.floor((a.z+b.z+c.z)*scale)
  const key=(x*256+y)*256+z
  let cell=bins.get(key)
  if(!cell){
   cell={id:cells.length,order:x+z-.4*y,box:new Box3(),size:0}
   bins.set(key,cell)
   cells.push(cell)
  }
  // Only the ordering uses the centroid. A facet on a boundary must
  // expand the box to its furthest corner on either side of the cell.
  cell.box.expandByPoint(a).expandByPoint(b).expandByPoint(c)
  cell.size+=3
  ids[j]=cell.id
 }
 // Sweep diagonally along the line of sight past a tunnel window. This
 // keeps the near ledges together as visitors walk in either direction.
 const ordered=cells.slice().sort((a,b)=>a.order-b.order)
 mesh.updateWorldMatrix(true,false)
 const bounds=new Box3()
 let cursor=0
 for(const cell of ordered){
  cell.box.applyMatrix4(mesh.matrixWorld).expandByScalar(.02)
  bounds.union(cell.box)
  cell.start=cell.end=cursor
  cursor+=cell.size
 }
 const dst=new src.constructor(src.length)
 for(let i=0,j=0;i<src.length;i+=3,j++){
  const cell=cells[ids[j]],at=cell.end
  dst[at]=src[i];dst[at+1]=src[i+1];dst[at+2]=src[i+2]
  cell.end+=3
 }
 g.setIndex(new BufferAttribute(dst,1))
 return {mesh,ordered,bounds}
}

export function ravineView(objects){
 const walls=objects.filter(o=>o.material?.defines?.RAVINE).map(pack)
 return frustum=>{
  for(const {mesh,ordered,bounds} of walls){
   // stationVisibility reactivates the meshes before every pass. It
   // also binds one empty range per frame while approaching the canyon.
   const g=mesh.geometry
   if(!mesh.visible||g.drawRange.count===0)continue
   if(!frustum.intersectsBox(bounds)){mesh.visible=false;continue}
   let first=0,last=ordered.length-1
   while(first<=last&&!frustum.intersectsBox(ordered[first].box))first++
   if(first>last){mesh.visible=false;continue}
   // Leave interior gaps in the same draw. No uploads while moving.
   while(last>first&&!frustum.intersectsBox(ordered[last].box))last--
   const start=ordered[first].start
   g.setDrawRange(start,ordered[last].end-start)
  }
 }
}
