import {Mesh,Vector3} from 'three'
import {first,step,R} from './course.js'
import {BurrowPair,gobySize,pistolSize} from './burrow-life.js'
import {burrowSand} from './burrow-bed.js'
import {pistolMesh,pistolSkin,pistolStroke} from './pistol-shrimp.js'
import {watchmanMesh,watchmanSkin,watchmanStroke} from './watchman-goby.js'

export const burrowViews=['watchman-goby','pistol-shrimp']
const dim=`
 float threshold=dot(P-outcrop,passage);
 float reach=smoothstep(-.084,-.022,threshold);
 col*=mix(vec3(.076,.128,.187),vec3(1.),reach)*(1.-.37*alarm);
`
const shared='uniform vec3 outcrop,passage; uniform float alarm;'
export function burrowWindow({scene,loc,material}){
 const station=first+3.5*step+.713
 // Directly above the uppermost plate of the adult emperor's reef.
 const center=loc(station,5.142,1.779)
 const life=new BurrowPair(),alarm={value:0}
 const habitat=burrowSand(material,alarm)
 const {batch}=habitat
 batch.position.copy(center)
 batch.rotation.y=-Math.PI/2-station/R
 batch.updateMatrix()
 const passage=new Vector3(1,0,0).applyQuaternion(batch.quaternion)
 const values={outcrop:{value:center},passage:{value:passage},alarm}
 const translucent={transparent:true,depthWrite:true}
 const animal=(model,length,geo,mat)=>{
  const o=new Mesh(geo,mat)
  o.scale.setScalar(length)
  o.visible=false
  mat.forceSinglePass=true
  mat.defines.OPEN_SEA=1
  scene.add(o)
  return {model,length,o}
 }
 const fish=animal(burrowViews[0],gobySize,watchmanMesh(),
  material(watchmanSkin()+dim,watchmanStroke(),translucent,values,shared))
 const shrimp=animal(burrowViews[1],pistolSize,pistolMesh(),
  material(pistolSkin()+dim,pistolStroke(),translucent,
   {...values,touch:{value:life.touch}},shared,'uniform vec3 touch;'))
 scene.add(batch)
 function place({o},actor){
  o.position.copy(actor.position).applyMatrix4(batch.matrix)
  o.quaternion.multiplyQuaternions(batch.quaternion,actor.rotation)
  o.material.uniforms.stroke.value.copy(actor.stroke)
 }
 function update(t,camera,watch){
  const active=watch?.specimen===fish||watch?.specimen===shrimp
  const range=camera.position.distanceToSquared(center)
  batch.visible=active||range<144
  const geo=batch.geometry
  geo.setDrawRange(0,active||range<4?Infinity:geo.userData.far)
  fish.o.visible=shrimp.o.visible=active||!watch?.quiet&&range<17
  if(!fish.o.visible){
   alarm.value=0
   habitat.update(null)
   return
  }
  life.advance(t)
  alarm.value=life.shadow
  habitat.update(life)
  place(fish,life.watchman)
  place(shrimp,life.shrimp)
 }
 return {fish,shrimp,life,station,batch,update}
}

// Both lenses stay outside the opening. Hold the composition during
// the retreat, so the camera never pursues either animal into rock.
export class BurrowLens{
 constructor(window,close,reduced){
  this.window=window
  this.close=close
  this.reduced=reduced
  this.eye=new Vector3()
  this.target=new Vector3()
  this.aperture=close?.0075:.0047
 }
 update(o,t,camera){
  const {batch,life}=this.window
  const k=this.close?1:0
  const behind=this.reduced?0:life.hide
  const side=this.close?-.008:.004
  this.target.set(side-.009*behind,.0119,k?.009:-.002)
  this.eye.set(.139-.062*k,.094-.008*k,.194-.012*k).add(this.target)
  this.eye.applyMatrix4(batch.matrix)
  this.target.applyMatrix4(batch.matrix)
  const width=k?.111:.173
  const span=2*this.eye.distanceTo(this.target)*Math.tan(camera.fov*Math.PI/360)
  this.zoom=span*Math.min(camera.aspect/width,1/(width*.565))
 }
 confine(){
  this.eye.y=Math.max(this.eye.y,this.window.batch.position.y+.037)
 }
 focus(){return this.eye.distanceTo(this.target)}
}
