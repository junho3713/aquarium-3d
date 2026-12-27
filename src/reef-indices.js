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

// Bound the change in Y at the omitted rings for one plate. The lowered
// and shallow variants share a radial coordinate but have different heights.
function maxError({position,uv},start){
 let error=0
 for(const row of [1,7,9]){
  const mid=start+stride*row,lo=mid-stride,hi=mid+stride
  const k=(uv.getY(mid)-uv.getY(lo))/(uv.getY(hi)-uv.getY(lo))
  for(let i=0;i<=columns;i++){
   const y=position.getY(lo+i)*(1-k)+position.getY(hi+i)*k
   error=Math.max(error,Math.abs(position.getY(mid+i)-y))
  }
 }
 return error
}

// The first and last rings of foliose() are single points. Only drop
// their zero-area faces if all the positions are exactly coincident.
function closedPoles(p,first){
 for(const pole of [first,first+10*stride]){
  for(let i=pole+1;i<pole+stride;i++){
   if(p.getX(i)!==p.getX(pole)||p.getY(i)!==p.getY(pole)||p.getZ(i)!==p.getZ(pole))return false
  }
 }
 return true
}

// One immutable index for every copy of this outcrop. Order the fine
// strips and their coarse replacements by increasing error on either
// side of the common rocks, branches and lips. A single draw range can
// then replace the first N plates while preserving all the others.
const coarse=2*strip
function pack(g,budget){
 const src=g.index.array,starts=plates(g)
 if(!starts.length)return null
 const compact=starts.every(i=>closedPoles(g.attributes.position,src[i]))
 const fine=(compact?5:6)*strip
 const split=starts.length*fine
 const full=src.length-starts.length*(6*strip-fine)
 const length=full+starts.length*coarse,bytes=(length-src.length)*src.BYTES_PER_ELEMENT
 if(bytes>budget)return null
 const out=new src.constructor(length)
 let common=split,at=0
 for(const start of starts){
  out.set(src.subarray(at,start),common)
  common+=start-at
  out.set(src.subarray(start+2*strip,start+6*strip),common)
  common+=4*strip
  at=start+plate
 }
 out.set(src.subarray(at),common)
 const order=starts.map(i=>({first:src[i],error:maxError(g.attributes,src[i])}))
 order.sort((a,b)=>a.error-b.error)
 let near=0,far=full
 for(const {first} of order){
  for(const row of [0,6,8]){
   for(let j=row;j<row+2;j++)for(let col=0;col<columns;col++){
    const a=first+j*stride+col,b=a+stride
    if(!compact||j!==0){out[near++]=a;out[near++]=a+1;out[near++]=b+1}
    if(!compact||j!==9){out[near++]=a;out[near++]=b+1;out[near++]=b}
   }
   for(let col=0;col<columns;col++){
    const a=first+row*stride+col,b=a+2*stride
    if(row!==0){out[far++]=a;out[far++]=a+1;out[far++]=b+1}
    if(row!==8){out[far++]=a;out[far++]=b+1;out[far++]=b}
   }
  }
 }
 return {index:new BufferAttribute(out,1),order,compact,fine,full,bytes}
}

function setLevel(g,range,n){
 const start=n*range.fine
 g.setDrawRange(start,range.full+n*coarse-start)
 return g
}

function view(high){
 const g=new BufferGeometry().setIndex(high.index)
 for(const [name,attr] of Object.entries(high.attributes))g.setAttribute(name,attr)
 g.boundingBox=high.boundingBox
 g.boundingSphere=high.boundingSphere
 g.userData=high.userData
 return g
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
   const fresh=!ranges.has(index)
   if(fresh){
    const range=pack(high,budget)
    ranges.set(index,range)
    if(range)budget-=range.bytes
   }
   const range=ranges.get(index)
   if(!range)return
   if(!fresh&&range.compact&&!range.order.every(({first})=>closedPoles(attributes.position,first)))return
   high.setIndex(range.index)
   high.setDrawRange(0,range.full)
   const errors=Float64Array.from(range.order,({first,error})=>fresh?error:maxError(attributes,first))
   variants.set(high,{errors,range,low:null})
  }
  entries.push({batch,bounds,high,variant:variants.get(high),level:0,partial:null})
 }
 for(const part of windows)register(part)
 if(forum)register({batch:forum,bounds:new Box3().setFromObject(forum)})
 return (camera,height=1080)=>{
  // Project world up into the camera. In tilted views a height change
  // also changes depth, shifting both axes most at the viewport corners.
  const p=camera.projectionMatrix.elements,v=camera.matrixWorldInverse.elements
  const tilt=Math.abs(v[6]),x=Math.abs(v[4])+tilt/p[0],y=Math.abs(v[5])+tilt/p[5]
  const ortho=camera.isOrthographicCamera
  const pixels=ortho?.5*height*p[5]*Math.hypot(v[4],v[5]):
   .5*height*Math.hypot(1,p[5]/p[0],p[5])*Math.hypot(x,y)
  for(const entry of entries){
   const {batch,bounds,high,variant,level}=entry
   if(!batch.visible)continue
   const {errors,range}=variant
   const d=ortho?1:bounds.distanceToPoint(camera.position)
   let n=0
   // Test every member of the prefix with the current variant's actual
   // error. Each plate has the original 10 m exclusion and hysteresis.
   while(n<errors.length&&d>Math.max(ortho?0:10,errors[n]*pixels)*(n<level?1:1.15))n++
   if(n===level)continue
   entry.level=n
   // Share both endpoints. Reuse one range per placement in between,
   // so walking through every transition cannot grow a cache of VAOs.
   if(n===0)batch.geometry=high
   else if(n===errors.length)batch.geometry=variant.low??=setLevel(view(high),range,n)
   else batch.geometry=setLevel(entry.partial??=view(high),range,n)
  }
 }
}
