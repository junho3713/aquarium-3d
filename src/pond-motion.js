import {Vector3} from 'three'
import {flow,drift} from './habitat-motion.js'
import {pulse,wrap} from './brook-kit.js'

const {sin,cos,atan2,hypot,floor}=Math
export const feeding=t=>pulse(1.15,4.51,9.8,14.6,wrap(t,23))
export function koiInterest(t,j){
 const beat=wrap(t,23),turn=j*Math.PI/5+floor(t/23)*2.39
 return pulse(.24+.87*(1+sin(turn)),4.51,9.8,13.8+1.58*(1+cos(turn)),beat)
}

// Positions are in metres. Each fish noses toward a separate patch of
// falling food. Waypoints below are
// [distance from the centre, depth into the pond, height above its floor].
const feedingSpots=[[.48,3.78],[1.29,3.23],[.43,2.57],[1.25,1.93],[.56,1.37]]
const banks=[
 [[1.33,3.89,1.42],[2.55,4.04,1.29],[3.69,3.87,1.12],[4.89,3.49,1.01],[5.51,3.14,1.12],[5.77,2.54,1.36],[5.32,2.25,1.44],[4.55,2.78,1.4],[3.61,3.62,1.25],[2.55,3.69,1.21],[1.27,3.49,1.4]],
 [[2.18,3.31,1.28],[3.28,3.26,1.03],[3.81,2.71,.97],[3.54,2.28,1.14],[2.66,2.63,1.17],[1.58,2.9,1.14],[1.36,3.65,1.13],[2.04,3.73,1.32],[2.51,2.96,1.34],[2.57,2.37,1.16],[1.98,2.44,1.41]],
 [[1.19,2.71,1.31],[1.87,2.93,1.24],[2.24,2.22,1.15],[1.62,1.69,1.28],[.68,1.71,1.42],[.18,2.36,1.32],[.57,2.95,1.37],[1.1,2.77,1.2],[1.47,2.34,1.11],[1.55,1.72,1.03],[1.23,1.68,1.35]],
 [[2.19,2.08,1.32],[2.93,2.46,1.16],[3.42,1.86,1.14],[3.95,1.45,1.08],[4.65,1.86,.99],[4.53,2.48,1.12],[3.83,2.66,1.12],[3.41,2.13,1.04],[3.19,1.8,1.23],[2.87,1.57,1.29],[2.28,1.54,1.33]],
 [[1.28,1.49,1.38],[1.72,1.09,1.21],[2.79,.74,1.09],[3.67,.72,1.28],[4.38,.98,1.27],[5.49,1.34,1.22],[5.71,.58,1.13],[4.95,.38,1.08],[3.61,.62,1.15],[2.21,.81,1.29],[1.19,.96,1.41]]
]
const routes=banks.map((points,i)=>{
 const [x,d]=feedingSpots[i]
 return [[x-.045,d,1.624],[x+.018,d+.112,1.629],[x+.249,d+.171,1.605],
  ...points,[x+.242,d-.18,1.613],[x+.035,d-.096,1.632]]
})
// Uniform cubic B-spline and its tangent. At the food end the knots
// lie close together so the fish can turn while nearly stationary.
const velocity=new Vector3()
function sample(points,u,p,v){
 const n=points.length,k=floor(u),i=(k%n+n)%n
 const f=u-k,g=1-f
 const a=points[(i+n-1)%n],b=points[i],c=points[(i+1)%n],d=points[(i+2)%n]
 const m=g*g*g/6,l=(4-6*f*f+3*f*f*f)/6,h=(4-6*g*g+3*g*g*g)/6,r=f*f*f/6
 const dm=-.5*g*g,dl=f*(1.5*f-2),dh=g*(2-1.5*g),dr=.5*f*f
 p.set(m*a[0]+l*b[0]+h*c[0]+r*d[0],m*a[2]+l*b[2]+h*c[2]+r*d[2],-m*a[1]-l*b[1]-h*c[1]-r*d[1])
 v.set(dm*a[0]+dl*b[0]+dh*c[0]+dr*d[0],dm*a[2]+dl*b[2]+dh*c[2]+dr*d[2],-dm*a[1]-dl*b[1]-dh*c[1]-dr*d[1])
}

// Stagger excursions most strongly away from the food. The banks
// run in opposite directions, with a different lead on each outing.
const lags=[-.48,-.28,.46,.08,-1.64, -.35,-.25,-.5,.12,1.32]
export function koiPose(t,o,j){
 const row=j%5,side=j<5?1:-1
 const phase=(t-7.16)*routes[row].length/23,meal=koiInterest(t,j)
 const beat=phase*Math.PI/8
 const explore=(1-cos(beat))*.5
 const lead=side*(1.49+.61*drift(t*.041,6))+lags[j]
 const u=phase-.81*sin(beat)+.22*sin(2.86*j)+.19*drift(.113*t,j)
  +explore*(lead*explore+.39*sin(t*.235+side)+.27*drift(t*.086,side+10))
 const p=o.position,v=velocity
 sample(routes[row],side*u,p,v)
 v.multiplyScalar(side)
 const reach=side*(1+explore*(-.074+.154*sin(.166*t+side)+.032*sin(.41*t+j)))
 p.x*=reach
 v.x*=reach
 p.z+=.115*explore*sin(.48*t+side)
 p.y+=.082*explore*sin(t*.62+j*1.18)
 p.y+=.024*sin(4.7*t+1.81*j)*meal
 const pitch=atan2(v.y,hypot(v.x,v.z,.275))+.427*meal
 o.rotation.set(.076*sin(t*.92+j),atan2(-v.z,v.x),pitch,'YZX')
}

// Goldfish forage in the lower water between the bank and the window.
// Separate pockets keep their pauses independent of the surface meal.
export function goldfishPose(t,o,j){
 const seed=j*2.39,side=j%2
 const u=flow(t,seed,.88),a=.64*u+seed+.54*sin(.772*u+seed)
 const x=(floor(j/2)-2)*1.781+.274*side+.132*drift(.125*t,j)
 const reach=.626+.061*cos(.297*u+seed)
 o.position.set(x+reach*sin(a),.688+.07*side+.058*sin(.921*u+seed),
  -1.405-1.579*side+.479*sin(2*a)+.141*drift(.155*u,seed))
 o.rotation.set(.068*sin(a),atan2(-.958*cos(2*a),reach*cos(a)),.161*cos(.921*u+seed),'YZX')
}
