import {flow,drift} from './habitat-motion.js'
import {iceFjord} from './ice-fjord.js'
import {buildRingedSeal} from './ringed-seal.js'

import {frontSeal,blink,ease} from './seal-time.js'
const {PI,sin,cos,hypot,atan2}=Math,turn=2*PI

export function arctic(options){
 const {residents,motion}=options
 iceFjord(options)
 const spawn=buildRingedSeal(options)
 const {o,pose}=spawn(1.32,.093)
 residents.at(-1).featuredSeal=true
 const sample=new Float64Array(11)
 motion.push(t=>{
  const p=frontSeal(t,sample)
  o.position.set(p[1],p[2],-p[3])
  o.rotation.set(p[6],p[4],p[5],'YZX')
  pose(t,p[8],p[7],p[9],p[10])
 })
 // Keep the surfacing cue on exhibit time. The pair below it can
 // coast independently, with different rolls and dive depths.
 for(let i=0;i<2;i++){
  const {o,pose}=spawn(i?1.181:1.417,i?.83:.547)
  const arc=options.k.V()
  motion.push(t=>{
   t=flow(t,7+i,.39)
   const phase=(t*.0413+i*.5+.12)%1
   const a=turn*phase
   const u=a-.114*sin(2*a)+.039*sin(t*.57+i*PI)
   const x=28.77+5.179*sin(u),d=41.35+1.041*cos(u)
   const y=1.221+.435*cos(2*u+.88)+.12*sin(t*(i?.847:.637)+i)
   const du=.0413*turn*(1-.228*cos(2*a))+.02223*cos(t*.57+i*PI)
   arc.set(5.179*cos(u)*du,-.87*sin(2*u+.88)*du+.12*(i?.847:.637)*cos(t*(i?.847:.637)+i),1.041*sin(u)*du)
   const bend=.878/(1+11.3*cos(u)**2)
   // A slow roll in the open reach with both flippers close to the body.
   const roll=i?0:turn*ease((phase-.358)/.29)
   o.position.set(x,y,-d)
   o.rotation.set(roll+.122*sin(2*u)+.563*bend,atan2(-arc.z,arc.x),atan2(arc.y,hypot(arc.x,arc.z)),'YZX')
   pose(t,.884*bend,.25+.24*(.5+.5*sin(u*6+i))+.38*bend,.289*sin(t*1.065+i)+.112*drift(t*.25,8+i),blink(t+i,9.8))
  })
 }
}
