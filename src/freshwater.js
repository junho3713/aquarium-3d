import {MathUtils,Vector3} from 'three'
import {arcState,swimArc,climb} from './swim-arc.js'
import {koiInterest,mealHold,mealPeriod} from './pond-motion.js'
import {fishTemperament} from './fish-temperament.js'

const {clamp,smoothstep}=MathUtils
const {abs,exp,sin,cos,atan2,hypot,floor}=Math
// Quiet interval, minimum and additional time at a station. A fish
// leaving cover to feed or flee may interrupt this at the next decision.
const holds={goldfish:[8,4,6],discus:[7,6,9],piranha:[13,3,4],
 koi:[12,3,3],arowana:[12,4,5],pirarucu:[15,3,3]}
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
 return {o,model,length,index,pick,bold,traits:fishTemperament(seed,index),pos:o.position,goal:new Vector3(),place:new Vector3(),
  action:'explore',due:0,alert:0,attention:0,rest:0,restAfter:index%4,lag:0,rate:1,pace:1,bias:0,drift:0,
  side:0,sideSpeed:0,up:0,rise:0,turn:0,pitch:0,speed:0,plan:0,visit:null}
}

function startAtHome(a){
 const gold=a.model==='goldfish'
 a.place.copy(a.home)
 a.place.y+=(a.bold-.54)*(gold?.21:.38)
 a.place.z+=(a.pick()-.5)*(gold?2.19:.26)
 a.place.x+=(a.pick()-.5)*.382
 a.yaw=a.pick()*Math.PI*2
}

function choose(a,t,eye,gap,surprise,threat,away){
 const {pos:p,pick,model,traits}=a
 const {curiosity,caution,activity,rest}=traits
 const notice=near(abs(p.x-eye),3.6)*near(gap,7.9)*near(-p.z,4.8)
 // A fish may eagerly inspect a still viewer yet startle easily. Real
 // threats remain urgent even for the least cautious individuals.
 const alarm=Math.max(surprise*notice*(.62+.78*caution),threat)
 if(alarm>.27&&t>a.rest){
  a.alert=t+.65+.82*pick()+.53*caution
  a.rest=a.alert+2+pick()*3
  a.due=a.alert
  a.action='shelter'
  a.escape=away||Math.sign(p.x-eye)||1
 }else if(t>=a.due){
  const roll=pick()
  const hold=holds[model]
  if(hold&&t>=a.restAfter&&alarm<.12&&roll<(model==='discus'?.37:.275)*(.55+.9*rest)){
   a.action='hover'
   a.due=t+hold[1]+hold[2]*(.55*pick()+.45*rest)
   a.restAfter=a.due+hold[0]+4*(1-rest)
  }else if(notice>.06&&t>=a.attention&&roll<.13+notice*(.16+.81*curiosity)){
   a.action='inspect'
   a.attention=t+5+5*pick()+5*(1-curiosity)
  }else if(roll<.34)a.action='forage'
  else a.action='explore'
  if(a.action!=='hover')a.due=t+2.1+4*pick()
 }else return

 const watching=a.action==='inspect',underCover=a.action==='shelter'
 const feed=a.action==='forage',hover=a.action==='hover'
 if(underCover||hover)a.pace=underCover?1.63:.16
 else a.pace=Math.min(1.5,(feed?.53:watching?.72:.91+.59*pick())*(.8+.4*activity))
 a.drift=hover?a.side:underCover?a.escape:watching?clamp(eye-p.x,-1,1):2*pick()-1
 a.rise=hover?a.up:underCover?-.85:feed?-1:watching?.72:1.7*pick()-.85
 if(model!=='goldfish'&&model!=='discus')return

 // Goldfish keep adjacent patches of gravel. Discus use a leaf or
 // root as home, occasionally moving to the glass to inspect a visitor.
 const gold=model==='goldfish',home=a.home
 const w=gold?.462:.347,h=gold?.148:.218,d=gold?1.68:.182
 const target=a.goal
 a.arrived=hover
 a.nearest=Infinity
 if(hover)target.copy(a.place)
 else{
  let x=watching?clamp((eye-home.x)/w,-1,1):underCover?a.escape:2*pick()-1
  const z=watching?.53+.47*curiosity:underCover?-1:2*pick()-1
  // Don't pick the same patch twice when exploring.
  if(!watching&&!underCover&&abs(p.z-home.z-z*d)<d*.41)x=p.x>home.x?-.94:.94
  const edge=gold&&abs(home.x)>5.7&&pick()<.61
  // Inspect the end pane and the shaded rear gravel on separate visits.
  const towards=edge?Math.sign(home.x):x
  const depth=edge&&!watching&&!underCover?(p.z<home.z?1:-1):z
  // Prefer another layer after two inspections at the same height.
  // Keep a broad range of visits without a separate oscillating y track.
  const level=!watching&&!underCover&&!feed&&Math.abs(p.y-home.y-h*a.rise)<.39*h
   ?(p.y>home.y?-.88:.91):a.rise
  target.set(home.x+w*towards,home.y+h*level,home.z+d*depth)
 }
}

