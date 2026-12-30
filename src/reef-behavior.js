import {MathUtils,Vector3} from 'three'
import {arcState,swimArc,climb} from './swim-arc.js'
import {R,distance,expansion,floorY} from './course.js'
import {fishTemperament} from './fish-temperament.js'
import {reefProfiles} from './reef-profiles.js'

const {abs,sin,cos,floor,max,min,hypot}=Math
const {clamp}=MathUtils
// One steering body per resident or shoal. Local X follows the walkway,
// Z increases away from the pane and Y is relative to the home layer.
// Widths are half extents in metres, speeds in metres per second.
const profiles={
 'giant-grouper':{length:1.72,width:2.85,depth:1.41,radius:.84,rise:.72,pace:.46,rest:6,wait:10},
 napoleon:{length:1.36,width:3.26,depth:1.36,radius:.71,rise:.93,pace:.53,rest:2.7,wait:11},
 emperor:{length:.34,width:1.22,depth:.50,radius:.234,rise:.30,pace:.218,rest:2.4,wait:9},
 'emperor-young':{length:.078,width:.46,depth:.22,radius:.10,rise:.135,pace:.091,rest:1.55,wait:6},
 bannerfish:{width:1.7,depth:.81,radius:.298,rise:.43,pace:.306,rest:2.2,wait:7},
 'trench-silver':{width:2.12,depth:.9,radius:.55,rise:.51,pace:.462,rest:1.65,wait:12},
 'eel-catfish':{width:1.48,depth:.69,radius:.231,rise:.233,pace:.247,rest:3.4,wait:6},
 sardine:{width:3.36,depth:1.67,radius:.78,rise:1.13,pace:.782,rest:0,wait:0}
}
const hz=24,dt=1/hz,mask=63,stride=6
const flare=1.24,silverHeight=.711
const random=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
const reefSeed=(seed,station)=>(seed^Math.imul(Math.round(station*1000),1597334677))>>>0
const bedGap=profile=>profile.length ? .4+.376*profile.length : .43

// The low wall by the wreck can be under the tail while the centre is
// over open water. Bake a depth field once for each large resident, with
// enough run-up to rise *before* any of its collision probes reach a crest.
// The contact pass still has final authority over every rendered pose.
function reefFloor(a,bed){
 const {profile,station,x0,side}=a
 const scale=4,nx=Math.ceil(profile.width*scale),nz=Math.ceil(profile.depth*scale)
 const w=2*nx+1,h=2*nz+1
 const heights=new Float32Array(w*h)
 const reach=.4*profile.length,fall=.42/scale,gap=bedGap(profile)
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const u=(station+(i-nx)/scale)/R,r=R-x0-side*(j-nz)/scale
  const x=R-r*cos(u),z=-r*sin(u)
  let peak=bed.at(x,z)
  for(let k=0;k<12;k++){
   const angle=k*Math.PI/6
   peak=max(peak,bed.at(x+reach*cos(angle),z+reach*sin(angle)))
  }
  heights[j*w+i]=peak+gap
 }
 // Limit the approach grade in either direction. A quadratic spline
 // across the grid keeps velocity continuous over the cell boundaries.
 for(let j=0;j<h;j++){
  const row=j*w
  for(let k=row+1;k<row+w;k++)heights[k]=max(heights[k],heights[k-1]-fall)
  for(let k=row+w-2;k>=row;k--)heights[k]=max(heights[k],heights[k+1]-fall)
 }
 for(let k=w;k<w*h;k++)heights[k]=max(heights[k],heights[k-w]-fall)
 for(let k=w*h-w-1;k>=0;k--)heights[k]=max(heights[k],heights[k+w]-fall)
 return (x,z,y)=>{
  const u=clamp(nx+x*scale,.5,w-1.501),v=clamp(nz+z*scale,.5,h-1.501)
  const i=Math.round(u),j=Math.round(v),dx=u-i,dz=v-j
  const left=.5*(.5-dx)**2,right=.5*(.5+dx)**2,mid=1-left-right
  const back=.5*(.5-dz)**2,front=.5*(.5+dz)**2
  let ledge=0
  for(let l=-1;l<=1;l++){
   const k=(j+l)*w+i
   ledge+=(l<0?back:l>0?front:1-back-front)*(left*heights[k-1]+mid*heights[k]+right*heights[k+1])
  }
  const blend=max(0,.56-abs(ledge-y))
  return max(ledge,y)+blend*blend/2.24
 }
}

