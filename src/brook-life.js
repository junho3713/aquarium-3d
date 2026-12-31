import {Vector3,Vector4,MathUtils} from 'three'
import {arcState,swimArc,climb} from './swim-arc.js'
import {wrap} from './brook-kit.js'
import {strikes} from './brook-weather.js'
import {fishTemperament} from './fish-temperament.js'

const {abs,atan2,min,max,exp,hypot,sin,cos,PI}=Math
const {clamp,smoothstep}=MathUtils
// The two sides of the viewing pane are rocky. Chubs can cross above
// the stones. Trout and ayu use the longer channel behind them.
const channel={x:0,width:7.12,back:-4.19,front:-1.03,bank:3.78,shelf:-2.32}
const shallows={x:0,width:7.66,back:-4.14,front:-.446}
const limits={ayu:[.875,1.443],amago:[.737,1.282],chub:[1.047,1.529]}
// Minimum time swimming between holds, then the range of hold times.
const rest={amago:[7,7,16],ayu:[8,4,10],chub:[6,3,8]}
const reach={ayu:2.76,amago:3.52,chub:3.62}

// A room owns the behaviour state. All decisions use one snapshot;
// moving the camera, pausing or skipping a room never advances a route.
export function brookLife(seed=4281,climate){
 const population=seed
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const between=(a,b)=>a+(b-a)*random()
 const fish=[],schools=[],bottom=[],giants=[]
 const splashes=strikes.map(([which,at,x,z],i)=>({which,at,origin:{x,z},entry:!i||which!==strikes[i-1][0]}))
 const activeSplashes=[]
 const foragers=[null,null],meal=[2.7,6.4]
 const mayfly=new Vector4(0,0,0,0),sip=new Vector4(0,0,0,0)
 let riser,landing=0,nextRise=1.2,ringAt=-Infinity
 let time=0,last,previousEye,until=0

 function swimmer(kind,home,size,group){
  const p=new Vector3(...home)
  const traits=fishTemperament(population,fish.length)
  const band=group==null?null:schools[group]??(schools[group]={
   x:p.x,y:p.y,z:p.z,near:p.z> -2,next:0,bold:random(),pace:1,leader:p,kind,
   outer:abs(p.x),shore:abs(p.x)>4||kind==='chub'?Math.sign(p.x):0,visit:between(1,11)
  })
  if(band)band.outer=max(band.outer,abs(p.x))
  const a={...arcState(.84*size,kind==='chub'?shallows:channel),kind,size,band,home:p.clone(),p,goal:p.clone(),v:new Vector3(),wish:new Vector3(),
   restAfter:fish.length%6,ready:0,mode:'cruise',brave:random(),yaw:kind==='ayu'||p.x<0?PI:0,pitch:0,bank:0,
   phase:between(0,6.28),pace:1,traits,alarm:0,scatterUntil:0,awayX:0,awayZ:0,offset:band?p.x-band.leader.x:0}
  a.fry=kind==='chub'&&size<.12
  fish.push(a)
  return a
 }
 function bottomDweller(kind,x,y,z,yaw,size=.18){
  const a={...arcState(.64*size,{x,width:.339,back:-.721,front:-.368}),kind,x,y,z,yaw,p:new Vector3(x,y,z),goal:new Vector3(x,y,z),from:new Vector3(),
   size,start:0,end:0,ready:random()*3,effort:0}
  bottom.push(a)
  return a
 }
 function salamander(x,z,yaw,size){
  const a={x,z,yaw,size,at:0,side:0,from:0,to:0,start:0,end:0,ready:between(1,5),
   attention:0,look:0,drive:0,heading:yaw,phase:0,startHeading:yaw,turn:0,strides:0,feet:null}
  giants.push(a)
  return a
 }

 // Choose a new pool, a rest or an approach. Bold schools investigate
 // visitors. A fast pass makes the fish that can see it seek cover.
 function chooseSchool(b,visitor,near,shock){
  const startle=near&&shock&&abs(visitor-b.leader.x)<1.74&&b.leader.z> -1.91
  if(time<b.next&&!startle)return
  const curious=near&&abs(visitor-b.leader.x)<3.7&&random()<.3+.53*b.bold
  b.near=!startle&&(curious||(!b.near&&random()<.88)||random()<.26)
  b.x=curious?visitor:b.leader.x+between(-2.81,2.81)
  b.z=b.near?between(-1.4,-.59):between(-3.48,-2.18)
  const [low,high]=limits[b.kind]
  b.y=startle?low:between(low,high)
  b.pace=startle?1.39:between(.69,1.06)
  b.next=time+between(4.6,9.2)
  if(!startle&&b.shore&&time>b.visit){
   // Send the outer band to a bank between visitor approaches. The
   // front passage is only deep enough for the high-swimming chubs.
   const surface=b.kind==='chub'
   b.x=b.shore*(surface?7.18:6.68,surface?7.58:7.04)
   b.z=surface?between(-.89,-.51):between(-4.11,-3.72)
   b.y=surface?between(1.4,1.51):between(.99,1.32)
   b.pace=1.13
   b.next=time+between(9.5,13.4)
   b.visit=b.next+between(14,30)
  }
 }

 // One chub investigates a shrimp patch at a time per bank. The
 // descent only starts when the fish is clear of the middle school.
 function forage(i){
  let a=foragers[i]
  const x=i?2.71:-2.71
  if(!a){
   if(time<meal[i])return
   let score=Infinity
   for(const f of fish){
    if(f.kind!=='chub'||f.fry||f===riser||f.alarm>time||f.home.x*x<0)continue
    const d=abs(f.p.x-x)+.34*abs(f.p.z)+random()*.73
    if(d<score){a=f;score=d}
   }
   if(!a)return
   foragers[i]=a
   a.mode='approach'
   a.goal.set(x,1.341,-.672)
   a.ready=time+9
   a.pace=1.21
  }
  if(a.mode==='approach'&&a.p.distanceToSquared(a.goal)<.311&&a.p.z> -1.09){
   a.mode='feed';a.goal.y=.665;a.ready=time+3.4
  }else if((a.mode==='feed'&&a.p.y<.73)||a.ready<time){
   if(a.mode==='return'||a.mode==='approach'){
    foragers[i]=null
    meal[i]=time+between(4.7,11.1)
    a.mode='cruise';a.ready=0
   }else{
    a.mode='return';a.goal.set(x+.57*cos(a.yaw),1.467,-1.29);a.ready=time+3.8
   }
  }else if(a.mode==='return'&&a.p.y>1.435)a.ready=0
 }

 // A mayfly lands on the surface, then sinks. Only nominate an
 // adult already facing open water, and never move it to force a catch.
 function rise(){
  const calm=climate.weights.w<.24&&climate.sky.w<.34
  if(!riser&&time>=nextRise&&calm){
   nextRise=time+.65
   let best=-Infinity
   for(const a of fish){
    if(a.kind!=='chub'||a.fry||a.grip||foragers.includes(a)||a.alarm>time||a.p.y<1.31)continue
    const x=a.p.x+.8*cos(a.yaw),z=a.p.z-.8*sin(a.yaw)
    if(abs(x)>6.4||z>-.75||z< -3.84||abs(x-a.home.x)>3.37)continue
    const score=a.p.y-.068*abs(a.turn)-.028*abs(z+1.65)-.014*abs(x)
    if(score<=best)continue
    best=score
    riser=a
    mayfly.set(x,1.65,z,0)
   }
   landing=time
  }
  const a=riser
  if(a){
   const age=time-landing
   mayfly.y=1.656+.183*(1-smoothstep(age,0,.65))-.136*smoothstep(age,.83,1.35)
   mayfly.w=smoothstep(age,0,.23)*(1-smoothstep(age,1.83,2.36))
   const snout=.49*a.size
   const dx=mayfly.x-a.p.x-snout*cos(a.yaw)*cos(a.pitch)
   const dz=mayfly.z-a.p.z+snout*sin(a.yaw)*cos(a.pitch)
   const dy=mayfly.y-a.p.y-snout*sin(a.pitch)
   const caught=calm&&!a.grip&&a.alarm<=time&&dx*dx+dy*dy+dz*dz<.036**2
   if(caught){
    ringAt=time
    sip.set(mayfly.x,mayfly.z,0,1)
   }
   if(caught||!calm||a.alarm>time||a.grip||age>2.36){
    if(a.mode==='rise')a.ready=0
    riser=null
    mayfly.w=0
    nextRise=time+(caught?10.3:5.7)
   }
  }
  sip.z=clamp(time-ringAt,0,1)
  sip.w=1-smoothstep(sip.z,.06,1)
 }

 // Read the tracked entry points once per decision tick. A bird lifting
 // out of the water can cause a splash but casts no incoming shadow.
 function observeBirds(clocks){
  activeSplashes.length=0
  if(!clocks)return
  for(const cue of splashes){
   const c=clocks[cue.which]
   let age=wrap(last+c.offset-cue.at,c.period)
   if(cue.entry&&age>c.period-.56)age-=c.period
   if(age>=.3)continue
   cue.age=age
   cue.point=c.splashes?.get(cue.at)??cue.origin
   activeSplashes.push(cue)
  }
 }
 function avoidBird(a){
  if(a.scatterUntil>time)return 1-smoothstep(time,a.scatterUntil-.86,a.scatterUntil)
  const {p,traits:{caution}}=a
  for(const {point,age} of activeSplashes){
   const dx=p.x-point.x,dz=p.z-point.z
   const u=dx/1.63,v=dz/1.4
   if(abs(u)>=1||abs(v)>=1)continue
   // The hunting bird already signals its chosen fry at commitment.
   // Preserve that short, last-moment dart and the actual bill contact.
   if(a.fry){
    if(age>=0){
     a.alarm=time+1.31
     a.goal.x=p.x+(dx<0?-1:1)*1.21
     a.goal.z=p.z+(dz<0?-.88:.88)
    }
    continue
   }
   if(a.alarm>time||u*u+v*v>=1)continue
   let strength=1
   if(age<0){
    // Nearest, most exposed fish begin to bank first. Leave the
    // surface feeder committed until it hears the splash.
    if(a===riser)continue
    const light=smoothstep(p.y,.95,1.45)*(1-smoothstep(dx*dx+dz*dz,.14,2.24))
    const lead=(.33+.23*caution)*light
    if(-age>=lead)continue
    strength=.69*light*smoothstep(age,-lead,0)
   }else{
    // Keep one heading through the burst, even as the bird breaks
    // the surface again. Rejoin the moving school over the last beat.
    a.alarm=a.scatterUntil=time+1.2+.34*caution
   }
   // A fish directly underneath keeps moving forward. Elsewhere
   // its heading breaks the symmetry without aiming at the splash.
   const distance=hypot(dx,dz)
   const bias=distance<.02?.24:min(.24,.62*distance)
   const xAway=dx+bias*cos(a.yaw),zAway=dz-bias*sin(a.yaw)
   const scale=1/hypot(xAway,zAway)
   a.awayX=xAway*scale
   a.awayZ=zAway*scale
   return strength
  }
  return 0
 }

 function decide(a,visitor,near,shock){
  const {p,home,goal,kind,band}=a
  const cold=climate?.weights.w??0
  const {curiosity,caution,activity,rest:linger}=a.traits
  const feeding=a===foragers[0]||a===foragers[1]
  const [low,high]=limits[kind]
  let scatter=0
  if(!feeding){
   const glance=abs(visitor-p.x)
   const shy=near&&shock&&glance<1.13+1.04*caution&&p.z> -1.86
   if(shy){
    a.scatterUntil=0
    if(a.alarm<time)a.alarm=time+.91+.62*caution
   }
   scatter=avoidBird(a)
   if(a.alarm>time){
    a.mode='escape';a.ready=a.alarm;a.pace=1.65
    if(scatter){
     a.pace=.91+.74*scatter
     if(band){
      goal.x=band.leader.x+.34*(band.x-band.leader.x)+a.offset*.74
      goal.z=band.leader.z+.34*(band.z-band.leader.z)
      goal.y=band.y
     }
    }else{
     if(shy)goal.z=-3.17
     goal.y=low+.038
    }
   }else if(a===riser){
    a.mode='rise';a.ready=time+.23;a.pace=1.07
    goal.set(mayfly.x,1.582,mayfly.z)
   }else if(time>=a.ready){
    a.ready=time+between(1.4,4.7)
    a.pace=between(.58,1.14)*(.8+.4*activity)
    // Rest individually. The scouts keep moving until they reach
    // the end of the bank, so resting fish never stall a whole shoal.
    const scouting=band&&abs(band.x)>6.28&&abs(p.x)<6.45
    if(!scouting&&time>=a.restAfter&&random()<(kind==='amago'?.52:.27)*(.6+.8*linger)+cold*.21){
     a.mode='hold'
     goal.copy(p)
     const [gap,lo,hi]=rest[kind]
     a.ready=time+(lo+(hi-lo)*(.55*random()+.45*linger))*(1+.63*cold)
     a.restAfter=a.ready+gap+4*(1-linger)
    }else if(a.fry){
     // Young chubs work the slower water under the overhanging branch.
     // A bird chooses among these residents; none is sent towards its bill.
     a.mode='explore'
     goal.set(home.x+between(-1.26,1.26),between(1.14,1.52),between(-3.91,-1.53))
     a.ready=time+between(2.9,6.1)
    }else if(band){
     a.mode='follow'
     const lead=band.leader===p
     const join=lead?1:between(.45,.92)
     goal.x=band.leader.x+(band.x-band.leader.x)*join+a.offset*.74+between(-.45,.45)
     goal.z=band.leader.z+(band.z-band.leader.z)*join+between(-.46,.46)
     if(near&&glance<2.8&&band.near)goal.z+=.46*(curiosity-.5)
     if(abs(band.x)>6.28){
      // Stagger the followers along the bank. The outer fish rounds
      // the corner first instead of packing the entire shoal into it.
      const trail=min(2.32,band.outer-abs(home.x))
      goal.x=band.x-Math.sign(band.x)*(trail+between(-.18,.18))
      goal.z=band.z+(kind==='chub'?-1:1)*(.46*trail+between(-.13,.32))
     }
     // Keep a preferred layer within the group through small course changes.
     goal.y=clamp(band.y+.17*(a.brave-.5)+between(-.065,.065),low,high)
     a.pace*=band.pace
     a.ready=time+between(.78,2.46)
    }else{
     const glass=near&&glance<2.8&&random()<.19+.68*curiosity
     a.mode=glass?'inspect':'explore'
     goal.x=glass?visitor+between(-.61,.61):home.x+between(-2.73,2.73)
     goal.z=glass||p.z< -2.36?between(-1.54,-1.03):between(-3.52,-1.89)
     goal.y=glass?between(.98,high):between(low,high)
     a.ready=time+between(3.2,6.3)
    }
   }
  }
  const limit=reach[kind],rim=a.pool.width-.06
  if(!feeding)goal.x=clamp(goal.x,max(-rim,home.x-limit),min(rim,home.x+limit))
  const edge=smoothstep(max(abs(goal.x),abs(p.x)),3.14,3.74)
  const front=a.pool.front-(kind==='chub'?0:1.55*edge)
  goal.z=clamp(goal.z,a.pool.back+.04,front)
  const w=a.wish.subVectors(goal,p)
  const quiet=a.mode!=='escape'&&a.mode!=='rise'&&!feeding
  const cap=(a.fry?.339:kind==='amago'?.54:kind==='chub'?.61:.492)*a.pace*(quiet?1-.31*cold:1)
  if(quiet&&cold>0&&a.mode!=='hold')w.y-=.14*cold*smoothstep(p.y,low,high)
  // Arrive and coast. A short overshoot must not create a new target
  // just behind the tail, especially during a rest or a dive.
  const distance=hypot(w.x,w.z)
  if(a.mode==='hold'||distance<a.size*(a===riser?.67:.61)){
   w.x=w.z=0
   if(!feeding&&a!==riser&&a.mode!=='escape'&&a.mode!=='hold'){
    a.mode='hold'
    goal.y=p.y+.24*(goal.y-p.y)
   }
  }else{
   const thrust=min(a===riser?1.65:1.85,cap/distance)
   w.x*=thrust;w.z*=thrust
  }
  w.y*=feeding||a===riser?1.68:1.06
  if(scatter){
   w.x+=scatter*(a.awayX*cap-w.x)
   w.z+=scatter*(a.awayZ*cap-w.z)
   w.y+=scatter*(min(-.084,low-p.y)-w.y)
  }
  // Steer before two routes meet, with vertical separation where
  // the available water permits. Avoid a discontinuous left/right
  // choice when two noses meet exactly head-on.
  for(const b of fish){
   if(a===b||b.grip||abs(p.x-b.p.x)>1.26||abs(p.y-b.p.y)>.77)continue
   const x=p.x-b.p.x+.49*(a.v.x-b.v.x)
   const z=p.z-b.p.z+.49*(a.v.z-b.v.z)
   const y=p.y-b.p.y+.32*(a.v.y-b.v.y)
   const space=(a.size+b.size)*.62+.213
   const d=x*x+z*z+y*y
   if(d>=space*space)continue
   const push=(feeding?.19:1)*(1-d/(space*space))**2*1.68/Math.sqrt(.012+d)
   w.x+=x*push
   w.z+=z*push
   w.y+=.81*(y+.122*(a.brave-b.brave))*push
  }
  if(a.mode!=='hold'&&kind!=='chub'&&abs(p.x)>3.03&&p.z> -2.59){
   w.x-=Math.sign(p.x)*.39*smoothstep(abs(p.x),3.03,3.73)
   w.z-=.38*smoothstep(abs(goal.x),3.03,3.73)
  }
  const factor=min(1,cap*(feeding?1:1.2)/max(.001,hypot(w.x,w.z)))
  w.x*=factor;w.z*=factor
  w.y=clamp(w.y,feeding?-.385:-.212,feeding?.362:.203)
 }

 function roam(a,visitor,near,shock){
  const {kind,p,goal}=a
  const crab=kind==='river-crab',prawn=kind==='river-shrimp',snail=kind==='river-snail'
  const danger=prawn&&(a.dodge||foragers.some(f=>f&&f.p.y<.94&&p.distanceToSquared(f.p)<.305))
  if(time<a.end||(time<a.ready&&!danger))return
  a.dodge=false
  a.from.copy(p)
  a.start=time
  const flee=danger||near&&shock&&abs(p.x-visitor)<.98
  const reach=snail?.007:prawn?.039:crab?.096:.317
  const run=danger?-.082:between(-reach,reach)
  goal.set(a.x+run,a.y,a.z+between(-reach*.26,reach*.26))
  if(crab)goal.z+=between(-.103,.211)
  if(kind==='sculpin')goal.z+=between(-.139,.016)
  a.flee=danger
  a.end=time+(snail?between(9,18):prawn&&flee?.464:crab?between(1.7,4.5):kind==='sculpin'?between(1.27,2.11):between(.65,1.57))
  a.ready=a.end+(kind==='sculpin'?between(9,26):between(1.24,crab?5.8:4.8))
 }
 function crawl(g,visitor,near){
  const prey=foragers[g.x>0?1:0]
  const watch=prey&&prey.p.y<1.25
  g.look=watch?Math.sign(g.x)*.83:near?clamp((visitor-g.x)*.431,-1,1):0
  if(time<g.ready)return
  g.from=g.at
  g.to=g.at>.164?between(-.22,.027):between(.186,.363)
  g.side=between(-.139,.126)
  g.start=time
  const travel=abs(g.to-g.from)
  g.end=time+travel*between(8,13)
  g.startHeading=g.heading
  const steering=.39*travel/g.size
  g.turn=clamp(g.yaw+g.side-g.heading,-steering,steering)
  g.strides=max(2,Math.ceil(travel/(.058*g.size)))
  g.ready=g.end+between(3.03,12.81)*(1+1.4*(climate?.weights.w??0))
 }

 // Alternate diagonal supports at whole strides of actual travel.
 // The first and last swings are half-steps, so all four feet are
 // planted beneath the body before and after even a short retreat.
 function walk(g,u){
  const travel=g.to-g.from
  g.at=g.from+u*travel
  g.heading=g.startHeading+u*g.turn
  g.drive=4*u*(1-u)
  const q=u*g.strides,step=Math.round(q)
  g.phase=PI*q*(travel<0?-1:1)
  if(!g.feet)return
  if(!g.drive){
   for(const foot of g.feet)foot.set(0,0,0,0)
   return
  }
  const swing=smoothstep(q,max(0,step-.5),min(g.strides,step+.5))
  const from=max(0,step-1),to=min(g.strides,step+1)
  const angle=g.heading-g.yaw,c=cos(angle),s=sin(angle)
  for(let i=0;i<4;i++){
   const pair=i===0||i===3?0:1
   const moving=(step&1)===pair
   const anchor=moving?from+(to-from)*swing:step
   const lift=moving?4*swing*(1-swing):0
   // Convert the footprint from its fixed position and bearing on
   // the gravel to the current body frame. The toes rotate with it.
   const delta=anchor/g.strides-u,dx=travel*delta/g.size
   const spread=(i%2?.005:-.005)*lift
   g.feet[i].set(dx*c,lift*(i<2?.019:.016),dx*s+spread,g.turn*delta)
  }
 }

 function advance(a,dt){
  const {v,p,wish:w}=a
  const x=p.x,z=p.z
  a.prevX=x;a.prevZ=z;a.prevYaw=a.yaw
  swimArc(a,p,w.x,w.z,hypot(w.x,w.z),dt)
  v.x=(p.x-x)/dt;v.z=(p.z-z)/dt
  a.bank+=(.088*a.turn-a.bank)*(1-exp(-dt*5))
  // Anticipate the central slab and high stones at the two ends. Use
  // the actual climb for body pitch so it leads smoothly into a glide.
  const nx=p.x+.53*v.x,nz=p.z+.53*v.z
  const mound=1-smoothstep(hypot(nx-clamp(nx,-.33,.54),nz+1.413),.626,1.49)
  const bank=smoothstep(abs(nx),3.65,5.26)*smoothstep(nz,-2.97,-2.17)
  const low=a.kind==='chub'?.665:.759
  const floor=max(low+(.956-low)*mound,low+(1.386-low)*bank,low+.134*smoothstep(abs(nx),6.24,6.93))
  const dive=a.mode==='feed'||a.mode==='return'||a.mode==='rise'
  a.floor=floor
  v.y=climb(a,dt,min(w.y,(1.529-p.y)*3.47),dive,(floor-p.y)*3.47)
  p.y+=dt*v.y
  a.phase+=dt*(2.65+v.length()*21.7+abs(a.bank)*10)
 }
 function separate(){
  // Resolve the last few millimetres in three dimensions. A crossing
  // at a different depth should never throw both fish sideways.
  let contacts=0
  for(let i=0;i<fish.length;i++){
   const a=fish[i],p=a.p
   if(a.grip)continue
   for(let j=0;j<i;j++){
    const b=fish[j],q=b.p
    if(b.grip)continue
    const x=p.x-q.x
    if(abs(x)>.46||abs(p.y-q.y)>.46)continue
    const z=p.z-q.z,y=p.y-q.y,d=p.distanceToSquared(q),r=.5*(a.size+b.size)+.024
    if(d>=r*r)continue
    contacts++
    const step=.5*(r/Math.sqrt(max(d,.000001))-1)
    // Do not push a neighbour down into the rock beneath its route.
    p.y+=clamp(y*step,min(0,a.floor-p.y),max(0,1.534-p.y))
    q.y+=clamp(-y*step,min(0,b.floor-q.y),max(0,1.534-q.y))
    const gap=r*r-(p.y-q.y)**2,across=x*x+z*z
    if(across<gap){
     const push=.5*(Math.sqrt(gap/max(across,.000001))-1)
     p.x+=x*push;q.x-=x*push
     p.z+=z*push;q.z-=z*push
    }
   }
  }
  return contacts
 }
 // After a meal an empty slot can rejoin the population from cover.
 // Keep it out of the steering and collision lists until then.
 function active(a){
  if(!a.grip)return true
  if(a.restock==null||time<a.restock)return false
  if(a.fry){
   a.p.set(a.home.x,.99,-4.03)
   if(fish.some(b=>!b.grip&&b.p.distanceToSquared(a.p)<.14))return false
   a.mode='cruise'
   a.yaw=-PI/2
   a.goal.copy(a.p)
   a.v.set(0,0,0);a.wish.set(0,0,0)
   a.speed=a.bend=a.turn=a.lift=a.pitch=a.bank=a.helm=0
  }else{
   a.p.set(a.x,a.y,a.z)
   a.end=a.effort=0
  }
  a.grip=null
  a.restock=null
  a.emerged=time
  a.ready=0
  return true
 }
 function consumed(a){
  a.grip.scale.setScalar(.00001)
  a.restock=time+between(7,13)
 }
 function startle(a){
  if(a.fry){
   a.alarm=time+.86
   a.goal.set(a.p.x+1.12*cos(a.yaw),1.11,a.p.z-1.12*sin(a.yaw))
  }else if(time>=a.end&&random()<.38)a.dodge=true
 }
 function update(t,visitor=0,gap=4,clocks){
  if(last===t)return
  // Freeze hidden exhibits instead of replaying every missed tick.
  const dt=last==null?0:clamp(t-last,0,.094)
  last=t
  time+=dt;until-=dt
  if(until<=0){
   const near=abs(gap)<3.13,shock=previousEye!=null&&abs(visitor-previousEye)>.202
   previousEye=visitor
   until+=.115
   for(const b of schools)if(b)chooseSchool(b,visitor,near,shock)
   forage(0);forage(1)
   observeBirds(clocks)
   for(const a of fish)if(active(a))decide(a,visitor,near,shock)
   for(const a of bottom)if(active(a))roam(a,visitor,near,shock)
   for(const a of giants)crawl(a,visitor,near)
  }
  // Test the strike after this tick's bird alarms, before moving
  // the fish. A startled chub can abandon even a very close meal.
  if(climate)rise()
  if(!dt)return
  for(const a of fish)if(!a.grip)advance(a,dt)
  // A tight trio can push the first pair together again.
  const contacts=separate()
  if(contacts>1)separate()
  if(contacts)for(const a of fish){
   if(a.grip)continue
   // A neighbour can cancel the forward stroke against a rock.
   // Spend only the arc actually travelled, not the requested arc.
   const dx=a.p.x-a.prevX,dz=a.p.z-a.prevZ
   const arc=hypot(dx,dz)/a.radius
   a.yaw=a.prevYaw+clamp(a.yaw-a.prevYaw,-arc,arc)
   a.v.x=dx/dt;a.v.z=dz/dt
  }
  for(const a of bottom){
   if(a.grip||!a.end)continue
   const u=smoothstep(time,a.start,a.end)
   a.effort=4*u*(1-u)
   if(a.kind==='sculpin'){
    const dx=a.goal.x-a.p.x,dz=a.goal.z-a.p.z
    swimArc(a,a.p,dx,dz,min(.329,hypot(dx,dz)*2.5),dt*a.effort)
    a.p.y=a.y+.029*a.effort
    if(!a.effort)a.speed=0
   }else{
    a.p.lerpVectors(a.from,a.goal,u)
    if(a.flee)a.p.y+=.116*a.effort
   }
  }
  for(const g of giants){
   const u=g.end?smoothstep(time,g.start,g.end):0
   walk(g,u)
   g.attention+=(g.look-g.attention)*(1-exp(-dt*1.5))
  }
 }
 function held(a,o){
  if(a.grip){
   o.position.copy(a.grip.position)
   o.quaternion.copy(a.grip.quaternion)
   o.scale.copy(a.grip.scale)
   return true
  }
  if(a.emerged!=null){
   const u=smoothstep(time-a.emerged,0,1.1)
   o.scale.setScalar(a.size*max(.0001,u))
   if(u===1)a.emerged=null
  }
  return false
 }
 function pose(a,o){
  if(held(a,o))return
  o.position.copy(a.p)
  o.rotation.set(a.bank,a.yaw,a.pitch+.012*sin(.23*a.phase),'YZX')
 }
 function groundPose(a,o){
  if(held(a,o))return
  o.position.copy(a.p)
  o.rotation.set(0,a.yaw+.033*a.effort*sin(1.36*time+a.x),a.flee?.214*a.effort:0,'YZX')
 }
 return {update,consumed,startle,swimmer,salamander,bottomDweller,pose,groundPose,fish,bottom,giants,mayfly,sip}
}
