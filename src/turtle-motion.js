import {Vector3} from 'three'
import {R} from './course.js'

const {sin,cos,abs,max,hypot,atan2,tanh}=Math

// Length, station, distance into the tank, height, ellipse radii,
// angular speed, starting angle and vertical excursion, in metres and radians.
// The first pass clears the anemone even with both foreflippers extended.
export const turtleLanes=[
 [1.43,8.24,4.93,3.13,-.78,3.49,.115,1.72,.14],
 [1.12,51,4.66,3.25,1.01,5.2,-.122,2.1,.47],
 [1.57,91,-5.3,2.71,1.17,5.43,.093,3.71,.55]
]

export function turtleCircuit([length,station,gap,height,rx,rs,speed,start,drift]){
 const seed=length*21,rate=1.86+.093*cos(seed)
 // Soften the tight ends of the ellipse for the shell heading only.
 const span=max(abs(rx),.24*rs*(1-gap/R))*Math.sign(rx)
 function route(t,out=new Vector3()){
  const cycle=t*rate+seed
  const a=start+speed*(t-.108*sin(cycle)-.23*cos(.296*cycle+.8))
  const b=(station+rs*cos(a))/R,r=R-(gap+rx*sin(a))
  const y=height+drift*sin(1.9*a+.13)+.023*sin(cycle-.68)
  return out.set(R-r*cos(b),y,-r*sin(b))
 }

 // A stroke lifts the entire animal. Measuring the direction between
 // successive lifted positions would tip the beak towards the surface
 // at each slow corner. Use the underlying glide for the body instead.
 function pose(o,t){
  const cycle=t*rate+seed
  const a=start+speed*(t-.23*cos(.296*cycle+.8))
  const s=sin(a),c=cos(a),r=1-(gap+rx*s)/R
  const along=-rs*speed*s*r,across=span*speed*c
  const rise=1.9*drift*speed*cos(1.9*a+.13)
  const planar=hypot(along,across)
  const pitch=.30*tanh(atan2(rise,planar)/.30)+.027*cos(cycle-.68)
  const yaw=atan2(along,across)-(station+rs*c)/R

  // Signed rate of change of heading in the local tunnel frame. Positive
  // means the animal is turning towards its own +Z (right) flipper.
  const turn=tanh(2.45*(span*rs*speed**3*(r-rx*s*c*c/R)/(planar*planar)-rs*speed*s/R))
  o.userData.turtleTurn=turn
  o.rotation.set(.254*turn+.022*sin(cycle-.37),yaw,pitch,'YZX')
 }
 return {route,pose}
}
