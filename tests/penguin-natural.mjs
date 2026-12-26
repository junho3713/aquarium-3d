import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {buildPenguins} from '../src/penguins.js'
const group=new T.Group(),residents=[],motion=[]
const V=(...p)=>new T.Vector3(...p)
function grid(n,m,point){
 const g=new T.BufferGeometry(),xyz=[],indices=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const id=xyz.length/3
  xyz.push(...point(i/n,j/m))
  if(i&&j)indices.push(id-n-2,id-n-1,id,id-n-2,id,id-1)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setIndex(indices)
 g.computeVertexNormals()
 return g
}
function mesh(g,m){
 const o=new T.Mesh(g,m)
 group.add(o)
 return o
}
const material=(_f,_v,opts={},uniforms={})=>new T.ShaderMaterial({side:T.DoubleSide,...opts,uniforms})
const k=kit({grid,mesh,material},null,3691)
buildPenguins({k,group,material,residents,motion})
const birds=new Map(residents.map(({o,model})=>[model,o]))

test('four distinct plumages share one indexed surface per species and keep their silhouette',()=>{
 assert.equal(birds.size,4)
 const reach={}
 for(const [kind,{geometry:g}] of birds){
  assert.ok(residents.filter(r=>r.model===kind).every(({o})=>o.geometry===g))
  assert.ok(g.index.array instanceof Uint16Array)
  assert.ok(g.index.count/3<(kind==='king-chick'?12800:8150))
  for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
  const {position:p,normal,uv}=g.attributes
  const crown=new T.Box3(),bill=new T.Box3(),v=V()
  for(let i=0;i<p.count;i++){
   assert.ok(v.fromBufferAttribute(normal,i).lengthSq()>.95)
   v.fromBufferAttribute(p,i)
   if(uv.getX(i)===1&&v.y>.82)crown.expandByPoint(v)
   if(uv.getX(i)===2)bill.expandByPoint(v)
  }
  assert.ok(crown.max.y>=.999&&crown.max.y<1.02)
  assert.ok(bill.min.x<crown.max.x&&bill.max.x>crown.max.x)
  reach[kind]=bill.max.x-crown.max.x
 }
 assert.ok(reach['king-penguin']>reach.penguin&&reach.penguin>reach.adelie)
 assert.ok(reach.penguin>.108,'gentoo bill should stay clear of the brow')
 assert.ok(reach['king-chick']<reach['king-penguin'])
})

test('body sections distinguish adults even without markings and keep the chick’s down full',()=>{
 function section(kind,height){
  const {position:p,uv}=birds.get(kind).geometry.attributes
  const box=new T.Box3()
  for(let i=0;i<p.count;i++){
   if(uv.getX(i)===1&&Math.abs(p.getY(i)-height)<.029)box.expandByPoint(V().fromBufferAttribute(p,i))
  }
  assert.ok(!box.isEmpty(),kind)
  return box.getSize(V())
 }
 const width=name=>section(name,.34).z
 assert.ok(width('king-penguin')+.027<width('penguin'))
 assert.ok(width('penguin')+.018<width('adelie'))
 assert.ok(width('adelie')+.044<width('king-chick'))
 assert.ok(section('king-penguin',.77).x+.045<section('penguin',.77).x)
 assert.ok(section('king-chick',.71).z>section('king-chick',.9).z*1.45)
})

test('the breast curves up from both haunches and the toe pads bear weight along their length',()=>{
 for(const [kind,{geometry}] of birds){
  const {position:p,uv}=geometry.attributes
  const pad=[new Set(),new Set()]
  let thigh=1,front=1
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),part=uv.getX(i)
   if(part===5&&y<.001){
    // Divide the heel-to-tip span into 25 mm strips at unit scale.
    // Counting the tips alone misses the gap under the middle joints.
    pad[z>0?1:0].add(Math.floor((x+.045)/.025))
   }
   if(part!==1||kind==='king-chick')continue
   if(Math.abs(z)>.06)thigh=Math.min(thigh,y)
   if(x>.047&&Math.abs(z)<.033)front=Math.min(front,y)
  }
  for(const sole of pad)for(let j=0;j<=5;j++)assert.ok(sole.has(j),kind+' pad '+j)
  if(kind!=='king-chick')assert.ok(front>thigh+.037,kind+' lifted breast')
 }
})

test('both corneas and recessed nares are visible at rest, with the lid skirt beneath the cheek',()=>{
 for(const {geometry} of birds.values()){
  // The production sphere is centered on the animated sternum. Restore
  // the undeformed bounds for ray tests on the head in modelling space.
  const g=geometry.clone(),{position:p,uv,tint}=g.attributes
  g.boundingSphere=null
  const surface=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide}))
  for(const side of [-1,1]){
   let eye,vent,closest=1,hidden=0
   const ray=new T.Raycaster(V(),V(0,0,-side))
   function cover(i){
    const spot=V().fromBufferAttribute(p,i)
    ray.ray.origin.copy(spot).setZ(.31*side)
    const hit=ray.intersectObject(surface,false)[0]
    return (hit.point.z-spot.z)*side
   }
   for(let i=0;i<p.count;i++){
    if(side*p.getZ(i)<=0)continue
    const tag=uv.getX(i)
    if(tag===3&&tint.getZ(i)<.01)eye=i
    if(tag===3&&tint.getZ(i)>1.5){
     assert.ok(cover(i)>.001)
     hidden++
    }
    if(tag===2){
     const d=Math.hypot(uv.getY(i),tint.getZ(i)-.59)
     if(d<closest){closest=d;vent=i}
    }
   }
   assert.ok(hidden>8&&closest<.02)
   assert.ok(Math.abs(cover(eye))<.0001)
   assert.ok(Math.abs(cover(vent))<.0001)
   const ring=g.attributes.uv.getY(vent)
   let left=vent,right=vent
   while(uv.getY(left-1)===ring)left--
   while(uv.getY(right+1)===ring)right++
   const stride=right-left+1
   const inset=.5*(p.getZ(vent-stride)+p.getZ(vent+stride))-p.getZ(vent)
   assert.ok(inset*side>.0005)
  }
 }
})
