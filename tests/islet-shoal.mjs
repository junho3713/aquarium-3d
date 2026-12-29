import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Vector3,Mesh,PlaneGeometry,Group,ShaderMaterial} from 'three'
import {chromisCount,chromisPose,isletShoal} from '../src/islet-shoal.js'
import {kit} from '../src/landscapes.js'
import {sandbar} from '../src/intertidal.js'
import {bedHeight} from '../src/east-land.js'
import {gridNormals} from '../src/mesh-build.js'

test('each chromis rounds both ends of the channel with its nose forward and space to turn',()=>{
 const fish=Array.from({length:chromisCount},()=>new Object3D())
 const next=new Object3D(),axis=new Vector3(),delta=new Vector3()
 const turns=fish.map(()=>new Set())
 for(let frame=-1000;frame<18000;frame++){
  const time=frame/20
  for(let i=0;i<fish.length;i++){
   const o=chromisPose(time,i,fish[i]),{x,y,z}=o.position
   assert.ok(Math.abs(x)<2.12&&z< -4.5&&z> -5.83)
   assert.ok(y<1.94&&y>.91&&y>sandbar(x,z,bedHeight(x,z))+.14)
   const velocity=delta.subVectors(chromisPose(time+.001,i,next).position,o.position).normalize()
   axis.set(1,0,0).applyQuaternion(o.quaternion)
   assert.ok(axis.dot(velocity)>.92)
   if(Math.abs(velocity.x)>.81)turns[i].add(Math.sign(velocity.x))
   for(let j=0;j<i;j++){
    const b=fish[j]
    assert.ok(o.position.distanceTo(b.position)>.56*(o.scale.x+b.scale.x))
   }
  }
 }
 assert.ok(turns.every(d=>d.size===2))
})

test('one moving bound wraps the entire school even after a seek',()=>{
 function grid(n,m,point){
  const g=new PlaneGeometry(1,1,n,m),p=g.attributes.position
  for(let i=0;i<p.count;i++)p.setXYZ(i,...point(i%(n+1)/n,Math.floor(i/(n+1))/m))
  gridNormals(g)
  return g
 }
 const group=new Group(),motion=[]
 const k=kit({grid,mesh(g,m){const o=new Mesh(g,m);group.add(o);return o}},null,2)
 isletShoal({k,group,motion,material:(f,v,opts,uniforms)=>new ShaderMaterial({uniforms})})
 assert.equal(group.children.length,1)
 const [fish]=group.children
 assert.ok(fish.isInstancedMesh&&fish.count===chromisCount)
 assert.ok(fish.geometry.index.count*fish.count/3<11500)
 const {uv,normal}=fish.geometry.attributes
 const parts=new Set()
 const n=new Vector3()
 for(let i=0;i<uv.count;i++){
  parts.add(uv.getX(i))
  assert.ok(n.fromBufferAttribute(normal,i).lengthSq()>.99)
 }
 assert.deepEqual(parts,new Set([0,1,2,3,4]))
 const p=new Vector3(),o=new Object3D()
 for(const t of [5,81,-7,512,40.06,31]){
  motion[0](t)
  for(let j=0;j<chromisCount;j++){
   fish.getMatrixAt(j,o.matrix)
   p.setFromMatrixPosition(o.matrix)
   assert.ok(p.distanceTo(fish.boundingSphere.center)+.09<fish.boundingSphere.radius)
  }
 }
 motion[0](51)
 const prior=fish.instanceMatrix.array.slice()
 const turn=fish.material.uniforms.sweep.value
 const curve=turn.slice()
 assert.equal(turn.length,chromisCount)
 assert.ok(turn.every(x=>x>0&&x<=.32))
 motion[0](300)
 assert.notDeepEqual(turn,curve)
 motion[0](51)
 assert.deepEqual(turn,curve)
 assert.deepEqual(fish.instanceMatrix.array,prior)
})
