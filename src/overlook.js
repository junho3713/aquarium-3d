import {OrthographicCamera,Vector3,MathUtils,Mesh,PlaneGeometry,ShaderMaterial,Vector4} from 'three'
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

// Some open displays rely on the wall behind the visitor's gallery.
// Fill only uncovered pixels when that wall is outside the tank group.
// This layer is invisible to the walking camera and the picking pass.
function waterBackdrop(){
 const sky=new Mesh(new PlaneGeometry(2,2),new ShaderMaterial({
  depthWrite:false,
  uniforms:{frame:{value:new Vector4()},strength:{value:1},night:{value:0}},
  vertexShader:`
   varying vec2 coord;
   uniform vec4 frame;
   void main(){
    coord=frame.xy+position.xy*frame.zw;
    gl_Position=vec4(position.xy,1.,1.);
   }`,
  fragmentShader:`
   varying vec2 coord;
   uniform float strength,night;
   void main(){
    float y=smoothstep(-1.1,1.2,coord.y);
    float x=coord.x-.36*coord.y;
    float glow=exp(-1.8*(x+.54)*(x+.54));
    float rays=.5+.23*sin(x*16.)+.16*cos(x*47.)+.11*sin(x*72.);
    float light=(.33+.42*glow+.25*rays)*y;
    vec3 tint=vec3(.004,.041,.086)+vec3(.009,.42,.49)*light;
    gl_FragColor=vec4(tint*strength*(1.-.55*night),1.);
   }`
 }))
 sky.layers.set(1)
 sky.frustumCulled=false
 sky.renderOrder=1000
 return sky
}

export class Overlook{
 constructor(){
  this.camera=new OrthographicCamera(-1,1,1,-1,.045,96)
  this.camera.layers.enable(1)
  this.deck=null
  this.target=new Vector3()
  this.tilt=null
  this.reset()
 }
 // null selects the original auto-oriented top view. The slider may
 // reach 90° too, keeping the same front edge all the way up and back.
 get elevation(){return this.tilt??90}
 reset(){
  this.zoom=1
  this.dx=this.dz=0
 }
 select(tanks,key){
  this.tanks=tanks
  this.deck=tanks.find(d=>d.key===key)||tanks[0]
  const {room,group,key:id}=this.deck
  this.sky?.removeFromParent()
  if(room===2||room===9||room===10){
   this.sky??=waterBackdrop()
   this.sky.material.uniforms.strength.value=room===9||id==='jelly-hall'?.29:room===10?.55:1
   group.add(this.sky)
  }
  this.reset()
 }
 next(){
  const i=(this.tanks.indexOf(this.deck)+1)%this.tanks.length
  this.select(this.tanks,this.tanks[i].key)
 }
 pan(dx,dy){
  this.dx-=dx*this.camera.right*2
  this.dz-=dy*(this.camera.top-this.camera.bottom)
 }
 magnify(scale){
  this.zoom=clamp(this.zoom*scale,1,10)
 }
 snapshot(){
  return {key:this.deck.key,dx:this.dx,dz:this.dz,zoom:this.zoom,elevation:this.tilt}
 }
 restore(state){
  if(![state.dx,state.dz,state.zoom].every(Number.isFinite))return
  this.tilt=Number.isFinite(state.elevation)?clamp(state.elevation,10,90):null
  this.dx=state.dx
  this.dz=state.dz
  this.zoom=clamp(state.zoom,1,10)
 }
 // A regular tilted near plane would cut through the foreground and
 // expose the lid at the back. Measure depth along world Y instead.
 // The same correction must be applied after a pick's setViewOffset.
 clipLid(cam){
  if(this.elevation===90)return
  const rad=this.elevation*Math.PI/180
  const m=cam.projectionMatrix.elements
  const scale=-2/(cam.far-cam.near)
  m[6]=scale*Math.cos(rad)
  m[10]=scale*Math.sin(rad)
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()
 }
 frame(aspect,night=0){
  const {x,z,top,width,depth,group,heading=0,front=0,bottom=0}=this.deck
  const cam=this.camera,adjustable=this.tilt!=null
  // Stand on the open side of the glass, including mirrored tanks.
  const angle=heading+(adjustable?front:(depth>width)!==(aspect<1)?Math.PI/2:0)
  const rotated=adjustable?Math.abs(Math.sin(front))>.5:(depth>width)!==(aspect<1)
  const w=rotated?depth:width,h=rotated?width:depth
  cam.near=top>4?.34:.045
  const rad=this.elevation*Math.PI/180
  const down=Math.sin(rad),back=this.elevation===90?0:Math.cos(rad)
  const ceiling=top-cam.near
  // The shallow sand beds and the meadow backdrop stop a little
  // inside the display box. Keep their exposed edges outside the frame
  // at low angles and match the original framing from 30° upward.
  const {room,key}=this.deck
  let inset=room===1||room===9?0:.055
  if(room===11||key==='lagoon-hall')inset=.15
  if(key==='reef-hall')inset=.23
  const height=(h*down+(ceiling-bottom)*back)*(1-inset*(1-MathUtils.smoothstep(this.elevation,10,30)))
  const scale=Math.min(.495*height,.495*w/aspect)/this.zoom
  cam.right=scale*aspect
  cam.left=-cam.right
  const rx=w/2-cam.right,rz=height/2-scale
  this.dx=clamp(this.dx,-rx,rx)
  this.dz=clamp(this.dz,-rz,rz)
  if(this.sky?.parent){
   const {frame,night:light}=this.sky.material.uniforms
   frame.value.set(this.dx,-this.dz,cam.right,scale).multiplyScalar(2/height)
   light.value=night
  }
  // At low angles the eye would retreat far outside the animal and
  // scenery culling radius. Carry the remaining shift in the orthographic
  // window, preserving both the projected centre and the horizontal lid.
  const rise=this.dz+(top-(ceiling+bottom)*.5)*back
  const shift=clamp(rise/down,-h*.25,h*.25)
  const offset=shift*down-rise
  cam.top=offset+scale
  cam.bottom=offset-scale
  cam.updateProjectionMatrix()
  this.clipLid(cam)
  const a=Math.cos(angle),b=Math.sin(angle)
  group.updateWorldMatrix(true,false)
  cam.position.set(x+a*this.dx+b*shift,top,z-b*this.dx+a*shift).applyMatrix4(group.matrixWorld)
  cam.up.set(-b*down,back,-a*down).transformDirection(group.matrixWorld)
  this.target.set(-b*back,-down,-a*back).transformDirection(group.matrixWorld).add(cam.position)
  cam.lookAt(this.target)
  cam.updateMatrixWorld()
  return cam
 }
}
