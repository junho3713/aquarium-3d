import {Vector3} from 'three'
import {flow,drift} from './habitat-motion.js'
import {crossing} from './east-motion.js'
import {pulse,wrap,ease} from './brook-kit.js'

const {sin,cos,atan2,hypot,floor}=Math
export const mealPeriod=42,mealHold=7.16
export const feeding=t=>pulse(1.15,4.51,9.8,14.6,wrap(t,mealPeriod))
export function koiInterest(t,j){
 const beat=wrap(t,mealPeriod),turn=j*Math.PI/5+floor(t/mealPeriod)*2.39
 return pulse(.24+.87*(1+sin(turn)),4.51,9.8,13.8+1.58*(1+cos(turn)),beat)
}

// Positions are in metres. Each fish noses toward a separate patch of
// falling food. The pairs give distance from centre and depth into pond.
const feedingSpots=[[.48,3.78],[1.29,3.23],[.43,2.57],[1.25,1.93],[.56,1.37]]

// One excursion runs between meals. Choose new foraging places and
// different numbers of turns per fish, leaving the first and last knots
// identical so seeking through a meal never changes the tangent.
const knots=26
function excursion(visit,j,plan){
 const row=j%5
 const [x0,d]=feedingSpots[row]
 const points=[[x0-.045,d,1.624],[x0+.018,d+.112,1.629],[x0+.249,d+.139,1.605]]
 let seed=(j+31)*227+visit*1093+plan*157
 const pick=()=>{seed++;return .5+.5*sin(seed*42.19+sin(seed*8.31)*13)}
 // A long pass to the reeds, a pair of foraging stops or short
 // inspections near the bridge. Rotate roles after each meal.
 const role=wrap(row+visit+plan+(j>=5?2:0),5)
 const trips=row<2?[1,2,1,2,2][role]:[1,2,3,2,3][role]
 const depth=4.089-.818*row
 const shift=1.2*sin(visit*2.18+row*4.26+1.07)
 const times=Array.from({length:2*trips},()=>1+.94*pick())
 // Reserve one trip for the window. The two longer outer arcs need
 // extra time in both directions. The other stops vary independently.
 const visitLeg=trips===1||plan>=9?0:2*floor(.999*pick()*trips)
 times[visitLeg]+=row<2?2.94:1.42
 times[visitLeg+1]+=row<2?2.94:1.42
 const total=times.reduce((a,b)=>a+b,0)
 let elapsed=0
 let from=x0+.48,begin=2
 for(let leg=0;leg<2*trips;leg++){
  elapsed+=times[leg]
  const end=2+Math.round((knots-4)*elapsed/total)
  const far=leg%2===0
  // Both legs need enough time to reach the reeds without darting.
  let to
  if(far){
   const next=2+Math.round((knots-4)*(elapsed+times[leg+1])/total)
   const reach=Math.min(4.31,.96*Math.min(end-begin,next-end)+.63)
   to=leg===visitLeg?5.27+.25*pick():2.54+(.3+.7*pick())*(reach-2.54)
  }else to=end===knots-2?x0+.49:.51+pick()*.98
  const pace=(row<2?.107:.29)*(pick()-.5),lift=(row===0?1.24:1.035)+.277*pick()
  for(let i=begin+1;i<=end&&i<knots-2;i++){
   const f=(i-begin)/(end-begin)
   const a=Math.PI*(f+pace*sin(Math.PI*f))
   const x=from+(to-from)*(.5-.5*cos(a))
   const z=depth+(far?1:-1)*.143*sin(a)
   const cross=sin(Math.PI*(i-2)/(knots-4))**2
   points.push([x+(j<5?1:-1)*shift*cross*(1-x/6),z,lift])
  }
  from=to
  begin=end
 }
 points.push([x0+.242,d-.135,1.613],[x0+.035,d-.096,1.632])
 // Smooth heading through a slow turn using the incoming and outgoing
 // chords. A point tangent alone can swing around in a single stroke.
 for(let i=0;i<knots;i++){
  const a=points[(i+knots-1)%knots],b=points[i],c=points[(i+1)%knots]
  const inX=b[0]-a[0],inD=b[1]-a[1],outX=c[0]-b[0],outD=c[1]-b[1]
  const r=hypot(inX,inD)/hypot(outX,outD)
  b[3]=atan2(inD+r*outD,inX+r*outX)
 }
 return points
}
// Uniform cubic B-spline and its tangent. At the food end the knots
// lie close together so the fish can turn while nearly stationary.
function angle(a,b){return atan2(sin(b-a),cos(b-a))}
const velocity=new Vector3()
function sample(points,u,p,v){
 const n=points.length,k=floor(u),i=(k%n+n)%n
 const f=u-k,g=1-f
 const a=points[(i+n-1)%n],b=points[i],c=points[(i+1)%n],d=points[(i+2)%n]
 const m=g*g*g/6,l=(4-6*f*f+3*f*f*f)/6,h=(4-6*g*g+3*g*g*g)/6,r=f*f*f/6
 const dm=-.5*g*g,dl=f*(1.5*f-2),dh=g*(2-1.5*g),dr=.5*f*f
 p.set(m*a[0]+l*b[0]+h*c[0]+r*d[0],m*a[2]+l*b[2]+h*c[2]+r*d[2],-m*a[1]-l*b[1]-h*c[1]-r*d[1])
 v.set(dm*a[0]+dl*b[0]+dh*c[0]+dr*d[0],dm*a[2]+dl*b[2]+dh*c[2]+dr*d[2],-dm*a[1]-dl*b[1]-dh*c[1]-dr*d[1])
 return b[3]-m*angle(a[3],b[3])+(h+r)*angle(b[3],c[3])+r*angle(c[3],d[3])
}

