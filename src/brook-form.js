import {BufferAttribute,BufferGeometry} from 'three'

// Positions and local occlusion are baked in Blender. Read the indices
// without allocating a Vector3 per vertex or adding a new draw call.
export function form(k,encoded,part=0,side=1){
 const bytes=Uint8Array.from(atob(encoded),ch=>ch.charCodeAt(0))
 const view=new DataView(bytes.buffer),count=view.getUint16(0,true)
 const positions=new Float32Array(count*3)
 const indices=new Uint16Array((view.byteLength-2-count*8)/2)
 let at=2
 for(let i=0;i<count;i++,at+=8){
  positions[3*i]=view.getInt16(at,true)/50000
  positions[3*i+1]=view.getInt16(at+2,true)/50000
  positions[3*i+2]=side*view.getInt16(at+4,true)/50000
 }
 for(let i=0;i<indices.length;i+=3,at+=6){
  indices[i]=view.getUint16(at,true)
  indices[i+1]=view.getUint16(at+3-side,true)
  indices[i+2]=view.getUint16(at+3+side,true)
 }
 const g=new BufferGeometry()
 g.setAttribute('position',new BufferAttribute(positions,3))
 g.setIndex(new BufferAttribute(indices,1))
 g.computeVertexNormals()
 const n=g.attributes.normal
 // Join the normals along the sagittal plane of a mirrored bird.
 if(part===0){
  for(let i=0;i<count;i++){
   if(positions[3*i+2]===0)n.setZ(i,0)
  }
  g.normalizeNormals()
 }
 k.add(g,(_x,_y,_z,i)=>[bytes[8+i*8]/255,0,0],part,(_x,_y,_z,i)=>view.getInt8(9+i*8)/127)
}

// Fit the eye and the eyelid to the cheek's depth at every lid vertex.
export function socket(table,x,y){
 return (u,v)=>{
  const a=Math.min(13.999,Math.max(0,(u-x)/.009+7))
  const b=Math.min(13.999,Math.max(0,(v-y)/.009+7))
  const i=Math.floor(a),j=Math.floor(b),at=i+15*j
  const sample=k=>table[k]+(table[k+1]-table[k])*(a-i)
  return (sample(at)*(1-b+j)+sample(at+15)*(b-j))/50000
 }
}
