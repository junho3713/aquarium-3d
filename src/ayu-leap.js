import {Matrix4,Object3D,Sphere,Vector3,Vector4} from 'three'
import {stream} from './meadow-route.js'

const {PI,sin,cos,atan2,hypot,min,max,floor}=Math
const level=stream.water,tau=PI*2
export const leapPeriod=14
// The contact point is the centre of the fish, not the tip of its nose.
export const leapContacts=[
 {x:-3.78,z:-4.54,time:2.84,entry:false},
 {x:-4.78,z:-4.64,time:3.38,entry:true},
 {x:-3.57,z:-4.77,time:3.98,entry:false},
 {x:-4.41,z:-4.854,time:4.47,entry:true}
]

// Local seconds, position and velocity. The first Hermite segment is
// exactly ballistic: shared horizontal velocity and opposite vertical
// velocities. The underwater arcs match both velocities at the surface.
function run(j){
 const a=leapContacts[2*j],b=leapContacts[2*j+1],d=b.time-a.time
 const dx=(b.x-a.x)/d,dz=(b.z-a.z)/d,dy=9.81*d/2
 const launch=[a.x,level,a.z,dx,dy,dz]
 return [
  [0,...launch],
  [d,b.x,level,b.z,dx,-dy,dz],
  [d+.392,b.x-.453,1.126+.04*j,b.z-.026,-.287,-.05,.022],
  [1.86,b.x-.57,1.202+.076*j,b.z+.082-.071*j,.118,.116,.026],
  [4.25,b.x-.03,1.296+.08*j,b.z+.09-.124*j,.237,-.095,-.031],
  [6.5+j*.61,a.x-.37,1.104+.138*j,a.z-.027-.035*j,.108,.084,.036],
  [7.64+j*.45,a.x-.524,1.246+.154*j,a.z+.006-.051*j,-.067,.014,-.017],
  [10.63,a.x+.108,1.152+.079*j,a.z-.006-.08*j,.303,-.064,.027],
  [12.8,a.x+.483,1.301+.032*j,a.z+.01-.042*j,-.037,.033,.013],
  [leapPeriod-.361,a.x+.389,1.192+.033*j,a.z+.032,-.246,.059,.022],
  [leapPeriod,...launch]
 ]
}
const routes=[run(0),run(1)]
function at(path,time,out){
 const s=time-leapPeriod*floor(time/leapPeriod)
 let i=1
 while(path[i][0]<s)i++
 const a=path[i-1],b=path[i],dt=b[0]-a[0],u=(s-a[0])/dt,v=1-u
 for(let k=1;k<=3;k++)out.setComponent(k-1,
  a[k]*v*v*(1+2*u)+b[k]*u*u*(1+2*v)+dt*u*v*(v*a[k+3]-u*b[k+3]))
 return out
}
function ease(a,b,x){
 const u=max(0,min(1,(x-a)/(b-a)))
 return u*u*(3-2*u)
}

function blend(a,b,x){
 const u=max(0,min(1,(x-a)/(b-a)))
 return u*u*u*(10+u*(6*u-15))
}

export function leapSchool({k,motion,residents},buildAyu,ayuMaterial){
 const station=Array.from({length:5},()=>new Matrix4())
 const current=Array.from({length:5},()=>new Vector4())
 for(let j=0;j<routes.length;j++)buildAyu(k,false,j)
 const o=k.flush(null,false,ayuMaterial(station,current))
 const info={o,model:'ayu',length:.248,featured:false}
 residents.push(info)
 const other=new Object3D(),inverse=new Matrix4(),before=new Vector3(),velocity=new Vector3()
 o.scale.setScalar(info.length)
 other.scale.copy(o.scale)
 o.geometry.boundingSphere=new Sphere(new Vector3(),9.5)
 function steer(fish,t,j){
  const path=routes[j],duration=path[1][0]
  const dt=t-leapContacts[2*j].time
  const s=dt-leapPeriod*floor(dt/leapPeriod+.5)
  at(path,s,fish.position)
  // Sample roughly a body length across the surface at take-off and
  // landing. Blending the posture leaves the ballistic centre unchanged.
  const half=.049
  at(path,s-half,before)
  at(path,s+half,velocity).sub(before).multiplyScalar(.5/half)
  const {x,y,z}=velocity
  // While holding station the snout faces into the flow. In flight
  // the current falls away and the fish follows its inertial heading.
  const flight=blend(-.166,.011,s)*(1-blend(duration-.011,duration+.16,s))
  const upstream=.562*(1-flight)-x
  const yaw=PI+atan2(z,upstream)
  const pitch=atan2(y,hypot(upstream,z))
  const w=s*tau/leapPeriod
  const roll=.088*sin(4*w+j)+.19*flight*cos(7.3*s+j)-.46*z
  fish.rotation.set(roll,yaw,pitch,'YZX')
  fish.updateMatrix()
  // Two power strokes before the leap, a quiet tail in air, and two
  // more strokes on re-entry. Whole cycles keep the seam imperceptible.
  const kick=ease(-.78,-.04,s)+ease(duration,duration+.85,s)
  const beat=24*w+.44*sin(5*w+j)+2*tau*kick+2.84*j
  const drive=ease(-.81,-.12,s)*(1-ease(duration+.17,duration+.84,s))
  const effort=(.217+.083*sin(7*w-j)+.67*drive)*(1-.81*flight)
  current[j].set(beat,effort,.338*z,.88-.22*j)
 }
 function pose(t){
  steer(o,t,0)
  steer(other,t,1)
  station[1].multiplyMatrices(inverse.copy(o.matrix).invert(),other.matrix)
 }
 pose(0)
 motion.push(pose)
 return info
}
