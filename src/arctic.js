import {flow,drift} from './habitat-motion.js'
import {iceFjord} from './ice-fjord.js'
import {buildRingedSeal} from './ringed-seal.js'

import {frontSeal,breathPeriod,blink,ease,leadSize,leadSeed} from './seal-time.js'
import {sealWake} from './seal-contact.js'
const {PI,sin,cos,hypot,atan2}=Math,turn=2*PI,rate=turn/breathPeriod

export function arctic(options){
 const {residents,motion}=options
 const wake=sealWake()
 iceFjord(options,wake.uniforms)
 const spawn=buildRingedSeal(options)
 const {o,pose}=spawn(leadSize,leadSeed,wake)
 residents.at(-1).featuredSeal=true
 const sample=new Float64Array(11)
 // Visit the middle of the glass while the surfacing seal is away at
 // either end of the pool. Keep small independent glides within each gap.
 for(let i=0;i<2;i++){
  const {o,pose}=spawn(i?1.181:1.417,i?.83:.547)
  const arc=options.k.V()
  motion.push(t=>{
   t=flow(t,7+i,.39)
   const phase=(t/breathPeriod+(i?.79:.017))%1
   const a=turn*phase
   const u=a-.114*sin(2*a)+.039*sin(t*.57+i*PI)
   const near=.5-.5*cos(a),reach=2.11+.102*sin(t*.279+i)
   // A shorter bank on one flank leaves the other turn wide. The
   // cubic keeps the centre crossing and its tangent on the feeding cue.
   const s=sin(u),c=cos(u),bank=.093*t+2.78*i+.38*sin(t*.147)
   const cut=.692*(1+sin(bank)),dc=.692*cos(bank)*(.093+.38*.147*cos(t*.147))
   const x=28.77+5.179*s-cut*s**3,d=41.35+1.041*c+.35*near-(reach+.35)*near**16
   const dive=2*u+.88+.91*sin(bank),rise=t*(i?.847:.637)+i
   const y=1.221+.435*cos(dive)+.12*sin(rise)
   const du=rate*(1-.228*cos(2*a))+.02223*cos(t*.57+i*PI)
   const surge=near**15*(8*rate*(reach+.35)*sin(a)+near*.102*.279*cos(t*.279+i))-.175*rate*sin(a)
   arc.set((5.179-3*cut*s*s)*c*du-dc*s**3,
    -.435*sin(dive)*(2*du+.91*dc/.692)+.12*(i?.847:.637)*cos(rise),1.041*s*du+surge)
   const bend=.878/(1+11.3*cos(u)**2)
   // A slow roll in the open reach with both flippers close to the body.
   const roll=i?0:turn*ease((phase-.358)/.29)
   o.position.set(x,y,-d)
   o.rotation.set(roll+.122*sin(2*u)+.563*bend,atan2(-arc.z,arc.x),atan2(arc.y,hypot(arc.x,arc.z)),'YZX')
   pose(t,.884*bend,.25+.24*(.5+.5*sin(u*6+i))+.38*bend,.289*sin(t*1.065+i)+.112*drift(t*.25,8+i),blink(t+i,9.8))
  })
 }
 // Place both visitors before the prey school checks their clearance.
 motion.push(t=>{
  const p=frontSeal(t,sample)
  o.position.set(p[1],p[2],-p[3])
  o.rotation.set(p[6],p[4],p[5],'YZX')
  pose(t,p[8],p[7],p[9],p[10])
 })
}
