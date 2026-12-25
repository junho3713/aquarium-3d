import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {coralGarden} from '../src/coral-garden.js'

// The diagonal of each quad matches ocean.grid. Barnacle roots are
// interpolated onto these faces before the acrylic clearance is applied.
function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position,indices=[]
 for(let i=0;i<p.count;i++){
  const x=i%(n+1),y=Math.floor(i/(n+1))
  p.setXYZ(i,...point(x/n,y/m))
  if(x*y)indices.push(i-n-2,i-n-1,i,i-n-2,i,i-1)
 }
 return g.setIndex(indices)
}
const material=()=>new T.MeshBasicMaterial({side:T.DoubleSide})
const k=kit({grid,material,mesh:(g,m)=>new T.Mesh(g,m)},null,4288)
const center=new T.Vector3(3.32,1.403,0)
const reef=coralGarden({k,material,center,side:1}),g=reef.geometry
g.translate(-center.x,-center.y,0).rotateY(-Math.PI/2)
const {position:p,uv}=g.attributes,index=g.index.array

test('living ledge stays in one 16-bit draw with room above for the anemone',()=>{
 assert.deepEqual(k.objects,[reef])
 assert.ok(index instanceof Uint16Array&&index.length/3<75000)
 for(const attr of Object.values(g.attributes))assert.ok(attr.array.every(Number.isFinite))
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i)
  assert.ok(Math.abs(x)<1.49&&z>-.178&&z<1.2)
  if(Math.hypot(x,z)<.54)assert.ok(p.getY(i)<-.289)
 }
})

test('the two clam mantles and three neighbouring coral forms face the glass',()=>{
 const eye=new T.Vector3(-.21,.177,-1.6)
 function aim(x,y,z){
  const ray=new T.Raycaster(eye,new T.Vector3(x,y,z).sub(eye).normalize())
  return ray.intersectObject(reef,false)[0].face.a
 }
 const left=aim(-.87,-.36,.12),right=aim(.938,-.36,.148)
 assert.equal(uv.getX(left),3)
 assert.equal(uv.getX(right),3)
 assert.ok(uv.getY(left)<.5&&uv.getY(right)>.5)
 assert.equal(uv.getX(aim(-.433,-.55,-.1)),7)
 assert.equal(uv.getX(aim(.463,-.431,-.066)),6)
 assert.equal(uv.getX(aim(-.012,-.72,-.135)),1)
})

test('a ray through each barnacle aperture reaches limestone before exiting the base',()=>{
 const stone=[]
 for(let i=0;i<index.length;i+=3)if(uv.getX(index[i])===0)stone.push(index[i],index[i+1],index[i+2])
 const rock=new T.Mesh(g.clone().setIndex(stone),reef.material)
 function ring(first,count){
  const sum=new T.Vector3(),q=new T.Vector3()
  for(let i=first;i<first+count;i++)sum.add(q.fromBufferAttribute(p,i))
  return sum.multiplyScalar(1/count)
 }
 let shells=0
 for(let i=0;i<index.length;){
  const first=index[i]
  if(uv.getX(first)!==8){i+=3;continue}
  // Find each connected grid patch and average the first and last
  // circular rows, omitting the repeated vertex of the closed seam.
  const stride=index[i+2]-first-1
  let end=first
  while(i<index.length&&index[i]<=end){
   end=Math.max(end,index[i+1],index[i+2])
   i+=3
  }
  const mouth=ring(end-stride+1,stride-1),axis=ring(first,stride-1).sub(mouth)
  const ray=new T.Raycaster(mouth,axis.clone().normalize(),0,axis.length())
  assert.ok(ray.intersectObject(rock,false).length)
  shells++
 }
 assert.ok(shells>0)
})
