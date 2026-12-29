import {ease,groundStep} from './penguin-path.js'
import {flow} from './habitat-motion.js'

const {sin,cos,tanh,sqrt,PI,floor}=Math
const cadence=11.6
export const adelieTravel=.556

// Follow the long arc, not the alternating steps. The slight lead
// changes sign continuously at the end of the ledge.
export function adelieHeading(time){
 const a=.68*flow(time,4,.83)+4
 return -PI/2-Math.atan2(.84*adelieTravel*sin(a)+.062*cos(a),5.47)
}

export function adelieZoom(aspect,fov,still){
 const width=still?1.96:1.07
 return 2*5.47*Math.tan(fov*PI/360)*Math.min(1/1.074,aspect/width)
}

function heading(phase){
 return -PI+1.32*tanh(3.65*cos(phase))
}

// Each planted foot holds the position and heading of mid-stance.
// Interpolate the time along the ledge only for the foot in the air.
// Store the horizontal pose relative to the moving sternum, in body
// lengths. A change of direction moves the toes around the heel.
function sole(out,mid,side,swayX,swayZ,travel,height,axis){
 const yaw=heading(mid),c=cos(yaw),s=sin(yaw)
 const x=-.041,z=.085*side
 const dx=-swayX/height+c*x+s*z,dz=(travel*sin(mid)-swayZ)/height-s*x+c*z
 // The habitat itself is rotated relative to the tunnel. Store the
 // displacement and direction in world axes for the vertex shader.
 const {x:a,y:b}=axis
 out.set(a*dx+b*dz,a*dz-b*dx,a*c-b*s,-a*s-b*c)
}

export function adelieWalk(time,i,travel,height,out){
 const t=flow(time,i,.83),phase=t*.68+i
 const a=cadence*t+i,k=floor(a/PI),u=a/PI-k
 const c=cos(phase),yaw=heading(phase)
 const step=groundStep(sin(a)*sqrt(.23+.77*c*c))
 const sway=-.026*step
 out.t=t
 out.x=sway*sin(yaw)
 out.z=travel*sin(phase)+sway*cos(yaw)
 out.yaw=yaw
 out.step=step
 out.tilt=-.065-.074*c*c+.016*sin(2*phase)
 // Look ahead into the turn. At full stride the short, level glance
 // leaves the bill steady as the weight shifts over the opposite foot.
 out.gaze=yaw-heading(phase+.109)+.112*sin(t*1.37+i)
 out.nod=.045+.071*c*c+.057*sin(1.618*t+i)
 out.spread=.38+.48*Math.abs(step)+.73*(1-c*c)
 const duration=PI*.68/cadence
 const planted=phase+(.5-u)*duration
 const passing=planted+(2*ease(0,1,u)-1)*duration
 sole(out.left,k%2?passing:planted,-1,out.x,out.z,travel,height,out.axis)
 sole(out.right,k%2?planted:passing,1,out.x,out.z,travel,height,out.axis)
 return out
}