// A throw predicts a future bite on the unshifted route. Keep that
// lookup from evicting a swimming fish's chosen excursion twice per drop.
const routes=Array.from({length:10},()=>({}))
const forecasts=Array.from({length:10},()=>({}))
export function koiPose(t,o,j,agent){
 const plan=agent?.plan??0
 const now=t,previousX=o.position.x,previousZ=o.position.z
 const free=pulse(13,20,35,41,wrap(t,mealPeriod))
 if(agent)t+=free*agent.lag
 const side=j<5?1:-1,phase=(t-mealHold)*knots/mealPeriod
 const meal=koiInterest(t,j),beat=phase*Math.PI*2/knots
 // Let the head settle at the food patch. The shallow part of the
 // phase curve is staggered so fish don't all set off on the same beat.
 const wait=.5+.5*cos(j*2.47+floor(phase/knots+.5)*1.83)
 const lap=Math.round(phase/knots),local=phase-lap*knots
 const settle=ease(.62+.53*wait,3.62+.44*wait,Math.abs(local))
 const u=lap*knots+.21*sin(j*2.86)+settle*(local-.83*sin(beat)+.17*drift(.112*t,j))
 const route=(agent?routes:forecasts)[j],visit=floor(u/knots)
 if(route.visit!==visit||route.plan!==plan){
  route.plan=plan
  route.visit=visit
  route.points=excursion(visit,j,plan)
 }
 const p=o.position,v=velocity
 const heading=sample(route.points,u,p,v)
 p.x*=side
 if(agent){
  p.x+=.19*agent.side*free*(1-Math.abs(p.x)/5.6)
  p.y+=.069*agent.up*free
 }
 const explore=1-meal
 // The path can cross its first knot before a late arrival has stopped
 // swaying. Change the current only at the common, fully settled hold.
 const bow=.093*explore,curve=1.07*p.x+floor(phase/knots)*2.399
 p.z+=bow*sin(curve)
 p.y+=.038*explore*sin(t*.62+j*1.18)+.009*sin(3.45*t+1.81*j)*meal
 // Each bank chooses a different bend after each meal. The shifted
 // arcs remain nested and match the tangent out of the feeding area.
 const bend=2.12+.437*sin(visit*2.355+side*2.64),run=Math.abs(p.x)-bend,span=5.46-bend
 let turn=0
 if(run>0){
  const f=run/span,radius=-p.z-.63
  turn=1.556*f*(1+.58*f*(1-f))
  const tangent=1-(radius+.32)*1.556/span
  p.x=side*(bend+(radius+.32)*sin(turn)+run*tangent*(1-f)**4)
  p.z=-.63-radius*cos(turn)
 }
 let pitch=.82*atan2(v.y,hypot(v.x,v.z,.365))+.427*meal
 const yaw=atan2(sin(heading)-bow*1.07*cos(curve)*side*cos(heading),side*cos(heading))
 let facing=yaw-side*turn
 // Fan in towards the food on the approach, keeping the inner pair's
 // noses clear. Each fish has its own feeding angle and release time.
 // The horizontal shift is constant during the hold, so the pectorals
 // can scull without accidentally driving the tail at cruising speed.
 if(meal>0){
  const row=j%5,seed=j*2.39+lap*1.72
  const hold=pulse(2.22+.19*cos(seed),4.72+.28*sin(seed),
   8.54+.45*cos(seed),12.9+.38*sin(seed),wrap(t,mealPeriod))
  const inward=1.27-.221*row+.224*sin(seed+1.29)
  const sip=.5+.5*sin(1.93*t+seed+.67*sin(1.21*t+j))
  facing+=side*hold*(inward+.043*cos(1.18*t+seed))
  pitch+=hold*(.019+.105*sip+.029*sin(seed))
  p.x+=side*hold*(.081*sin(seed-.47)+(row===2?.067:0))
  p.z+=hold*.082*cos(seed+.76)
  p.y+=hold*(.009+.032*sip+.18*(.7-(agent?.length??.7)))
 }
 if(agent&&o===agent.o){
  // At the inside of a bend the spline can sweep through a wide angle
  // over a few centimetres. Carry the turn into the outgoing stroke.
  const dt=now-agent.koiTime
  agent.koiTime=now
  if(dt===0){facing=o.rotation.y;pitch=o.rotation.z}
  else if(dt>0&&dt<=.4){
   pitch=o.rotation.z+(pitch-o.rotation.z)*(1-Math.exp(-dt*3.72))
   const distance=hypot(p.x-previousX,p.z-previousZ)
   const limit=Math.min(1.8*dt,.32*dt+distance/(agent.length*.53))
   const ahead=angle(agent.aim,facing)/dt
   const wanted=angle(o.rotation.y,facing)*4.27
   const target=Math.max(-1.82,Math.min(1.82,wanted+1.3*ahead))
   agent.turn+=(target-agent.turn)*(1-Math.exp(-dt*7.1))
   agent.aim=facing
   facing=o.rotation.y+Math.max(-limit,Math.min(limit,dt*agent.turn))
  }else agent.aim=facing
 }
 o.rotation.set(.055*(1-.84*meal)*sin(t*.92+j),facing,pitch,'YZX')
}