// Predators are the actual moving hulls from the previous completed frame.
// Measure from a capsule, so the approach is visible well before the centre
// of a large shark draws level. The contact solver handles the final gap.
function sense(a,world){
 const {p,station,side,x0,y0}=a
 const u=(station+p.x)/R,c=cos(u),s=sin(u),r=R-x0-side*p.z
 const x=R-r*c,z=-r*s,y=a.liftOver?a.liftOver(p.x,p.z,y0+p.y):y0+p.y
 let risk=0
 for(const item of world.obstacles){
  const {o,axis,predator}=item
  if(!predator||!o.visible)continue
  const len=o.scale.x
  let dx=x-o.position.x,dy=y-o.position.y,dz=z-o.position.z
  const lead=clamp(dx*axis.x+dy*axis.y+dz*axis.z,-.29*len,.55*len)
  dx-=lead*axis.x;dy-=lead*axis.y;dz-=lead*axis.z
  const reach=item.radius+(a.pack?2.45:1.72)
  const danger=1-(dx*dx+dy*dy+dz*dz)/(reach*reach)
  if(danger<=risk)continue
  risk=danger
  a.awayX=dx*s-dz*c
  a.awayZ=side*(dx*c+dz*s)
  a.awayY=dy
 }
 return risk
}

// Compare destinations for travel distance, heading, previous visits and
// depth. A forager favours lower patches, a grouper often returns to cover.
function choose(a,world,action){
 const {profile,p,goal,previous,pick}=a
 const {width,depth,rise}=profile
 const escape=action==='flee'
 const glass=action==='inspect'
 const shelter=action==='shelter'
 const forage=action==='forage'
 const dx=cos(a.yaw),dz=-sin(a.yaw)
 let best=-Infinity
 const lastX=goal.x,lastZ=goal.z
 for(let i=0;i<9;i++){
  let x=width*(pick()*1.86-.93),z=depth*(pick()*1.84-.92),y=rise*(pick()*1.84-.92)
  if(glass){
   x=clamp(distance(world.station,a.station)+x*.42,-width*.85,width*.85)
   z=-depth*(.54+.16*a.traits.curiosity+.22*pick())
   y=clamp(world.eye-a.y0+y*.44,-rise*.59,rise*.82)
  }else if(shelter){
   z=depth*(.35+.5*pick())
   y=-rise*(.14+.7*pick())
  }else if(forage)y=-rise*(.4+.52*pick())
  const ux=x-p.x,uz=z-p.z
  const d=max(.001,hypot(ux,uz))
  const forward=(ux*dx+uz*dz)/d
  let score=pick()*.63+min(d/width,1)*.7+.34*forward+.34*abs(y-p.y)/rise
  // Avoid orbiting an unreachable point inside the turning circle.
  if(d<profile.radius*1.68)score-=2
  // After a long bank, favour a straight pass or a bend the other way.
  // Abandon a missed feeding spot instead of looping around it again.
  if(!escape&&abs(a.sweep)>2.56){
   const turn=(ux*dz-uz*dx)/d
   score+=.95*forward-1.19*turn*Math.sign(a.sweep)
  }
  if(hypot(x-previous.x,z-previous.z)<profile.radius)score-=.52
  if(escape){
   const dot=(ux*a.awayX+uz*a.awayZ+(y-p.y)*a.awayY)/(1+hypot(a.awayX,a.awayZ,a.awayY))
   score+=2.75*dot/width
  }
  if(world?.bed){
   const u=(a.station+x)/R,r=R-a.x0-a.side*z
   const bottom=world.bed.at(R-r*cos(u),-r*sin(u))
   const clearance=bottom+bedGap(profile)-a.y0
   score-=min(3,2*max(0,clearance-y))
   y=max(y,min(rise,clearance))
  }
  if(score>best){best=score;goal.set(x,y,z)}
 }
 if(a.silver)goal.y=max(goal.y,a.minLayer)
 previous.set(lastX,0,lastZ)
 a.action=action
 a.nearest=Infinity
 a.pace=escape?profile.pace*1.57:a.cruise*(action==='glide'?.64:forage?.69:glass?.82:.84+.36*pick())
 a.due=a.clock+(escape?1.72+pick():2.1+min(7,hypot(goal.x-p.x,goal.z-p.z)/a.pace)+pick()*2.6)
 if(glass)a.nextVisit=a.clock+18-10*a.traits.curiosity+10*pick()
}

