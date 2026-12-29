import {C,R,wrap,distance,gates} from './course.js'
import {podStation} from './pod-hunt.js'
import {Vector3} from 'three'

const {sin,cos,max}=Math
const count=720,pitch=C/count
// Offset behind the leader, lane, vertical offset and fork length in metres.
export const tunaFormation=[
 [0,0,0,1.94],[1.53,1.08,.59,1.65],[2.11,-.91,-.53,1.51],
 [4.05,1.51,-.29,1.72],[4.12,-.15,.49,1.42]
]

// A shared depth profile for both schools. Include the reach of the
// lowest fish, its tail and the outside lane when sampling the reef.
export function tunaCourse(bed){
 const crest=new Float32Array(count),height=new Float32Array(count)
 for(let i=0;i<count;i++){
  const a=i*pitch/R,c=cos(a),s=sin(a)
  let high=3.31
  for(let gap=5.7;gap<=10.4;gap+=.25){
   high=max(high,bed.at(R-(R-gap)*c,-(R-gap)*s)+2.03)
  }
  crest[i]=high
 }
 // Bound the grade approaching each peak, then round off the transitions.
 for(let i=0;i<count;i++){
  let high=0
  for(let j=-32;j<=32;j++){
   const h=crest[(i+j+count)%count]
   high=max(high,h-.105*Math.abs(j)*pitch)
  }
  height[i]=high
 }
 for(let i=0;i<count;i++){
  let sum=0
  for(let j=-8;j<=8;j++)sum+=height[(i+j+count)%count]*(9-Math.abs(j))
  crest[i]=sum/81
 }
 // A quadratic B-spline joins the slopes without a jump in vertical
 // velocity. At each sample the weights are 1/8, 3/4, 1/8. Raise the middle
 // control at peaks to preserve the original clearance on both sides.
 const knots=new Float64Array(count+3)
 for(let i=0;i<count;i++){
  const peak=2*crest[i]-crest[(i+count-1)%count]-crest[(i+1)%count]
  knots[i+1]=crest[i]+max(0,peak)/6
 }
 // Pad both ends for the three-point stencil. A point just before the
 // seam can round to sample count, which shares the first sample's slope.
 knots[0]=knots[count];knots[count+1]=knots[1];knots[count+2]=knots[2]
 return (group,behind,lane,depth,j)=>time=>{
  const a=(time-behind*.59)*.204+group*Math.PI,wave=sin(a)
  const arc=26+C*group/2-1.86*time+behind-.72*wave
  const d=wrap(arc)/pitch,i=Math.round(d),u=d-i+.5
  const mid=knots[i+1]
  const y=mid+.5*((knots[i]-mid)*(1-u)*(1-u)+(knots[i+2]-mid)*u*u)
  // Cross above the pod's hunting passes. Each fish follows the same
  // gentle grade in turn, levelling out across the full hunting lane.
  const approach=max(0,Math.min(1,(21-Math.abs(distance(arc,podStation)))/13.8))
  const rise=2.8*approach*approach*(3-2*approach)
  const gap=7.45+lane+.49*wave+.146*sin(2.2*a+j)
  return new Vector3(R-(R-gap)*cos(arc/R),y+rise+depth+.52*cos(a+.67)+.18*sin(1.9*a+j),-(R-gap)*sin(arc/R))
 }
}

// Tuna travel towards decreasing stations and marlin in the opposite
// direction. Ease both along the last clear pane before a closed arch.
export function tunaWindow(at,direction=-1){
 for(const gate of gates){
  const d=-direction*distance(at,gate)
  if(d<0||d>=4.4)continue
  const x=max(0,d-1)
  // Let the gaze follow a little longer than the walk. Ease the pan and
  // the lens to rest over the last 1.5 m before releasing the subject.
  const u=Math.min(1,x/1.5)
  return {station:at+direction*(d-2.7-x*x/6.8),panRate:u*u*(3-2*u),done:d<=1}
 }
 return {station:at,panRate:1,done:false}
}
