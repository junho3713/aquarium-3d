import {OrthographicCamera,Vector3,MathUtils,Mesh,PlaneGeometry,ShaderMaterial,Vector4} from 'three'
import {bloomAnimals,bloomWindows,bloomSite} from './bloom-route.js'
import {spiralAnimals,spiralWindows,spiral} from './spiral-route.js'
import {extension,heading,section} from './annex-route.js'
import {closeCases} from './macro-reef.js'
import {shoreViews,shoreAnimal} from './shore-cases.js'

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
  if(view===value||shoreAnimal(view)===key||(!view&&near===key))return [key in shoreViews?3:2,key]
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

// The open-water camera travels with a swimmer instead of treating the
// walkway as the centre of a rectangular tank. Use the course chord for
// the bearing: a tail beat or a turn of the head must not shake the lens.
export class PassageFocus{
 constructor(subject,companion=null,disc=false){
  this.subject=subject
  this.companion=companion
  this.disc=disc
  this.center=new Vector3()
  this.length=subject.length
 }
 // A group view should show the whole circuit, not spin with one
 // member as the others cross the bait ball from opposite directions.
 static group(subject,point,bearing,span){
  const focus=new PassageFocus(subject)
  focus.center.copy(point)
  focus.bearing=bearing
  focus.length=span
  focus.group=true
  return focus
 }
 get range(){return 18+this.length*.52}
 // Match the horizontal distance in the water shader. On a low pass
 // the seabed can be inside the tilted frustum but behind the horizon.
 reaches(box){
  const {x,z}=this.center
  const dx=Math.max(box.min.x-x,0,x-box.max.x)
  const dz=Math.max(box.min.z-z,0,z-box.max.z)
  return dx*dx+dz*dz<=(this.range+.1)**2
 }
 sample(time,clock=time){
  if(this.group)return
  const {subject,companion,center,length}=this
  const dt=.24*length
  const ahead=subject.basePath(clock+dt),behind=subject.basePath(clock-dt)
  this.bearing=Math.atan2(behind.z-ahead.z,ahead.x-behind.x)
  center.copy(subject.route(time))
  if(companion)center.lerp(companion.route(time),.24)
  // The rays' origin is at the shoulder, ahead of their long whip tail.
  if(this.disc){
   center.x-=.12*length*Math.cos(this.bearing)
   center.z+=.12*length*Math.sin(this.bearing)
  }
 }
 fit(aspect,elevation,turn,down,back){
  // Portrait screens can fit a whale lengthwise from above. Ease back
  // to broadside at low angles so the nose doesn't hide the entire body.
  const portrait=1-MathUtils.smoothstep(aspect,.64,1)
  // The calf swims ahead on the same flank. A three-quarter view
  // separates its silhouette from the mother's rostrum during a dive.
  const side=this.companion?34*(1-MathUtils.smoothstep(elevation,60,90)):0
  const upright=portrait*MathUtils.smoothstep(elevation,this.companion?40:22,79)
  const yaw=(turn-MathUtils.lerp(side,90,upright))*Math.PI/180
  this.angle=this.bearing+yaw
  const c=Math.abs(Math.cos(yaw)),s=Math.abs(Math.sin(yaw))
  if(this.companion){
   // Project the pair's oval swimming envelope. A rectangular fit
   // leaves too much empty water at intermediate angles.
   const length=this.length*1.32,beam=this.length*.72,height=this.length*.52
   const w=Math.hypot(c*length,s*beam)/aspect
   const h=Math.hypot(s*length*down,c*beam*down,height*back)
   return Math.max(w,h)*.62
  }
  const length=this.length*1.06
  const beam=this.length*(this.disc||this.group?1.03:.53)
  const height=Math.max(1.6,this.length*.29)
  // Fit a fixed envelope, not a changing pose. This avoids pulsing
  // magnification as the flippers stroke and the body bends.
  const w=(c*length+s*beam)/aspect
  const h=(s*length+c*beam)*down+height*back
  return Math.max(w,h)*.62
 }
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
  this.zoom=this.pond?3:1
  this.pond?.reset()
  this.pitchGoal=null
  this.turn=this.goal=0
  this.dx=this.dz=0
 }
 select(tanks,key){
  this.pond=null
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
 swivel(degrees){
  this.goal=clamp(degrees,-22,22)
 }
 incline(degrees){
  if(this.tilt!=null)this.pitchGoal=clamp(degrees,10,90)
 }
 advance(dt,reduced=false){
  if(this.turn===this.goal&&this.pitchGoal==null)return false
  const step=reduced?1:1-Math.exp(-12*dt)
  if(this.pitchGoal!=null){
   const delta=this.pitchGoal-this.tilt
   if(reduced||Math.abs(delta)<.025){
    this.tilt=this.pitchGoal
    this.pitchGoal=null
   }else this.tilt+=delta*step
  }
  const delta=this.goal-this.turn
  this.turn+=reduced||Math.abs(delta)<.025?delta:delta*step
  return true
 }
 pan(dx,dy){
  const view=this.pond??this
  view.dx-=dx*this.camera.right*2
  view.dz-=dy*(this.camera.top-this.camera.bottom)
 }
 magnify(scale){
  this.zoom=clamp(this.zoom*scale,1,10)
 }
 snapshot(){
  const {dx,dz}=this.pond??this
  const state={key:this.deck.key,dx,dz,zoom:this.zoom,elevation:this.tilt,turn:this.turn}
  if(this.pond)state.koiIndex=this.pond.index
  return state
 }
 restore(state){
  if(![state.dx,state.dz,state.zoom].every(Number.isFinite))return
  this.pitchGoal=null
  this.tilt=Number.isFinite(state.elevation)?clamp(state.elevation,10,90):null
  this.swivel(this.tilt!=null&&Number.isFinite(state.turn)?state.turn:0)
  this.turn=this.goal
  const view=this.pond??this
  view.dx=state.dx
  view.dz=state.dz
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
  const {x,z,top,width,depth,heading=0,front=0,bottom=0,follow}=this.deck
  const cam=this.camera,adjustable=this.tilt!=null
  // Stand on the open side of the glass, including mirrored tanks.
  const yaw=adjustable?this.turn*Math.PI/180:0
  const angle=heading+(adjustable?front+yaw:(depth>width)!==(aspect<1)?Math.PI/2:0)
  const rotated=adjustable?Math.abs(Math.sin(front))>.5:(depth>width)!==(aspect<1)
  const w=rotated?depth:width,h=rotated?width:depth
  cam.near=top>4?.34:.045
  const rad=this.elevation*Math.PI/180
  const down=Math.sin(rad),back=this.elevation===90?0:Math.cos(rad)
  const ceiling=top-cam.near
  if(follow){
   const scale=follow.fit(aspect,this.elevation,this.turn,down,back)/this.zoom
   const reach=Math.min(15,follow.length*.78)
   this.dx=clamp(this.dx,-reach,reach)
   this.dz=clamp(this.dz,-reach,reach)
   cam.right=scale*aspect
   cam.left=-cam.right
   const p=follow.center
   return this.project(p.x,p.y,p.z,follow.angle,scale,down,back,depth)
  }
  // The shallow sand beds and the meadow backdrop stop a little
  // inside the display box. Keep their exposed edges outside the frame
  // at low angles and match the original framing from 30° upward.
  const {room,key}=this.deck
  let inset=room===1||room===9?0:.055
  if(room===11||key==='lagoon-hall')inset=.15
  if(key==='reef-hall')inset=.23
  const height=(h*down+(ceiling-bottom)*back)*(1-inset*(1-MathUtils.smoothstep(this.elevation,10,30)))
  // Inscribe the image in the projected tank. Each pair of parallel
  // edges limits one strip, including the far corners at high pitch.
  const c=Math.cos(yaw),s=Math.abs(Math.sin(yaw))
  const v=(ceiling-bottom)*back*(height/(h*down+(ceiling-bottom)*back))
  // A side panel seen edge-on projects to a strip h*sin(yaw) wide.
  // Keep both side panels out, even if they carry a sky photograph.
  const sideMargin=room===1||room===6?0:s
  const span=Math.max(w*.51,w*c-h*sideMargin)
  const safeW=w*down+s*v,safeH=(h*down+c*v)*(key==='reef-hall'?1-.42*s:1)
  const fit=.495*Math.min(height,span/aspect,
   safeW/(down*c*aspect+s),safeH/(down*s*aspect+c))
  let scale=fit/this.zoom
  if(this.pond){
   const p=this.pond.center,ax=p.x-x,az=p.z-z
   const a=Math.cos(angle),b=Math.sin(angle)
   scale=Math.min(fit,3*this.pond.length*Math.max(.88,1/aspect)/this.zoom)
   // Transform the swimming depth as well as the horizontal route.
   // The same edge constraints then protect both upright and tilted views.
   this.pond.dx=clamp(this.pond.dx,-scale*aspect,scale*aspect)
   this.pond.dz=clamp(this.pond.dz,-scale,scale)
   this.dx=ax*a-az*b+this.pond.dx
   this.dz=(ax*b+az*a)*down-(p.y-(ceiling+bottom)*.5)*back+this.pond.dz
  }
  cam.right=scale*aspect
  cam.left=-cam.right
  const rx=span/2-cam.right,rz=height/2-scale
  this.dx=clamp(this.dx,-rx,rx)
  this.dz=clamp(this.dz,-rz,rz)
  if(yaw){
   const ax=Math.abs(this.dx),az=Math.abs(this.dz)
   const k=Math.min(1,
    Math.max(0,safeW*.5-c*down*cam.right-s*scale)/Math.max(1e-8,c*down*ax+s*az),
    Math.max(0,safeH*.5-s*down*cam.right-c*scale)/Math.max(1e-8,s*down*ax+c*az))
   this.dx*=k
   this.dz*=k
  }
  if(this.sky?.parent){
   const {frame,night:light}=this.sky.material.uniforms
   frame.value.set(this.dx,-this.dz,cam.right,scale).multiplyScalar(2/height)
   light.value=night
  }
  return this.project(x,(ceiling+bottom)*.5,z,angle,scale,down,back,h)
 }
 project(x,y,z,angle,scale,down,back,h){
  const {top,group}=this.deck,cam=this.camera
  // At low angles the eye would retreat far outside the animal and
  // scenery culling radius. Carry the remaining shift in the orthographic
  // window, preserving both the projected centre and the horizontal lid.
  const rise=this.dz+(top-y)*back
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
