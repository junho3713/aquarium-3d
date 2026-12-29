import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {buildKelp} from '../src/kelp.js'

const grid=(n,m,fn)=>{
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...fn(i%(n+1)/n,Math.floor(i/(n+1))/m))
 g.computeVertexNormals()
 return g
}
const material=()=>new T.MeshBasicMaterial({side:T.DoubleSide})
const mesh=(g,m)=>new T.Mesh(g,m)
const k=kit({grid,mesh,material},null,2174)
const motion=[],residents=[]
function animal(model,length){
 const o=new T.Object3D()
 residents.push({o,length})
 return o
}
buildKelp({k,material,animal,school:[],motion})
const tank=k.objects[0],g=tank.geometry
const {position:p,uv}=g.attributes

test('kelp and the entire rocky bed fit the original single 16-bit geometry budget',()=>{
 assert.equal(k.objects.length,1)
 assert.ok(g.index.array instanceof Uint16Array)
 assert.ok(p.count<=61638&&g.index.count/3<=93214)
 const n=new T.Vector3()
 let movingBlades=0,shade=1
 for(let i=0;i<p.count;i++){
  assert.ok(n.fromBufferAttribute(g.attributes.normal,i).lengthSq()>.99)
  const id=uv.getX(i),y=uv.getY(i)
  if(id===1)shade=Math.min(shade,y)
  if(id===5){
   const side=Math.floor(y+.5),tip=(y-side)*4
   assert.ok(Math.abs(side)<=1&&tip>=0&&tip<=1)
   if(tip===1)movingBlades++
  }
 }
 assert.ok(shade>.3&&shade<.5)
 assert.ok(movingBlades>2000)
})

const eye=new T.Vector3(16.22,1.58,-19.22)
function visibility(tag){
 const count=Array.from({length:3},()=>[0,0])
 const ray=new T.Raycaster()
 let n=0
 for(let i=0;i<p.count;i++)if(uv.getX(i)===tag&&uv.getY(i)>.29&&++n%37===1){
  const at=new T.Vector3().fromBufferAttribute(p,i)
  const part=at.x<15?0:at.x>17.5?2:1
  ray.set(eye,at.sub(eye).normalize())
  const hit=ray.intersectObject(tank,false)[0]
  count[part][1]++
  if(hit&&uv.getX(hit.face.a)===tag)count[part][0]++
 }
 return count
}

test('the three stars and both anemone gardens are visible from the kelp stop',()=>{
 for(const [seen,total] of visibility(6))assert.ok(total>=5&&seen/total>.78)
 const [left,,right]=visibility(8)
 for(const [seen,total] of [left,right])assert.ok(total>=5&&seen/total>.5)
})

test('the lower shoal clears the raised stars and swaying anemone crowns',()=>{
 const gardens=[new T.Box3(),new T.Box3()]
 const point=new T.Vector3()
 for(let i=0;i<p.count;i++){
  if(uv.getX(i)===6)assert.ok(p.getY(i)<.45)
  if(uv.getX(i)===8)gardens[p.getX(i)<16?0:1].expandByPoint(point.fromBufferAttribute(p,i))
 }
 // Cover the full motion of the free tentacle tips.
 for(const box of gardens)box.expandByVector(new T.Vector3(.04,0,.022))
 for(let tick=0;tick<3600;tick++){
  for(let j=12;j<residents.length;j++){
   motion[j](tick/10)
   const {o,length}=residents[j]
   assert.ok(o.position.y-length*.28>.45)
   for(const box of gardens)assert.ok(box.distanceToPoint(o.position)>length*.52)
  }
 }
})
