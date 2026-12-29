import test from 'node:test'
import assert from 'node:assert/strict'
import {Box3,Frustum,Matrix4,Mesh,OrthographicCamera,PerspectiveCamera,PlaneGeometry,Vector3} from 'three'
import {C,R,floorY} from '../src/course.js'
import {seaFloor} from '../src/landscapes.js'
import {seafloorView} from '../src/seafloor-view.js'

const loc=(s,x,y)=>new Vector3(R-(R-x)*Math.cos(s/R),y,-(R-x)*Math.sin(s/R))
function grid(n,m,fn){
 const g=new PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...fn(i%(n+1)/n,Math.floor(i/(n+1))/m))
 return g
}

test('the floor arc covers every visible face, including the wrap seam and deep canyon',()=>{
 const g=seaFloor(grid,loc),bed=new Mesh(g),parts=[bed]
 const original=g.index.array,p=g.attributes.position
 const cull=seafloorView(bed,(geometry,material)=>{
  const core=new Mesh(geometry,material)
  parts.push(core)
  return core
 },60)
 assert.equal(parts.length,2)
 assert.equal(parts[1].geometry.attributes.position,p)
 const index=g.index
 // Reference the original order by the first vertex and the diagonal.
 // This also catches any reversed winding or missing boundary triangle.
 const ids=new Map()
 for(let i=0;i<original.length;i+=3)ids.set(original[i]*65536+original[i+1],i)
 const drawn=new Uint8Array(original.length/3)
 const frustum=new Frustum(),clip=new Matrix4(),point=new Vector3(),box=new Box3()
 let total=0,wraps=0
 for(let i=0;i<31;i++){
  const deck=i>=28,s=i<4?0:i*C/28
  const camera=deck?new OrthographicCamera(-22,22,14,-14,.1,130):
   new PerspectiveCamera(60,[16/9,.47,2.67,1][i%4],.032,100)
  camera.position.copy(loc(s,1.61*Math.sin(i),floorY(s)+(deck?68:1.58)))
  camera.rotation.set(deck?-Math.PI/2:[-.3,-.87,.54,-.12][i%4],-s/R+Math.PI*(i%5-2)/4,0,'YXZ')
  camera.zoom=i%7===5?3.61:1
  camera.updateProjectionMatrix();camera.updateMatrixWorld()
  frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  cull(camera.position,frustum,deck)
  assert.equal(g.index,index)
  drawn.fill(0)
  for(const part of parts)if(part.visible){
   const geo=part.geometry,{start,count}=geo.drawRange,indices=geo.index.array
   if(part===bed&&start+count>indices.length/2)wraps++
   const end=Math.min(indices.length,start+count)
   if(!deck)total+=end-start
   for(let j=start;j<end;j+=3){
    const at=ids.get(indices[j]*65536+indices[j+1])
    if(at===undefined||original[at+2]!==indices[j+2]||drawn[at/3])assert.fail('changed or repeated triangle')
    drawn[at/3]=1
   }
  }
  // A triangle can straddle the field of view with all corners outside.
  // Require even a potentially visible bounding box to survive.
  for(let j=0;j<original.length;j+=3){
   if(drawn[j/3])continue
   box.makeEmpty()
   for(let k=j;k<j+3;k++)box.expandByPoint(point.fromBufferAttribute(p,original[k]))
   if(frustum.intersectsBox(box)&&(deck||box.distanceToPoint(camera.position)<=60))assert.fail('missing triangle '+j/3+' at pose '+i)
  }
 }
 assert.ok(wraps>0)
 assert.ok(total<28*original.length*.55)
 assert.equal(index.version,0)
})
