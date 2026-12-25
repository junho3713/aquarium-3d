import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {R,floorY} from '../src/course.js'
import {reefWindow,gardenStation,shelfNext,cleanerPose} from '../src/reef-window.js'
import {wormCycle,wormAlarm} from '../src/tree-worms.js'

// Match the winding and diagonal of each cell in ocean.grid.
function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position,faces=[]
 for(let i=0;i<p.count;i++){
  const x=i%(n+1),y=Math.floor(i/(n+1))
  p.setXYZ(i,...point(x/n,y/m))
  g.attributes.uv.setXY(i,x/n,y/m)
  if(x*y)faces.push(i-n-2,i-n-1,i,i-n-2,i,i-1)
 }
 g.setIndex(faces)
 g.computeVertexNormals()
 return g
}
const loc=(s,x,y)=>new T.Vector3(R-(R-x)*Math.cos(s/R),y,-(R-x)*Math.sin(s/R))
const viewerAt=(s,x)=>loc(s,x,floorY(s)+1.58)
const material=()=>new T.MeshBasicMaterial({side:T.DoubleSide})
const group=new T.Group()
function mesh(g,m){
 const o=new T.Mesh(g,m)
 group.add(o)
 return o
}
const {origin,residents,targets,prepare,frame,rock,mat,fish}=reefWindow({
 grid,material,mesh,loc,seabed:{add(){},column(){}}
})
const objects=new Map([['rock',rock],['mat',mat],...residents.map(({id,o})=>[id,o])])
group.updateMatrixWorld()
const local=rock.matrixWorld.clone().invert()
const q=new T.Vector3()
const glass=v=>R-Math.hypot(v.x-R,v.z)-2.69
function lens(id,aspect,t,reduced=false){
 const fov=60+Math.max(0,1.18-aspect)*24
 const c=new T.PerspectiveCamera(fov,aspect,.035,85)
 const shot=frame(id,t,viewerAt,c,reduced)
 c.position.copy(viewerAt(shot.station,shot.offset))
 c.zoom=shot.zoom
 c.updateProjectionMatrix()
 c.lookAt(shot.target)
 c.updateMatrixWorld()
 prepare(c,t)
 group.updateMatrixWorld()
 return c
}
const aspects=[16/9,390/844]
const positionAt=t=>cleanerPose(fish,t,origin).clone()
const times=Array.from({length:wormCycle*10},(_,i)=>i/10)

test('the cleaner follows a continuous tangent and passes each crown at retreat',()=>{
 assert.equal(wormCycle,24)
 assert.ok(positionAt(0).distanceTo(positionAt(wormCycle))<1e-9)
 let last
 for(const t of [...times,wormCycle]){
  const velocity=positionAt(t+.001).sub(positionAt(t-.001)).divideScalar(.002)
  assert.ok(velocity.length()>.02&&velocity.length()<.21)
  cleanerPose(fish,t,origin)
  const direction=new T.Vector3(1,0,0).applyQuaternion(fish.quaternion)
  assert.ok(direction.dot(velocity.normalize())>.99999)
  if(last)assert.ok(last.angleTo(direction)<.17)
  last=direction
 }
 const worms=objects.get('tree-worms')
 const {uv,foot,growth}=worms.geometry.attributes
 const mouths=new Map()
 for(let i=0;i<foot.count;i++)if(uv.getX(i)>2)mouths.set(foot.getX(i),i)
 assert.equal(mouths.size,5)
 let previous=0
 for(const [x,i] of [...mouths].sort(([a],[b])=>a-b)){
  const hide=foot.getW(i),wake=growth.getW(i)
  const localFish=positionAt(hide).applyMatrix4(local)
  assert.ok(hide>previous&&wormAlarm(hide)>.9)
  assert.ok(Math.abs(localFish.x-x)<.024&&positionAt(hide+.1).applyMatrix4(local).x>x-.01)
  assert.ok(wake>hide+2&&wake+4.1<wormCycle&&wormAlarm(wake)===0)
  previous=hide
 }
})

// Enclose the mesh including every possible tail excursion and pectoral
// stroke, so phase drift between the tail and loop cannot hide a contact.
function cleanerRadius(){
 const {position:p,uv,tint}=fish.geometry.attributes
 let outer=0
 for(let i=0;i<p.count;i++){
  q.fromBufferAttribute(p,i)
  const wave=uv.getX(i)>4.5?tint.getY(i):0
  q.z=Math.abs(q.z)+.125*Math.max(0,.301-q.x)**2+.039*wave
  q.x=Math.abs(q.x)+.024*wave
  outer=Math.max(outer,q.length())
 }
 return outer*fish.scale.x
}

test('the shelf stays beyond the curved glass and the whole path clears every surface',()=>{
 const path=times.map(positionAt)
 // Maximum velocity under .21 m/s, half a sample between evaluations.
 const radius=cleanerRadius()+.011
 assert.ok(path.every(p=>glass(p)>radius))
 const reserve={'sea-fan':.06,'gold-fan':.06,'sea-urchin':.009,'blue-star':.006,'tree-worms':.05}
 for(const [id,o] of objects){
  if(o===fish)continue
  const margin=reserve[id]||0
  const {position:p}=o.geometry.attributes,index=o.geometry.index.array
  const points=Array.from({length:p.count},(_,i)=>new T.Vector3().fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld))
  assert.ok(points.every(v=>glass(v)>margin),id+' reaches the acrylic')
  const limit=radius+margin+.025
  const corridor=new T.Box3().setFromPoints(path).expandByScalar(limit)
  const box=new T.Box3(),tri=new T.Triangle()
  for(let j=0;j<index.length;j+=3){
   tri.set(points[index[j]],points[index[j+1]],points[index[j+2]])
   box.makeEmpty().expandByPoint(tri.a).expandByPoint(tri.b).expandByPoint(tri.c)
   if(!box.intersectsBox(corridor))continue
   for(const v of path)if(box.distanceToPoint(v)<limit){
    assert.ok(tri.closestPointToPoint(v,q).distanceTo(v)>limit,'wrasse too near '+id)
   }
  }
 }
})

