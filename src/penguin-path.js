const {PI,sin}=Math
export const divePeriod=16,splashAt=4.4,level=1.85,stepLift=.015

// On a cut to the diving camera the bird takes its first steps, then
// splashes down 2.4 s later. Never rewind a takeoff already in view.
export function diveCue(now,watching,still){
 const at=now-Math.floor(now/divePeriod)*divePeriod
 if(still)return 4.09
 return watching&&at>=2&&at<=splashAt+1.5?at:2
}

export const ease=(a,b,t)=>{
 const u=Math.min(1,Math.max(0,(t-a)/(b-a)))
 return u*u*(3-2*u)
}

// A raw absolute sine reverses vertical velocity at heel strike.
// Flatten that crossing without shortening a full step.
export function groundStep(gait){
 const weight=Math.abs(gait)
 return gait*weight*(2-weight)
}

// The same bird returns to its launch point. No despawn or hidden reset.
// Keyframes are in seconds, x, y, z, heading, pitch and swimming pose.
const keys=[
 [0,33.89,2.531,-18.95,PI,-.064,0],
 [2,33.89,2.531,-18.95,PI,-.264,0],
 [3.46,33.55,2.531,-18.95,PI,-.339,0],
 [3.74,33.46,2.51,-18.95,PI,-.525,.13],
 [3.96,33.14,2.713,-18.95,PI,-1.17,.63],
 [4.19,32.849,2.464,-18.95,PI,-2.142,.973],
 [splashAt,32.59,level,-18.95,PI,-2.589,1],
 [4.77,32.47,.908,-19.214,PI*.585,-2.016,1],
 [5.4,32.493,.714,-20.124,1.591,-1.51,1],
 [6.42,32.502,.87,-21.715,1.531,-1.151,1],
 [6.89,32.59,1.195,-22.037,-.131,-.55,1],
 [7.35,32.737,1.372,-21.61,-1.46,-1.518,1],
 [9.55,32.73,.774,-17.327,-1.61,-1.546,1],
 [9.99,32.711,.859,-16.754,-1.731,-1.247,1],
 [10.36,32.60,1.032,-16.571,-3.29,-.729,1],
 [10.75,32.49,1.115,-16.833,-4.571,-1.622,1],
 [11.36,32.49,.858,-17.644,-4.738,-1.735,1],
 [12.19,32.548,1.14,-18.831,-5.261,-.771,1],
 [12.52,32.695,1.939,-18.95,-6.28,-.604,.92],
 [12.81,33.053,2.642,-18.95,-6.28,-.643,.61],
 [13.11,33.543,2.77,-18.95,-6.28,-.453,.26],
 [13.36,33.798,2.531,-18.95,-6.28,-.327,0],
 [14.41,33.89,2.531,-18.95,-5.58,-.14,0],
 [15.84,33.89,2.531,-18.95,-PI,-.064,0],
 [divePeriod,33.89,2.531,-18.95,-PI,-.064,0]
]

export function diveAt(t,out={}){
 const at=t-Math.floor(t/divePeriod)*divePeriod
 const i=keys.findIndex(p=>p[0]>at),p=keys[i-1],q=keys[i]
 const a=keys[i-2]||p,b=keys[i+1]||q,dt=q[0]-p[0],u=(at-p[0])/dt
 const sample=j=>{
  const m=q[j]===p[j]||a[j]===p[j]?0:dt*(q[j]-a[j])/(q[0]-a[0])
  const n=q[j]===p[j]||q[j]===b[j]?0:dt*(b[j]-p[j])/(b[0]-p[0])
  return p[j]+u*(m+u*(3*(q[j]-p[j])-n-2*m+u*(2*(p[j]-q[j])+m+n)))
 }
 const gait=sin(at*11)*Math.max(ease(2,2.36,at)-ease(3.25,3.62,at),ease(13.74,14.23,at)-ease(15.24,15.85,at))
 const step=groundStep(gait)
 out.x=sample(1)
 out.y=sample(2)+stepLift*Math.abs(step)
 out.z=sample(3)
 out.yaw=sample(4)
 out.tilt=sample(5)
 out.swim=sample(6)
 out.step=step
 return out
}
