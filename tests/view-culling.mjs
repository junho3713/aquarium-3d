import test from 'node:test'
import assert from 'node:assert/strict'
import {BoxGeometry,Frustum,Group,Matrix4,Mesh,PerspectiveCamera,Vector3} from 'three'
import {sceneryCulling} from '../src/view-culling.js'

test('only fully transparent acrylic disappears before the sky sphere',()=>{
 const glass=new Mesh().material
 const far=new Mesh(new BoxGeometry(4,4,2),glass),edge=far.clone(),opaque=new Mesh(far.geometry)
 far.position.z=opaque.position.z=-41
 edge.position.z=-39.99
 const cull=sceneryCulling([far,edge,opaque],60,glass)
 const eye=new Vector3(),view=cameraAt(eye)
 cull(eye,view,false)
 assert.ok(edge.visible&&opaque.visible&&!far.visible)
 cull(eye,view,true)
 assert.ok(edge.visible&&opaque.visible&&far.visible)
})

test('only a school portrait clears the tunnel and restores it on return',()=>{
 const panels=Array.from({length:3},()=>new Mesh(new BoxGeometry(1,1,1)))
 for(const panel of panels)panel.position.z=-5
 const cull=sceneryCulling(panels,60,panels[0].material,panels[1].material)
 const eye=new Vector3(),view=cameraAt(eye)
 cull(eye,view,true,{school:{},reaches:()=>true})
 assert.deepEqual(panels.map(p=>p.visible),[false,false,true])
 cull(eye,view,true,{reaches:()=>true})
 assert.ok(panels.every(p=>p.visible))
})

function cameraAt(eye,angle=0,aspect=16/9,zoom=1){
 const camera=new PerspectiveCamera(60,aspect,.035,85)
 camera.position.copy(eye)
 camera.rotation.set(.17,angle,0,'YXZ')
 camera.zoom=zoom
 camera.updateProjectionMatrix()
 camera.updateMatrixWorld()
 return new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
}

test('the opaque sky hides distant tunnel sections, but never a block crossing its surface',()=>{
 const geom=new BoxGeometry(8,6,10)
 const distant=new Mesh(geom),edge=new Mesh(geom),side=new Mesh(geom)
 distant.position.z=-68
 edge.position.z=-64
 side.position.set(22,0,-10)
 const cull=sceneryCulling([distant,edge,side],60)
 const eye=new Vector3(),view=cameraAt(eye),before=view.clone()
 assert.ok(view.intersectsObject(distant))
 cull(eye,view)
 assert.equal(distant.visible,false)
 assert.equal(edge.visible,true)
 assert.equal(side.visible,false)
 assert.deepEqual(view.planes,before.planes)
 assert.ok(geom.boundingBox.getCenter(new Vector3()).equals(new Vector3()))
 eye.z=-14
 cull(eye,cameraAt(eye))
 assert.equal(distant.visible,true)
 cull(eye,cameraAt(eye,-Math.PI/2))
 assert.equal(side.visible,true)
})

test('rotated blocks survive a full ring walk whenever a sampled face is visible',()=>{
 const root=new Group(),g=new BoxGeometry(10,7,6,4,4,4)
 root.position.set(50,0,0)
 for(let i=0;i<32;i++){
  const angle=i*Math.PI/16,m=new Mesh(g)
  m.position.set(-50*Math.cos(angle),0,-50*Math.sin(angle))
  m.rotation.y=-angle+Math.PI/2
  root.add(m)
 }
 const cull=sceneryCulling(root.children,60)
 const point=new Vector3(),eye=new Vector3()
 let skipped=0,seen=0
 for(let i=0;i<96;i++){
  const a=i*Math.PI/48
  eye.set(50-50*Math.cos(a),1.58,-50*Math.sin(a))
  const view=cameraAt(eye,-a+(i%4)*Math.PI/2,[.43,16/9,3.76][i%3],i%5===0?4:1)
  cull(eye,view)
  for(const m of root.children){
   if(view.intersectsObject(m)&&!m.visible)skipped++
   for(let j=0;j<g.attributes.position.count;j++){
    point.fromBufferAttribute(g.attributes.position,j).applyMatrix4(m.matrixWorld)
    if(point.distanceToSquared(eye)>60*60||!view.containsPoint(point))continue
    assert.ok(m.visible,`lost a visible corner at step ${i}`)
    seen++
    break
   }
  }
 }
 assert.ok(skipped>0&&seen>0)
})
