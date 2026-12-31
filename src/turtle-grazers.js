import {Object3D,Vector3} from 'three'
import {contours} from './reef-contours.js'

const {sin,cos,PI,floor,round,exp}=Math
const {bounds:[left,right,line],nose:[x,y]}=contours['yellow-tang']
const mouth=new Vector3(((left+right)/2-x)/(right-left),(line-y)/(right-left),0)
const hump=x=>exp(-x*x)
const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x)

// The shell is the rigid part of the swimming rig. Use actual vertices
// on its dorsal plates (including the keel and grooves), in two lanes
// clear of the shoulder hinge. Each pair is a longitudinal and a circular
// fraction of the original loft. Both levels of detail share the vertices.
const sites=[
 [[.45,.067],[.51,.049],[.43,.079],[.38,.056]],
 [[.563,-.054],[.48,-.071],[.52,-.052],[.602,-.066]]
]
function grazer(surface,index){
 const [n,m]=surface.userData.shellGrid
 const patches=sites[index].map(([u,v])=>new Vector3().fromBufferAttribute(
  surface.attributes.position,round(n*u)+(n+1)*round(m*(v<0?1+v:v))))
 const side=index?-1:1,phase=index?2.7:.35
 const fish={len:index?.16:.187,beat:index?8.13:7.46,phase,gold:.98,body:{stroke:new Vector3()}}
 const motion=fish.body.stroke,pose=new Object3D(),pivot=new Vector3()
 pose.scale.set(fish.len,fish.len*(.64+.36*fish.gold),fish.len*.89)
 const lip=mouth.clone().multiply(pose.scale)
 function update(host,age,shade){
  // Glide in, pick two or three times, lift clear before crossing to
  // the next scute. A common 32-second clock allows exact photo recall.
  const time=(age+(index?6.21:1.39))%32
  const i=floor(time/8),a=time-8*i,arc=time*PI/16
  const approach=smooth(a/2.62)*(1-smooth((a-4.58)/2.54))
  const dip=hump((a-2.74)/.245)+hump((a-3.57)/.26)+(i%2===index?hump((a-4.42)/.285):0)
  const move=smooth((a-4.81)/3.17)
  const release=1-approach
  const sweep=sin(4*arc+phase)
  const turn=side*(.28+.19*cos(2*arc+phase)+release*(.26+.21*sweep))
  const bank=side*(.065*cos(8*arc+phase)+release*.16*sweep)
  pose.rotation.set(bank,turn,-.065-.44*approach-.283*dip+.08*release*cos(4*arc),'YZX')
  // Position the mouth, not the fish's centre. Withdrawing between
  // bites gives the deep anal fin room to pivot above the curved back.
  pivot.copy(patches[i]).lerp(patches[(i+1)%4],move)
  pivot.x-=release*(.087+.062*sin(4*arc))
  pivot.z+=side*release*(.07+.033*cos(3*arc+phase))
  pivot.multiply(host.scale)
  pivot.y+=.0025+.043*(1-dip)+release*(.157+.056*cos(5*arc+phase))
  pose.position.copy(lip).applyQuaternion(pose.quaternion).negate().add(pivot)
  const k=index*3
  shade[k]=pose.position.x/host.scale.x
  shade[k+1]=pose.position.z/host.scale.z
  shade[k+2]=.02+approach*(.47+.51*dip)
  pose.position.applyQuaternion(host.quaternion).add(host.position)
  pose.quaternion.premultiply(host.quaternion)
  motion.set(.39*sweep,.44+.46*release+.23*dip,-.15*side*sweep)
  pose.updateMatrix()
  return pose.matrix
 }
 return {fish,update}
}

// Reuse the existing school mesh, fin shader and picking range. The
// ordinary reef simulation and its individual steering state stay intact.
export function turtleGrazers(geometry){
 const pair=sites.map((_,index)=>grazer(geometry,index))
 return (cloud,group,host,age,shade)=>{
  const clock=((age%32)+32)%32
  for(const {fish,update} of pair)cloud.put(group,fish,update(host,clock,shade))
 }
}
