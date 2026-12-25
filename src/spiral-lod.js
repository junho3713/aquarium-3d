import {BufferGeometry} from 'three'

// Collapse only interior intervals. Each end stays a single station so the
// original triangle fans at the poles remain fans, not flattened quads.
function stations(n,steps){
 const map=[0]
 for(let i=1;i<n;i++){
  const j=Math.max(1,Math.min(steps-1,Math.round(i*steps/n)))
  map.push(Math.round(j*n/steps))
 }
 map.push(n)
 return map
}

export function spiralLOD(high,ancient=false){
 const {tissue,uv}=high.attributes,src=high.index.array
 if(tissue.itemSize!==(ancient?3:2))return high
 const to=new Uint32Array(uv.count)
 let first=0,q=0
 while(first<uv.count){
  const tag=tissue.getX(first)
  let stride,rows=0,around,along
  if(ancient){
   // Ammonite surfaces wrap to the first column. Each starts with a
   // full row of quads (either winding) and ends in two capped fans.
   stride=Math.max(src[q+1],src[q+2])-first-1
   if(!(stride>=3))return high
   while(src[q]===first+rows*stride){
    rows++
    q+=6*stride
   }
   if(!rows||src[q]!==first)return high
   q+=6*(stride-2)
   around=stations(stride,tag===6?6:stride<=16?8:12)
   // Keep the rolled lip and the returning wall of the siphon. Every
   // other whorl station still resolves three samples per outer rib.
   if(!first){
    let last=rows
    while(last&&uv.getX((last-1)*stride)===0)last--
    along=stations(last,Math.ceil(last/2))
    for(let i=last+1;i<=rows;i++)along.push(i)
   }else along=stations(rows,tag===4?rows:tag===6?11:Math.ceil(rows/2))
  }else{
   // Nautilus lofts duplicate the seam. The shell and the lining have
   // identical transverse UVs and must choose exactly the same samples.
   stride=1
   while(uv.getY(first+stride-1)<1)stride++
   while(uv.getX(first+rows*stride)<1)rows++
   if(stride<2||!rows)return high
   const cirrus=tag>=6&&tag<=9,head=tag>=3&&tag<=5
   around=stations(stride-1,tag<=1?20:cirrus?4:head?12:8)
   along=stations(rows,Math.ceil(rows/(tag===0||tag===5?3:2)))
  }
  if(first+stride*(rows+1)>uv.count)return high
  for(let i=0;i<=rows;i++)for(let j=0;j<stride;j++){
   to[first+i*stride+j]=first+along[i]*stride+around[j]
  }
  first+=stride*(rows+1)
 }
 if(ancient&&q!==src.length)return high
 const index=[]
 for(let i=0;i<src.length;i+=3){
  const a=to[src[i]],b=to[src[i+1]],c=to[src[i+2]]
  if(a!==b&&b!==c&&c!==a)index.push(a,b,c)
 }
 const low=new BufferGeometry().setIndex(index)
 for(const [key,attr] of Object.entries(high.attributes))low.setAttribute(key,attr)
 low.boundingSphere=high.boundingSphere
 low.boundingBox=high.boundingBox
 low.userData=high.userData
 return low
}
