import {Vector3} from 'three'
import {eastStops} from './east-route.js'

// Represent the stroke envelope, not the instantaneous flipper beat.
// Each row carries a pair of points, mirrored about the spine.
const plesiosaur=[
 [-.608,.009,.027],[-.538,-.049,.362],[-.285,-.062,.413],
 [-.167,.013,.139],[.302,.06,.071]
]
const mosasaur=[
 [-.509,-.138,.146],[-.425,.025,.125],[-.181,-.052,.155],
 [.086,-.068,.185],[.327,-.003,.081],[.507,-.006,.012]
]
const {sin,cos,sqrt,abs}=Math
// Smooth the handover between the tail and the near paddle on turns.
function larger(a,b,r){
 const d=a-b
 if(abs(d)>=r)return Math.max(a,b)
 return .5*(a+b)+.25*(r+d*d/r)
}

export function crossingLens(id,size,height,width){
 const long=id==='elasmo',points=long?plesiosaur:mosasaur
 const stop=eastStops(0)[id],glass=54.02-stop[1],eye=1.58+stop[5],offset=long?.038:0
 const v=new Vector3(),samples=new Float64Array(6*points.length+3)
 const soften=.082*size
 let count,lo,hi,rotation,depth,rise,rangeSq,range
 function sample(x,y,z){
  v.set(x,y,z).multiplyScalar(size).applyQuaternion(rotation)
  const d=depth-v.z,h=rise+v.y-offset
  const inverse=rangeSq/(d*depth+h*rise)
  // Place the lens on the glass so both ends have similar margins,
  // even when one end of the animal is much closer to the pane.
  const reach=.383*width/inverse
  lo=larger(lo,v.x-reach,soften)
  hi=larger(hi,-v.x-reach,soften)
  samples[count++]=v.x
  samples[count++]=inverse
  samples[count++]=abs(depth*h-d*rise)*inverse/range
 }
 return (t,pose,out,tracking)=>{
  out.copy(pose.position)
  rotation=pose.quaternion
  lo=hi=-Infinity
  count=0
  out.y+=offset
  depth=glass-out.z;rise=out.y-eye
  rangeSq=depth*depth+rise*rise
  range=sqrt(rangeSq)
  for(let i=0;i<points.length;i++){
   const p=points[i]
   sample(p[0],p[1],p[2])
   sample(p[0],p[1],-p[2])
  }
  if(long){
   // The end of the neck follows the same two rotations as the skull.
   const yaw=.205*sin(.482*t-1.78),dip=.067+.113*cos(.536*t-1.88)
   const x=.672*cos(yaw)
   sample(x*cos(dip)-.062*sin(dip),x*sin(dip)+.062*cos(dip),.672*sin(yaw))
  }
  const center=.5*(lo-hi)
  out.x+=center
  let w=width,h=height
  for(let i=0;i<count;i+=3){
   w=larger(w,2.34*abs(samples[i]-center)*samples[i+1],soften)
   h=larger(h,2.41*samples[i+2],soften)
  }
  tracking[1]=larger(h,w*.5625,soften)
  tracking[2]=w
  return out
 }
}
