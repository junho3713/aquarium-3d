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
 const {frame,V}=k
 const mat=k.material(pigment,motion)
 const up=V(0,1,0)
 // Place the small residents on the near side of the wreck. The final
 // column is a fixed display scale, independent of the camera or zoom.
 const poses=[
  ['lionfish',lionfish,.62,V(3.53,3.64,5.16),-3.266,1.5],
  ['crab',crab,.57,V(2.58,1.725,4.08),walkCycle.crab[2],1.98],
  ['lobster',lobster,.85,V(-2.21,.342,4.03),walkCycle.lobster[2],1.66]
 ]
 for(const [id,,,at] of poses){
  if(id==='lionfish')continue
  // Splintered walkways supported by two angled knees and cross beams.
  const w=id==='crab'?2.12:2.23
  const start=2.26,count=Math.ceil((at.z+.64-start)/.3)
  const plank=(at.z+.64-start)/count
  for(let i=0;i<count;i++){
   const offset=.091*sin(i*7.41)
   const z=start+(i+.5)*plank
   k.box(at.x+offset,at.y-.056,z,w+offset,.112,plank-.015,[.358,.243,.152],5)
   for(const side of [-1,1]){
    const x=at.x+side*w*.36
    k.rod(V(x,at.y-.011,z),V(x,at.y+.009,z),.023,[.166,.143,.107],11,.019,7)
   }
  }
  for(const sign of [-1,1]){
   const x=at.x+sign*w*.36
   k.box(x,at.y-.179,(start+at.z+.6)*.5,.14,.14,at.z+.66-start,[.173,.153,.116],5)
   k.rod(V(x,at.y-1.51,start-.04),V(x,at.y-.2,at.z+.29),.092,[.173,.153,.116],5,.075,6)
   const side=at.x+sign*(w*.5-.071)
   k.line([V(side,2.017,2.33),V(side+.027*sign,at.y+.4*(2.017-at.y),3.04),V(side,at.y-.04,at.z-.22)],.017,[.396,.292,.15],11,8)
   // Encrust the outer corners; leave the walking surfaces clear.
   for(let i=0;i<12;i++){
    const r=.025+.038*(.5+.5*sin(i*5.22))
    const p=V(side+sign*.06*sin(i*3.7),at.y-.018+.032*cos(4*i),at.z+.6-i*.055)
    k.blob(...p,r*1.43,r,r*1.15,i%3?[.18,.31,.215]:[.59,.46,.324],11,0)
   }
  }
 }
 const deck=k.material(deckLight,'',{},{
  toDeck:{value:frame.clone().invert()},
  crabBase:{value:poses[1][3]},lobsterBase:{value:poses[2][3]},
  crabGait:{value:walkCycle.crab},lobsterGait:{value:walkCycle.lobster},
  shellScale:{value:[poses[1][5],poses[2][5]]}
 },'uniform mat4 toDeck;uniform vec3 crabBase,lobsterBase;uniform vec4 crabGait,lobsterGait;uniform vec2 shellScale;')
 k.flush(frame,true,deck)
 const tilt=new Quaternion().setFromRotationMatrix(frame),p=new Vector3()
 for(const [id,build,length,at,heading,scale] of poses){
  build(k)
  const gait=walkCycle[id]
  const stride=gait&&[gait[0]/scale,...gait.slice(1)]
  const shader=gait?k.material(shellColor,shellMotion,{},{gait:{value:stride}},'uniform vec4 gait;','uniform vec4 gait;'):mat
  const o=k.flush(null,false,shader)
  o.scale.setScalar(scale)
  const base=o.position.clone(),turn=o.quaternion.clone()
  const world=at.clone().applyMatrix4(frame).applyQuaternion(turn).add(base)
  const {width,height,centre}=portraits[id]
  const portrait={width:width*scale,height:height*scale,centre}
  const info={model:id,length,o,exhibit:true,world,portrait}
  residents.set(id,info)
  anim.push(time=>{
   if(!o.visible)return
   p.copy(at)
   let yaw=heading
   if(id==='lionfish'){
    p.x+=.35*sin(.395*time)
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
