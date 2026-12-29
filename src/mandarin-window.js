import {InstancedMesh,Mesh,Object3D,Vector3,Vector4} from 'three'
import {first,step,R} from './course.js'
import {MandarinHunt,mandarinSize} from './mandarin-hunt.js'
import {mandarinMesh,mandarinSkin,mandarinStroke} from './mandarin.js'
import {livingLedge,copepod,planktonSkin} from './mandarin-nursery.js'

export function mandarinWindow({scene,material,loc}){
 const station=first+3.5*step
 const center=loc(station,5.255,1.862)
 const forager=new Vector4()
 const batch=livingLedge(material,forager)
 batch.position.copy(center)
 batch.rotation.y=-Math.PI/2-station/R
 batch.updateMatrix()
 const bounds=batch.geometry.boundingBox.clone().applyMatrix4(batch.matrix)
 scene.add(batch)
 const hunt=new MandarinHunt()
 const decl='uniform float nibble;'
 const skin=material(mandarinSkin(),mandarinStroke(),{transparent:true,depthWrite:true},{nibble:{value:0}},decl,decl)
 skin.forceSinglePass=true
 skin.defines.OPEN_SEA=1
 const o=new Mesh(mandarinMesh(),skin)
 o.scale.setScalar(mandarinSize)
 const info={o,length:mandarinSize,model:'mandarin'}
 const food=new InstancedMesh(copepod(),planktonSkin(material),hunt.prey.length)
 food.position.copy(center)
 food.quaternion.copy(batch.quaternion)
 food.frustumCulled=false
 const dummy=new Object3D()
 scene.add(o,food)
 o.visible=food.visible=false
 function update(t,camera,watch){
  const active=watch?.specimen===info
  const range=camera.position.distanceToSquared(center)
  batch.visible=active||range<144
  const rock=batch.geometry
  rock.setDrawRange(0,active||range<4?Infinity:rock.userData.shelf)
  o.visible=active||!watch?.quiet&&range<64
  food.visible=active||o.visible&&range<1
  if(!o.visible){
   forager.set(0,0,1,0)
   return
  }
  hunt.advance(t)
  forager.set(hunt.position.x,hunt.position.y,hunt.position.z,hunt.yaw)
  o.position.copy(hunt.position).applyMatrix4(batch.matrix)
  o.quaternion.multiplyQuaternions(batch.quaternion,hunt.rotation)
  skin.uniforms.stroke.value.set(hunt.phase,hunt.power,-.42*hunt.turn)
  skin.uniforms.nibble.value=hunt.open
  if(!food.visible)return
  let count=0
  for(const m of hunt.prey){
   if(!m.live||m.size<.001)continue
   dummy.position.copy(m.pos)
   dummy.rotation.y=m.yaw
   dummy.scale.setScalar(m.size*m.length)
   dummy.updateMatrix()
   food.setMatrixAt(count++,dummy.matrix)
  }
  food.count=count
  food.instanceMatrix.needsUpdate=true
 }
 return {center,batch,bounds,station,hunt,info,food,update}
}

// One continuous camera. During a hand feeding it eases back just
// enough to include the three animals drifting down from above.
export class MandarinLens{
 constructor(window,reduced){
  this.window=window
  this.reduced=reduced
  this.eye=new Vector3()
  this.target=new Vector3()
  this.subject=new Vector3()
  this.last=null
  this.aperture=reduced?.0035:.009
  this.wide=0
 }
 update(o,t,camera){
  const {hunt,batch}=this.window
  const dt=this.last===null?0:Math.max(0,Math.min(.12,t-this.last))
  const follow=this.last===null?1:1-Math.exp(-6.8*dt)
  this.last=t
  const fed=hunt.time-hunt.lastDrop<2.4
  this.wide+=((fed?1:0)-this.wide)*(1-Math.exp(-(fed?6:1.4)*dt))
  const wide=this.reduced?0:this.wide
  if(this.reduced){
   this.subject.set(0,.018,0)
   this.eye.set(.036,.148,.316)
  }else{
   const goal=this.eye.copy(hunt.position).lerp(hunt.mouth,.24)
   goal.x*=1-.21*wide
   goal.y+=.009*wide
   this.subject.lerp(goal,follow)
   this.eye.set(.018,.056+.031*wide,.165+.018*wide)
  }
  this.target.copy(this.subject).applyMatrix4(batch.matrix)
  this.eye.add(this.subject).applyMatrix4(batch.matrix)
  const span=2*this.eye.distanceTo(this.target)*Math.tan(camera.fov*Math.PI/360)
  this.zoom=span*Math.min(camera.aspect/(this.reduced?.298:.127+wide*.067),1/(this.reduced?.181:.082+wide*.031))
 }
 focus(o){return this.eye.distanceTo(o.position)-.004}
}
