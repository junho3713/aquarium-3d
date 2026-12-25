import assert from 'node:assert/strict'
import {test} from 'node:test'
import * as T from 'three'
import {Seabed} from '../src/swim-space.js'
import {courtLight,courtCenter,courtProjection,floorField} from '../src/coastal-light.js'
import {armillary,axle,pivot,armillaryZoom} from '../src/armillary.js'

test('the contact field maps world XZ to raw stone, excluding navigation ramps',()=>{
 const bed=new Seabed(-4.6,50)
 const mesh=new T.Mesh(new T.BoxGeometry(1,4,1))
 mesh.position.set(-9.67,1.25,-7.19)
 bed.add(mesh)
 const {tex,uv}=floorField(bed)
 const at=(x,z)=>{
  const {data,width}=tex.image
  const i=Math.floor((uv.x+x*uv.z)*width)
  const j=Math.floor((uv.y+z*uv.z)*width)
  return data[j*width+i]/16-8
 }
 bed.bake()
 assert.equal(at(-9.67,-7.19),3.25)
 assert.ok(bed.at(-8,-7.19)>0)
 assert.ok(at(-8,-7.19)<-4.6)
 assert.equal(tex.generateMipmaps,true)
})

test('court exposure projects the aperture once and restores render state even on failure',()=>{
 const forum=new T.Mesh(new T.BoxGeometry())
 forum.rotation.y=Math.PI/2
 forum.position.z=-6.85
 let count=0,reset,bound='previous',failure=false
 const fake={
  domElement:{addEventListener(name,func){assert.equal(name,'webglcontextrestored');reset=func}},
  getRenderTarget:()=>bound,setRenderTarget:next=>{bound=next},
  render(scene,camera){
   count++
   if(failure)throw Error('interrupted')
   assert.equal(bound,target)
   const proxy=scene.children[0]
   assert.equal(proxy.geometry,forum.geometry)
   assert.deepEqual(proxy.matrix,forum.matrix)
   const point=new T.Vector3(courtCenter.x,0,courtCenter.y)
   const above=point.clone().add(new T.Vector3(courtProjection.x,1,courtProjection.y))
   point.applyMatrix4(camera.projectionMatrix)
   above.applyMatrix4(camera.projectionMatrix)
   assert.ok(Math.hypot(point.x,point.y,above.x,above.y)<1e-7)
   assert.ok(above.z<point.z)
  }
 }
 const {target,expose}=courtLight(forum,fake),v=new T.Vector3()
 expose(new T.Vector3(80,0,0))
 assert.equal(count,0)
 for(let i=0;i<20;i++)expose(v)
 assert.equal(count,1)
 assert.equal(bound,'previous')
 reset()
 failure=true
 assert.throws(()=>expose(v),/interrupted/)
 assert.equal(bound,'previous')
 failure=false
 expose(v)
 assert.equal(count,3)
})

test('all orbiting brasswork clears the base and fixed meridian through a full turn',()=>{
 let outer=0,moving=0
 const v=new T.Vector3()
 armillary((g,x,y,z)=>{
  const {uv,position}=g.attributes
  const kind=uv.getX(0)
  assert.ok(kind===5||kind===6)
  for(let i=0;i<position.count;i++){
   assert.equal(uv.getX(i),kind)
   if(kind===5)continue
   const r=v.fromBufferAttribute(position,i).add(new T.Vector3(x,y,z)).sub(pivot).length()
   outer=Math.max(outer,r)
   moving++
  }
 })
 assert.ok(moving>2000)
 assert.ok(outer<1.3&&outer>1.2)
 assert.ok(Math.abs(axle.length()-1)<1e-7)
})

test('the projected instrument including the angled finial fits the close-up',()=>{
 const eye=new T.Vector3(50-51.51*Math.cos(.12),1.58,-51.51*Math.sin(.12))
 const model=new T.Matrix4().makeRotationY(Math.PI*.5).setPosition(0,0,-6.85)
 const point=pivot.clone().applyMatrix4(model)
 for(const aspect of [360/896,390/844,1,4/3,16/9,21/9]){
  const fov=60+Math.max(0,1.18-aspect)*24
  const camera=new T.PerspectiveCamera(fov,aspect,.035,85)
  camera.position.copy(eye)
  camera.lookAt(point)
  camera.zoom=armillaryZoom(aspect,fov)
  camera.updateMatrixWorld()
  camera.updateProjectionMatrix()
  armillary((g,x,y,z)=>{
   const v=new T.Vector3(),offset=new T.Vector3(x,y,z)
   const {position}=g.attributes
   for(let i=0;i<position.count;i+=5){
    v.fromBufferAttribute(position,i).add(offset).applyMatrix4(model).project(camera)
    assert.ok(Math.max(Math.abs(v.x),Math.abs(v.y))<.91)
   }
  })
 }
})