function decide(a,world){
 const {clock,pick,profile,p,traits}=a
 if(world?.obstacles&&clock>=a.safeAfter&&sense(a,world)>.25-.16*traits.caution){
  choose(a,world,'flee')
  a.safeAfter=a.due+2.6
  return
 }
 if(a.action==='rest'&&clock<a.due)return
 const range=hypot(a.goal.x-p.x,a.goal.z-p.z)
 a.nearest=min(a.nearest,range)
 const passed=a.nearest<1.66*a.radius&&range>a.nearest+.18*a.radius
 const circling=abs(a.sweep)>3.83&&a.action!=='flee'
 const done=range<a.radius*.86||passed||circling||clock>=a.due
 if(!done)return
 if(profile.rest&&clock>=a.nextRest&&a.action!=='flee'){
  a.action='rest'
  a.due=clock+profile.rest*(.72+.48*traits.rest+.42*pick())
  a.nextRest=a.due+profile.wait*(1.15-.36*traits.rest+.36*pick())
  a.goal.copy(p)
  return
 }
 const visit=world?.station!=null&&clock>=a.nextVisit&&world.offset*a.side>.44&&
    abs(distance(world.station,a.station)-p.x)<2.8
 let next
 if(visit&&!a.silver&&pick()<.59+.4*traits.curiosity-.16*traits.caution)next='inspect'
 else if(a.silver)next=pick()<.15+.2*traits.rest?'glide':'cruise'
 else if(a.kind==='giant-grouper')next=pick()<.55?'shelter':'patrol'
 else next=pick()<(a.cats?.78:.51)?'forage':'explore'
 choose(a,world,next)
 if(circling){
  a.helm=0
  a.sweep=Math.sign(a.sweep)*2.68
 }
}

function integrate(a,world){
 a.clock+=dt
 if(a.frame%4===a.phase)decide(a,world)
 const {p,goal}=a
 const wait=a.action==='rest'
 const speed=wait?.004:a.pace
 const step=swimArc(a,p,wait?cos(a.yaw):goal.x-p.x,wait?-sin(a.yaw):goal.z-p.z,speed,dt)
 if(a.turn*a.sweep<0&&abs(a.bend)>.11)a.sweep=0
 a.sweep+=dt*a.turn
 const limit=.44*step+.0005
 p.y+=clamp(dt*climb(a,dt,(goal.y-p.y)*.86),-limit,limit)
 // A change of intent must not kick the outer fish sideways. Carry the
 // expansion velocity through a critically damped opening and recovery.
 const flee=a.action==='flee'
 const target=flee?flare:a.action==='forage'?1.08:wait?.91:1
 const rate=flee?2.86:1.48,decay=Math.exp(-rate*dt)
 const gap=a.spread-target,drift=a.spreadRate+rate*gap
 a.spread=target+(gap+drift*dt)*decay
 a.spreadRate=(a.spreadRate-rate*drift*dt)*decay
 a.swim+=dt*min(1.35,a.speed/a.profile.pace)
 a.frame++
 record(a,a.frame,p.x,p.y,p.z)
}

