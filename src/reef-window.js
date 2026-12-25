import {Vector3} from 'three'
import {R,first,step} from './course.js'
import {kit} from './landscapes.js'
import {limestoneWall,seats} from './living-shelf.js'
import {seaFan} from './reef-fan.js'
import {treeWorms,wormCycle} from './tree-worms.js'
import {seaStar,seaUrchin} from './echinoderms.js'
import {wrasse} from './cleaner-wrasse.js'

const {PI,sin,cos,min,max,hypot,atan2,tan}=Math
export const gardenStation=first+1.5*step
const yaw=-PI/2-gardenStation/R,up=new Vector3(0,1,0)

export const shelfNotes=[
 ['sea-fan',['부채산호','가느다란 가지 사이로 바닷물이 흘러요. 가까이 보면 가지마다 작은 폴립이 여덟 갈래 촉수를 펴고 있어요.','높이']],
 ['blue-star',['푸른불가사리','팔 아래쪽의 작은 관족으로 바위에 붙어 다녀요. 팔 끝에 모인 관족과 등 쪽의 잔돌기까지 살펴보세요.','팔 포함 너비']],
 ['tree-worms',['크리스마스트리갯지렁이','한 쌍의 나선형 깃털처럼 보이는 부분이 한 마리의 아가미예요. 물고기가 가까워지면 관 속으로 몸을 쏙 숨겼다가 천천히 다시 나와요.','아가미 한 쌍 너비']],
 ['wrasse',['청줄청소놀래기','눈을 가로지르는 검은 띠가 꼬리 쪽으로 갈수록 넓어져요. 다른 물고기의 피부와 아가미에서 기생충을 떼어 먹어요.']],
 ['sea-urchin',['긴가시성게','가시 사이의 푸른 선과 흰 점 다섯 개를 찾아보세요. 가운데 주황색 고리는 항문을 둘러싸고 있고 입은 몸 아래에 있어요.','가시 포함 지름']]
]
const sequence=['living-reef','sea-fan','blue-star','tree-worms','worm-crown','wrasse','sea-urchin','gold-fan']
export function shelfNext(id){
 return sequence[(sequence.indexOf(id)+1)%sequence.length]
}

// Velocity is the tangent of the closed path, including the small sideways
// component on each turn. Pass the central crowns at the start of retreat.
export function cleanerPose(o,t,origin){
 const a=(t-7.5)*2*PI/wormCycle,u=sin(a),v=cos(a)
 const dx=.69*v,dy=.162*u+.154*u*v+.08*cos(4*a),dz=.104*cos(2*a)
 o.position.set(.69*u,.205+.162*(1-v)+.077*u*u+.02*sin(4*a),.626+.052*sin(2*a))
  .applyAxisAngle(up,yaw).add(origin)
 o.rotation.set(.12*u,yaw+atan2(-dz,dx),atan2(dy,hypot(dx,dz)),'YZX')
 return o.position
}

export function reefWindow(api){
 const {material,seabed,loc}=api,k=kit(api,null,83745)
 const origin=loc(gardenStation,3.86,2),models={material,k}
 const world=(x,y,z)=>new Vector3(x,y,z).applyAxisAngle(up,yaw).add(origin)
 const targets=new Map(),residents=[]
 function place(o,x,y,z,tilt=0,twist=0,scale=1){
  o.position.copy(world(x,y,z))
  o.rotation.set(tilt,yaw+twist,0,'YXZ')
  o.scale.setScalar(scale)
  o.updateMatrix()
  // The seabed rasterizer assumes Y-up. Use the enclosing column for
  // the inclined animals and rasterize the ledge and fans as usual.
  if(!tilt)seabed.add(o,o.userData.farCount)
  else seabed.column(o.position.x,o.position.z,1.5,o.position.y+.027,.179)
  return o
 }
 const {rock,mat}=limestoneWall(k,material)
 place(rock,0,0,0);place(mat,0,0,0)
 function register(o,id,length,model=id){
  const info={o,id,model,length,shelf:true,exhibit:true}
  residents.push(info)
  return info
 }
 function lens(id,x,aim,height,width,info){
  targets.set(id,{id,station:gardenStation-R*x/(R-3.86),offset:id==='living-reef'?.72:1.72,aim,height,width,info})
 }
 lens('living-reef',0,world(0,.382,0),2.04,4.16)
 for(const [id,x,y,z,scale,twist] of [['sea-fan',-.89,.204,-.22,1,.19],['gold-fan',.84,.147,-.24,.781,-.45]]){
  const o=place(seaFan(models,Number(id==='gold-fan')),x,y,z,0,twist,scale)
  const info=register(o,id,1.08*scale,'sea-fan')
  lens(id,x,world(x,y+.533*scale,z),1.36*scale,1.54*scale,info)
 }
 for(const [id,build,span,h,w,dy,dz] of [
  ['blue-star',seaStar,.252,.329,.358,.012,0],
  ['sea-urchin',seaUrchin,.32,.365,.416,.052,0],
  ['tree-worms',treeWorms,.046,.199,.347,.092,.031]
 ]){
  const [x,y,z,tilt]=seats[id]
  const o=place(build(models),x,y,z,tilt)
  const info=register(o,id,span)
  const at=(y,z)=>new Vector3(0,y,z).applyMatrix4(o.matrix)
  lens(id,x,at(dy,dz),h,w,info)
  if(id==='tree-worms')lens('worm-crown',x,at(.101,.062),.082,.124,info)
 }
 const fish=wrasse(models)
 fish.scale.setScalar(.112)
 const cleaner=register(fish,'wrasse',.112)
 lens('wrasse',0,cleanerPose(fish,0,origin),.127,.219,cleaner)
 for(let i=-4;i<=4;i++){
  const p=world(i*.175,.52,.626)
  seabed.column(p.x,p.z,1.92,p.y,.132)
 }
 function frame(id,t,viewer,camera,reduced){
  const {station,offset,aim,height,width}=targets.get(id)
  const follow=id==='wrasse',still=follow&&reduced
  const target=still?world(0,.384,.626):follow?cleanerPose(fish,t,origin):aim
  const span=2*tan(camera.fov*PI/360)*viewer(station,offset).distanceTo(target)
  const zoom=max(.4,min(36,span/(still?.76:height),span*camera.aspect/(still?1.73:width)))
  return {station,offset,target,zoom}
 }
 function prepare(camera,t){
  const range=camera.position.distanceTo(origin)/camera.zoom
  rock.visible=range<32
  mat.visible=range<10
  cleanerPose(fish,t,origin)
  for(const {o,model} of residents){
   const fan=model==='sea-fan',cut=fan?3.67:1.57
   const d=o.position.distanceTo(camera.position)/camera.zoom
   o.visible=d<(fan?32:13)
   const far=o.userData.farCount
   if(!o.visible||!far)continue
   const detail=d<cut*(o.geometry.drawRange.count===far?.92:1.08)
   const start=detail&&model==='tree-worms'?far:0
   o.geometry.setDrawRange(start,detail?Infinity:far)
  }
 }
 return {targets,residents,frame,prepare,origin,fish,rock,mat}
}
