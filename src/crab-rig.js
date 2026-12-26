import * as T from 'three'
import {section} from './anatomy.js'

const {sin,cos,max}=Math
export const foragePeriod=16.43
export const bed=.245
export const colony=[
 // centre x, depth, scale, yaw, walking amplitude
 [16.18,11.42,1.02,-.39,.194],
 [18.74,9.34,.759,1.27,.089],
 [13.47,10.21,.684,.41,.109]
]

// Reach, close on the sand and fold the arm back to the maxillipeds.
// The target is the tip of the fixed finger, followed by the pitch of
// the palm, its forward tilt and the opening angle of the hinged finger.
const cycle=[
 [.152,.936,-.921,1.078,.173,.468],
 [.287,1.008,-1.019,.928,.125,.327],
 [.492,.891,-1.138,1.103,.174,.394],
 [.562,.611,-1.207,1.661,.139,.49],
 [.697,.342,-1.224,2.324,.18,.417],
 [.808,.084,-1.174,2.893,.11,.396],
 [.832,.012,-1.116,3.012,.087,.018],
 [.751,.213,-1.067,2.52,.151,.012],
 [.472,.432,-.997,1.984,.115,.016],
 [.259,.608,-.751,1.496,.197,.023],
 [.112,.728,-.417,1.452,.239,.032],
 [.214,.923,-.762,.958,.238,.346]
]
const poses=[cycle.at(-1),...cycle,cycle[0],cycle[1]]
export const upper=.737,lower=.587,grip=.57,hingeX=.023,hingeY=.274
export const shoulder=side=>new T.Vector3(side*.271,.712,-.338)
export function feeding(){
 const roots=[shoulder(-1),shoulder(1)]
 const matrix=Array.from({length:8},()=>new T.Matrix4())
 const rotation=new T.Matrix4(),recenter=new T.Matrix4()
 const axis=new T.Vector3(),across=new T.Vector3(),back=new T.Vector3()
 const elbow=new T.Vector3(),wrist=new T.Vector3(),bend=new T.Vector3()
 function align(m,a,b){
  axis.subVectors(b,a).normalize()
  across.set(axis.y,-axis.x,0).normalize()
  back.crossVectors(across,axis)
  m.makeBasis(across,axis,back).setPosition(a)
 }
 function pose(t,i){
  for(const side of [-1,1]){
   const j=side<0?0:4,root=roots[j/4]
   const clock=t/(foragePeriod+.871*i)+.319*i+(side<0?.377:0)
   const u=clock-Math.floor(clock)
   const [x,y,z,pitch,tilt,angle]=section(poses,(1+cycle.length*u)/(poses.length-1))
   axis.set(-side*sin(pitch)*cos(tilt),cos(pitch)*cos(tilt),-sin(tilt))
   const near=side<0?max(0,1-y):0
   wrist.set((x-.084*near)*side,y,z+.177*near).addScaledVector(axis,-grip)
   across.set(cos(pitch),side*sin(pitch),0)
   back.crossVectors(across,axis)
   matrix[j+2].makeBasis(across,axis,back).setPosition(wrist)
   rotation.makeRotationZ(-side*max(0,angle))
   // Rotation about the actual socket keeps the opposing teeth aligned.
   recenter.makeTranslation(-side*hingeX,-hingeY,0)
   matrix[j+3].makeTranslation(side*hingeX,hingeY,0).multiply(rotation).multiply(recenter)
    .premultiply(matrix[j+2])

   // Solve the two rigid links in the plane of the outward-facing elbow.
   axis.subVectors(wrist,root)
   const length=axis.length(),along=(upper**2-lower**2+length**2)/(2*length)
   axis.normalize()
   bend.set(.779*side,1.14,-.615)
   bend.addScaledVector(axis,-bend.dot(axis)).normalize()
   elbow.copy(root).addScaledVector(axis,along).addScaledVector(bend,Math.sqrt(max(0,upper**2-along**2)))
   align(matrix[j],root,elbow)
   align(matrix[j+1],elbow,wrist)
  }
 }
 return {matrix,pose}
}

export function strideAt(t,i){
 return colony[i][4]*sin(.42*t+i*2.2)
}
