import {OrthographicCamera,Vector3,MathUtils} from 'three'
import {bloomAnimals,bloomWindows,bloomSite} from './bloom-route.js'
import {spiralAnimals,spiralWindows,spiral} from './spiral-route.js'
import {extension,heading,section} from './annex-route.js'
import {closeCases} from './macro-reef.js'
import {shoreViews} from './shore-cases.js'

const cases={...closeCases,...shoreViews}
const {clamp}=MathUtils
// Pick the actual display, including small cases on the passage walls.
// The visitor's section number alone isn't enough at a shared window.
export function tankAt(wing,yaw,near){
 const {x,d,view}=wing
 const room=section(wing),front=Math.cos(yaw-heading)
 if(room>=9){
  if(room===9){
   const i=bloomAnimals.indexOf(view)
   return [9,bloomWindows[i>=0?i:bloomSite(x,d-extension)]]
  }
  if(room===10){
   const i=spiralAnimals.indexOf(view)
   return [10,spiralWindows[i>=0?i:Number(x>spiral.centre)]]
  }
  return [room]
 }
 for(const [key,value] of Object.entries(cases)){
  if(view===value||view===key||(!view&&near===key))return [key in shoreViews?3:2,key]
 }
 if(Math.abs(x)<11.72){
  if(view==='moon-jelly'||view==='jelly-hall')return [2,'jelly-hall']
  if(view==='reef-hall')return [2,view]
  if(view==='eagle-ray'||view==='lagoon-hall'||d>extension+16.5&&front>0)return [2,'lagoon-hall']
  if(Math.abs(Math.sin(yaw-heading))>.67&&Math.abs(x)>3)return [2,x<0?'jelly-hall':'reef-hall']
  return [2,'gallery']
 }
 if(room===3)return [3,view==='trench'||view==='spider-crab'||view==='crab-feed'||front<0?'trench':'kelp']
 return [room]
}

export class Overlook{
 constructor(){
  this.camera=new OrthographicCamera(-1,1,1,-1,.045,96)
  this.deck=null
  this.up=new Vector3()
  this.reset()
 }
 reset(){
  this.zoom=1
  this.dx=this.dz=0
 }
 select(tanks,key){
  this.tanks=tanks
  this.deck=tanks.find(d=>d.key===key)||tanks[0]
  this.reset()
 }
 next(){
  const i=(this.tanks.indexOf(this.deck)+1)%this.tanks.length
  this.select(this.tanks,this.tanks[i].key)
 }
 pan(dx,dy){
  this.dx-=dx*this.camera.right*2
  this.dz-=dy*this.camera.top*2
 }
 magnify(scale){
  this.zoom=clamp(this.zoom*scale,1,10)
 }
 snapshot(){
  return {key:this.deck.key,dx:this.dx,dz:this.dz,zoom:this.zoom}
 }
 restore(state){
  if(![state.dx,state.dz,state.zoom].every(Number.isFinite))return
  this.dx=state.dx
  this.dz=state.dz
  this.zoom=clamp(state.zoom,1,10)
 }
 frame(aspect){
  const {x,z,top,width,depth,group,heading=0}=this.deck
  const cam=this.camera
  const rotated=(depth>width)!==(aspect<1)
  const w=rotated?depth:width,h=rotated?width:depth
  const scale=Math.min(.495*h,.495*w/aspect)/this.zoom
  // Cut below the thickness of enclosed tank lids. The little
  // display cases have much less clearance above their animals.
  cam.near=top>4?.34:.045
  cam.right=scale*aspect
  cam.left=-cam.right
  cam.top=scale
  cam.bottom=-scale
  cam.updateProjectionMatrix()
  const rx=w/2-cam.right,rz=h/2-cam.top
  this.dx=clamp(this.dx,-rx,rx)
  this.dz=clamp(this.dz,-rz,rz)
  const angle=heading+(rotated?Math.PI/2:0)
  const a=Math.cos(angle),b=Math.sin(angle)
  group.updateWorldMatrix(true,false)
  cam.position.set(x+a*this.dx+b*this.dz,top,z-b*this.dx+a*this.dz).applyMatrix4(group.matrixWorld)
  cam.up.set(-b,0,-a).transformDirection(group.matrixWorld)
  cam.lookAt(this.up.copy(cam.position).setY(cam.position.y-1))
  cam.updateMatrixWorld()
  return cam
 }
}
