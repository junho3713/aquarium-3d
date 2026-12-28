import {Vector3,MathUtils} from 'three'
import {wrap} from './brook-kit.js'
import {strikes} from './brook-weather.js'

const {abs,atan2,min,max,exp,hypot,sin,cos,PI}=Math
const {clamp,smoothstep}=MathUtils
const turn=(to,from)=>atan2(sin(to-from),cos(to-from))
const level={ayu:1.181,amago:.798,chub:1.481}
const radius={ayu:2.1,amago:2.72,chub:2.54}

// A room owns the behaviour state. All decisions use one snapshot;
// moving the camera, pausing or skipping a room never advances a route.
export function brookLife(seed=4281){
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const between=(a,b)=>a+(b-a)*random()
 const fish=[],schools=[],bottom=[],giants=[]
 const foragers=[null,null],meal=[2.7,6.4]
 let time=0,last,previousEye,until=0

 function swimmer(kind,home,size,group){
  const p=new Vector3(...home)
  const band=group==null?null:schools[group]??(schools[group]={
   x:p.x,z:p.z,near:p.z> -2,next:0,bold:random(),pace:1,leader:p
  })
  const a={kind,size,band,home:p.clone(),p,goal:p.clone(),v:new Vector3(),wish:new Vector3(),
   ready:0,mode:'cruise',brave:random(),yaw:kind==='ayu'||p.x<0?PI:0,pitch:0,bank:0,
   phase:between(0,6.28),rise:0,pace:1,alarm:0,offset:band?p.x-band.leader.x:0}
  fish.push(a)
  return a
 }
 function bottomDweller(kind,x,y,z,yaw){
  const a={kind,x,y,z,yaw,p:new Vector3(x,y,z),goal:new Vector3(x,y,z),from:new Vector3(),
   facing:yaw,start:0,end:0,ready:random()*3,effort:0}
  bottom.push(a)
  return a
 }
 function salamander(x,z,yaw,size){
  const a={x,z,yaw,size,at:0,side:0,from:0,to:0,start:0,end:0,ready:between(1,5),
   attention:0,look:0,drive:0,heading:yaw,phase:0}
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
  b.pace=startle?1.39:between(.69,1.06)
  b.next=time+between(4.6,9.2)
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
    if(f.kind!=='chub'||f.alarm>time||f.home.x*x<0)continue
    const d=abs(f.p.x-x)+.34*abs(f.p.z)+random()*.73
    if(d<score){a=f;score=d}
   }
   if(!a)return
   foragers[i]=a
   a.mode='approach'
   a.goal.set(x,level.chub,-.63)
   a.ready=time+9
   a.pace=1.21
  }
  if(a.mode==='approach'&&a.p.distanceToSquared(a.goal)<.014){
   a.mode='feed';a.goal.y=.664;a.ready=time+3.1
  }else if((a.mode==='feed'&&a.p.y<.73)||a.ready<time){
   if(a.mode==='return'||a.mode==='approach'){
    foragers[i]=null
    meal[i]=time+between(4.7,11.1)
    a.mode='cruise';a.ready=0
   }else{
    a.mode='return';a.goal.y=level.chub;a.ready=time+3.6
   }
  }else if(a.mode==='return'&&a.p.y>1.435)a.ready=0
 }

 function decide(a,visitor,near,shock,clocks){
  const {p,home,goal,kind,band}=a
  const feeding=a===foragers[0]||a===foragers[1]
  if(!feeding){
   const glance=abs(visitor-p.x)
   const shy=near&&shock&&glance<1.65&&p.z> -1.86
   if(shy&&a.alarm<time)a.alarm=time+1.22
   if(clocks)for(const [which,at,x,z] of strikes){
    const c=clocks[which]
    if(wrap(last+c.offset-at,c.period)<.3&&abs(x-p.x)<1.63&&abs(z-p.z)<1.4){
     a.alarm=time+1.31
     goal.x=p.x+(p.x<x?-1:1)*1.21
     goal.z=p.z+(p.z<z?-.88:.88)
    }
   }
   if(a.alarm>time){
    a.mode='escape';a.ready=a.alarm;a.pace=1.65
    if(shy)goal.z=-3.17
   }else if(time>=a.ready){
    a.ready=time+between(1.4,4.7)
    a.pace=between(.58,1.14)
    if(random()<.16){
     a.mode='hold'
     goal.copy(p)
     a.ready=time+between(.5,2.43)
    }else if(band){
     a.mode='follow'
     const lead=band.leader===p
     const join=lead?1:between(.45,.92)
     goal.x=band.leader.x+(band.x-band.leader.x)*join+a.offset*.74+between(-.45,.45)
     goal.z=band.leader.z+(band.z-band.leader.z)*join+between(-.46,.46)
     a.pace*=band.pace
     a.ready=time+between(.78,2.46)
    }else{
     const glass=near&&glance<2.8&&random()<.37+.33*a.brave
     a.mode=glass?'inspect':'explore'
     goal.x=glass?visitor+between(-.61,.61):home.x+between(-2.73,2.73)
     goal.z=glass||p.z< -2.36?between(-1.54,-1.03):between(-3.52,-1.89)
     a.ready=time+between(3.2,6.3)
    }
    goal.y=level[kind]+between(-.03,.033)
   }
  }
  const limit=radius[kind]
  if(!feeding)goal.x=clamp(goal.x,max(-6.41,home.x-limit),min(6.41,home.x+limit))
  // Midwater passes over the framing rocks. Keep the shrimp approach
  // lanes open even as the two pools cross behind the viewing window.
  const edge=smoothstep(max(abs(goal.x),abs(p.x)),3.39,3.96)
  const barrier=kind==='chub'?-.52:kind==='amago'?-1.145:-1.085
  goal.z=clamp(goal.z,-3.84,barrier-edge*(kind==='chub'?0:1.25))
  const w=a.wish.subVectors(goal,p)
  w.y+=a.rise
  const cap=(kind==='amago'?.54:kind==='chub'?.61:.492)*a.pace
  w.multiplyScalar(min(1.52,cap/max(.001,w.length())))
  // Predict a neighbour's position a short time ahead. This lets a
  // school open a channel before a faster individual reaches it.
  for(const b of fish){
   if(a===b||abs(p.x-b.p.x)>.95||abs(p.y-b.p.y)>.24)continue
   const x=p.x-b.p.x+.29*(a.v.x-b.v.x)
   const z=p.z-b.p.z+.29*(a.v.z-b.v.z)
   const space=(a.size+b.size)*.62+.206
   const d=x*x+z*z
   if(d>=space*space)continue
   const push=(feeding?.2:1)*(1-d/(space*space))*1.25/Math.sqrt(.00001+d)
   w.x+=x*push;w.z+=z*push
   // At the pane there is no space to escape forward. Peel
   // sideways instead of compressing two blunt noses together.
   if(z>0&&p.z>barrier-.21)w.x+=(x>=0?1:-1)*z*push
  }
  if(kind!=='chub'&&p.z> -2.29&&abs(p.x)>3.32){
   const s=Math.sign(p.x)
   w.x=s*min(w.x*s,max(0,(3.665-abs(p.x))*1.66))
  }
  if(abs(p.x)>6.1)w.x+=clamp(p.x,-6.1,6.1)-p.x
  const front=kind==='chub'?barrier:barrier-1.25*smoothstep(abs(p.x),3.18,3.8)
  w.z=clamp(w.z,(-3.932-p.z)*1.39,(front-p.z)*1.61)
  w.clampLength(0,cap*(feeding?1:1.35))
 }

 function roam(a,visitor,near,shock){
  const {kind,p,goal}=a
  const crab=kind==='river-crab',prawn=kind==='river-shrimp',snail=kind==='river-snail'
  const danger=prawn&&foragers.some(f=>f&&f.p.y<.94&&p.distanceToSquared(f.p)<.305)
  if(time<a.end||(time<a.ready&&!danger))return
  a.from.copy(p)
  a.start=time
  const flee=danger||near&&shock&&abs(p.x-visitor)<.98
  const reach=snail?.007:prawn?.039:crab?.096:.238
  const run=danger?-.082:between(-reach,reach)
  goal.set(a.x+run,a.y,a.z+between(-reach*.26,reach*.26))
  if(crab)goal.z+=between(-.103,.211)
  if(!prawn&&!snail&&!crab){
   goal.z+=between(-.096,.031)
   a.facing=atan2(p.z-goal.z,goal.x-p.x)
  }
  a.flee=danger
  a.end=time+(snail?between(9,18):prawn&&flee?.464:crab?between(1.7,4.5):between(.65,1.57))
  a.ready=a.end+between(1.24,crab?5.8:4.8)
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
  g.end=time+abs(g.to-g.from)*between(8,13)
  g.ready=g.end+between(3.03,12.81)
 }

 function advance(a,dt){
  const {v,p}=a
  v.lerp(a.wish,1-exp(-dt*(a.mode==='escape'?7.16:4.76)))
  const speed=hypot(v.x,v.z)
  const error=speed>.055?turn(atan2(-v.z,v.x),a.yaw):0
  const rate=clamp(error*5.28,-2.52,2.52)
  a.yaw+=rate*dt
  a.bank+=(.092*rate-a.bank)*(1-exp(-dt*5))
  // Follow a curve through a change of direction. Lose thrust as the
  // desired heading passes abeam, then accelerate into the new reach.
  const brake=1-.94*smoothstep(abs(error),.54,1.68)
  p.x+=dt*v.x*brake
  p.z+=dt*v.z*brake
  // Follow the contours of the central slab. Use actual position
  // rather than a timed pitch so a crossing school can still slow down.
  const mound=1-smoothstep(hypot(p.x-.456,p.z+1.341),.465,1.521)
  const rise=(a.kind==='amago'?.132:a.kind==='ayu'?.076:0)*mound
  p.y+=dt*v.y+rise-a.rise
  a.rise=rise
  a.pitch+=(.78*atan2(v.y,.26+speed)-a.pitch)*(1-exp(-dt*6))
  a.phase+=dt*(6.31+speed*15.6+abs(a.bank)*12)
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
   until=.115
   for(const b of schools)if(b)chooseSchool(b,visitor,near,shock)
   forage(0);forage(1)
   for(const a of fish)decide(a,visitor,near,shock,clocks)
   for(const a of bottom)roam(a,visitor,near,shock)
   for(const a of giants)crawl(a,visitor,near)
  }
  for(const a of fish)advance(a,dt)
  // A fast startle can close the remaining gap between two sensing
  // ticks. Share the final centimetres laterally, preserving depth.
  if(dt>0)for(let i=0;i<fish.length;i++){
   const a=fish[i],p=a.p
   for(let j=0;j<i;j++){
    const b=fish[j],q=b.p
    const x=p.x-q.x
    if(abs(x)>.47||abs(p.y-q.y)>.432)continue
    const z=p.z-q.z,d=p.distanceToSquared(q),r=.5*(a.size+b.size)+.034
    if(d>=r*r)continue
    const n=Math.sqrt(x*x+z*z)||.001
    const step=(Math.sqrt(r*r-(p.y-q.y)**2)-n)*.506/n
    p.x+=x*step;q.x-=x*step
    p.z+=z*step;q.z-=z*step
   }
  }
  for(const a of bottom){
   if(!a.end)continue
   const u=smoothstep(time,a.start,a.end)
   a.effort=4*u*(1-u)
   a.p.lerpVectors(a.from,a.goal,u)
   a.yaw+=clamp(turn(a.facing,a.yaw),-3.4*dt,3.4*dt)
   if(a.flee)a.p.y+=.116*a.effort
   else if(a.kind==='sculpin')a.p.y+=.029*a.effort
  }
  for(const g of giants){
   const u=g.end?smoothstep(time,g.start,g.end):0
   g.at=g.from+u*(g.to-g.from)
   g.drive=4*u*(1-u)
   g.heading+=(g.yaw+g.side-g.heading)*dt*.83*g.drive
   g.phase=g.at*39.27
   g.attention+=(g.look-g.attention)*(1-exp(-dt*1.5))
  }
 }
 function pose(a,o){
  o.position.copy(a.p)
  o.rotation.set(a.bank,a.yaw,a.pitch+.032*sin(.23*a.phase),'YZX')
 }
 function groundPose(a,o){
  o.position.copy(a.p)
  o.rotation.set(0,a.yaw+.067*sin(1.36*time+a.x),a.flee?.214*a.effort:0,'YZX')
 }
 return {update,swimmer,salamander,bottomDweller,pose,groundPose,fish,bottom,giants}
}
