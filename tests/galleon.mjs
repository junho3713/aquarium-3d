import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {galleon} from '../src/galleon.js'

function grid(n,m,fn){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...fn(i%(n+1)/n,Math.floor(i/(n+1))/m))
 g.computeVertexNormals()
 return g
}
const material=new T.MeshBasicMaterial({side:T.DoubleSide})
const k=kit({mesh:g=>new T.Mesh(g,material),seabed:{add(){}},grid},null,19441)
let anchor
k.den=origin=>{anchor=origin}
galleon(k)
k.flush()
const [ship]=k.objects,{geometry:g}=ship,{V}=k
g.applyMatrix4(k.frame.clone().invert())
function port(x){
 const centre=k.hull(x,.658,1,.042)
 const across=k.hull(x+.363,.658,1,.043).sub(k.hull(x-.363,.658,1,.043)).normalize()
 const normal=V(-across.z,0,across.x)
 return new T.Matrix4().makeBasis(across,V(0,1,0),normal).setPosition(centre)
}

test('the hull stays batched, anchored and independent of the wreck population seed',()=>{
 assert.equal(k.objects.length,2)
 assert.ok(g.index.count/3<157000)
 assert.ok(g.attributes.position.count<125000)
 for(const attr of Object.values(g.attributes))assert.ok(attr.array.every(Number.isFinite))
 assert.ok(V(0,-.038,.042).applyMatrix4(port(-.19)).applyMatrix4(k.frame).distanceTo(anchor)<1e-6)
 assert.equal(k.rnd(),.21362433885224164)
})

test('the occupied gunport has a recessed hold and both adjacent muzzle rings enclose a real bore',()=>{
 function depth(x,u){
  const basis=port(x),at=z=>V(u,.029,z).applyMatrix4(basis)
  const ray=new T.Raycaster(at(1.7),at(0).sub(at(1)).normalize())
  const [hit]=ray.intersectObject(ship,false)
  return hit.point.applyMatrix4(basis.invert()).z
 }
 assert.ok(depth(-.19,0)<-1.8)
 assert.ok(depth(-.19,-.391)>.045)
 for(const x of [-1.61,1.23]){
  const lip=depth(x,.135)
  assert.ok(lip>.52&&lip-depth(x,0)>.29)
 }
})

test('the sill, fittings and trailing algae clear the moray from tail to emerging neck',()=>{
 // Cross-sections of the swept body in port coordinates, including the
 // turning and breathing excursions. Check triangle interiors as well as edges.
 const stations=[
  [-1.41,-.27,.15,-.885,-.517],[-.83,-.065,.354,-.68,-.14],
  [-.48,-.056,.38,-.515,-.016],[-.26,-.072,.353,-.407,.083],
  [-.116,-.085,.327,-.346,.153],[0,-.101,.31,-.307,.24],
  [.063,-.108,.31,-.273,.286],[.131,-.11,.322,-.25,.377],
  [.223,-.113,.441,-.227,.481],[.298,-.115,.55,-.202,.56]
 ].map(([z,x0,x1,y0,y1])=>new T.Box3(V(x0,y0,z-.005),V(x1,y1,z+.005)))
 const xyz=g.attributes.position.clone().applyMatrix4(port(-.19).invert())
 const tri=new T.Triangle(),bounds=new T.Box3()
 const region=new T.Box3(V(-.27,-.885,-1.42),V(.55,.56,.31))
 for(let i=0;i<g.index.count;i+=3){
  tri.setFromAttributeAndIndices(xyz,g.index.getX(i),g.index.getX(i+1),g.index.getX(i+2))
  bounds.setFromPoints([tri.a,tri.b,tri.c])
  if(!bounds.intersectsBox(region))continue
  for(const section of stations)if(bounds.intersectsBox(section))
   assert.ok(!section.intersectsTriangle(tri),'obstruction at depth '+section.min.z)
 }
})
