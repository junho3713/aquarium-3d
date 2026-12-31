import test from 'node:test'
import assert from 'node:assert/strict'
import {Mesh} from 'three'
import {kit} from '../src/landscapes.js'
import {streamGravel} from '../src/stream-gravel.js'
import {basking} from '../src/stream-bed.js'

test('individual chips, leaves and tufts root in the bed and clear the walking lanes',()=>{
 const k=kit({mesh:(g,m)=>new Mesh(g,m)},null,18)
 const bed=.41
 let shadows=0
 streamGravel(k,bed,basking,()=>shadows++)
 assert.equal(k.objects.length,0)
 const {index,attributes:{position:p,uv}}=k.flush(null,false).geometry
 assert.ok(index.count/3<3900)
 assert.ok(shadows>50)
 // Follow connected components so a single floating blade is caught
 // even if the rest of its tuft is attached to the river floor.
 const root=Array.from({length:p.count},(_,i)=>i)
 function find(i){
  while(root[i]!==i)i=root[i]
  return i
 }
 for(let j=0;j<index.count;j+=3){
  const a=find(index.getX(j))
  root[find(index.getX(j+1))]=a
  root[find(index.getX(j+2))]=a
 }
 const ranges=new Map(),parts=new Set()
 for(let i=0;i<p.count;i++){
  const tag=uv.getX(i),x=p.getX(i),z=p.getZ(i),y=p.getY(i)
  const id=find(i)
  const [low,high]=ranges.get(id)??[Infinity,-Infinity]
  ranges.set(id,[Math.min(low,y),Math.max(high,y)])
  parts.add(tag)
  assert.equal(tag,uv.getX(id))
  assert.ok(z<0&&z> -2.31)
  for(const [cx,cz,a,size] of basking){
   const u=(x-cx)*Math.cos(a)-(z-cz)*Math.sin(a)
   const v=(x-cx)*Math.sin(a)+(z-cz)*Math.cos(a)
   assert.ok(u<-.91*size-.22||u>.52*size+.37||Math.abs(v)>.31*size)
  }
 }
 assert.deepEqual(parts,new Set([3,4,5]))
 for(const [low,high] of ranges.values()){
  assert.ok(low<bed&&high>bed)
  assert.ok(high<=bed+.0141)
 }
})
