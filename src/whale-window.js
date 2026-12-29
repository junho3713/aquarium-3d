import {Vector3} from 'three'
import {R} from './course.js'
import {lensPath} from './lens-path.js'

export const familyPeriod=48
export const whaleViews=['whale-family','blue-close']
export const whaleTitles=['혹등고래 어미와 새끼','흰긴수염고래 곁에서']
const {tan,hypot,min,max,PI,exp}=Math

// Relative to the live, bent spine, not to a straight line between endpoints.
// t, adult & calf stations, share of calf in focus, metres ahead, up and
// across from focus, horizontal and vertical composition in metres.
const family=[
 [0,.268,.064,.38, 7.67,2.07,7.33, 15.18,9.33],
 [4.9,.29,.17,.79, 3.96,-.34,5.87, 9.65,6.18],
 [9.3,.29,.23,1, 1.43,.62,3.54, 4.71,3.44],
 [12,.28,.248,1, 1.77,.51,3.37, 4.58,3.42],
 [16.8,.37,.161,.61, 8.43,-.57,4.85, 10.43,7.5],
 [20.9,.398,.064,.35, 9.14,.14,-.73, 12.92,8.71],
 [24.1,.319,.052,0, 5.89,2.46,-4.68, 9.46,5.61],
 [29,.278,.041,0, .85,.46,-4.81, 4.97,3.09],
 [32,.317,.054,0, 1.73,.13,-4.17, 4.93,3.18],
 [36.2,.405,.168,0, 6.21,-1.78,-4.05, 9.58,5.31],
 [40,.421,.089,.36, 9.94,-1.52,.93, 13.66,8.5],
 [44.2,.316,.06,.4, 9.44,.71,5.26, 15.03,9.75]
]
// Travel down the outer flank, slowing at the eye and flukes. Keep the
// long pectoral blade below the lens as the camera passes the shoulder.
const blue=[
 [0,.217,0,0, 9.4,-1.76,-10.17, 21.6,12.61],
 [7,.387,0,0, 8.73,-.42,-4.81, 12.1,7.34],
 [13,.348,0,0, 3.01,.74,-6.06, 7.95,4.81],
 [18,.279,0,0, .55,.59,-5.81, 5.83,3.72],
 [21,.268,0,0, -.49,.99,-6.23, 6.01,3.84],
 [28,.089,0,0, -2.95,2.91,-9.86, 15.9,8.93],
 [35,-.193,0,0, -5.31,.35,-9.87, 18.6,11.13],
 [43,-.391,0,0, -6.19,-1.15,-8.4, 13.86,9.28],
 [48,-.28,0,0, -6.68,.74,-10.82, 20.8,12.98],
 [56,-.028,0,0, -.71,2.31,-11.59, 31.3,16.15],
 [61,.065,0,0, 4.41,.56,-11.64, 28.05,15.87]
]
// The mesh uses straight segments between rigid cross-sections. A
// difference of two nearby mesh points jumps in heading at each joint.
// Instead interpolate the live centres and headings independently with
// matching slopes. Keep the exact mesh deformation for eye lock below.
function sample(out,sections,x){
 const last=sections.length-1,w=min(last,max(0,(.5-x)*last))
 const i=min(last-1,Math.floor(w)),u=w-i,v=1-u
 const l=.5*u*v*v,r=.5*u*u*v
 return out.copy(sections[i]).multiplyScalar(v*v*(1+2*u)+r)
  .addScaledVector(sections[i+1],u*u*(1+2*v)+l)
  .addScaledVector(sections[max(0,i-1)],-l)
  .addScaledVector(sections[min(last,i+2)],-r)
}
function station(out,o,x){
 return sample(out,o.userData.course.points,x).multiply(o.scale).applyQuaternion(o.quaternion).add(o.position)
}
// Ease into a hold without changing the intermediate cue values or
// leaving a small residual pull toward the other whale on the hold.
function easeFromZero(x,width){
 if(x<=0)return 0
 if(x>=width)return x
 const u=x/width
 return x*u*(2-u)
}
function focusShare(x){
 return x<.5?easeFromZero(x,.1):1-easeFromZero(1-x,.1)
}
function frameFit(width,height){
 // Round the crossover from horizontal to vertical fit from below,
 // opening the lens by at most .014 instead of cropping either axis.
 const margin=.056,gap=max(0,margin-Math.abs(width-height))
 const fit=min(width,height)-gap*gap/(4*margin)
 return min(5.2,.32+easeFromZero(fit-.32,.048))
}
function rollOff(y){
 if(y>7.51)return 7.51+.83*(1-exp(-(y-7.51)/.83))
 if(y<.24)return .24-.66*(1-exp((y-.24)/.66))
 return y
}
export class WhaleLens{
 constructor(solo,start,fixed=false,bed=null){
  this.bed=bed
  this.solo=solo
  this.start=start
  this.period=solo?68:familyPeriod
  this.fixed=fixed
  this.eye=new Vector3()
  this.target=new Vector3()
  this.young=new Vector3()
  this.axis=new Vector3()
  this.side=new Vector3()
  this.coords=new Float64Array(10)
 }
 age(time){
  const dt=time-this.start
  return dt-this.period*Math.floor(dt/this.period)
 }
 update(adult,calf,time,camera){
  const {eye,target,young,axis,side,solo}=this
  const track=solo?blue:family
  const age=this.fixed?0:this.age(time)
  const [,x,c,share,lead,up,right,width,height]=lensPath(track,age,this.coords,this.period)
  station(target,adult,x)
  // Follow the local heading but leave the horizon level through a bank.
  sample(axis,adult.userData.course.axes,x+.007).applyQuaternion(adult.quaternion).setY(0).normalize()
  side.set(-axis.z,0,axis.x)
  if(!solo)target.lerp(station(young,calf,c),focusShare(share))
  eye.copy(target).addScaledVector(axis,lead).addScaledVector(side,right)
  eye.y=rollOff(eye.y+up)
  const span=2*eye.distanceTo(target)*tan(camera.fov*PI/360)
  // At close range a bank lifts the far-side eye by almost a metre.
  // Ease the point of interest onto the actual socket, keeping the
  // camera path and magnification independent of that small motion.
  const lock=solo?max(0,1-Math.abs(age-18.8)/6.3):max(0,1-Math.abs(age-29.6)/4.63)
  if(lock>0){
   if(solo)young.set(.28085,.0069,-.07)
   else young.set(.27407,.02222,-.08004)
   adult.userData.course.deform(young)
   young.multiply(adult.scale).applyQuaternion(adult.quaternion).add(adult.position)
   target.lerp(young,.85*lock*lock*(3-2*lock))
  }
  this.zoom=frameFit(span*camera.aspect/width,span/height)
  return this
 }
 // Keep the camera in open water when the visitor orbits on the glass side.
 confine(){
  const {eye:p,solo}=this
  const r=hypot(p.x-R,p.z),gap=(solo?-1:1)*(r-R)
  if(gap<7){
   const limit=R+(solo?-1:1)*(5+2*exp((gap-7)*.5))
   p.x=R+(p.x-R)*limit/r
   p.z*=limit/r
  }
  const low=max(-.48,(this.bed?.at(p.x,p.z)??-4.6)+1.28)
  if(p.y<low)p.y=low-.62*(1-exp((p.y-low)/.62))
 }
}
