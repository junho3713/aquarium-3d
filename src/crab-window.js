import {crabStops} from './annex-route.js'
import {Vector3} from 'three'
import {bed,colony,strideAt,feeding,foragePeriod} from './crab-rig.js'

const {PI,sin,cos,hypot,atan2,min,max}=Math
const [x,d,scale,yaw]=colony[0],c=cos(yaw),s=sin(yaw)
const arm=feeding(),tip=new Vector3()
const ease=(l,r,t)=>{
 const u=min(1,max(0,(t-l)/(r-l)))
 return u*u*(3-2*u)
}

// The glass is at d=13.35. Both the wide portrait and the feeding lens
// work from the public side. A camera with reduced motion uses a single
// composition that contains the whole lift, without panning or zooming.
export function crabFrame(t,feedingView,aspect,fov,still,out={}){
 const [cx,depth,cy]=crabStops[feedingView?'crab-feed':'spider-crab']
 const stride=still?0:strideAt(t,0)
 let px=0,py=.689,pz=-.238,width=4.53,height=2.084
 if(feedingView){
  if(still){
   px=-.297;py=.478;pz=-.671
   width=1.827;height=1.696
  }else{
   const t0=t%foragePeriod
   arm.pose(t,0)
   tip.set(-.006,.549,-.004).applyMatrix4(arm.matrix[2])
   // Follow the approaching fingertip. Rack focus to the mouth while
   // the shellfish is passed in, then linger on the eye stalks.
   const head=ease(5.36,7.69,t0)*(1-ease(10.53,14.46,t0))
   const reveal=ease(8.32,10.41,t0)
   const wide=ease(9.81,12.57,t0)*(1-ease(12.65,16.18,t0))
   const near=1-ease(.097,.369,tip.y)
   const lift=.009*sin(t*1.21)
   px=tip.x*(1-head)+(-.018+.018*reveal)*head
   py=(tip.y+.041+.053*near)*(1-head)+(.782+.052*reveal+lift)*head
   pz=tip.z*(1-head)-.354*head
   width=.732+.092*head+.572*wide
   height=.483+.108*head+.316*wide
  }
 }
 const ax=stride+px*scale,az=pz*scale
 const dx=x+c*ax+s*az-cx,dy=bed+py*scale-cy,dz=depth-d-s*ax+c*az
 out.focus=hypot(dx,dy,dz)
 out.heading=PI+atan2(dx,dz)
 out.pitch=atan2(dy,hypot(dx,dz))-.17
 out.zoom=out.focus*2*Math.tan(fov*PI/360)*min(1/height,aspect/width)
 return out
}
