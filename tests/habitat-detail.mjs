import test from 'node:test'
import assert from 'node:assert/strict'
import {Mesh,Vector3} from 'three'
import {kit} from '../src/landscapes.js'
import {floodedBranches,coastalPines,brookBank} from '../src/bank-detail.js'
import {spongeBank,farCanopy,blackSmokers,patchReef} from '../src/marine-detail.js'
import {glacier} from '../src/ice-detail.js'

// Bounds in the opaque pass's local space, before the gallery transform.
// Leave an extra .14 m behind the kelp for the vertex current.
const details=[
 ['tube sponges',k=>spongeBank(k,[[0,0,0,1]]),1200,[-1,-.1,-1],[1,1.3,1]],
 ['kelp',farCanopy,9000,[11.79,.014,-31.4],[20.66,5.73,-30.61]],
 ['penguins',k=>glacier(k,false),3200,[37.81,.014,-28.92],[41.14,6.99,-8.99]],
 ['seals',k=>glacier(k,true),4000,[21.77,.014,-45.91],[35.75,5.964,-43.229]],
 ['smokers',blackSmokers,8000,[-7.9,-2.5,-9.99],[7.9,2.33,-5.8]],
 ['Amazon',floodedBranches,4000,[-7.96,2.51,-7.98],[7.96,6.04,-5.56]],
 ['otters',coastalPines,8000,[-5.99,.04,-8.48],[5.99,5.8,-.05]],
 ['meadow',patchReef,14500,[-8.21,.014,-8.49],[8.21,4.46,-7.68]],
 ['brook',brookBank,10800,[-8.24,1.69,-8.49],[8.24,5.36,-2.02]]
]
for(const [name,build,budget,low,high] of details){
 test(name+' relief fits the habitat and shares a single indexed terrain pass',()=>{
  const api={mesh:(g,m)=>new Mesh(g,m)}
  const k=kit(api,null,82)
  build(k)
  assert.equal(k.objects.length,0)
  assert.equal(k.rnd(),kit(api,null,82).rnd())
  const g=k.flush(null,false,undefined).geometry
  assert.equal(g.groups.length,0)
  assert.ok(g.index.count>0&&g.index.count/3<=budget)
  g.computeBoundingBox()
  const {min,max}=g.boundingBox
  for(let i=0;i<3;i++){
   assert.ok(min.getComponent(i)>=low[i]&&max.getComponent(i)<=high[i],name+' bounds '+min.toArray()+' / '+max.toArray())
  }
  const {position,normal,uv,tint}=g.attributes,v=new Vector3()
  assert.ok(g.index.array.every(i=>i<position.count))
  for(const attr of [position,tint,uv,normal]){
   assert.equal(attr.count,position.count)
   assert.ok(attr.array.every(Number.isFinite))
  }
  for(let i=0;i<normal.count;i++)assert.ok(v.fromBufferAttribute(normal,i).length()>.99)
 })
}
