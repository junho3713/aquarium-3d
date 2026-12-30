import {Euler,Matrix4,Quaternion,Vector3} from 'three'
import {stream} from './meadow-route.js'

const {sin,cos,PI,min,max,floor}=Math
const clamp=x=>max(0,min(1,x))
const ease=x=>{const s=clamp(x);return s*s*(3-2*s)}
export const driftPeriod=48
// Select real blades at the bottom and tips of the overhanging branches.
// The whole leaf, including the centre of each vein, moves as one piece.
const drops=[
 [-4.18,4.14,-3.42,4.12,3.78,34.7,1.32],
 [4.33,4.31,-3.07,15.26,3.24,12.8,-.65],
 [-4.63,4.01,-3.88,27.79,3.61,35.94,1.71]
]
export function mapleDrift(ripple){
 const matrices=drops.map(()=>new Matrix4()),buds=[]
 const point=new Vector3(),tilt=new Quaternion(),euler=new Euler(0,0,0,'YXZ')
 function candidate(origin,axis,normal,across,length,first,end){
  for(let i=0;i<drops.length;i++){
   const [x,y,z]=drops[i]
   const cost=(origin.x-x)**2+(origin.y-y)**2+(origin.z-z)**2+6*(.11-length)
   if(buds[i]&&cost>=buds[i].cost)continue
   const base=new Matrix4().makeBasis(axis,normal,across)
   const frame=new Quaternion().setFromRotationMatrix(base)
   const local=base.transpose().multiply(new Matrix4().makeTranslation(-origin.x,-origin.y,-origin.z))
   buds[i]={cost,origin,first,end,frame,local}
  }
 }
 function tag(tints){
  for(const [j,{first,end}] of buds.entries()){
   for(let i=first;i<end;i++)tints[i][2]=2+j
  }
 }
 function update(t){
  ripple.w=0
  for(let i=0;i<buds.length;i++){
   const {origin,frame,local}=buds[i],m=matrices[i]
   const [,,,start,air,drift,side]=drops[i],elapsed=t-start
   const age=elapsed-driftPeriod*floor(elapsed/driftPeriod)
   const wet=age-air
   // A leaf leaves the model behind the right wall of the tank. Its
   // replacement unfurls from the same petiole, under the canopy.
   if(wet>=drift){
    const scale=.002+.998*ease((wet-drift)/2.54)
    m.makeScale(scale,scale,scale).setPosition(point.copy(origin).multiplyScalar(1-scale))
    continue
   }
   const u=clamp(age/air),flow=max(wet,0),curl=sin(PI*u)
   const sweep=ease(u),release=ease(age/.55)
   const x0=origin.x+side,z0=origin.z+.37
   const eddy=sin(.73*flow)*sin(PI*flow/drift)
   const downstream=origin.x+side*sweep+.246*curl*sin(9.1*u+i)+
    (8.47-x0)*flow/drift+.155*eddy
   // The outflow from the right fall slows and turns a blade before
   // the main current carries it on. The contact point stays fixed.
   const turn=(downstream-3.36)*1.48
   const swirl=ease(flow/2.3)*Math.exp(-.23*turn*turn)
   const x=downstream-.134*swirl*sin(turn)
   const z=origin.z+.37*sweep+.257*curl*sin(12.4*u+i)+.12*eddy+.62*flow/drift+.27*swirl*cos(turn)
   // Match the pool mesh down to the two travelling ripples. The
   // tiny damped bob settles before the leaf is carried downstream.
   const surface=stream.water+.008*sin(4.6*x-3.61*z-1.8*t)+.004*cos(6.31*z+1.8*x+.95*t)
   const bob=.022*sin(12*flow)*Math.exp(-3.31*flow)
   const y=surface+.009-bob+(origin.y-surface-.009)*(1-u)*(.989+.011*cos(15*u)+.124*curl)
   const roll=.609*curl*sin(14*u+i)+.055*sin(t*3)*sweep
   const pitch=.51*curl*cos(11.7*u)-.064*sweep
   euler.set(pitch,i+5.83*sweep+.27*flow+.196*sin(.83*flow)+1.53*swirl*sin(turn),roll)
   tilt.setFromEuler(euler).slerp(frame,1-release)
   m.makeRotationFromQuaternion(tilt).setPosition(x,y,z).multiply(local)
   if(wet>=0&&wet<1.63)ripple.set(x0,z0,wet,1-ease(wet/1.63))
  }
 }
 return {candidate,tag,update,matrices}
}