function swimTo(a,dt){
 const p=a.place,g=a.goal,gold=a.model==='goldfish'
 const dx=g.x-p.x,dz=g.z-p.z,range=hypot(dx,dz)
 // Stop pursuing a missed point once it is inside the turning circle.
 // Coasting past a leaf should not trigger a second orbit around it.
 if(range<.76*a.radius||(a.nearest<1.76*a.radius&&range>a.nearest+.24*a.radius))a.arrived=true
 a.nearest=Math.min(range,a.nearest)
 const speed=a.arrived?0:(gold?.34:.214)*a.pace*smoothstep(range,0,1.41*a.radius)
 swimArc(a,p,dx,dz,speed,dt)
 // Discus can trim their depth under a leaf with their paired fins.
 const lift=climb(a,dt,(g.y-p.y)*1.04)
 p.y+=dt*lift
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
   if(r.model==='goldfish'||r.model==='discus'){
    const gold=r.model==='goldfish'
    a.home=gold?new Vector3((a.index-4.5)*1.352,.724,-2.086):r.refuge
    const pool={x:a.home.x,width:gold?.511:.377,back:gold?-3.94:-.68,front:gold?-.315:-.251}
    Object.assign(a,arcState(a.length*(gold?.79:.684),pool))
    // A paused camera can aim before the first visible simulation tick.
    if(gold)startAtHome(a)
   }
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
   if(a.model==='discus'&&crowd&&!a.arrived)a.goal.x=clamp(a.goal.x+.018*crowd,a.home.x-.347,a.home.x+.347)
   if(a.model==='koi'){
    const visit=floor((t+offset-mealHold)/mealPeriod+.5)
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
   lead.command=fear>2?1.61:lead.action==='hover'?.06:lead.pace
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
    a.restAfter=t+.35+3.1*(1-a.traits.rest)
    a.action='explore'
    a.rate=1
    a.visit=null
    a.plan=0
    if(a.home){
     a.lift=a.helm=a.bend=0
     if(a.model==='discus'&&(a.yaw==null||t===0))startAtHome(a)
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
  const ease=1-exp(-dt*2.23),steer=1-exp(-dt*1.09)
  for(const a of agents){
   if(a.home){
    const steps=Math.ceil(dt*30)
    for(let i=0;i<steps;i++)swimTo(a,dt/steps)
    continue
   }
   if(a.model==='piranha'&&a.command==null)continue
   const pack=a.model==='piranha'
   const limit=a.model==='koi'?1.83:.74
   const desired=a.pace-a.lag*(.51/limit)
   // A shoal has no feeding appointment. Let it wait at a root
   // together, without a dash to recover the lost travel time.
   const rate=pack?clamp(a.command,.055,1.43):clamp(desired,.24,1.46)
   a.rate=approach(a.rate,rate,ease)
   a.lag+=dt*(a.rate-1)
   if(!pack)a.lag=clamp(a.lag,-limit,limit)
   const sideLimit=pack?.145*a.rate:.49
   a.sideSpeed=approach(a.sideSpeed,clamp(a.bias-a.side,-sideLimit,sideLimit),ease)
   a.side+=dt*a.sideSpeed
   a.up=approach(a.up,a.rise,steer)
   if(a.spread!=null)a.fan=approach(a.fan??0,a.spread,steer)
  }
 }
 function pond(id,o,i){
  const a=byModel[id]?.[i]
  if(!a||last==null)return
  if(a.home)pose(a,o.position,o.rotation)
  if(id==='softshell')o.userData.glance=.247*a.side
 }
 function pose(a,out,rotation){
  out.copy(a.place)
  if(rotation)rotation.set(.106*a.turn,a.yaw,a.pitch+.013*sin(1.82*last+a.index),'YZX')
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
  // The outer ranks can use the shade beside the end roots while the
  // inner ranks retain their existing clearance in the middle.
  const bank=clamp((abs(out.x)-1.72)/3.41,0,1)
  out.x+=side*.602*bank*bank*(3-2*bank)
  if(rotation)rotation.y=atan2(sin(rotation.y),cos(rotation.y)*(1+1.06*bank*(1-bank)))
  return out
 }
 return {bind,update,pond,shoal,byModel,large}
}
