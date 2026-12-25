import {BufferAttribute,BufferGeometry,Box3} from 'three'

// Only reduce the static plates built by shelf(). Verify its UV tag, grid
// and diagonal before assuming any adjacent triangles belong to a plate.
const columns=29,stride=columns+1,strip=6*columns,plate=10*strip
function plates(g){
 const {uv}=g.attributes,src=g.index.array,starts=[]
 for(let i=0;i<src.length;){
  const first=src[i]
  if(uv.getX(first)!==3){i+=3;continue}
  if(i+plate>src.length||uv.getY(first)!==0||first+11*stride>uv.count)return []
  starts.push(i)
  for(let row=0;row<10;row++)for(let col=0;col<columns;col++){
   const a=first+row*stride+col,b=a+stride
   if(src[i]!==a||src[i+1]!==a+1||src[i+2]!==b+1||
      src[i+3]!==a||src[i+4]!==b+1||src[i+5]!==b||
      uv.getX(a)!==3||uv.getX(b+1)!==3)return []
   i+=6
  }
 }
 return starts
}

// Keep one immutable index per outcrop, including all its rotated copies
// and lowered variants. Two overlapping ranges avoid duplicating the rocks,
// branches and outer lip. Near = fine + common, far = common + coarse.
function pack(g,budget){
 const src=g.index.array,starts=plates(g)
 const extra=starts.length*2*strip,bytes=extra*src.BYTES_PER_ELEMENT
 if(!extra||bytes>budget)return null
 const out=new src.constructor(src.length+extra)
 const split=starts.length*6*strip
 let fine=0,common=split,coarse=src.length,at=0
 for(const start of starts){
  // Retain the entire circumference and full colour transitions on rings
  // 2 through 6. Skip interior rings 1, 7 and 9 and collapsed pole faces.
  for(const row of [0,6,8]){
   const lo=start+row*strip,hi=lo+2*strip
   out.set(src.subarray(at,lo),common)
   common+=lo-at
   out.set(src.subarray(lo,hi),fine)
   fine+=hi-lo
   at=hi
   for(let col=0;col<columns;col++){
    const a=src[lo]+col,b=a+2*stride
    if(row!==0){out[coarse++]=a;out[coarse++]=a+1;out[coarse++]=b+1}
    if(row!==8){out[coarse++]=a;out[coarse++]=b+1;out[coarse++]=b}
   }
  }
 }
 out.set(src.subarray(at),common)
 return {index:new BufferAttribute(out,1),starts:starts.map(i=>src[i]),split,bytes}
}

// Bound the change in Y at the omitted rings. The lower and shallower
// outcrops have different heights, but identical radial coordinates (UV.y).
function maxError({position,uv},starts){
 let error=0
 for(const start of starts)for(const row of [1,7,9]){
  const mid=start+stride*row,lo=mid-stride,hi=mid+stride
  const k=(uv.getY(mid)-uv.getY(lo))/(uv.getY(hi)-uv.getY(lo))
  for(let i=0;i<=columns;i++){
   const y=position.getY(lo+i)*(1-k)+position.getY(hi+i)*k
   error=Math.max(error,Math.abs(position.getY(mid+i)-y))
  }
 }
 return error
}

// Register after the seabed has sampled the original index order, before
// the first render. The court shadow keeps the full-resolution geometry.
export function reefIndices(windows,forum){
 const ranges=new WeakMap(),variants=new WeakMap(),entries=[]
 let budget=1500000
 function register({batch,bounds}){
  const high=batch.geometry
  if(!variants.has(high)){
   const {index,drawRange,attributes}=high
   if(!index||!attributes.position||!attributes.uv||high.groups.length||drawRange.start||drawRange.count!==Infinity)return
   if(!ranges.has(index)){
    const range=pack(high,budget)
    ranges.set(index,range)
    if(range)budget-=range.bytes
   }
   const range=ranges.get(index)
   if(!range)return
   high.setIndex(range.index)
   high.setDrawRange(0,index.count)
   const low=new BufferGeometry().setIndex(range.index)
   low.setDrawRange(range.split,range.index.count-range.split)
   for(const [name,attr] of Object.entries(attributes))low.setAttribute(name,attr)
   low.boundingBox=high.boundingBox
   low.boundingSphere=high.boundingSphere
   low.userData=high.userData
   variants.set(high,{low,error:maxError(attributes,range.starts)})
  }
  entries.push({batch,bounds,high,...variants.get(high)})
 }
 for(const part of windows)register(part)
 if(forum)register({batch:forum,bounds:new Box3().setFromObject(forum)})
 return (camera,height=1080)=>{
  // Project world up into the camera. In tilted views a height change
  // also changes depth, shifting both axes most at the viewport corners.
  const p=camera.projectionMatrix.elements,v=camera.matrixWorldInverse.elements
  const tilt=Math.abs(v[6]),x=Math.abs(v[4])+tilt/p[0],y=Math.abs(v[5])+tilt/p[5]
  const pixels=.5*height*Math.hypot(1,p[5]/p[0],p[5])*Math.hypot(x,y)
  for(const {batch,bounds,high,low,error} of entries){
   if(!batch.visible)continue
   const limit=Math.max(10,error*pixels)*(batch.geometry===high?1.15:1)
   batch.geometry=bounds.distanceToPoint(camera.position)>limit?low:high
  }
 }
}
