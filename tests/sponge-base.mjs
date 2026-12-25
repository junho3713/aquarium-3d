import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {spongeBase} from '../src/sponge-base.js'
import {grazer} from '../src/macro-reef.js'

function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m)
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  g.attributes.position.setXYZ(j*(n+1)+i,...point(i/n,j/m))
 }
 g.computeVertexNormals()
 return g
}
const crowns=[[0,.389,.209,.089],[-.627,.554,.29,.071],[.622,.342,.274,.084]]
const mesh=g=>new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide}))
for(const [i,crown] of crowns.entries()){
 const k=kit({grid,mesh},null,902)
 const lobes=[],add=k.add
 k.add=(g,color,id,shade)=>{
  if(id===2)lobes.push(g)
  return add(g,color,id,shade)
 }
 spongeBase(k,i,crown)
 const shelf=k.flush(null,false)
 const g=shelf.geometry,{position:p,uv,normal}=g.attributes
 const hitTag=hit=>uv.getX(hit.face.a)
 const ray=new T.Raycaster()

 test('shelf '+i+' is a closed rock within the tank and has no surfaces above the grazing plane',()=>{
  g.computeBoundingBox()
  const {min,max}=g.boundingBox
  assert.ok(min.x>-1.25&&max.x<1.25&&min.z>-1.067&&max.z<-.01)
  assert.ok(min.y>=.005&&min.y<.028&&max.y<crown[1]+1e-6)
  assert.ok(g.index.count/3<15000)
  for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
  const pos=new T.Vector3(),ids=new Map(),labels=[]
  for(let j=0;j<p.count;j++){
   assert.ok(pos.fromBufferAttribute(normal,j).length()>.99)
   const key=pos.fromBufferAttribute(p,j).toArray().join('/')
   if(!ids.has(key))ids.set(key,ids.size)
   labels.push(ids.get(key))
  }
  // Reconnect coincident vertices across the two material patches.
  const edges=new Map()
  for(let j=0;j<g.index.count;j+=3){
   const a=g.index.getX(j),b=g.index.getX(j+1),c=g.index.getX(j+2)
   if(uv.getX(a)===2)continue
   for(const [s,t] of [[a,b],[b,c],[c,a]]){
    const q=labels[s],r=labels[t]
    assert.notEqual(q,r)
    const key=Math.min(q,r)*ids.size+Math.max(q,r)
    edges.set(key,(edges.get(key)||0)+1)
   }
  }
  assert.ok([...edges.values()].every(n=>n===2))
 })

 test('shelf '+i+' supports the turning animal at all phases of the grazing orbit',()=>{
  const down=new T.Vector3(0,-1,0),at=new T.Vector3()
  for(let j=0;j<60;j++){
   const [x,y,z,q]=grazer(2*Math.PI*j/(.038*60),i)
   for(const a of [-.54,0,.54])for(const b of [-.2,.2]){
    const u=x+crown[3]*(a*Math.cos(q)+b*Math.sin(q))
    const v=z+crown[3]*(-a*Math.sin(q)+b*Math.cos(q))
    ray.set(at.set(u,y+.04,v),down)
    const hit=ray.intersectObject(shelf,false)[0]
    assert.ok(hit&&Math.abs(hit.point.y-y)<1e-6)
    assert.equal(hitTag(hit),6)
   }
  }
 })

 test('shelf '+i+' has embedded encrusting lobes, clear of the grazing edge',()=>{
  assert.ok(lobes.length>8)
  const dir=new T.Vector3(.089,.033,1).normalize(),at=new T.Vector3()
  for(const lobe of lobes){
   lobe.computeBoundingBox()
   assert.ok(lobe.boundingBox.max.y<crown[1]-.035)
   const {position,uv}=lobe.attributes
   const root=uv.getY(0)
   for(let j=0;j<position.count&&uv.getY(j)===root;j++){
    ray.set(at.fromBufferAttribute(position,j),dir)
    const crossings=ray.intersectObject(shelf,false).filter(hit=>hitTag(hit)!==2)
    assert.equal(crossings.length%2,1)
   }
  }
 })
}
