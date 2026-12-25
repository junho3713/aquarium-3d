import {Vector3,Vector4,Quaternion,Matrix4,Euler} from 'three'
import {smallBody} from './swim-space.js'

const {sin,cos,exp,PI,max,min,tan}=Math
const v=()=>new Vector3()
const ease=(lo,hi,x)=>{
 const t=max(0,min(1,(x-lo)/(hi-lo)))
 return t*t*(3-2*t)
}
export const hitchPeriod=22
// Axial position of the disc, lateral position, specimen length in metres.
// Pectorals begin outside |z|=.051. Keep the return paths between them.
const anchors=[[.314,.018,.669],[.202,-.029,.585],[.074,.012,.527]]

// Sample the actual belly triangles in bind space, once per attachment.
// A guessed ellipsoid leaves a conspicuous air gap under the sucker.
function seat(geometry,x,z){
 const {position,tint}=geometry.attributes
 const indices=geometry.index.array
 const p=position.array
 let bottom=Infinity
 for(let i=0;i<indices.length;i+=3){
  if(tint.getX(indices[i])!==0)continue
  const a=3*indices[i],b=3*indices[i+1],c=3*indices[i+2]
  const dx=x-p[a],dz=z-p[a+2]
  const bx=p[b]-p[a],bz=p[b+2]-p[a+2],cx=p[c]-p[a],cz=p[c+2]-p[a+2]
  const det=bx*cz-bz*cx
  if(Math.abs(det)<1e-11)continue
  const u=(dx*cz-dz*cx)/det,w=(dz*bx-dx*bz)/det
  if(u>=0&&w>=0&&u+w<=1)bottom=min(bottom,(1-u-w)*p[a+1]+u*p[b+1]+w*p[c+1])
 }
 if(!Number.isFinite(bottom))throw Error('Missing attachment surface')
 return new Vector3(x,bottom,z)
}

// Match the lateral wave and cross-section bend of the whale shark.
// The host has already been steered away from rocks and other animals.
export function surfacePoint(host,time,bind,out){
 const course=host.userData.course
 out.copy(bind)
 const u=max(0,.33-out.x)
 const wave=.151*course.motion.y*u*u*sin(1.42*time-.16*sin(.57*time)+course.motion.x-6*u)
 out.z+=wave
 out.x+=.23*u*wave*wave
 return course.deform(out).multiply(host.scale).applyQuaternion(host.quaternion).add(host.position)
}

function mount(host,o,i){
 const [x,z,length]=anchors[i]
 const base=seat(host.geometry,x,z)
 const next=seat(host.geometry,x+.003,z),across=seat(host.geometry,x,z+.003)
 const size=length/host.scale.x
 const shadow=host.material.uniforms.companions.value[i]
 const contact=smallBody(length,.151)
 const hitch=new Vector4()
 const p=v(),forward=v(),inward=v(),flank=v(),offset=v()
 const basis=new Matrix4(),turn=new Quaternion(),angles=new Euler()
 o.scale.setScalar(length)

 const info={model:'remora',o,length,hitch}
 function update(time,age,space){
  o.visible=host.visible
  if(!o.visible)return
  surfacePoint(host,time,base,p)
  surfacePoint(host,time,next,forward).sub(p).normalize()
  surfacePoint(host,time,across,flank).sub(p)
  inward.crossVectors(flank,forward).normalize()
  flank.crossVectors(forward,inward)
  o.quaternion.setFromRotationMatrix(basis.makeBasis(forward,inward,flank))
  // A slow peel-off, a roll revealing the disc, then a level approach.
  // The two rear passengers stay attached during the excursion.
  const free=i?0:ease(1.8,5,age)*(1-ease(9.16,13.15,age))
  const roll=free*(1.27+.176*sin(.93*age))
  const drift=free*(.169+.252*sin(1.13*age-.74))
  const reach=free*(.537+.073*cos(1.29*age))
  const drop=free*(.446+.103*sin(.86*age+.26))
  const tilt=.016+free*(.131*sin(1.46*age)-.059)
  // The swim rotates around the disc, so its edge cannot snap forward.
  offset.set(drift,-.0016-drop,reach).applyQuaternion(o.quaternion)
  o.quaternion.multiply(turn.setFromEuler(angles.set(roll,free*(.183*cos(1.32*age)-.08),tilt,'YZX')))
  o.position.copy(p).add(offset)
  o.position.add(offset.set(-.308*length,-.06*length,0).applyQuaternion(o.quaternion))
  const phase=time*(3.64+.493*i)+.286*sin(1.36*time+i)+i*2.17
  // Add two strokes while free, landing at exactly the old phase.
  hitch.set(i?phase:phase+4*PI*ease(1.65,13.5,age),.146+.81*free,i,1-free)
  shadow.set(x-.245*size,z,size,exp(-5.61*free))
  if(space)space.anchor(contact,o)
 }
 return {info,update,base}
}

export function makeHitches(host,model,mesh){
 const riders=anchors.map((_,i)=>mount(host,mesh(...model),i))
 const clock={offset:0}
 function update(time,space){
  const raw=time+clock.offset
  const age=raw-hitchPeriod*Math.floor(raw/hitchPeriod)
  for(const rider of riders)rider.update(time,age,space)
 }
 return {riders,clock,update}
}

// Mounted underwater observation camera. It moves with the shoulder and
// tracks the fish without inheriting the host's banking angle.
export class HitchLens{
 constructor(fixed=false){
  this.fixed=fixed
  this.freeLens=false
  this.eye=v()
  this.target=v()
 }
 update(host,rider,camera){
  const {eye,target}=this
  const narrow=1-ease(.64,1.42,camera.aspect)
  if(this.fixed){
   // Frame the entire excursion without panning or changing focal length.
   eye.set(.354,-.217,.237)
   target.set(.303,-.094,.051)
  }else{
   eye.set(.373+.009*narrow,-.147-.014*narrow,.162+.026*narrow)
   target.set(.302,-.059,.021)
  }
  eye.multiply(host.scale).applyQuaternion(host.quaternion).add(host.position)
  target.multiply(host.scale).applyQuaternion(host.quaternion).add(host.position)
  if(!this.fixed)target.lerp(rider.o.position,.787+.186*narrow)
  const loose=1-rider.hitch.w
  const range=target.distanceTo(eye)
  const viewport=2*range*tan(camera.fov*PI/360)
  const height=this.fixed?1.313:.691+.09*(1-loose)
  const width=this.fixed?1.811:1.046+.122*(1-loose)
  this.zoom=min(12,max(.48,viewport*min(1/height,camera.aspect/width)))
  return this
 }
}