function record(a,frame,x,y,z){
 const at=(frame&mask)*stride,h=a.trail
 h[at]=x;h[at+1]=y;h[at+2]=z;h[at+3]=a.spread
 h[at+4]=a.yaw;h[at+5]=frame<0?frame*dt*a.speed/a.profile.pace:a.swim
}

function start(a,t){
 const {profile,p,goal}=a
 const pick=a.pick=random(a.seed)
 a.phase=floor(pick()*4)
 a.clock=a.frame=a.swim=0
 a.origin=a.last=t
 a.spread=1
 a.spreadRate=0
 a.nearest=Infinity
 a.speed=a.pace=profile.pace*(.79+.25*pick())
 a.safeAfter=a.nextVisit=0
 a.nextRest=4+pick()*profile.wait
 a.action=a.silver?'cruise':'explore'
 a.helm=a.bend=a.turn=a.pitch=a.lift=a.sweep=0
 // Stagger the first pass, retaining the side-on opening for the two
 // large residents and a clear view of the front of the school.
 const dir=a.pack&&pick()<.5?-1:1
 p.set(-dir*profile.width*(.04+.18*pick()),profile.rise*(pick()-.43),
       profile.depth*(a.pack?pick()-.5:.29+.28*pick()))
 a.yaw=(dir>0?0:Math.PI)+.27*(pick()-.5)
 a.previous.copy(p)
 goal.set(dir*profile.width*(.56+.31*pick()),profile.rise*(1.8*pick()-.91),profile.depth*(pick()-.84))
 if(a.silver)goal.y=max(goal.y,a.minLayer)
 a.due=2+1.46*profile.width/profile.pace
 for(let i=-mask;i<=0;i++)record(a,i,p.x+i*dt*a.speed*cos(a.yaw),p.y,p.z-i*dt*a.speed*sin(a.yaw))
}

export function reefPilot(kind,station,x0,y0,seed=0){
 const profile=profiles[kind]??reefProfiles[kind]?.swim
 if(!profile)return null
 const pool={x:0,width:profile.width,back:-profile.depth,front:profile.depth}
 const a={
  ...arcState(profile.radius,pool),profile,kind,station,x0,y0,side:Math.sign(x0),
  pack:!profile.length,cats:kind==='eel-catfish',silver:kind==='sardine',
  seed:reefSeed(seed,station),floor:floorY(station),hall:expansion(station),
  drift:min(1,(reefProfiles[kind]?.length??.2)*5),
  p:new Vector3(),goal:new Vector3(),previous:new Vector3(),trail:new Float64Array(stride*(mask+1))
 }
 a.traits=fishTemperament(a.seed)
 a.cruise=profile.pace*(.92+.16*a.traits.activity)
 a.minLayer=-profile.rise
 start(a,0)
 return a
}

// Advance only once per simulation frame. A hunt, a camera and hundreds of
// followers can query the same trail without consuming another decision.
export function advancePilot(a,t,world){
 if(!a.pack&&!a.liftOver&&world?.bed)a.liftOver=reefFloor(a,world.bed)
 if(t===a.last)return
 if(t<a.last){start(a,t);return}
 if(t-a.last>.5){
  // A long gallery visit or seek never creates a backlog on re-entry.
  a.origin+=t-a.last
  a.last=t
  return
 }
 a.last=t
 while(a.frame+1e-8<(t-a.origin)*hz)integrate(a,world)
}

// Blend the incoming and outgoing chord at each sample. Sampling one
// tick behind the pilot leaves both tangents available even at 144 Hz.
function curve(h,i,j,w,edge){
 if(edge||w>=1)return h[i]+(h[j]-h[i])*w
 const first=h[i>=stride?i-stride:i+mask*stride]
 const last=h[j<mask*stride?j+stride:j-mask*stride]
 const rise=h[j]-h[i]
 const a=.5*(h[j]-first)-rise,b=rise-.5*(last-h[i])
 return h[i]+w*(rise+(1-w)*(a+w*(b-a)))
}

