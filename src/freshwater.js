import {MathUtils,Vector3} from 'three'
import {koiInterest,mealPeriod} from './pond-motion.js'

const {clamp,smoothstep}=MathUtils
const {abs,exp,sin,cos,atan2,hypot,floor}=Math
const tick=.125
const approach=(a,b,k)=>a+(b-a)*k
const near=(d,r)=>1-smoothstep(d,.46*r,r)

// Local decisions use the last complete set of poses, never a half-updated
// instance batch. Fish remember what they visited and when it is safe to
// return. Only the two freshwater habitats allocate an agent pool.
function agent({o,model,length},index,seed){
 let state=(seed+Math.imul(index+1,9719))>>>0
 const pick=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)
 const bold=.12+.84*pick()
 return {o,model,length,index,pick,bold,pos:o.position,goal:new Vector3(),place:new Vector3(),
  action:'explore',due:0,alert:0,attention:0,rest:0,lag:0,rate:1,pace:1,bias:0,drift:0,
  side:0,sideSpeed:0,up:0,rise:0,turn:0,pitch:0,speed:0,plan:0,visit:null}
}

function choose(a,t,eye,gap,surprise,threat,away){
 const {pos:p,bold,pick,model}=a
 const notice=near(abs(p.x-eye),3.6)*near(gap,7.9)*near(-p.z,4.8)
 const alarm=Math.max(surprise*notice*(1.24-.55*bold),threat)
 if(alarm>.27&&t>a.rest){
  a.alert=t+.7+1.24*pick()
  a.rest=a.alert+2+pick()*3
  a.due=a.alert
  a.action='shelter'
  a.escape=away||Math.sign(p.x-eye)||1
 }else if(t>=a.due){
  const roll=pick()
  if(notice>.06&&t>=a.attention&&roll<.23+notice*bold){
   a.action='inspect'
   a.attention=t+6+8*pick()
  }else if(roll<.34)a.action='forage'
  else if(roll>.78&&a.action!=='hover')a.action='hover'
  else a.action='explore'
  a.due=t+(a.action==='hover'?.67+1.4*pick():2.1+4*pick())
 }else return

 const watching=a.action==='inspect',underCover=a.action==='shelter'
 const feed=a.action==='forage',hover=a.action==='hover'
 a.pace=underCover?1.63:hover?.18:feed?.53:watching?.72:.91+.59*pick()
 a.drift=underCover?a.escape:watching?clamp(eye-p.x,-1,1):2*pick()-1
 a.rise=underCover?-.85:feed?-1:watching?.72:1.7*pick()-.85
 if(model!=='goldfish'&&model!=='discus')return

 // Goldfish keep adjacent patches of gravel. Discus use a leaf or
 // root as home, occasionally moving to the glass to inspect a visitor.
 const gold=model==='goldfish',home=a.home
 const w=gold?.239:.243,h=gold?.092:.034,d=gold?1.22:.17
 const target=a.goal
 if(hover)target.copy(a.place)
 else{
  let x=watching?clamp((eye-home.x)/w,-1,1):underCover?a.escape:2*pick()-1
  const z=watching?1:underCover?-1:2*pick()-1
  // Don't pick the same patch twice when exploring.
  if(!watching&&!underCover&&abs(p.z-home.z-z*d)<d*.41)x=p.x>home.x?-.94:.94
  target.set(home.x+w*x,home.y+h*a.rise,home.z+d*z)
 }
}

// Brake before a turn. Easing the angular velocity separately keeps a
// fish from snapping around when a new destination lies behind its tail.
function swimTo(a,dt){
 const p=a.place,g=a.goal,gold=a.model==='goldfish'
 const dx=g.x-p.x,dz=g.z-p.z,range=hypot(dx,dz)
 const angle=atan2(-dz,dx)-a.yaw
 const error=atan2(sin(angle),cos(angle))
 const speed=(gold?.34:.161)*a.pace*smoothstep(range,.008,gold?.205:.103)
 const target=range>.016?clamp(3.4*error,-2.23,2.23):0
 a.turn=approach(a.turn,target,1-exp(-dt*7))
 a.speed=approach(a.speed,speed*Math.max(.035,cos(error)),1-exp(-dt*6))
 a.yaw+=dt*a.turn
 const along=dt*a.speed
 p.x+=along*cos(a.yaw)
 p.z-=along*sin(a.yaw)
 a.pitch=approach(a.pitch,clamp((g.y-p.y)*(gold?1.46:2.7),-.184,.184),1-exp(-dt*3.73))
 p.y=approach(p.y,g.y,1-exp(-dt*.92))
 // Stay in cover at the edge without a reflected velocity or hard turn.
 const margin=gold?.261:.276
 p.x=clamp(p.x,a.home.x-margin,a.home.x+margin)
 p.z=clamp(p.z,gold?-3.36:-.755,gold?-.67:-.308)
}

