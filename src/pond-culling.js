import {BufferAttribute} from 'three'

const {min,max,floor,ceil}=Math

// Run once on the assembled pond, before upload. The entire stone face
// must be below every bed corner under its footprint, even across a
// hollow or a cell diagonal. Leave the swaying leaves and roots intact.
export function trimBuriedStones(g,terrain,columns){
 const bed=terrain.attributes.position,stride=columns+1,rows=bed.count/stride-1
 const left=bed.getX(0),front=bed.getZ(0)
 const sx=columns/(bed.getX(columns)-left),sz=rows/(front-bed.getZ(bed.count-1))
 const p=g.attributes.position.array,uv=g.attributes.uv.array,ix=g.index.array,heights=bed.array
 function buried(a,b,c){
  const x0=floor((min(p[a],p[b],p[c])-left)*sx)
  const x1=ceil((max(p[a],p[b],p[c])-left)*sx)
  const z0=floor((front-max(p[a+2],p[b+2],p[c+2]))*sz)
  const z1=ceil((front-min(p[a+2],p[b+2],p[c+2]))*sz)
  if(x0<0||x1>columns||z0<0||z1>rows)return false
  const top=max(p[a+1],p[b+1],p[c+1])+.005
  for(let j=z0;j<=z1;j++)for(let i=x0;i<=x1;i++){
   if(heights[3*(j*stride+i)+1]<=top)return false
  }
  return true
 }
 let write=0
 for(let read=0;read<ix.length;read+=3){
  const a=ix[read],b=ix[read+1],c=ix[read+2],tag=uv[2*a]
  if((tag===1||tag===15)&&buried(3*a,3*b,3*c))continue
  ix[write++]=a
  ix[write++]=b
  ix[write++]=c
 }
 // Retain the original normals and allocation. The shorter index also
 // limits picking and any later draw that resets its range to Infinity.
 if(write<ix.length)g.setIndex(new BufferAttribute(ix.subarray(0,write),1))
}
