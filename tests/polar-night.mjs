import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {buildPenguins} from '../src/penguins.js'
import {iceFjord} from '../src/ice-fjord.js'
import {stops,extension} from '../src/annex-route.js'
import {annexYaw} from '../src/annex.js'

// Use the real terrain and usual visitor positions. The backdrop spans
// several walls and the ceiling, so a flat image check would miss the
// moon disappearing behind a foreground shelf or the top of the pane.
function exhibit(name){
 const group=new T.Group(),south=name==='penguins'
 const mesh=(g,m)=>{const o=new T.Mesh(g,m);group.add(o);return o}
 const material=(body,pose,options={},uniforms={},shader='')=>new T.ShaderMaterial({
  side:T.DoubleSide,uniforms,...options,fragmentShader:shader+body
 })
 const grid=(n,m,point)=>{
  const g=new T.PlaneGeometry(1,1,n,m)
  for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
   g.attributes.position.setXYZ(i+j*(n+1),...point(i/n,j/m))
  }
  return g
 }
 const k=kit({grid,material,mesh},null,south?3691:9113)
 const create=south?buildPenguins:iceFjord
 create({k,material,group,annexYaw,residents:[],motion:[]})
 const [terrain,water]=group.children
 const [x,d,yaw,pitch,,lift=0]=stops[name]
 const camera=new T.PerspectiveCamera()
 camera.position.set(x,1.58+lift,-(d-extension))
 camera.rotation.set(.17+pitch,yaw,0,'YXZ')
 camera.updateMatrixWorld()
 function aim(az,alt){
  const p=new T.Vector3(Math.sin(az),Math.tan(alt),-Math.cos(az)).normalize()
  return p.applyAxisAngle(new T.Vector3(0,1,0),yaw)
 }
 return {camera,terrain,water,aim}
}

for(const name of ['penguins','seals']){
 test(name+' keeps the moon and lower curtains clear of ice in both wide views',()=>{
  const {camera,terrain,water,aim}=exhibit(name)
  const {moonAngle,polarRidge}=terrain.material.uniforms
  assert.equal(moonAngle,water.material.uniforms.moonAngle)
  assert.ok(!terrain.material.transparent&&water.material.transparent)
  for(const o of [terrain,water]){
   const shader=o.material.fragmentShader
   assert.match(shader,/if\(mood\.y>\.001/)
   assert.match(shader,/col=mix\(col,lit,mood\.y\)/)
  }
  const [az,alt]=moonAngle.value
  const {width,data}=polarRidge.value.image
  assert.equal(width,81)
  for(const [x,y] of [[az,alt],[az,alt-.02],[-.23,.387],[0,.391],[.23,.387]]){
   const glacier=name==='penguins'
   const u=.5+(glacier?.501:.5)*x
   const v=glacier?.972-1.48*Math.sin(y):.859-y
   const i=Math.floor(80*u)
   const ridge=T.MathUtils.lerp(data[i],data[i+1],80*u-i)/255
   assert.ok(ridge-v>.04,'hidden behind the photographed mountain ridge')
   const direction=aim(x,y)
   const ray=new T.Raycaster(camera.position,direction)
   const hit=ray.intersectObject(terrain,false)[0]
   assert.ok(hit&&terrain.geometry.attributes.uv.getX(hit.face.a)===2,'occluded by a shelf')
   for(const aspect of [16/9,390/844]){
    camera.aspect=aspect
    camera.fov=60+Math.max(0,1.18-aspect)*24
    camera.updateProjectionMatrix()
    const p=hit.point.clone().project(camera)
    assert.ok(Math.abs(p.x)<.94&&Math.abs(p.y)<.94,'out of frame')
   }
  }
 })
}
