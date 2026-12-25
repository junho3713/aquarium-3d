import {Quaternion,Vector3} from 'three'
import {lionfish,pigment,motion} from './lionfish.js'
import {crab,lobster,shellColor,shellMotion,walkCycle,deckLight} from './crustaceans.js'

const {sin,cos}=Math

// Desired field at the animal in metres, and the anatomical centre in
// local coordinates. Include the reach of the antennae and the dorsal rays.
const portraits={
 crab:{width:.787,height:.405,centre:new Vector3(.013,.076,0)},
 lobster:{width:1.34,height:.596,centre:new Vector3(.309,.111,0)},
 lionfish:{width:.883,height:.696,centre:new Vector3(-.047,.061,0)}
}

export function portraitZoom({width,height},distance,aspect,fov){
 const span=2*distance*Math.tan(fov*Math.PI/360)
 return Math.min(span/height,span*aspect/width)
}

// Orient each walking surface in the same heeled frame as the hull.
export function wreckLife(k,anim,residents){
 const {frame,hull,V}=k
 const mat=k.material(pigment,motion)
 const up=V(0,1,0)
 const poses=[
  ['lionfish',lionfish,.62,V(4.69,2.747,2.98),-3.266],
  ['crab',crab,.57,V(.83,1.481,2.658),walkCycle.crab[2]],
  ['lobster',lobster,.85,hull(-3.02,.325,1,.466),walkCycle.lobster[2]]
 ]
 for(const [id,,,at] of poses){
  if(id==='lionfish')continue
  const w=id==='crab'?1.51:1.85
  for(let i=0;i<4;i++){
   const offset=.043*sin(i*7.41)
   k.box(at.x+offset,at.y-.056,at.z-.603+i*.288,w+offset,.112,.283,[.358,.243,.152],5)
   for(const side of [-1,1]){
    const x=at.x+side*w*.36,z=at.z-.603+i*.288
    k.rod(V(x,at.y-.011,z),V(x,at.y+.009,z),.023,[.166,.143,.107],11,.019,7)
   }
  }
  for(const sign of [-1,1])k.rod(V(at.x+sign*w*.36,at.y-.476,at.z-.56),V(at.x+sign*w*.36,at.y-.089,at.z+.18),.048,[.173,.153,.116],5)
 }
 const deck=k.material(deckLight,'',{},{
  toDeck:{value:frame.clone().invert()},
  crabBase:{value:poses[1][3]},lobsterBase:{value:poses[2][3]},
  crabGait:{value:walkCycle.crab},lobsterGait:{value:walkCycle.lobster}
 },'uniform mat4 toDeck;uniform vec3 crabBase,lobsterBase;uniform vec4 crabGait,lobsterGait;')
 k.flush(frame,true,deck)
 const tilt=new Quaternion().setFromRotationMatrix(frame),p=new Vector3()
 for(const [id,build,length,at,heading] of poses){
  build(k)
  const gait=walkCycle[id]
  const shader=gait?k.material(shellColor,shellMotion,{},{gait:{value:gait}},'uniform vec4 gait;','uniform vec4 gait;'):mat
  const o=k.flush(null,false,shader)
  const base=o.position.clone(),turn=o.quaternion.clone()
  const world=at.clone().applyMatrix4(frame).applyQuaternion(turn).add(base)
  const info={model:id,length,o,exhibit:true,world,portrait:portraits[id]}
  residents.set(id,info)
  anim.push(time=>{
   if(!o.visible)return
   p.copy(at)
   let yaw=heading
   if(id==='lionfish'){
    p.x+=.487*sin(.395*time)
    p.y+=.188*sin(.84*time)
    p.z+=.261*cos(.395*time)
    yaw+=.169*cos(.395*time)
   }else p.x+=gait[0]*sin(gait[1]*time)
   o.position.copy(p.applyMatrix4(frame).applyQuaternion(turn)).add(base)
   o.quaternion.setFromAxisAngle(up,yaw)
   if(id!=='lionfish')o.quaternion.premultiply(tilt)
   o.quaternion.premultiply(turn)
  })
 }
}
