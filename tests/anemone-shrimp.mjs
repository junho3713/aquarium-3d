import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {gridNormals} from '../src/mesh-build.js'
import {anemoneShrimp} from '../src/anemone-shrimp.js'

function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m)
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const index=j*(n+1)+i
  g.attributes.position.setXYZ(index,...point(i/n,j/m))
  g.attributes.uv.setXY(index,i/n,j/m)
  if(i&&j){
   const k=6*((j-1)*n+i-1)
   g.index.array.set([index-n-2,index-n-1,index,index-n-2,index,index-1],k)
  }
 }
 gridNormals(g)
 return g
}

const material=(fragmentShader,vertexShader,opts,_,decl)=>new T.ShaderMaterial({
 vertexShader,fragmentShader:decl+fragmentShader,side:T.DoubleSide,...opts
})
const [g,m]=anemoneShrimp({grid,material}),mesh=new T.Mesh(g,m)
const {position,tint,uv,normal}=g.attributes
const point=i=>new T.Vector3().fromBufferAttribute(position,i)
const kind=i=>tint.getX(i)

// Each tube has a complete U=0 and U=1 ring. Skip the two eye spheres.
const parts=[]
for(let i=0;i<position.count;i++){
 if(kind(i)===2)continue
 if(uv.getX(i)===0&&uv.getY(i)===0){
  parts.push({k:kind(i),j:tint.getY(i),start:i,root:[],tip:[],box:new T.Box3()})
 }
 const part=parts.at(-1)
 part.box.expandByPoint(point(i))
 if(uv.getX(i)===0)part.root.push(point(i))
 if(uv.getX(i)===1)part.tip.push(point(i))
}
const find=k=>parts.filter(p=>p.k===k)
const centre=ring=>new T.Box3().setFromPoints(ring).getCenter(new T.Vector3())
const radius=ring=>new T.Sphere().setFromPoints(ring).radius

test('one shared macro mesh fits the anemone ledge and its picking volume',()=>{
 assert.equal(g.userData.species,'anemone-shrimp')
 assert.ok(g.index.count/3<25000&&g.index.array instanceof Uint16Array)
 assert.ok(g.index.array.every(i=>i<position.count))
 assert.equal(g.groups.length,0)
 assert.ok(m.transparent&&m.forceSinglePass&&m.depthWrite)
 for(const attr of Object.values(g.attributes))assert.ok(attr.array.every(Number.isFinite))
 for(let i=0;i<position.count;i++){
  const v=point(i)
  assert.ok(new T.Vector3().fromBufferAttribute(normal,i).length()>.99)
  assert.ok(v.x>-.49&&v.x<1.13&&v.y>=0&&v.y<.71&&Math.abs(v.z)<.47)
  assert.ok(g.boundingSphere.distanceToPoint(v)<-.148)
 }
 // Follow the curved shell midline from the base of the eyes to the
 // terminal blade, instead of measuring the span of the antennae.
 const [body]=find(0),blade=find(7).find(p=>p.j===0)
 const width=parts[1].start/body.root.length
 const last=width-1,opposite=(body.root.length-1)*width/2
 const axis=i=>point(i).lerp(point(i+opposite),.5)
 let length=axis(last).distanceTo(centre(blade.tip))
 for(let i=1;i<=last;i++)length+=axis(i).distanceTo(axis(i-1))
 assert.ok(length>.99&&length<1.11)
})

test('both small compound eyes remain clear of the short toothed rostrum',()=>{
 const crest=find(8).filter(p=>p.j===0)
 assert.equal(crest.length,4)
 for(const side of [-1,1]){
  const eye=new T.Box3()
  for(let i=0;i<position.count;i++)if(kind(i)===2&&tint.getZ(i)===side)eye.expandByPoint(point(i))
  assert.ok(eye.max.x>crest[0].box.max.x&&eye.max.y-eye.min.y<.065)
  const ray=new T.Raycaster(new T.Vector3(.354,.324,.61*side),new T.Vector3(0,0,-side))
  const [hit]=ray.intersectObject(mesh,false)
  assert.equal(kind(hit.face.a),2)
  assert.ok(hit.point.z*side>.135&&hit.point.z*side<.141)
 }
})

test('six fixed feet grip the ledge and delicate appendages taper clear of it',()=>{
 const legs=find(1),arms=find(3),claws=find(9),flagella=find(4)
 assert.equal(legs.length,6)
 assert.equal(arms.length,4)
 assert.equal(claws.length,8)
 assert.equal(flagella.length,6)
 assert.equal(find(6).length,20) // five pairs of forked swimmerets
 for(const leg of legs){
  assert.ok(leg.box.min.y<.001)
  assert.ok(Math.abs(centre(leg.tip).z)>.25)
 }
 for(const p of [...arms,...claws,...flagella,...find(6)])assert.ok(p.box.min.y>.05)
 for(const p of [...legs,...flagella,...claws])assert.ok(radius(p.tip)<.14*radius(p.root))
})

test('fan blades, fine setae, claws and limb roots intersect their supporting shell',()=>{
 const fan=find(7)
 assert.deepEqual(fan.map(b=>b.j),[-2,-1,0,1,2])
 assert.equal(find(10).length,40)
 for(const b of fan){
  assert.ok(centre(b.tip).y>.648)
  assert.ok(centre(b.tip).x>centre(b.root).x)
 }
 const axis=new T.Vector3(.196,.271,1).normalize()
 for(const p of parts){
  if(!p.k)continue
  const tooth=p.k===8&&p.j===0&&p!==find(8)[0]
  const carrier=p.k===10?7:p.k===9?3:tooth?8:0
  const hits=new T.Raycaster(centre(p.root),axis).intersectObject(mesh,false)
  const crossings=hits.filter(h=>kind(h.face.a)===carrier&&(!tooth||h.face.a<p.start))
  assert.equal(crossings.length%2,1,`detached part ${p.k} at ${p.start}`)
 }
})