function projection(o,c,filter){
 const {position:p}=o.geometry.attributes,box=new T.Box3()
 const m=c.projectionMatrix.clone().multiply(c.matrixWorldInverse).multiply(o.matrixWorld)
 for(let i=0;i<p.count;i++)if(!filter||filter(i))box.expandByPoint(q.fromBufferAttribute(p,i).applyMatrix4(m))
 return box
}
function framed(box,label){
 assert.ok(!box.isEmpty()&&box.min.z>0&&box.max.z<1,label)
 for(const axis of ['x','y'])assert.ok(box.min[axis]>-.925&&box.max[axis]<.925,label+' '+axis)
}

test('all eight observation stops fit landscape and portrait while keeping near detail',()=>{
 const order=['living-reef','sea-fan','blue-star','tree-worms','worm-crown','wrasse','sea-urchin','gold-fan']
 assert.equal(targets.size,order.length)
 for(let i=0;i<order.length;i++)assert.equal(shelfNext(order[i]),order[(i+1)%order.length])
 assert.equal(targets.get('living-reef').station,gardenStation)
 for(const aspect of aspects)for(const [id,{info}] of targets){
  const c=lens(id,aspect,0)
  assert.ok(rock.visible&&mat.visible)
  if(id==='living-reef'){
   for(const {o,id} of residents){
    assert.ok(o.visible)
    framed(projection(o,c),id)
   }
   continue
  }
  const {o}=info,{uv,foot}=o.geometry.attributes
  assert.ok(o.visible)
  assert.equal(o.geometry.drawRange.count,Infinity)
  // The worm views show the cluster and the central pair respectively.
  // The large host boulder may extend beyond these two close-ups.
  const visible=foot?i=>uv.getX(i)>0&&(id!=='worm-crown'||foot.getX(i)===0):null
  const box=projection(o,c,visible)
  framed(box,id)
  assert.ok(Math.max(box.max.x-box.min.x,box.max.y-box.min.y)>.57,id)
 }
})

test('each close view has a clear sightline, including both central crowns',()=>{
 // Portrait and landscape share the eye point. The centre ray can fall
 // through a hole in a fan, so aim at the first fork on its main stem.
 for(const [id,{info,aim}] of targets){
  if(!info)continue
  const c=lens(id,16/9,0),o=info.o
  for(const dx of id==='worm-crown'?[-.011,.011]:[0]){
   const target=info.model==='sea-fan'?new T.Vector3(.004,.113,0).applyMatrix4(o.matrixWorld):aim.clone()
   if(dx)target.add(new T.Vector3(dx,0,0).applyQuaternion(o.quaternion))
   const ray=new T.Raycaster(c.position,target.sub(c.position).normalize())
   const hit=ray.intersectObjects(group.children.filter(obj=>obj.visible),false)[0]
   assert.ok(hit?.object===o,id)
   if(dx){
    const {uv,foot}=o.geometry.attributes
    assert.ok(uv.getX(hit.face.a)>2&&foot.getX(hit.face.a)===0)
   }
  }
 }
})

test('the wrasse stays framed at every entry zoom and with reduced motion',()=>{
 const {position:p,uv,tint}=fish.geometry.attributes
 for(const aspect of aspects)for(const reduced of [false,true]){
  // ocean.js holds the initial magnification while following the fish.
  const zoom=Math.max(...times.map(t=>lens('wrasse',aspect,t,reduced).zoom))
  const first=lens('wrasse',aspect,0,reduced),box=new T.Box3()
  for(const t of times){
   const c=lens('wrasse',aspect,t,reduced)
   assert.ok(fish.visible&&first.position.distanceTo(c.position)<1e-9)
   if(reduced)assert.ok(first.quaternion.angleTo(c.quaternion)<1e-6&&first.zoom===c.zoom)
   else assert.ok(q.copy(fish.position).project(c).setZ(0).length()<1e-8)
   c.zoom=zoom;c.updateProjectionMatrix()
   const m=c.projectionMatrix.clone().multiply(c.matrixWorldInverse).multiply(fish.matrixWorld)
   const phase=t*8.617+Math.sin(1.84*t)
   for(let i=0;i<p.count;i++){
    q.fromBufferAttribute(p,i)
    const wave=uv.getX(i)>4.5?tint.getY(i)*Math.sin(t*10.87+tint.getZ(i)*.51+tint.getX(i)*.12):0
    q.z+=.125*Math.max(0,.301-q.x)**2*Math.sin(phase-4.51*(.5-q.x))+.039*tint.getZ(i)*wave
    q.x+=.024*wave
    box.expandByPoint(q.applyMatrix4(m))
   }
  }
  framed(box,'wrasse')
 }
})
