import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {windowLight} from '../src/window-light.js'
import {kit} from '../src/landscapes.js'
import {coralGarden} from '../src/coral-garden.js'
import {floorY,R,first,step} from '../src/course.js'

test('direct annex visits still have a finite caustic projection and no stale shadow',()=>{
 const light=windowLight(),sun=light.uniforms.sun.value,patch=light.uniforms.lightPatch.value
 assert.ok(sun.y>0)
 const before=sun.clone()
 for(const eye of [new T.Vector3(0,1,0),new T.Vector3(100,1,0)]){
  for(const setting of [[0,0],[1,0],[0,1]]){
   patch.z=1
   light.aim(eye,new T.Vector2(...setting))
   assert.ok(Math.abs(sun.length()-1)<1e-7&&sun.y>.32)
   assert.equal(patch.z,0)
  }
 }
 assert.ok(sun.distanceTo(before)>.5)
})

test('both giant clams share one outcrop with a seabed foot and clearance for the glass',()=>{
 const grid=(n,m,f)=>{
  const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
  for(let i=0;i<p.count;i++)p.setXYZ(i,...f((i%(n+1))/n,Math.floor(i/(n+1))/m))
  return g
 }
 const material=()=>new T.MeshBasicMaterial({side:T.DoubleSide})
 const k=kit({grid,material,mesh:(g,m)=>new T.Mesh(g,m)},null,4288)
 const s=first+step/2,theta=s/R
 const center=new T.Vector3(R-(R-3.32)*Math.cos(theta),floorY(s)+1.403,-(R-3.32)*Math.sin(theta))
 const o=coralGarden({k,material,center,side:1})
 assert.equal(k.objects.length,1)
 const {position:p,uv}=o.geometry.attributes
 let y=Infinity
 const keys=new Set()
 for(let i=0;i<p.count;i++){
  const r=R-Math.hypot(R-p.getX(i),p.getZ(i))
  assert.ok(r>3.09&&r<4.6)
  y=Math.min(y,p.getY(i))
  if(uv.getX(i)===3)keys.add(uv.getY(i)>.5?'teal':'blue')
 }
 assert.deepEqual([...keys].sort(),['blue','teal'])
 assert.ok(y< -4.6)
})
