import {BufferAttribute,BufferGeometry} from 'three'

// The Blender vanes have six rings of six vertices. Keep the folded
// coordinates as the rest pose, and store the corresponding open fan
// in two unused tint channels, so the same feathers unfold in flight.
const tips=[
 [.183,.801],[.109,.863],[.032,.883],[-.061,.879],[-.146,.851],[-.22,.794],[-.281,.726],[-.318,.641],
 [-.34,.555],[-.346,.471],[-.349,.389],[-.357,.31],[-.353,.225],[-.336,.142],
 [.009,.633],[-.103,.569],[-.152,.466],[-.199,.349],[-.209,.228],
 [.063,.526],[.012,.43],[-.068,.328],[-.088,.209]
]
const station=[0,.35,.68,.9,.975,1],span=[.025,.79,1,.95,.6,.014]
function vane(i,crease,shade){
 const j=Math.floor(i/36),r=Math.floor(i%36/6),t=station[r]
 const [x,z]=tips[j],primary=j<8
 const a=primary?.122-.019*j:.081,b=primary?.484-.014*j:.089+.641*(z-.086)
 const dx=x-a,dz=z-b
 const width=(j>=14?.094:.058)*span[r]*crease/Math.hypot(dx,dz)
 // Recover vane thickness and row at the vertex, before interpolation.
 const layer=j>=14?1:0,face=i%6
 return [shade+2*(face+layer*6),a+t*dx+width*dz,b+t*dz-width*dx]
}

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
 const ridge=i=>view.getInt8(9+i*8)/127
 k.add(g,(_x,_y,_z,i)=>{
  const shade=bytes[8+i*8]/255
  return part===4?vane(i,ridge(i),shade):[shade,0,0]
 },part,(_x,_y,_z,i)=>ridge(i))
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
