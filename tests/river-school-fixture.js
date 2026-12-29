import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {buildShoal} from '../src/river-shoal.js'

function grid(n,m,point){
 const positions=[],indices=[]
 for(let y=0;y<=m;y++)for(let x=0;x<=n;x++){
  const i=positions.length/3
  positions.push(...point(x/n,y/m))
  if(x*y)indices.push(i-n-2,i-n-1,i,i-n-2,i,i-1)
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(positions,3)).setIndex(indices)
 g.computeVertexNormals()
 return g
}
const material=(fs,vs,opt,uniforms)=>new T.ShaderMaterial({uniforms,vertexShader:vs,fragmentShader:fs})
const group=new T.Group(),motion=[],residents=[]
const k=kit({grid,material,mesh:(g,m)=>new T.Mesh(g,m)},null,9652)
buildShoal({k,group,motion,residents,material})

export {motion,residents}