// Follow the two front lanes in turn. While the carp gather the whole
// school stays in view, masking the handover even when seeking backwards.
export function koiPortrait(t,out,tracking,swim,pose,lengths){
 const group=pulse(.18,4.24,10.26,14.66,wrap(t,mealPeriod))
 const j=wrap(floor((t-mealHold)/mealPeriod),2)?9:4
 const width=lengths[j]*1.96
 tracking[1]=width*.565+(2.61-width*.565)*group
 tracking[2]=width+(4.96-width)*group
 out.set(0,1.573,-2.598)
 if(group===1)return out
 swim(t,pose,j)
 // Open the lens ahead of the pan. The near fish moves across the
 // image faster than the distant bank during a change of focus.
 const p=pose.position,follow=1-group*group
 out.x=p.x*follow
 out.y+=(p.y-out.y)*follow
 out.z+=(p.z-out.z)*(1-group)
 return out
}

// Goldfish forage in the lower water between the bank and the window.
// Each pair visits the glass half a lap apart, below the feeding koi.
export function goldfishPose(t,o,j){
 const pair=floor(j/2),seed=pair*2.39,side=j%2
 const current=flow(t,seed,.45),look=.491*current+seed+.27*side
 // Ease almost to a halt while inspecting the bed, then catch up.
 const u=current-1.04*sin(look)-.255*sin(2*look)
 const x=(pair-2)*1.728+.146*drift(.102*t,pair)
 // In the pond the long direction runs towards the viewer.
 crossing(o,u,seed+side,seed,1.665,.682+.037*side,x,1.11,.54,.28+.031*sin(seed),seed+side*Math.PI,.053,.081)
 const p=o.position
 p.set(p.z,p.y,-p.x)
 o.rotation.y+=Math.PI*.5
 o.rotation.z-=.13*(.5+.5*cos(look))**4
}
