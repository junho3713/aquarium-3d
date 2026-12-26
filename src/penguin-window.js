import {Vector3,CatmullRomCurve3} from 'three'
import {diveAt,ease} from './penguin-path.js'

const {sin,min,atan2,hypot,PI}=Math

const path=new CatmullRomCurve3([
  [30.94,1.07,-13.03],[30.859,1.373,-15.88],[30.831,.83,-18.4],[30.847,1.21,-22.74],
  [31.28,.858,-25.32],[32.36,1.34,-27.31],[33.87,1.23,-26.81],
  [33.64,.77,-24.39],[31.854,.706,-22.6],[31.735,1.234,-19.78],[31.695,.724,-16.94],
  [32.16,1.28,-15.01],[33.46,.893,-13.28],[33.85,1.312,-11.45],[32.61,1.28,-10.44],[31.42,.68,-11.15]
 ].map(p=>new Vector3(...p)),true)
const ahead=new Vector3(),next=new Vector3()
export function swimmerAt(t,i,pt,delta){
 const p=t*.058+i/7+.007*sin(t*1.24+i)+.009*sin(t*.36+i*2.37)
 const u=p-Math.floor(p)
 path.getPointAt(u,pt)
 // Average over a beak-to-tail span, even across the join. Avoid the
 // tiny, discontinuous finite differences of the default spline tangent.
 path.getPointAt((u+.991)%1,delta)
 path.getPointAt((u+.009)%1,next)
 delta.subVectors(next,delta).normalize()
 path.getPointAt((u+.027)%1,ahead).sub(next).normalize()
 return .121*sin(3*t+i)+.59*(ahead.x*delta.z-ahead.z*delta.x)
}

const pt=new Vector3(),delta=new Vector3(),diver={},lead={}
export function polarFrame(t,swimming,aspect,fov,out={}){
 const h=Math.tan(fov*PI/360)
 let x,y,z,tx,ty,tz,zoom
 if(swimming){
  swimmerAt(t,0,pt,delta)
  // Stay on the public walkway and slide along the glazing. Lead the
  // nearest pass by a little, then let the bird turn away at both ends.
  x=28.52
  y=1.021
  z=-18.95+.781*(pt.z+18.95)+.373*delta.z
  tx=pt.x
  ty=pt.y+.084*delta.y
  tz=pt.z+.154*delta.z
  const dist=hypot(tx-x,tz-z)
  zoom=min(3.64,2*h*dist*min(1/1.64,aspect/2.27))
 }else{
  // In a fixed position, pan across the two underwater turns. A short
  // moving average cushions the vertical change on take-off and entry.
  const a=diveAt(t,diver),b=diveAt(t+.244,lead)
  x=28.34
  y=1.58
  z=-18.95
  tx=a.x
  ty=.66*a.y+.34*b.y+.056-.105*a.swim
  tz=a.z+.73*(b.z-a.z)
  zoom=2*h*min(2.24,aspect*1.65)*(1-.085*ease(2.761,3.42,Math.abs(tz-z)))
 }
 out.x=x
 out.y=y
 out.z=z
 out.heading=atan2(x-tx,z-tz)
 out.pitch=atan2(ty-y,hypot(x-tx,z-tz))-.17
 const bird=swimming?pt:diver
 out.focus=hypot(bird.x-x,bird.y-y,bird.z-z)
 out.zoom=zoom
 return out
}
