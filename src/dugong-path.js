import {Vector3} from 'three'
const {atan2,cos,sin,max,min,hypot,tanh}=Math
export const dugongLength=2.74,dugongPeriod=68
export const mouth=[.434,-.1262,0],nostrils=[.442,.05212,0]
export const grazeAt=4.6,breathAt=25.4

// Horizontal Hermite track through the near feeding lane and the deep
// return. Velocity stays nonzero even while the nostrils skim the surface.
// seconds, x, z, dx/dt, dz/dt, centre height, dy/dt, pitch, pitch rate
const keys=[
 [0,-3.1,-2.14,.31,0,1.04,-.094,-.234,.008],
 [3,-2.17,-2.14,.29,0,.852,0,-.221,0],
 [15,1.33,-2.14,.293,0,.852,0,-.221,0],
 [17,1.964,-2.14,.365,0,.89,.074,-.086,.126],
 // Rise towards the glass beyond the grazing patch. At this height
 // the returning flukes clear the rabbitfish below the near shoulder.
 [20,3.163,-1.747,.382,.232,1.57,.43,.477,.147],
 [23,4.073,-1.415,.224,.071,3.174,.491,.641,-.044],
 [25,4.415,-1.384,.139,-.007,3.763,.124,.535,-.11],
 [26.26,4.589,-1.413,.151,-.051,3.913,.113,.397,-.116],
 [28.85,5.182,-1.736,.307,-.239,3.548,-.326,-.327,-.143],
 [32.4,5.797,-3.274,-.072,-.533,2.337,-.282,-.407,.057],
 [36,4.839,-5.191,-.439,-.378,1.78,-.036,-.012,.085],
 [42,1.741,-6.58,-.54,-.051,2.275,.12,.185,-.009],
 [48,-1.731,-6.397,-.562,.033,2.804,.041,.026,-.063],
 [53,-4.381,-6.041,-.454,.192,2.53,-.068,-.106,.031],
 [57,-5.614,-4.608,-.082,.444,2.551,-.018,.032,-.026],
 [60,-5.41,-3.296,.211,.381,2.248,-.211,-.359,-.103],
 [64,-4.273,-2.337,.29,.102,1.53,-.136,-.309,.032]
]
keys.push([dugongPeriod,...keys[0].slice(1)])

// A shorter grazing run leaves the dugong closer to the centre when
// surfacing. On that route it crosses the meadow a second time before
// banking around the far patch of grass. Both tracks share the approach
// to the first bite, including velocity at the join.
const inside=keys.map(key=>{
 const [t,x,z,vx,vz,y,vy,pitch,rate]=key
 switch(t){
  case 3:return [t,-2.24,z,.219,vz,y,vy,pitch,rate]
  case 15:return [t,.19,z,.246,vz,y,vy,pitch,rate]
  case 36:return [t,3.56,-4.852,-.445,-.216,1.985,-.024,-.023,.091]
  case 42:return [t,.964,-4.454,-.495,.239,2.689,.164,.201,-.015]
  case 48:return [t,-1.679,-4.865,-.46,-.444,3.198,-.044,-.042,-.061]
  case 53:return [t,-3.781,-5.811,-.648,-.046,2.418,-.144,-.131,.093]
  case 57:return [t,-5.518,-4.665,-.161,.467,2.341,.045,.063,-.029]
  default:return t>=17&&t<=32.4?[t,x-1.18,z,vx,vz,y,vy,pitch,rate]:key
 }
})
const ease=(lo,hi,u)=>{
 const a=max(0,min(1,(u-lo)/(hi-lo)))
 return a*a*(3-2*a)
}
function sample(time,out,pitch){
 const lap=Math.floor(time/dugongPeriod),t=time-dugongPeriod*lap
 // Change the shape of the crossing on each visit, independently of
 // the feeding and breathing cues. Seeking needs no prior positions.
 const tide=.21*(1-cos(lap*1.682+.69*sin(2.19*lap)))
 const route=lap%2?1-tide:tide
 let i=1
 while(t>keys[i][0])i++
 const a=keys[i-1],b=keys[i],dt=b[0]-a[0],u=(t-a[0])/dt
 const start=j=>a[j]+route*(inside[i-1][j]-a[j])
 const end=j=>b[j]+route*(inside[i][j]-b[j])
 function point(j,k){
  const mix=u*u*(3-2*u)
  return start(j)+mix*(end(j)-start(j))+dt*u*(1-u)*((1-u)*start(k)-u*end(k))
 }
 function speed(j,k){
  return 6*u*(1-u)*(end(j)-start(j))/dt+(1-u)*(1-3*u)*start(k)+u*(3*u-2)*end(k)
 }
 const dx=speed(1,3),dz=speed(2,4)
 out.set(point(1,3),point(5,6),point(2,4))
 if(pitch)pitch.z=point(7,8)
 return atan2(-dz,dx)
}
const probe=new Vector3()
const wrapped=t=>t-dugongPeriod*Math.floor(t/dugongPeriod)
export function dugongPose(t,o,graze,body,nose){
 const age=wrapped(t)
 const yaw=sample(t,o.position,probe)
 const pitchBase=probe.z
 const feed=ease(1.74,3.24,age)*(1-ease(15,16.9,age))
 const gulp=ease(24.37,25.06,age)*(1-ease(26.12,26.86,age))
 // Average heading over a tail stroke. A beam following the path bends
 // continuously at the shoulder even at the seam of the lap.
 const next=sample(t+1.02,probe),futureX=probe.x,futureZ=probe.z
 const prev=sample(t-1.02,probe)
 const distance=hypot(probe.x-futureX,probe.z-futureZ)
 const curve=1.384*tanh(1.93*atan2(sin(prev-next),cos(prev-next))/max(.61,distance))
 const pitch=pitchBase+feed*(.009*cos(4.23*age)+.006*sin(2.07*age))
 const roll=.084*curve+.035*sin(age*Math.PI*12/dugongPeriod)*(1-gulp)
 o.rotation.set(roll,yaw,pitch,'YZX')
 o.scale.setScalar(dugongLength)
 function anchor(out,[x,y,z]){
  out.set(x,y,z).multiplyScalar(dugongLength).applyQuaternion(o.quaternion).add(o.position)
 }
 anchor(probe,nostrils)
 // Only the top of the muzzle breaks through the surface.
 const cap=4.512-.031*(1-gulp)
 if(probe.y>cap)o.position.y-=probe.y-cap
 anchor(nose,nostrils)
 anchor(probe,mouth)
 graze.set(probe.x,probe.y,probe.z,feed)
 body.set(o.position.x,o.position.y,o.position.z,yaw)
 const uniforms=o.material.uniforms
 uniforms.curvature.value=curve
 uniforms.feeding.value=feed
 uniforms.breath.value=gulp*ease(4.465,4.49,nose.y)
 return age
}
