import {Vector3,MathUtils} from 'three'
import {arcState,swimArc} from './swim-arc.js'
import {wrap} from './brook-kit.js'
import {strikes} from './brook-weather.js'

const {abs,atan2,min,max,exp,hypot,sin,cos,PI}=Math
const {clamp,smoothstep}=MathUtils
// The two sides of the viewing pane are rocky. Chubs can cross above
// the stones. Trout and ayu use the longer channel behind them.
const channel={x:0,width:7.12,back:-4.19,front:-1.03,bank:3.78,shelf:-2.32}
const shallows={x:0,width:7.66,back:-4.14,front:-.446}
const limits={ayu:[.875,1.443],amago:[.737,1.282],chub:[1.047,1.529]}
const reach={ayu:2.76,amago:3.52,chub:3.62}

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
   x:p.x,y:p.y,z:p.z,near:p.z> -2,next:0,bold:random(),pace:1,leader:p,kind,
   outer:abs(p.x),shore:abs(p.x)>4||kind==='chub'?Math.sign(p.x):0,visit:between(1,11)
  })
  if(band)band.outer=max(band.outer,abs(p.x))
  const a={...arcState(.84*size,kind==='chub'?shallows:channel),kind,size,band,home:p.clone(),p,goal:p.clone(),v:new Vector3(),wish:new Vector3(),
   ready:0,mode:'cruise',brave:random(),yaw:kind==='ayu'||p.x<0?PI:0,pitch:0,bank:0,
   phase:between(0,6.28),pace:1,alarm:0,offset:band?p.x-band.leader.x:0}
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
  const [low,high]=limits[b.kind]
  b.y=startle?low:between(low,high)
  b.pace=startle?1.39:between(.69,1.06)
  b.next=time+between(4.6,9.2)
  if(!startle&&b.shore&&time>b.visit){
   // Send the outer band to a bank between visitor approaches. The
   // front passage is only deep enough for the high-swimming chubs.
   const surface=b.kind==='chub'
   b.x=b.shore*between(surface?7.18:6.68,surface?7.58:7.04)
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
    if(f.kind!=='chub'||f.alarm>time||f.home.x*x<0)continue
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

 function decide(a,visitor,near,shock,clocks){
  const {p,home,goal,kind,band}=a
  const feeding=a===foragers[0]||a===foragers[1]
  const [low,high]=limits[kind]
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
    goal.y=low+.038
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
     if(abs(band.x)>6.28){
      // Stagger the followers along the bank. The outer fish rounds
      // the corner first instead of packing the entire shoal into it.
      const trail=min(2.32,band.outer-abs(home.x))
      goal.x=band.x-Math.sign(band.x)*(trail+between(-.18,.18))
      goal.z=band.z+(kind==='chub'?-1:1)*(.46*trail+between(-.13,.32))
     }
     goal.y=clamp(band.y+between(-.146,.146),low,high)
     a.pace*=band.pace
     a.ready=time+between(.78,2.46)
    }else{
     const glass=near&&glance<2.8&&random()<.37+.33*a.brave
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
  const cap=(kind==='amago'?.54:kind==='chub'?.61:.492)*a.pace
  // Arrive and coast. A short overshoot must not create a new target
  // just behind the tail, especially during a rest or a dive.
  const distance=hypot(w.x,w.z)
  if(a.mode==='hold'||distance<a.size*.61){
   w.x=w.z=0
   if(!feeding&&a.mode!=='escape')a.mode='hold'
  }else{
   const thrust=min(1.85,cap/distance)
   w.x*=thrust;w.z*=thrust
  }
  w.y*=1.68
  // Steer before two routes meet, with vertical separation where
  // the available water permits. Avoid a discontinuous left/right
  // choice when two noses meet exactly head-on.
  for(const b of fish){
   if(a===b||abs(p.x-b.p.x)>1.26||abs(p.y-b.p.y)>.77)continue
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
  if(kind!=='chub'&&abs(p.x)>3.03&&p.z> -2.59){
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
  const danger=prawn&&foragers.some(f=>f&&f.p.y<.94&&p.distanceToSquared(f.p)<.305)
  if(time<a.end||(time<a.ready&&!danger))return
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
  const {v,p,wish:w}=a
  const x=p.x,z=p.z
  const ds=swimArc(a,p,w.x,w.z,hypot(w.x,w.z),dt)
  const speed=ds/dt
  v.x=(p.x-x)/dt;v.z=(p.z-z)/dt
  a.bank+=(.088*a.turn-a.bank)*(1-exp(-dt*5))
  // Anticipate the central slab and high stones at the two ends. Use
  // the actual climb for body pitch so it leads smoothly into a glide.
  const nx=p.x+.53*v.x,nz=p.z+.53*v.z
  const mound=1-smoothstep(hypot(nx-clamp(nx,-.33,.54),nz+1.413),.626,1.49)
  const bank=smoothstep(abs(nx),3.65,5.26)*smoothstep(nz,-2.97,-2.17)
  const low=a.kind==='chub'?.665:.759
  const floor=max(low+(.956-low)*mound,low+(1.386-low)*bank,low+.134*smoothstep(abs(nx),6.24,6.93))
  const dive=a.mode==='feed'||a.mode==='return'
  a.floor=floor
  const lift=clamp(w.y,(floor-p.y)*3.47,(1.529-p.y)*3.47)
  const slope=dive?.397:.051+.46*speed
  v.y+=(clamp(lift,-slope,max(slope,(floor-p.y)*3.47))-v.y)*(1-exp(-dt*5.76))
  p.y+=dt*v.y
  const pitch=clamp(.86*atan2(v.y,.107+speed),-.88,.74)
  a.pitch+=(pitch-a.pitch)*(1-exp(-dt*6))
  a.phase+=dt*(6.31+v.length()*15.6+abs(a.bank)*12)
 }
 function separate(){
  // Resolve the last few millimetres in three dimensions. A crossing
  // at a different depth should never throw both fish sideways.
  let contacts=0
  for(let i=0;i<fish.length;i++){
   const a=fish[i],p=a.p
   for(let j=0;j<i;j++){
    const b=fish[j],q=b.p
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
   for(const a of fish)decide(a,visitor,near,shock,clocks)
   for(const a of bottom)roam(a,visitor,near,shock)
   for(const a of giants)crawl(a,visitor,near)
  }
  if(!dt)return
  for(const a of fish)advance(a,dt)
  // A tight trio can push the first pair together again.
  if(separate()>1)separate()
  for(const a of bottom){
   if(!a.end)continue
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
  o.rotation.set(0,a.yaw+.033*a.effort*sin(1.36*time+a.x),a.flee?.214*a.effort:0,'YZX')
 }
 return {update,swimmer,salamander,bottomDweller,pose,groundPose,fish,bottom,giants}
}
