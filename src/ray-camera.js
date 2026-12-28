import {flow} from './habitat-motion.js'
import {Vector3} from 'three'

const {cos,sin,atan2,hypot,PI,exp,abs,min,max,tan}=Math
export const rayRate=.185
export const rayPhase=(time,i)=>time*rayRate+i*2*PI/3+.36

// The motion and the balcony lens share the same metre-scale path.
// A gradual descent towards the sand on the near pass exposes the
// spotted back before the turn, while the outer wing stays above it.
export function rayPath(time,i,p,body){
 // Keep the approach visible from the balcony while the three rays
 // ease into their turns and open and close the gaps independently.
 const t=flow(time*.145,20+i,.103)/.145
 const a=rayPhase(t,i),b=a*1.47+i
 const s=sin(a),c=cos(a),near=.5+.5*c
 // Reserve the swept wing envelope at both ends. The largest disc is
 // 3.82 m wide and the first rear coral starts at d=29.80 m.
 // Short turns on one bank, longer approaches on the next. Keep the
 // full wing corridor through the centre and include the shrinking or
 // widening turn in the tangent used by both the animal and its lens.
 const sweep=.433*a+1.7*i+.44*sin(.91*a)
 const cut=.143*(1+cos(sweep)),dc=-.143*sin(sweep)*(.433+.44*.91*cos(.91*a))
 const shelf=.631*a+2.8*i,r=.881+.112*cos(shelf),dr=-.112*.631*sin(shelf)
 const dx=4.23*((1-3*cut*s*s)*c-dc*s**3),dz=2.23*(dr*c-r*s)
 const yaw=atan2(-dz,dx)
 // A rising current runs down the line of rays. The tangent includes
 // the climb, so that the nose leads both the ascent and the descent.
 const u=max(0,min(1,((t+66-1.38*i)%69)/11))
 const lift=sin(PI*u)**2,rate=sin(2*PI*u)
 p.set(4.23*(s-cut*s**3),1.905+.063*i+.183*sin(b)-.21*near**3+.174*lift,-25.35+2.23*r*c)
 if(body){
  const slope=(.183*1.47*cos(b)+.315*near**2*s+.174*PI/(11*rayRate)*rate)/hypot(dx,dz)
  body.rotation.set(.077*sin(a+.46)+.13*lift*rate,yaw,Math.atan(slope),'YZX')
  // In a clockwise turn the whip follows the inside of the path.
  body.userData.spine.set(.04*cos(b),.057,.05*sin(a),-.39-.127*sin(a)**2)
 }
 return yaw
}

// Attach to the individual just arriving at the front pane. The clock
// never resets on a second look or a return from the photo album.
export function closestRay(t){
 let best=-2,which=0
 for(let i=0;i<3;i++){
  const alignment=cos(rayPhase(t,i)+.23)
  if(alignment>best){which=i;best=alignment}
 }
 return which
}
export function balcony(t,i,d,lift,aspect,fov,still,out){
 if(still){
  // Use one stationary field spanning the shoal's near arc.
  out.set(0,0,atan2(1.84-1.58-lift,24.34-d))
  return max(.45,min(1.39,tan(fov*PI/360)*aspect*.987))
 }
 const yaw=rayPath(t,i,out)
 const x=out.x*.72
 const dx=x-out.x-.153*cos(yaw),dd=-out.z-d+.153*sin(yaw)
 const dy=out.y+.018-1.58-lift
 const range=hypot(dx,dd,dy)
 const size=.86+.104*i
 const width=size*(3.44+.768*abs(sin(yaw)))
 const height=size*(2.78+.142*cos(yaw))
 const lens=2*tan(fov*PI/360)*range*min(1/height,aspect/width)
 out.set(x,atan2(dx,dd),atan2(dy,hypot(dx,dd)))
 return max(.45,min(4.8,lens))
}

// Project head, wing bases, both wing tips and the base of each whip.
// Let the threadlike tail ends pass out of frame when necessary. A low
// pass on the envelope prevents the lens from pulsing with every stroke.
const landmarks=[
 [1.043,.092,0],[-1.043,-.079,0],[.32,.248,0],[.28,-.222,0],
 [-.19,.033,.98],[-.19,.033,-.98],[.513,.093,.83],[.513,.093,-.83],
 [-.475,.092,1.79],[-.475,.092,-1.79]
]
export class RayLens{
 constructor(){
  this.forward=new Vector3()
  this.right=new Vector3()
  this.up=new Vector3()
  this.q=new Vector3()
  this.last=null
 }
 update(pair,eye,t,fov,aspect){
  const {forward,right,up,q}=this
  forward.lerpVectors(pair[0].position,pair[1].position,.463).sub(eye).normalize()
  right.set(-forward.z,0,forward.x).normalize()
  up.crossVectors(right,forward)
  let left=Infinity,low=Infinity,high=-Infinity,far=-Infinity
  for(const o of pair){
   const beat=t*1.19+o.position.x*.11
   for(const [x,y,z] of landmarks){
    const a=abs(z)/1.79
    const lift=.758*a*a*sin(beat-2.7*a+x*.72)
    q.set(x,y+lift,z).multiply(o.scale).applyQuaternion(o.quaternion).add(o.position).sub(eye)
    const depth=max(.32,q.dot(forward)),u=atan2(q.dot(right),depth),v=atan2(q.dot(up),depth)
    left=min(u,left);far=max(u,far);low=min(v,low);high=max(v,high)
   }
  }
  forward.addScaledVector(right,tan(.5*(left+far))).addScaledVector(up,tan(.5*(low+high)))
  const yaw=atan2(-forward.x,-forward.z)
  const pitch=atan2(forward.y,hypot(forward.x,forward.z))
  const target=max(.54,min(4.33,tan(fov*PI/360)*min(.746/tan(.5*(high-low)+.036),.802*aspect/tan(.5*(far-left)+.041))))
  const snap=this.last===null||aspect!==this.aspect||t<this.last||t-this.last>.24
  if(snap){
   this.zoom=target;this.yaw=yaw;this.pitch=pitch
  }else{
   const dt=t-this.last,k=1-exp(-dt*8)
   const delta=yaw-this.yaw
   this.yaw+=k*atan2(sin(delta),cos(delta))
   this.pitch+=k*(pitch-this.pitch)
   const next=this.zoom+(target-this.zoom)*(1-exp(-dt*(target<this.zoom?4.5:1.63)))
   this.zoom=max(this.zoom*(1-.328*dt),min(next,this.zoom*(1+.162*dt)))
  }
  this.last=t;this.aspect=aspect
  return snap
 }
}