// Read a delayed position. The short forward extrapolation is only for
// an initial tangent, never a request to advance the simulation clock.
export function pilotPoint(a,t,out,f){
 const {silver,cats,station,x0,y0,side,trail}=a
 const delay=f?f.lag:0
 const frame=(t-a.origin-delay)*hz-1
 const k=clamp(floor(frame),a.frame-mask,a.frame-1)
 const i=(k&mask)*stride,j=((k+1)&mask)*stride,w=clamp(frame-k,0,4)
 // Never wrap into old samples when a camera requests a future tangent.
 const edge=k>=a.frame-1||k<=a.frame-mask
 let x=curve(trail,i,j,w,edge),y=curve(trail,i+1,j+1,w,edge),z=curve(trail,i+2,j+2,w,edge)
 if(f){
  const spread=curve(trail,i+3,j+3,w,edge)
  const flick=(trail[i+5]+(trail[j+5]-trail[i+5])*w)*f.pace+f.phase
  // Trail the turn actually taken. A fixed offset along the window would
  // subtract from the delay in one direction and compress the whole shoal.
  if(silver){
   const turn=curve(trail,i+4,j+4,w,edge)
   const dx=cos(turn),dz=-sin(turn)
   const along=f.lane+.045*sin(flick),cross=f.cross+.052*cos(flick*.83)
   x+=(along*dx-cross*dz)*spread
   z+=(cross*dx+along*dz)*spread
  }else{
   // Patches forage side by side across the ledge, then hold position.
   x+=f.lane*spread+.043*a.drift*sin(flick)
   z+=f.cross*spread+.04*a.drift*cos(.83*flick)
   y+=floorY(station+x)-a.floor
   z+=max(0,expansion(station+x)-a.hall)
  }
  y+=(silver?silverHeight:cats?.302:.658)*f.y*spread+(cats?.026:.044)*a.drift*sin(.78*flick)
 }
 const s=station+x
 const r=R-x0-side*z
 return out.set(R-r*cos(s/R),a.liftOver?a.liftOver(x,z,y0+y):y0+y,-r*sin(s/R))
}

export function joinPilot(g,seed){
 const a=g.pilot=reefPilot(g.kind,g.s0,g.x0,g.y0,seed)
 const groupSeed=a?.seed??reefSeed(seed,g.s0)
 const span=g.span??(a?.silver?1.52:a?.cats?.854:1.05)
 // Keep offsets fixed for the lifetime of a fish, even when it leaves view.
 for(const [i,f] of g.members.entries()){
  f.traits=fishTemperament(groupSeed,i+1)
  const {activity,curiosity,caution,rest}=f.traits
  if(f.beat!=null)f.beat*=.94+.12*activity
  if(!a)continue
  // Allow even the lowest sardine to finish a dive during a full split.
  if(a.silver)a.minLayer=max(a.minLayer,.18-a.y0-silverHeight*f.y*flare)
  const rank=clamp(f.u/span,-1,1)
  const delay=.03*(caution-curiosity)
  f.lag=a.silver?.07+(1-rank)*1.123+.061*(1+sin(f.phase))+delay:.54-.27*rank+.18*sin(f.phase)+delay
  f.lane=(a.silver?.116:.599)*rank*span
  f.cross=f.x*(a.silver?-.65*Math.sign(cos(a.yaw)):.635)
  if(g.kind==='foxface'){
   f.lane=i?-.18:.18
   f.cross=i?.105:-.105
   f.lag=i?.58:.095
  }
  f.pace=(a.silver?1.19:a.cats?1.12:.89)+.18*sin(f.phase*7)+.07*(activity-rest)
 }
 if(a?.silver)a.goal.y=max(a.goal.y,a.minLayer)
}
