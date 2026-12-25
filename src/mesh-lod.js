import {BufferGeometry,Matrix4} from 'three'

// ocean.grid writes two triangles per cell, row-major. Each body, fin or
// tentacle starts a fresh grid after merging. Stop at non-grid parts such
// as the eyes of a ray and copy those triangles (and its thin tail) exactly.
function coarse(g,step){
 const source=g.index.array,index=[]
 let k=0
 while(k<source.length){
  const first=source[k],stride=source[k+2]-first-1,n=stride-1
  if(n<1||source[k+1]!==first+1||source[k+3]!==first||source[k+5]!==first+stride)break
  let m=0
  while(source[k]===first+m*stride&&source[k+6*n-1]===first+(m+2)*stride-2){
   k+=6*n
   m++
  }
  if(!m)break
  // Retain each station along short fins, both seam vertices and the
  // quadrants of a body. The pleated oral disc has an irregular rim.
  const disc=first===0&&g.userData.species==='anemone'
  const nx=disc||n<10?n:2*Math.round(n/(2*step))
  const ny=disc||m<=6?m:4*(n>10?Math.ceil(m/8):Math.round(m/8))
  let row=first
  for(let j=1;j<=ny;j++){
   const next=first+stride*Math.round(m*j/ny)
   let left=0
   for(let i=1;i<=nx;i++){
    const right=Math.round(n*i/nx)
    index.push(row+left,row+right,next+right,row+left,next+right,next+left)
    left=right
   }
   row=next
  }
 }
 if(!k)return g
 for(;k<source.length;k++)index.push(source[k])
 const out=new BufferGeometry().setIndex(index)
 for(const [key,attribute] of Object.entries(g.attributes))out.setAttribute(key,attribute)
 if(!g.boundingSphere)g.computeBoundingSphere()
 out.boundingSphere=g.boundingSphere
 out.boundingBox=g.boundingBox
 out.userData=g.userData
 return out
}

// Set up after collision volumes, before registering shadow casters. A
// 512 px silhouette can keep the light mesh even on a close camera pass.
export function fishLOD(individuals,{ray,clown,marlin,tuna,school,anemone}){
 const models=new Map(),groups=new Map(),view=new Matrix4()
 function register([high],threshold,step){
  models.set(high,{high,low:coarse(high,step),threshold})
 }
 register(ray,425,3)
 for(const model of [clown,marlin,tuna])register(model,183,3)
 for(const model of school)register(model,66,2)
 register(anemone,95,2)
 for(const info of individuals){
  if(!info)continue
  const {o,length}=info,model=models.get(o.geometry)
  if(!model)continue
  if(!groups.has(o.parent))groups.set(o.parent,[])
  groups.get(o.parent).push({info,o,model,limit:length/model.threshold})
  o.geometry=model.low
 }
 return (camera,height=1080,target)=>{
  // Use camera-space depth, including zoom and habitat transforms, not
  // distance around the ring. The small dead band prevents toggling when
  // hovering near a threshold or changing the rendering resolution.
  const pixels=.5*Math.max(900,height)*camera.projectionMatrix.elements[5]
  for(const [parent,fish] of groups){
   let p=parent
   while(p&&p.visible)p=p.parent
   if(p)continue
   const e=view.multiplyMatrices(camera.matrixWorldInverse,parent.matrixWorld).elements
   for(const {info,o,model,limit} of fish){
    if(!o.visible)continue
    const {x,y,z}=o.position
    const depth=-(e[2]*x+e[6]*y+e[10]*z+e[14])
    const near=depth<pixels*limit*(o.geometry===model.high?1.17:1)
    o.geometry=near||info===target||target&&info.model===target.model?model.high:model.low
   }
  }
 }
}
