import {BufferAttribute,BufferGeometry} from 'three'
import {R} from './course.js'

// Only for new indexed grids with packed Float32 XYZ, before any smoothing
// of the seams. Match Three's area weighting, face order, Float32 rounding
// on every accumulation, and zero normals at fully collapsed grid poles.
export function gridNormals(g){
 const pos=g.attributes.position.array,idx=g.index.array
 const normal=new Float32Array(pos.length)
 for(let i=0;i<idx.length;i+=3){
  const a=3*idx[i],b=3*idx[i+1],c=3*idx[i+2]
  const x=pos[c]-pos[b],y=pos[c+1]-pos[b+1],z=pos[c+2]-pos[b+2]
  const u=pos[a]-pos[b],v=pos[a+1]-pos[b+1],w=pos[a+2]-pos[b+2]
  const nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u
  normal[a]+=nx;normal[a+1]+=ny;normal[a+2]+=nz
  normal[b]+=nx;normal[b+1]+=ny;normal[b+2]+=nz
  normal[c]+=nx;normal[c+1]+=ny;normal[c+2]+=nz
 }
 for(let i=0;i<normal.length;i+=3){
  const x=normal[i],y=normal[i+1],z=normal[i+2]
  const scale=1/(Math.sqrt(x*x+y*y+z*z)||1)
  normal[i]=x*scale;normal[i+1]=y*scale;normal[i+2]=z*scale
 }
 const attr=new BufferAttribute(normal,3)
 attr.needsUpdate=true
 g.setAttribute('normal',attr)
}

const sectors=32,tau=2*Math.PI

// Allocate one final buffer per attribute per sector. Each source vertex
// appears exactly once for each sector in which its triangles are used.
function assemble({pieces,vertices,length,clear}){
 const index=vertices>65535?new Uint32Array(length):new Uint16Array(length)
 const shell=new BufferGeometry()
 let offset=0
 for(const {faces} of pieces){
  index.set(faces,offset)
  offset+=faces.length
 }
 shell.setIndex(new BufferAttribute(index,1))
 for(const [name,attr] of Object.entries(pieces[0].g.attributes)){
  const size=attr.itemSize,dst=new Float32Array(vertices*size)
  let to=0
  for(const {g,ids} of pieces){
   const src=g.attributes[name].array
   for(let i=0;i<ids.length;i++){
    const first=ids[i]*size
    for(let k=0;k<size;k++)dst[to++]=src[first+k]
   }
  }
  shell.setAttribute(name,new BufferAttribute(dst,size))
 }
 return {shell,clear}
}

// Split the opaque ring into independently culled sectors. Steel joints
// follow fixed geometry, so a travelling lens can trim them by draw range
// without touching the floor, rails or gate frames.
export function walkwaySectors(stone){
 const groups=Array.from({length:sectors},()=>({pieces:[],vertices:0,length:0,clear:0}))
 const maxVertices=stone.reduce((n,g)=>Math.max(n,g.attributes.position.count),0)
 const remap=new Uint32Array(maxVertices),stamp=new Uint32Array(maxVertices)
 const counts=new Uint32Array(sectors),cursor=new Uint32Array(sectors)
 let serial=0
 for(const joint of [false,true])for(const g of stone){
  if(!!g.userData.joint!==joint)continue
  const pos=g.attributes.position.array,indices=g.index.array
  const sectorOf=new Uint8Array(indices.length/3)
  counts.fill(0)
  // Keep the original first-vertex rule even on the wraparound seam.
  for(let i=0;i<indices.length;i+=3){
   const p=indices[i]*3
   const angle=Math.atan2(-pos[p+2],R-pos[p])
   const s=Math.floor((angle/tau+1)*sectors)%sectors
   counts[s]+=3
   sectorOf[i/3]=s
  }
  // Stable counting sort. Each cursor goes from the start of a sector
  // to its end, retaining the original winding and face order.
  const sorted=new Uint32Array(indices.length),refs=new Uint32Array(indices.length)
  for(let s=0,n=0;s<sectors;s++){
   cursor[s]=n
   n+=counts[s]
  }
  for(let i=0;i<indices.length;i+=3){
   const s=sectorOf[i/3],p=cursor[s]
   sorted[p]=indices[i];sorted[p+1]=indices[i+1];sorted[p+2]=indices[i+2]
   cursor[s]+=3
  }
  for(let s=0;s<sectors;s++){
   if(!counts[s])continue
   // A new stamp resets the remap for this source/sector pair without
   // clearing a full vertex table for a handful of boundary triangles.
   serial++
   const group=groups[s],end=cursor[s],start=end-counts[s]
   let next=start
   for(let p=start;p<end;p++){
    const id=sorted[p]
    if(stamp[id]!==serial){
     stamp[id]=serial
     refs[next++]=id
     remap[id]=group.vertices++
    }
    sorted[p]=remap[id]
   }
   group.pieces.push({g,ids:refs.subarray(start,next),faces:sorted.subarray(start,end)})
   group.length+=counts[s]
   if(!joint)group.clear+=counts[s]
  }
 }
 return groups.filter(g=>g.length).map(assemble)
}
