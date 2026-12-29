import {BufferGeometry,Float32BufferAttribute} from 'three'
import {gridNormals} from './mesh-build.js'

const tau=2*Math.PI
// Build the body with shared rings. Both ends of the body close at
// one vertex. The eyes have just one pole and a rim inside the cheek.
export function rings(k,n,m,tag,point,closed=false){
 const xyz=[],color=[],faces=[]
 let previous=0
 for(let j=0;j<=n;j++){
  const start=color.length,pole=j===0||closed&&j===n
  for(let i=0;i<(pole?1:m);i++){
   const [x,y,z,a,b]=point(j/n,tau*i/m)
   xyz.push(x,y,z)
   color.push([a,b,0])
  }
  if(j)for(let i=0;i<m;i++){
   const next=(i+1)%m
   if(j===1)faces.push(0,start+i,start+next)
   else if(pole)faces.push(previous+i,start,previous+next)
   else faces.push(previous+i,start+i,start+next,previous+i,start+next,previous+next)
  }
  previous=start
 }
 const g=new BufferGeometry().setAttribute('position',new Float32BufferAttribute(xyz,3)).setIndex(faces)
 gridNormals(g)
 k.add(g,(_x,_y,_z,i)=>color[i],tag)
}