export function freshwater(seed=9373){
 const agents=[],large=[],packs=[[],[]],byModel={}
 let last,until=0,lastEye,offset=0
 const leaders=[]
 function bind(residents){
  for(const r of residents){
   const list=byModel[r.model]??=[]
   const a=agent(r,list.length,seed+agents.length*619)
   agents.push(a)
   list.push(a)
   if(r.riverSlot!=null)large[r.riverSlot]=a
   if(r.model==='piranha')packs[r.batch===list[0].o?0:1].push(a)
   if(r.model==='goldfish')a.home=new Vector3((floor(a.index/2)-2)*1.728+(a.index%2?.432:-.432),.698,-2)
   if(r.model==='discus')a.home=r.refuge
  }
  for(const pack of packs)if(pack.length)leaders.push(pack[7])
 }
 function sense(t,eye,gap,shock){
  for(const a of agents){
   let threat=0,away=0,crowd=0
   const p=a.pos
   if(a.model==='piranha'||a.model==='discus'||a.model==='arowana'){
    for(const b of large){
     if(b.model!=='pirarucu')continue
     const d=p.distanceToSquared(b.pos),risk=near(d,4.65)
     if(risk>threat){threat=risk;away=Math.sign(p.x-b.pos.x)}
    }
   }else if(a.model==='goldfish'){
    for(const b of byModel.koi){
     const risk=near(p.distanceToSquared(b.pos),.91)
     if(risk>threat){threat=risk;away=Math.sign(p.x-b.pos.x)}
    }
   }
   if(a.model==='koi'||a.model==='discus'){
    for(const b of byModel[a.model]){
     if(b===a)continue
     const d=b.pos.distanceToSquared(p)
     crowd+=Math.sign(p.x-b.pos.x)*near(d,a.model==='koi'?1.36:.19)
    }
   }
   choose(a,t,eye,gap,shock,threat,away)
   a.bias=clamp(a.drift+.61*crowd,-1,1)
   if(a.model==='discus'&&crowd)a.goal.x=clamp(a.goal.x+.023*crowd,a.home.x-.243,a.home.x+.243)
   if(a.model==='koi'){
    const visit=floor((t+offset-7.16)/mealPeriod+.5)
    // Plan the next bank excursion while feeding, never midway
    // through a pass. Curious carp take the longer glass-side trip.
    if(a.visit!==visit&&koiInterest(t+offset,a.index)>.96){
     a.visit=visit
     a.plan=(a.action==='inspect'?9:1)+floor(a.pick()*8)
    }
   }
  }
  // Each shoal responds to the most exposed members and moves as a
  // formation. It opens out at a threat and reforms at the next refuge.
  for(let i=0;i<leaders.length;i++){
   const pack=packs[i],lead=leaders[i],sign=i?-1:1
   let fear=0,interest=0
   for(const a of pack){
    if(a.action==='shelter')fear++
    if(a.action==='inspect')interest++
   }
   lead.spread=clamp(fear*.126,0,1)
   lead.bias=clamp(.34*lead.drift+sign*(.63*lead.spread-.16)+clamp((eye-lead.pos.x)*.113,-.31,.31)*Math.min(interest,1),-.81,.81)
   lead.command=fear>2?1.61:lead.pace
  }
 }

 function update(t,eye,gap,mealOffset=0){
  let dt=t-last
  if(dt===0&&offset===mealOffset)return
  const reset=!(dt>0&&dt<=.4)||mealOffset!==offset
  last=t
  offset=mealOffset
  if(reset){
   // Jumping between galleries or seeking a photograph must not run
   // hundreds of missed decisions in the first visible frame.
   dt=until=0
   lastEye=eye
   for(const a of agents){
    a.lag=a.side=a.sideSpeed=a.up=a.pitch=a.speed=a.turn=a.due=a.attention=a.alert=a.rest=0
    a.fan=0
    a.action='explore'
    a.rate=1
    a.visit=null
    a.plan=0
    if(a.home){
     a.place.copy(a.home)
     a.place.z+=a.model==='goldfish'?(a.pick()-.5)*2.19:(a.pick()-.5)*.26
     a.place.x+=(a.pick()-.5)*.29
     a.yaw=a.pick()*Math.PI*2
    }
   }
  }
  until-=dt
  if(until<=0){
   const shock=smoothstep(abs(eye-lastEye),.18,.47)
   lastEye=eye
   sense(t,eye,gap,shock)
   until+=tick
   if(until<=0)until=tick
  }
  const ease=1-exp(-dt*2.23),steer=1-exp(-dt*1.54)
  for(const a of agents){
   if(a.home){
    swimTo(a,dt)
    continue
   }
   if(a.model==='piranha'&&a.command==null)continue
   const limit=a.model==='piranha'?7.5:a.model==='koi'?1.83:.74
   const desired=(a.command??a.pace)-a.lag*(.51/limit)
   a.rate=approach(a.rate,clamp(desired,.24,1.54),ease)
   a.lag=clamp(a.lag+dt*(a.rate-1),-limit,limit)
   a.sideSpeed=approach(a.sideSpeed,clamp(a.bias-a.side,-.49,.49),ease)
   a.side+=dt*a.sideSpeed
   a.up=approach(a.up,a.rise,steer)
   if(a.spread!=null)a.fan=approach(a.fan??0,a.spread,steer)
  }
 }
 function pond(id,o,i){
  const a=byModel[id]?.[i]
  if(!a||last==null)return
  if(a.home)pose(a,o.position,o.rotation)
  if(id==='softshell')o.rotation.y+=.33*a.side
 }
 function pose(a,out,rotation){
  out.copy(a.place)
  if(rotation)rotation.set(.106*a.turn,a.yaw,a.pitch+.043*sin(2.31*last+a.index),'YZX')
 }
 function shoal(id,i,t,out,rotation,path){
  if(last==null)return path(t,out,rotation)
  if(id==='discus'){
   pose(byModel.discus[i],out,rotation)
   return out
  }
  const lead=leaders[i<packs[0].length?0:1]
  path(t+lead.lag,out,rotation)
  const side=i<packs[0].length?1:-1
  // Translate the whole formation before fanning it out. Clamping
  // individuals at the centre would compress the first two rows.
  const shift=.48+side*lead.side*.31
  out.x+=side*shift+out.x*.064*lead.fan
  return out
 }
 return {bind,update,pond,shoal,byModel,large}
}
