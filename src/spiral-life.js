import {swimTime} from './swim-rhythm.js'
import {flow,drift} from './habitat-motion.js'
import * as T from 'three'
import {suspensions} from './bloom-gallery.js'
import {spiral,spiralAnimals} from './spiral-route.js'
import {nautilusModel,nautilusShader} from './nautilus.js'
import {ammoniteModel,ammoniteShader} from './ammonite.js'
import {spiralBed} from './spiral-bed.js'

const {PI,cos,sin}=Math
// shell diameter, x, y, distance behind acrylic, lateral range,
// depth range, facing, phase offset. Independent lanes leave moving
// space for the extended arms in front of the shell.
const present=[
 [.208,-.062,1.581,.416,.197,.047,1,0],
 [.19,-1.13,1.71,.762,.297,.281,1,8.67],
 [.18,1.019,2.117,1.064,.408,.237,-1,17.1],
 [.151,-.283,2.483,1.077,.554,.262,-1,12.84],
 [.193,1.107,1.376,.646,.337,.132,-1,5.61],
 [.167,-.441,1.337,1.257,.359,.141,1,16.32],
 [.143,1.651,2.639,1.192,.328,.325,-1,4.52],
 [.157,-1.607,2.25,1.146,.373,.262,1,8.749]
]
const past=[
 [.535,-.136,1.647,.619,.252,.101,1,0],
 [.316,-1.417,2.262,1.154,.392,.164,1,11.83],
 [.369,1.558,2.223,1.108,.318,.156,-1,5.37],
 [.259,.093,2.593,1.172,.627,.186,-1,2.461]
]

export function spiralTank(i,targets,clocks){
 const ancient=i===1,model=spiralAnimals[i],x=spiral.windows[i]
 const geo=ancient?ammoniteModel():nautilusModel()
 const shader=ancient?ammoniteShader:nautilusShader
 const layout=ancient?past:present
 return context=>{
  const {group,residents,motion}=context
  group.position.set(x,0,-spiral.back)
  spiralBed(context,ancient)
  suspensions(context,false,2.08,3.006)
  const family=layout.map(([length,,,,,,,phase],j)=>{
   const mat=shader(clocks.time,clocks.night,phase)
   mat.uniforms.picking=clocks.picking
   const o=new T.Mesh(geo,mat)
   o.scale.setScalar(length)
   group.add(o)
   const info={o,model,length,featured:j===0}
   residents.push(info)
   return info
  })
  let last
  function pose(time){
   if(last===time)return
   last=time
   for(let j=0;j<layout.length;j++){
    const [,cx,cy,cz,width,reach,dir,phase]=layout[j]
    const {o}=family[j],t=swimTime(time,phase,'glide')+phase
    // A short impulse and a longer glide. The siphon contracts on the
    // same clock as the shell-first motion rather than an arbitrary bob.
    const beat=t*(ancient?1.63:2*PI/3.2),a=flow(t,phase,.91)*(.125+.011*j)+phase
    const jet=sin(beat)+.29*sin(2*beat)
    const tide=drift(.043*t,phase)
    const reachSide=.758+.173*tide
    const glide=reachSide*sin(a+.48*tide)-.045*dir*jet
    const lift=(ancient?.132:.113)*(j?1:.68)
    // Leave the display animal in its close-up. Other shells ride a
    // slower surge toward the pane between their short jet impulses.
    const surge=j?.5-.5*cos(.081*(t-phase)+.23*a+phase+.78*drift(.038*t,phase+1.5)):0
    const near=ancient?.664:j===5?.78:.474
    const approach=surge*(cz-near)
    o.position.set(cx+width*glide,cy+lift*(.93*sin(1.36*a+.28)+.07*jet),
     -cz+approach+reach*(.82*cos(a)+.18*sin(.61*a))*(1-.61*surge))
    const yaw=-.249-.271*sin(.718*a)-.147*cos(1.78*a)
    const pitch=.057*cos(.87*a)-.069+.028*cos(beat)
    const lean=.062*sin(1.27*a+.82)+.016*sin(beat)
    o.rotation.set(lean,dir===1?yaw:PI-yaw,pitch,'YXZ')
   }
  }
  motion.push(pose)
  pose(0)
  const info=family[0],{o}=info
  targets.set(model,{
   info,tracking:ancient?[1.376,.809,1.016]:[1.053,.337,.466],
   still:ancient?[1.376,1.18,1.665]:[1.053,.674,.956],
   aim(time,out,still){
    if(still)return out.set(x,layout[0][2],-spiral.back-layout[0][3])
    pose(time)
    return out.set(ancient?.234:.294,ancient?-.023:-.072,0)
     .multiplyScalar(info.length).applyQuaternion(o.quaternion).add(o.position).add(group.position)
   }
  })
 }
}
