import {BufferAttribute,BufferGeometry,Uint16BufferAttribute,Uint32BufferAttribute} from 'three'
import {mergeAttributes,mergeGeometries as merge} from 'three/addons/utils/BufferGeometryUtils.js'

// The reef and gallery batches use plain indexed meshes. Allocate their
// final index once, avoiding a large temporary JS array and its copies.
// Leave special formats, groups and error reporting to Three.
export function mergeGeometries(parts,useGroups=false){
 if(useGroups||!parts.length)return merge(parts,useGroups)
 const first=parts[0].attributes,names=Object.keys(first)
 const columns=names.map(()=>[])
 let vertices=0,count=0
 for(const g of parts){
  const {index,attributes:a}=g
  if(!Number.isInteger(a.position?.count)||!index||index.itemSize!==1||index.normalized||
   index.getX!==BufferAttribute.prototype.getX||
   !(index.array instanceof Uint16Array||index.array instanceof Uint32Array)||
   index.count!==index.array.length||g.morphTargetsRelative||Object.keys(g.morphAttributes).length||
   Object.keys(a).length!==names.length)return merge(parts)
  for(let i=0;i<names.length;i++){
   const key=names[i],attr=a[key]
   if(!attr?.isBufferAttribute||attr.isInstancedBufferAttribute||
    !(attr.array instanceof Float32Array)||attr.normalized||attr.count!==a.position.count||
    attr.itemSize!==first[key].itemSize||attr.gpuType!==first[key].gpuType)return merge(parts)
   columns[i].push(attr)
  }
  vertices+=a.position.count
  count+=index.count
 }

 // 65535 is reserved for primitive restart. Three chooses the width by
 // largest referenced vertex, which can be smaller on sparse meshes.
 const Index=vertices>65535?Uint32BufferAttribute:Uint16BufferAttribute
 const index=new Index(count,1),dst=index.array
 let offset=0,base=0,highest=-1
 for(const g of parts){
  const src=g.index.array
  for(let j=0;j<src.length;j++){
   const v=src[j]+base
   dst[offset++]=v
   if(v>highest)highest=v
  }
  base+=g.attributes.position.count
 }
 if((highest>=65535)!==(vertices>65535))return merge(parts)
 const result=new BufferGeometry().setIndex(index)
 for(let i=0;i<names.length;i++)result.setAttribute(names[i],mergeAttributes(columns[i]))
 return result
}
