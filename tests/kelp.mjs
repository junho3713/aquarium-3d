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
const school=Array.from({length:4},()=>[new T.BoxGeometry(.916,.27,.14),new T.ShaderMaterial()])
const group=new T.Group()
buildKelp({k,material,animal,school,motion,group,residents})
const step=t=>{for(const move of motion)move(t)}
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
  step(tick/10)
  for(let j=12;j<residents.length;j++){
   const {o,length}=residents[j]
   assert.ok(o.position.y-length*.28>.45)
   assert.ok(o.position.y<1.165)
   for(const box of gardens)assert.ok(box.distanceToPoint(o.position)>length*.52)
  }
 }
})

test('kelp uses two draws with individual sizes, poses and contiguous pick slots',()=>{
 const snapper=residents.slice(1,12),silver=residents.slice(12)
 assert.equal(residents.length,18)
 assert.equal(group.children.filter(o=>o.isMesh).length,2)
 const local=new T.Matrix4(),drawn=new T.Matrix4()
 for(const t of [0,1.25,14.8,33,114,.875]){
  step(t)
  group.updateMatrixWorld(true)
  for(const band of [snapper,silver]){
   const batch=band[0].batch
   assert.equal(batch.count,band.length)
   assert.equal(batch.geometry,band[0].model[0])
   const {uniforms,defines}=batch.material
   assert.equal(defines.EXHIBIT_SCHOOL,1)
   assert.equal(uniforms.exhibitTime.value,t)
   assert.notEqual(uniforms.pickKey,band[0].model[1].uniforms.pickKey)
   const pose=uniforms.kelpPose.value
   for(const [i,info] of band.entries()){
    assert.equal(info.batch,batch)
    assert.equal(group.children[i+group.children.indexOf(batch)],info.o)
    batch.getMatrixAt(i,local)
    drawn.multiplyMatrices(batch.matrixWorld,local)
    assert.ok(drawn.elements.every((n,j)=>Math.abs(n-info.o.matrixWorld.elements[j])<1e-6))
    assert.ok(Math.abs(info.o.scale.x*.916-info.length)<1e-6)
    assert.ok(pose[i*2]>.15&&pose[i*2]<=1.05)
    assert.ok(Math.abs(pose[i*2+1])<.5)
   }
  }
 }
 assert.notEqual(snapper[0].batch.material.uniforms.pickKey,silver[0].batch.material.uniforms.pickKey)
})

test('the upper school crests over the turtle and all fish steer through turns without slipping',()=>{
 const green=residents[0].o,prev=residents.map(()=>new T.Vector3()),heading=residents.map(()=>new T.Quaternion())
 const nose=new T.Vector3(),delta=new T.Vector3()
 let high=0,low=5,port=0,starboard=0
 for(let tick=0;tick<=180*60;tick++){
  step(tick/60)
  port=Math.min(port,green.userData.turtleTurn)
  starboard=Math.max(starboard,green.userData.turtleTurn)
  for(let i=0;i<residents.length;i++){
   const {o,length}=residents[i],p=o.position
   if(i===1){high=Math.max(high,p.y);low=Math.min(low,p.y)}
   if(i>0&&i<12&&Math.abs(p.x-green.position.x)<1.4)assert.ok(p.y-green.position.y>.72)
   if(tick){
    assert.ok(heading[i].angleTo(o.quaternion)<1.6/60)
    delta.subVectors(p,prev[i])
    if(i&&delta.length()*60>.3*length){
     nose.set(1,0,0).applyQuaternion(o.quaternion)
     assert.ok(nose.angleTo(delta)<(i<12?.095:.034))
    }
   }
   prev[i].copy(p)
   heading[i].copy(o.quaternion)
  }
 }
 assert.ok(low<3.1&&high>3.68)
 assert.ok(port<-.78&&starboard>.78)
})

test('a paused seek restores the same flipper, school and tail poses without a warm-up',()=>{
 function snapshot(t){
  step(t)
  return residents.map(({o,batch})=>[...o.position,...o.quaternion,o.userData.turtleTurn,
   ...(o===batch?batch.material.uniforms.kelpPose.value:[])])
 }
 const first=snapshot(38.9)
 snapshot(72.2)
 assert.deepEqual(snapshot(38.9),first)
 assert.deepEqual(snapshot(38.9),first)
})

test('the closest turns leave space along the full length of neighbouring fish',()=>{
 const axis=new T.Vector3(),ab=new T.Vector3(),delta=new T.Vector3()
 // Include the closest pairs from the long run as well as earlier bends.
 for(const at of [7,116.13,1440.73,1782.27,2205.4]){
  for(let tick=-30;tick<=30;tick++){
   step(at+tick/30)
   for(let i=1;i<residents.length;i++){
    const a=residents[i]
    axis.set(1,0,0).applyQuaternion(a.o.quaternion)
    for(let j=i+1;j<residents.length;j++){
     const b=residents[j]
     if(a.batch!==b.batch||a.o.position.distanceToSquared(b.o.position)>.36)continue
     ab.subVectors(a.o.position,b.o.position)
     const dir=new T.Vector3(1,0,0).applyQuaternion(b.o.quaternion)
     for(let f=-3;f<=3;f++)for(let g=-3;g<=3;g++){
      delta.copy(ab).addScaledVector(axis,f*.12*a.length).addScaledVector(dir,-g*.12*b.length)
      assert.ok(delta.length()>.21*(a.length+b.length))
     }
    }
   }
  }
 }
})
