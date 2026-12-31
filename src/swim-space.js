import {floorY,expansion} from './course.js'
import {poseSunfish} from './sunfish.js'
import {Vector3,Quaternion} from 'three'

const {floor,min,max,sqrt,abs,sin,cos}=Math
function smooth(lo,hi,x){
  const u=min(1,max(0,(x-lo)/(hi-lo)))
  return u*u*(3-2*u)
}

// Rasterize the actual transformed triangles once. Each cell contains an
// upper bound, including thin branches, rock overhangs and the ruin steps.
// The spiral gallery extends past 114 m. Keep room for the ramp
// from its roof before the edge of the sampled height field.
const resolution=4, width=960, origin=width/2
export class Seabed {
  constructor(sand,center){
    this.sand=sand
    this.center=center
    this.columns=[]
    // Let slopes taper below the flat floor. Only the reef requires extra
    // lateral clearance, so large animals can still use the full water depth.
    this.heights=new Float32Array(width*width).fill(sand-10)
  }
  column(x,z,lo,hi,r){
    // Keep one object layout for the inner contact loop, even in bins
    // where a static reef column and moving swimmers meet.
    const c=ball(null,r)
    c.x=x;c.z=z;c.y=lo;c.hi=hi;c.owner=this
    this.columns.push(c)
  }
  // Snapshot before bake(). The approach ramps used for navigation
  // are not solid surfaces and must not cast shadows on the bottom.
  relief(){
    const pixels=new Uint8Array(this.heights.length)
    for(let i=0;i<pixels.length;i++)
      pixels[i]=max(0,min(255,Math.round((this.heights[i]+8)*16)))
    return {pixels,width,span:width/resolution,center:this.center}
  }
  add(mesh,count=mesh.geometry.index?.count??mesh.geometry.attributes.position.count){
    mesh.updateMatrix()
    const a=mesh.geometry.attributes.position.array,m=mesh.matrix.elements
    const h=this.heights,index=mesh.geometry.index?.array
    // Repeated reef outcrops share each vertex among many faces. Transform
    // once per placement, keeping the same cell bounds as the direct path.
    // One sentinel beyond each edge keeps off-map triangles off the grid.
    const vertices=a.length/3,capacity=16384
    if(index&&count===index.length&&count>2*vertices&&vertices<=capacity){
      const X=this._cellX??=new Int16Array(capacity)
      const Z=this._cellZ??=new Int16Array(capacity)
      for(let i=0,j=0;i<vertices;i++,j+=3){
        X[i]=max(-1,min(width,floor((m[0]*a[j]+m[8]*a[j+2]+m[12]-this.center)*resolution)+origin))
        Z[i]=max(-1,min(width,floor((m[2]*a[j]+m[10]*a[j+2]+m[14])*resolution)+origin))
      }
      for(let i=0;i<count;i+=3){
        const u=index[i],v=index[i+1],w=index[i+2]
        const top=m[13]+max(a[3*u+1],a[3*v+1],a[3*w+1])
        if(top<=this.sand)continue
        const x0=max(0,min(X[u],X[v],X[w])),x1=min(width-1,max(X[u],X[v],X[w]))
        const z0=max(0,min(Z[u],Z[v],Z[w])),z1=min(width-1,max(Z[u],Z[v],Z[w]))
        for(let z=z0;z<=z1;z++)for(let k=z*width+x0;k<=z*width+x1;k++)h[k]=max(h[k],top)
      }
      return
    }
    // Partial ranges, large or sparse meshes and plain triangle lists.
    for(let i=0;i<count;i+=3){
      // Patches rotate around Y and sit at different gallery elevations.
      const top=m[13]+(index?max(a[3*index[i]+1],a[3*index[i+1]+1],a[3*index[i+2]+1]):max(a[3*i+1],a[3*i+4],a[3*i+7]))
      if(top<=this.sand)continue
      let x0=width,x1=0,z0=width,z1=0
      for(let k=i;k<i+3;k++){
        const j=3*(index?index[k]:k)
        const x=floor((m[0]*a[j]+m[8]*a[j+2]+m[12]-this.center)*resolution)+origin
        const z=floor((m[2]*a[j]+m[10]*a[j+2]+m[14])*resolution)+origin
        x0=min(x0,x);x1=max(x1,x);z0=min(z0,z);z1=max(z1,z)
      }
      x0=max(0,x0);x1=min(x1,width-1)
      for(let z=max(0,z0);z<=min(z1,width-1);z++)for(let k=z*width+x0;k<=z*width+x1;k++)h[k]=max(h[k],top)
    }
  }
  bake(){
    // Extend summits into approach slopes so swimmers start climbing before
    // the obstacle. Both sweeps use the same metric, irrespective of heading.
    const h=this.heights, step=1/resolution, diag=Math.SQRT2*step
    for(const sign of [1,-1]){
      const start=sign>0?width+1:h.length-width-2
      for(let i=start;i>=width+1&&i<h.length-width-1;i+=sign){
        const j=i-sign*width
        h[i]=max(h[i],max(h[i-sign],h[j])-step,max(h[j-1],h[j+1])-diag)
      }
    }
  }
  at(x,z){
    const u=(x-this.center)*resolution+origin-.5,v=z*resolution+origin-.5
    const i=floor(u),j=floor(v)
    if(i<0||j<0||i>=width-1||j>=width-1)return this.sand-10
    const k=j*width+i,h=this.heights
    const a=h[k]+(u-i)*(h[k+1]-h[k]),b=h[k+width]+(u-i)*(h[k+width+1]-h[k+width])
    return a+(v-j)*(b-a)
  }
}

// Group the neutral mesh into local volumes once per species. Long tails,
// hammerheads and flippers must not share one bounding sphere with the trunk.
const shapes=new WeakMap()
function volumes(geometry,kind){
  if(shapes.has(geometry))return shapes.get(geometry)
  // A soft skirt and trailing filaments don't need hundreds of separate
  // collision boxes. Four bell lobes and a tapering core follow the pulse.
  if(kind==='jelly'){
    const bells=Array.from({length:4},(_,i)=>({
      x:.241*cos(i*Math.PI/2),z:.241*sin(i*Math.PI/2),y:.052,r:.34
    }))
    for(const [y,r] of [[-.276,.358],[-.606,.272],[-.866,.182]])bells.push({x:0,y,z:0,r})
    shapes.set(geometry,bells)
    return bells
  }
  const p=geometry.attributes.position.array,b=geometry.boundingBox
  const turtle=kind==='turtle'?geometry.attributes.tint.array:null
  const trim=geometry.attributes.pectoral?.array
  const fins=kind==='dolphin'?geometry.attributes.tint.array:null
  const length=b.max.x-b.min.x
  const cell=length/(kind==='blue'||kind==='liv'?21:kind==='ribbon'?20:kind==='ray'||kind==='marlin'?15:kind==='mola'?6:11)
  const bins=new Map()
  // Use the distance to the rounded tip instead of a box diagonal. A
  // loose box here would move the puffer before the two animals meet.
  const nose={x:.479,y:-.031,z:0,r:0,beak:true,flipper:null}
  for(let i=0;i<p.length;i+=3){
    const x=p[i],y=p[i+1],z=p[i+2]
    const blade=(trim&&trim[i/3]>0)||(turtle&&turtle[i]===3)||(fins&&fins[i]===7)
    if(fins&&x>.469){
      nose.r=max(nose.r,Math.hypot(x-nose.x,y-nose.y,z))
      continue
    }
    const id=fins&&x>.405?2e6+floor((x-.405)*60):Math.round(x/cell)+64*Math.round(y/cell)+4096*Math.round(z/cell)+(blade?1e6:0)
    let box=bins.get(id)
    if(!box){box={x,y,z,u:x,v:y,w:z,q:0,n:0};bins.set(id,box)}
    if(blade){box.q+=trim?trim[i/3]:fins?1:turtle[i+2];box.n++}
    box.x=min(box.x,x);box.y=min(box.y,y);box.z=min(box.z,z)
    box.u=max(box.u,x);box.v=max(box.v,y);box.w=max(box.w,z)
  }
  const spheres=nose.r?[nose]:[]
  for(const {x,y,z,u,v,w,q,n} of bins.values()){
    const beak=kind==='dolphin'&&x>.405
    const r=.5*Math.hypot(u-x,v-y,w-z)+length*(beak ? .001 : .012)
    spheres.push({x:(x+u)/2,y:(y+v)/2,z:(z+w)/2,r,beak,flipper:n?q/n:null})
  }
  shapes.set(geometry,spheres)
  return spheres
}

export function bodyFor(info,kind){
  const {o}=info
  const balls=volumes(o.geometry,kind).map(part=>ball(part,part.r*o.scale.x+(part.beak ? .002 : .05),true))
  const b=body(kind,balls,info.length)
  b.envelope={left:0,right:0,low:0,high:0,back:0,front:0}
  return b
}
function ball(local,r,articulated=false){
  return {local,r,offset:new Vector3(),x:0,y:0,z:0,hi:0,articulated,vx:0,vy:0,vz:0,owner:null}
}
let serial=0
function body(kind,balls,length){
  const radius=balls.reduce((r,p)=>max(r,p.r),0)
  // A small capsule for planning. Keep the full animated shape for contact.
  const girth=kind==='fish'?radius:kind==='turtle'||kind==='mola'?length*.37:
    kind==='ray'?length*.34:.055+length*(kind==='marlin'?.079:kind==='ribbon'?.042:.127)
  const b={kind,balls,shift:new Vector3(),drift:new Vector3(),time:-1,
    length,girth,half:max(0,length*.48-girth*.68),position:new Vector3(),
    cruise:new Vector3(),velocity:new Vector3(),axis:new Vector3(),bend:new Vector3(),
    lane:new Vector3(),partner:null,next:null,nextForeign:null,avoid:new Vector3(),target:new Vector3(),
    yaw:0,pitch:0,roll:0,yawRate:0,pitchRate:0,stroke:new Vector3(0,1,0),
    planAt:0,phase:(serial++%5)/5,
    margin:min(.24,.023+radius*.6)}
  for(const p of balls)p.owner=b
  return b
}
const maxBurst=2.18
export function smallBody(length,girth=.235,shoal=null){
  // A slender sardine needs less lateral room than a bannerfish. Keep
  // the three spheres overlapping along the full length of the spine.
  const narrow=shoal&&(shoal.silver||shoal.cats)
  const radius=i=>narrow?length*(i===1?.193:.177)+.008:
    length*(i===1?girth:max(.219,girth*.9))+.024
  const b=body('fish',[-.38,-.035,.31].map((x,i)=>ball({x:x*length,y:0,z:0},radius(i))),length)
  b.reef=shoal
  b.burst=min(maxBurst,1.06+2.25*length)
  b.crowd=new Vector3()
  b.travel=new Vector3()
  b.wake=new Vector3()
  b.reach=.39*length+b.girth
  return b
}

// The front flippers sweep far above and below the shell. Use the same
// four hinge positions and stroke phase as the turtle's vertex shader.
function flap(p,q,scale,time,rudder=0){
  const seed=scale*21,cycle=time*(1.86+.093*cos(seed))+seed
  const side=Math.sign(p.z),phase=cycle+.106*side+.18*sin(cycle*.51)
  const inside=max(0,side*rudder)
  const effort=(.08+.92*smooth(-.79,.33,sin(cycle*.296+.8)))*(1-.38*inside)
  const w=smooth(.08,.52,q),a=phase-.76*q*q
  const twist=(-.10+.64*effort*cos(a-.42)-.26*inside)*w,mid=.2+.06*sin(q*3)-.155*q*q
  const x=p.x-mid,y=p.y+.028
  p.x=mid+x*cos(twist)-y*sin(twist)
  p.y=-.028+x*sin(twist)+y*cos(twist)
  for(let j=3;j>=0;j--){
    const joint=.094+.385*j/4,lag=phase-1.26*j/4
    const bend=j===0?-.19+effort*(.87*sin(lag)+.095*sin(2*lag)):.061-effort*.26*cos(lag)
    const turn=side*bend*smooth(-.036,.04,abs(p.z)-joint)
    const y=p.y+.026,z=p.z-side*joint
    p.y=-.026+y*cos(turn)+z*sin(turn)
    p.z=side*joint-y*sin(turn)+z*cos(turn)
  }
  const sweep=side*w*(.12+.24*effort*cos(a-.3)-.14*inside),dx=p.x-.194,dz=p.z-.09*side
  p.x=.194+dx*cos(sweep)-dz*sin(sweep)
  p.z=.09*side+dx*sin(sweep)+dz*cos(sweep)
}

function poseVolumes(b,o,time){
  const kind=b.kind,scale=o.scale.x,spine=o.userData.spine
  if(kind==='fish'){
    // The three probes lie on the same axis. Rotate it once per fish.
    const {x,y,z,w}=o.quaternion
    const u=1-2*(y*y+z*z),v=2*(x*y+w*z),q=2*(x*z-w*y)
    for(const a of b.balls)a.offset.set(u*a.local.x,v*a.local.x,q*a.local.x)
    // The rear probe follows the sustained bend of the tail root.
    const tail=b.balls[0].offset,flex=b.stroke.z*.38*.38*b.length
    tail.x+=flex*2*(x*z+w*y)
    tail.y+=flex*2*(y*z-w*x)
    tail.z+=flex*(1-2*(x*x+y*y))
    return
  }
  // Time, amplitude and the turn of the spine are shared across a body.
  const stroke=o.geometry.userData.stroke,attack=o.userData.attack
  const whale=kind==='whale',blue=kind==='blue',orca=kind==='orca'
  const rolling=(kind==='shark'&&o.userData.course?.kind!=='white')||whale||blue||kind==='ribbon'
  let phase=0,strength=0
  if(stroke)phase=time*stroke[0]*(.98+.056*sin(scale*47))+scale*194+.34*sin(time*1.36+scale)
  else if(rolling){
    const rate=attack?2.42:whale?.89:blue?.66:2.74
    strength=attack?.104*(1+attack.y*.63):whale?.099:blue?.071:.086
    phase=time*rate*(.92+.12*sin(44*scale))+scale*188+.37*sin(.99*time+scale*22)
  }else if(orca||kind==='liv'){
    phase=time*(orca?1.65:.92)+.54*sin(.53*time)+(orca?1.3:.7)
    strength=(orca?.102:.078)*(.94+.06*cos(.47*time))
  }
  const course=o.userData.course
  if(course){
    phase+=course.motion.x
    strength*=course.motion.y
  }
  for(const ball of b.balls){
    const {x,y,z}=ball.local,p=ball.offset.set(x,y,z)
    if(course&&ball.local.flipper!==null)course.trimFin(p,ball.local.flipper)
    // Mirror the large excursions of the animated vertex shaders.
    if(stroke){
      const u=.5-x,q=max(0,u-stroke[2])
      p.z+=stroke[1]*(q*q+.009)*sin(phase-stroke[3]*u)
    }else if(kind==='turtle'&&ball.local.flipper!==null)flap(p,ball.local.flipper,scale,time,o.userData.turtleTurn)
    else if(kind==='mola')poseSunfish(p,scale,time)
    else if(kind==='ray'){
      const a=abs(z)/1.79,tail=max(0,-x)
      p.y+=.758*a*a*sin(time*1.19-2.7*a+x*.72+o.position.x*.11)+spine.z*tail*tail*.13
      p.z+=spine.w*tail*tail*.15+.24*smooth(.9,3.6,tail)*cos(time*1.2+x)
    }else if(kind==='whaleshark'||kind==='mosa'){
      const u=max(0,.33-x),power=course?course.motion.y:1
      const wave=.151*power*u*u*sin(1.42*time-.16*sin(time*.57)+phase-u*6)
      p.z+=wave;p.x+=.23*u*wave*wave
    }else if(kind==='dolphin'){
      o.userData.podPose.deform(p,ball.local.flipper)
    }else if(kind==='squid'){
      o.userData.jet.deform(p,x,y,z)
    }else if(kind==='jelly'){
      const u=max(0,-y),a=time*2.22+o.position.z
      const pull=(.5+.5*sin(a-y*2.8))**2
      p.x=x*(1.06-.255*pull)+.145*u*sin(a*.71+u*4.4)
      p.z=z*(1.06-.255*pull)+.123*u*cos(a*.85+u*5.1)
      p.y+=.073*sin(a+.43)+.22*max(0,y)*pull
    }else if(rolling){
      const u=.5-x
      const wave=strength*(max(0,u-.125)**2+.035)*sin(phase-u*(kind==='ribbon'?11.2:5.5)+(attack?.z||0))
      if(attack)p.z+=wave
      else if(kind==='ribbon')p.z+=wave+.028*sin(5*time-u*21)*u
      else p.y+=wave
    }else if(orca||kind==='liv'){
      const u=.5-x
      const aft=max(0,u-.22),angle=phase-u*5.5
      const slope=strength*aft*(2*sin(angle)-5.5*aft*cos(angle))
      p.y+=strength*aft*aft*sin(angle)
      p.x+=.14*aft*slope*slope
      p.z+=.009*(course?course.motion.y:1)*aft*sin(.54*phase-4*u)
    }
    if(course)course.deform(p)
    p.multiplyScalar(scale)
    p.applyQuaternion(o.quaternion)
  }
}

// One local grid shared by individual swimmers and every instanced shoal.
// Expand cells by the maximum small-fish radius so most probes use one bin.
const pad=.32,grid=112,row=grid*grid
const cellX=x=>floor((x-50)/2)+56,cellZ=z=>floor(z/2)+56,cellY=y=>floor(y/2)+5
export class SwimSpace {
  constructor(terrain,radius,base,wall,surface,profile=false){
    this.profile=profile
    this.terrain=terrain;this.radius=radius;this.base=base;this.wall=wall;this.surface=surface
    this.bins=new Array(row*12).fill(null)
    this.pool=[];this.used=0
    this.push=new Vector3();this.home=new Vector3()
    this.escape=new Vector3()
    this.coast=new Vector3();this.start=new Vector3();this.best=new Vector3()
    this.step=new Vector3()
    this.traffic=new Array(row*12).fill(null)
    this.occupied=[]
    this.large=[];this.active=[]
    this.heading=new Vector3();this.turn=new Quaternion();this.normal=new Vector3()
    this.goal=new Vector3();this.lane=new Vector3()
  }
  begin(time){
    // Detach only last frame's occupied cells. Reuse their storage even
    // after a camera jump, without keeping a list for every cell visited.
    for(let i=0;i<this.used;i++)this.bins[this.pool[i].cell]=null
    this.used=0
    for(const i of this.occupied)this.traffic[i]=null
    this.occupied.length=0
    this.large.length=0
    const dt=max(0,time-(this.time??time))
    this.roomBlend=1-Math.exp(-22*dt)
    this.reach=0
    // Seed the neighbourhood from all swimmers before placing any of them.
    // Even the first fish in a school can see and yield to the last.
    if(dt<.16)for(const b of this.active){
      if(b.kind!=='fish')this.large.push(b)
      else{
        const p=b.position,i=cellY(p.y)*row+cellZ(p.z)*grid+cellX(p.x)
        b.crowd.set(0,0,0)
        if(dt>0&&b.free)this.shareSpace(b)
        this.reach=max(this.reach,b.reach)
        if(!this.traffic[i])this.occupied.push(i)
        b.next=this.traffic[i]
        // Members of one pilot usually arrive together. Keep the full
        // chain for contact, but link past this run for route planning.
        b.nextForeign=b.reef&&b.reef===b.next?.reef?b.next.nextForeign:b.next
        this.traffic[i]=b
      }
    }
    // In a close-up the cost of building whole-animal runs can exceed
    // the handful of probes they save. Use last frame's population as a
    // hint only. Both paths still check the same contacts in order.
    this.groupProbes=this.active.length>=180
    this.active.length=0
    this.time=time
    this.dt=dt
    this.decay=Math.exp(-6*dt)
    // Separation is part of next frame's velocity. Apply a soft contact
    // as an acceleration, not a fixed shove repeated every frame.
    this.blend=1-Math.exp(-110*dt*dt)
    this.cruiseBlend=1-Math.exp(-12*dt)
    this.velocityBlend=1-Math.exp(-9*dt)
    this.targetBlend=1-Math.exp(-8*dt)
    this.bendBlend=1-Math.exp(-5*dt)
    this.slowBlend=1-Math.exp(-3.5*dt)
    this.turnBlend=1-Math.exp(-16*dt)
    for(const pillar of this.terrain.columns)this.insert(pillar)
  }
  // Visit each nearby pair once while building the previous-pose grid.
  // Both members yield before either has reserved the narrow gap.
  shareSpace(b){
    const p=b.position,r=b.reach+this.reach+.32
    const x0=cellX(p.x-r),x1=cellX(p.x+r),y1=cellY(p.y+r),z1=cellZ(p.z+r)
    for(let y=cellY(p.y-r);y<=y1;y++)for(let z=cellZ(p.z-r);z<=z1;z++){
      const base=y*row+z*grid
      for(let i=base+x0;i<=base+x1;i++)for(let a=this.traffic[i];a;a=a.next){
        if(!a.free)continue
        const center2=p.distanceToSquared(a.position)
        if(center2>(a.reach+b.reach+.32)**2)continue
        this.sharePair(b,a,center2)
      }
    }
  }
  sharePair(b,a,center2=0){
    const vx=b.travel.x-a.travel.x,vy=b.travel.y-a.travel.y,vz=b.travel.z-a.travel.z
    const margin=min(.126,.036+.31*(a.girth+b.girth))
    // Closing speed along any contact normal is at most relative speed.
    // Beyond this gap even a head-on pair would get zero correction.
    // Parallel neighbours can often skip all nine probe comparisons.
    const gapLimit=min(.32,margin+sqrt(vx*vx+vy*vy+vz*vz)/7+1e-9)
    if(center2>(a.reach+b.reach+gapLimit)**2)return
    let need=0,nx=0,ny=0,nz=0,length=0
    for(let i=0;i<b.balls.length;i++){
      const u=b.balls[i]
      for(let j=0;j<a.balls.length;j++){
        const v=a.balls[j]
        const x=u.x-v.x,y=u.y-v.y,z=u.z-v.z
        const d2=x*x+y*y+z*z,limit=u.r+v.r
        if(d2>(limit+gapLimit)**2||d2<1e-12)continue
        const d=sqrt(d2),gap=d-limit
        const closing=-(vx*x+vy*y+vz*z)/d
        const force=closing+7*(margin-gap)
        if(force<=need)continue
        const correction=force*smooth(.32,margin,gap)
        if(correction<=need)continue
        need=correction;nx=x;ny=y;nz=z;length=d
      }
    }
    if(need<=0)return
    // Normalize only the most restrictive pair, keeping the original
    // reservation order when two probes would give equal corrections.
    nx/=length;ny/=length;nz/=length
    const share=a.length/(a.length+b.length)
    const amount=min(1.6,need)*this.roomBlend
    const left=amount*share,right=amount-left
    b.crowd.x+=nx*left;b.crowd.y+=ny*left;b.crowd.z+=nz*left
    a.crowd.x-=nx*right;a.crowd.y-=ny*right;a.crowd.z-=nz*right
  }
  // Larger bodies have right of way. Predict the closest approach in the
  // other swimmer's frame, including the width of a side-on crossing.
  encounter(b,a,p){
    // Cohorts already share a turn and yield pairwise in shareSpace.
    // Predicting another detour around the same neighbour causes weaving.
    if(b===a||a.length<b.length*.46||(b.reef&&b.reef===a.reef))return
    const same=b.partner===a
    // Once a pair commits, compare their intended paths. Using the turn
    // itself as evidence the way is clear makes them turn back too soon.
    const pair=a.partner===b||same
    const dx=p.x-a.position.x+(pair?a.shift.x:0)
    const dy=p.y-a.position.y+(pair?a.shift.y:0)
    const dz=p.z-a.position.z+(pair?a.shift.z:0)
    const reach=this.range+a.half+a.girth
    if(dx*dx+dy*dy+dz*dz>reach*reach)return
    const motion=pair?a.cruise:a.velocity
    const vx=b.cruise.x-motion.x,vy=b.cruise.y-motion.y,vz=b.cruise.z-motion.z
    const closing=-(dx*vx+dy*vy+dz*vz)
    if(!same&&closing<0)return
    const speed2=vx*vx+vy*vy+vz*vz
    if(speed2<.0064)return
    const speed=sqrt(speed2),x=vx/speed,y=vy/speed,z=vz/speed
    const along=-(dx*x+dy*y+dz*z)
    const span=b.half+a.half
    const r=b.girth+a.girth
    if(along<-(same?span+r*.8:0)||along>span+r+this.horizon*speed)return
    const mx=dx+x*along,my=dy+y*along,mz=dz+z*along
    const miss2=mx*mx+my*my+mz*mz
    if(miss2>(r+span+.15)**2)return
    const bv=x*b.axis.x+y*b.axis.y+z*b.axis.z
    const av=x*a.axis.x+y*a.axis.y+z*a.axis.z
    const side=b.half*sqrt(max(0,1-bv*bv))+a.half*sqrt(max(0,1-av*av))
    const clearance=r+min(side,b.half+.48)+.018+min(.13,r*.19)
    if(miss2>=clearance*clearance)return
    const miss=sqrt(miss2)
    const until=(along-b.half*abs(bv)-a.half*abs(av)-r)/speed
    const weight=smooth(this.horizon,.46,until)*smooth(.13,.59,speed)
    const give=smooth(.46,1.55,a.length/b.length)
    const amount=min(this.limit,clearance-miss)*weight*(.27+.73*give)
    this.pressure+=amount
    const score=amount*(same?2.1:1)
    if(score<=this.score)return
    this.score=score;this.partner=a
    const lane=this.lane
    // A neighbour crossing the centre line can flip the miss vector
    // while the tails are still abreast. Finish the established pass.
    if(same&&(miss<clearance*.8||b.lane.x*mx+b.lane.y*my+b.lane.z*mz<0)){
      lane.copy(b.lane)
    }else if(miss>.025){
      lane.set(mx,my,mz).multiplyScalar(1/miss)
    }else{
      // Opposite relative velocities give opposite escape tangents, even
      // for a perfectly centred head-on encounter.
      lane.set(z,x<0?.43:-.43,-x).normalize()
    }
    this.goal.copy(lane).multiplyScalar(amount)
  }
  plan(b,p){
    this.goal.set(0,0,0);this.score=.0001;this.partner=null;this.pressure=0
    this.horizon=min(1.65,1.03+.38*b.length)
    this.limit=min(1.2,.115+.73*b.length)
    this.range=b.half+b.girth+this.horizon*(b.cruise.length()+1.8)
    for(const a of this.large)if(a.length<=max(b.school?1.25:4.6,b.length*3.6))this.encounter(b,a,p)
    const r=min(2.65,this.range+.42)
    const x1=cellX(p.x+r),y1=cellY(p.y+r),z1=cellZ(p.z+r)
    const x0=cellX(p.x-r),z0=cellZ(p.z-r)
    for(let y=cellY(p.y-r);y<=y1;y++)for(let z=z0;z<=z1;z++){
      const base=y*row+z*grid
      for(let i=base+x0;i<=base+x1;i++){
        for(let a=this.traffic[i];a;){
          if(b.reef&&a.reef===b.reef){a=a.nextForeign;continue}
          this.encounter(b,a,p)
          a=a.next
        }
      }
    }
    b.partner=this.partner
    if(b.partner){
      b.lane.copy(this.lane)
      const others=max(0,this.pressure-this.goal.length())
      this.goal.multiplyScalar(1/(1+4*others))
    }
  }
  insert(a){
    // Extend only the moving obstacles' bins for the early warning.
    // Ordinary school members still query a single cell in most cases.
    const {x,y,z}=a,r=a.r+pad+(a.articulated ? .30 : 0)
    const x1=cellX(x+r),z1=cellZ(z+r),y1=cellY(a.hi+r)
    for(let j=cellY(y-r);j<=y1;j++)for(let k=cellZ(z-r);k<=z1;k++){
      const base=j*row+k*grid
      for(let i=cellX(x-r);i<=x1;i++){
        const cell=base+i
        let bin=this.bins[cell]
        if(!bin){
          bin=this.pool[this.used++]??={cell:0,count:0,items:[],end:[],first:0}
          bin.cell=cell;bin.count=0
          this.bins[cell]=bin
        }
        // reserve() inserts all probes of one animal together. Store
        // the exclusive end only at a run's first slot. Do not sort:
        // the first normal still wins a tie between two penetrations.
        const n=bin.count++
        if(this.groupProbes&&a.articulated){
          if(n===0||bin.items[n-1].owner!==a.owner)bin.first=n
          bin.end[bin.first]=n+1
        }
        bin.items[n]=a
      }
    }
  }
  anchor(b,o){
    poseVolumes(b,o,this.time)
    this.reserve(b,o.position)
  }
  reserve(b,pos){
    const rate=b.kind!=='fish'&&b.started&&this.dt>0?1/this.dt:0
    const box=this.groupProbes&&b.envelope
    let left=Infinity,right=-Infinity,low=Infinity,high=-Infinity,back=Infinity,front=-Infinity
    for(const a of b.balls){
      if(rate){
        a.vx=(pos.x+a.offset.x-a.x)*rate
        a.vy=(pos.y+a.offset.y-a.y)*rate
        a.vz=(pos.z+a.offset.z-a.z)*rate
      }else if(b.kind!=='fish')a.vx=a.vy=a.vz=0
      a.x=pos.x+a.offset.x;a.hi=a.y=pos.y+a.offset.y;a.z=pos.z+a.offset.z
      // Accumulate from the animated pose, including paddle tips,
      // after the final terrain and neighbour correction.
      if(box){
        const r=a.r
        left=min(left,a.x-r);right=max(right,a.x+r)
        low=min(low,a.y-r);high=max(high,a.y+r)
        back=min(back,a.z-r);front=max(front,a.z+r)
      }
      this.insert(a)
    }
    if(box){
      box.left=left;box.right=right;box.low=low;box.high=high;box.back=back;box.front=front
    }
  }
  altitude(b,p){
    let bottom=-Infinity,top=Infinity
    for(const a of b.balls){
      const x=p.x+a.offset.x,z=p.z+a.offset.z,r=a.r
      const h=this.terrain.at(x,z)
      // Account for interpolation error and the sphere's reach on a slope.
      const floorY=max(this.terrain.sand+r+.1,h+.21+1.48*r)-a.offset.y
      if(floorY>bottom){bottom=floorY;this.support=a.offset}
      top=min(top,this.surface-r-a.offset.y)
    }
    this.bottom=bottom
    p.y=min(top,max(bottom,p.y))
    return top
  }
  bounds(b,p){
    const top=this.altitude(b,p)
    const startX=p.x,startZ=p.z
    // The glass is a half-torus above vertical stone walls.
    for(const a of b.balls){
      const x=p.x+a.offset.x-this.radius,z=p.z+a.offset.z
      const d=sqrt(x*x+z*z),side=d-this.radius
      if(abs(side)>this.wall+a.r*1.1+1.5)continue
      const s=this.profile?this.radius*Math.atan2(-z,-x):0
      const v=max(0,p.y+a.offset.y-this.base-(this.profile?floorY(s):0))
      // Include the slope of the arch and a margin for animated fin tips.
      const need=this.wall+a.r+(this.profile?expansion(s)+.085*a.r+.055:0)
      if(side*side+v*v>=need*need)continue
      const up=sqrt(need*need-side*side)-v
      if(v>abs(side)*.65&&p.y+up<=top)p.y+=up
      else{
        const away=(Math.sign(side)||1)*(sqrt(need*need-v*v)-abs(side))/d
        p.x+=x*away;p.z+=z*away
      }
    }
    // A sideways correction at the tunnel can move a probe onto a higher
    // part of the reef. Raising the fish here also keeps it clear of glass.
    if(p.x!==startX||p.z!==startZ)this.altitude(b,p)
  }
  contact(b,p,except,margin=0){
    let depth=0,pressure=0,sweep=0,lift=0
    const soft=margin>0&&b.kind==='fish'
    if(soft){this.escape.set(0,0,0);b.wake.set(0,0,0)}
    for(const a of b.balls){
      const radius=a.r+margin
      // The early warning from a moving fin reaches further than
      // physical contact. Both must miss before skipping a whole run.
      const reach=(soft?max(radius,a.r+.34):radius)+1e-8
      const x=p.x+a.offset.x,y=p.y+a.offset.y,z=p.z+a.offset.z,r=max(0,radius-pad)
      const x1=cellX(x+r),z1=cellZ(z+r),y1=cellY(y+r)
      for(let j=cellY(y-r);j<=y1;j++)for(let k=cellZ(z-r);k<=z1;k++){
        const base=j*row+k*grid
        for(let i=cellX(x-r);i<=x1;i++){
          const bin=this.bins[base+i]
          if(!bin)continue
          for(let n=0;n<bin.count;n++){
            const other=bin.items[n]
            if(this.groupProbes&&other.articulated&&(n===0||bin.items[n-1].owner!==other.owner)){
              const box=other.owner.envelope
              if(box&&(x+reach<box.left||x-reach>box.right||y+reach<box.low||
                y-reach>box.high||z+reach<box.back||z-reach>box.front)){
                n=bin.end[n]-1
                continue
              }
            }
            // Only columns span a vertical interval. Defer the owner
            // check until a probe is close enough for a wake or contact.
            const dx=x-other.x,dy=y-(other.hi===other.y?other.y:min(other.hi,max(other.y,y))),dz=z-other.z
            const limit=radius+other.r-(soft?0:depth)
            const d2=dx*dx+dy*dy+dz*dz
            // A ray's wing or a shark's tail may be moving much faster
            // than its centre. Start yielding before it reaches the shoal.
            if(soft&&other.articulated&&d2<(a.r+other.r+.34)**2&&d2>1e-10&&other.owner!==except){
              const d=sqrt(d2),gap=d-a.r-other.r
              const approach=((other.vx-b.travel.x)*dx+(other.vy-b.travel.y)*dy+(other.vz-b.travel.z)*dz)/d
              const need=(approach+5*(.21-gap))*smooth(.34,.14,gap)
              if(need>sweep){
                sweep=need
                b.wake.set(dx,dy,dz).multiplyScalar(min(1.6,need)*this.roomBlend/d)
              }
            }
            if(limit<=0||d2>=limit*limit||other.owner===except)continue
            const d=sqrt(d2),penetration=radius+other.r-d
            if(soft&&d>1e-7){
              const weight=penetration*penetration
              this.escape.x+=dx*weight/d;this.escape.y+=dy*weight/d;this.escape.z+=dz*weight/d
              pressure+=weight
              // Near the top of a column a sideways push can trap a shoal
              // against the glass. Start climbing while there is still room.
              if(other.hi!==other.y&&b.free&&b.school&&y>other.hi-.08)
                lift=max(lift,penetration*smooth(-.08,.02,y-other.hi))
            }
            if(penetration<=depth)continue
            depth=penetration
            if(d<1e-7)this.push.set(0,1,0)
            else this.push.set(dx/d,dy/d,dz/d)
          }
        }
      }
    }
    if(lift>0)b.wake.y+=19*lift*this.roomBlend
    // A closing gap pushes from both sides. Follow the shared tangent
    // before getting wedged. The hard pass still checks every probe.
    if(soft&&pressure>0&&depth<margin){
      const size=this.escape.length()
      if(size>.025*pressure&&size<.76*pressure){
        const squeeze=smooth(.76,.18,size/pressure)
        this.push.addScaledVector(this.escape,2.15*squeeze/size)
      }
    }
    return depth
  }
  separate(b,p,except,margin=0,blend=0){
    for(let n=0;n<14;n++){
      this.bounds(b,p)
      const depth=this.contact(b,p,except,margin)
      if(depth<.0001||n===13)return depth
      // A downward separation on a slope can send a fish farther uphill
      // on each projection. Slide along the surface instead.
      if(p.y-this.bottom<.035&&this.push.y<0){
        const x=p.x+this.support.x,z=p.z+this.support.z,h=this.terrain
        const up=this.normal.set(h.at(x-.1,z)-h.at(x+.1,z),.2,h.at(x,z-.1)-h.at(x,z+.1)).normalize()
        const into=this.push.dot(up)
        if(into<0)this.push.addScaledVector(up,-into).normalize()
      }
      // Only the first probe includes a soft clearance. Push gently there,
      // then verify the actual volumes against the reef and neighbours.
      if(margin){
        p.addScaledVector(this.push,max(depth-margin+.0006,min(depth,margin)*blend))
        margin=0
        continue
      }
      p.addScaledVector(this.push,depth+.0006)
    }
  }
  // A fish can get pinned between two neighbours or against the glass.
  // Look for an exit near the last safe track instead of oscillating between them.
  detour(b,p,except,depth){
    this.best.copy(p)
    let bottom=this.bottom
    // A successful projection may eject a fish all the way through a
    // crowded pocket. Compare the nearby exits before committing to it.
    const step=max(.026,depth*.7,b.balls[0].r*.32)
    let distance=depth<.0001?p.distanceToSquared(this.start):Infinity
    for(let k=0;k<36;k++){
      const r=step*2**floor(k/6),sign=k%2?1:-1
      if(r*r>distance)break
      p.copy(this.start)
      if(k%6<2)p.x+=sign*r
      else if(k%6<4)p.z+=sign*r
      else p.y+=sign*r
      const d=this.separate(b,p,except)
      if(d<.0001){
        const d2=p.distanceToSquared(this.start)
        if(d2<distance){distance=d2;this.best.copy(p);bottom=this.bottom}
        if(d2<step*step*1.2)break
      }else if(distance===Infinity&&d<depth){this.best.copy(p);depth=d;bottom=this.bottom}
    }
    p.copy(this.best)
    this.bottom=bottom
  }
  // Steer the nose along the actual track. Look a little way into the
  // intended step, but let the last safe velocity carry the fish through
  // short-lived changes of contact normal or a near standstill.
  swim(b,o,dt,continuous,bank=o.rotation.x){
    if(!continuous){
      b.yaw=Math.atan2(-b.axis.z,b.axis.x)
      b.pitch=Math.asin(max(-1,min(1,b.axis.y)))
      b.roll=bank
      b.yawRate=b.pitchRate=0
      b.stroke.set(0,b.resident?.42:1,0)
    }else if(dt>0){
      const p=o.position,velocity=b.velocity
      const intended=this.step.subVectors(p,b.position).multiplyScalar(1/dt)
      const burst=b.burst
      if(intended.lengthSq()>burst*burst)intended.setLength(burst)
      if(b.started){
        const change=this.heading.subVectors(intended,velocity)
        const limit=.17+.17*velocity.length()+2.6*dt
        if(change.lengthSq()>limit*limit){
          intended.copy(velocity).add(change.setLength(limit))
        }
      }
      // Several neighbours can all need the same adjustment at once.
      const give=min(1,2.3*b.wake.length()+1.15*b.crowd.length())
      b.crowd.add(b.wake)
      if(b.crowd.lengthSq()>.32**2)b.crowd.setLength(.32)
      intended.add(b.crowd)
      b.crowd.set(0,0,0)
      const dir=this.heading.copy(intended).lerp(velocity,.3)
      // A brief cross-current or a neighbour touching a flank needn't
      // redirect the whole fish. Blend towards the delayed leader tangent.
      if(b.reef&&b.started)dir.lerp(b.cruise,b.reef.silver?.48:.27)
      const speed=dir.length(),h=sqrt(dir.x*dir.x+dir.z*dir.z)
      const response=dt===this.dt?this.turnBlend:1-Math.exp(-16*dt)
      // A juvenile can cruise below the adult turn threshold. Scale the
      // threshold below 25 cm while still ignoring tiny resting drifts.
      const turn=b.resident?smooth(.027,.177,h/max(.2,min(1,4*b.length))):
        b.reef?smooth(.027,.105,h):
        max(0,min(1,(h-.012)/min(.18,b.length*.47)))
      const dx=cos(b.yaw),dz=-sin(b.yaw)
      const angle=Math.atan2(dz*dir.x-dx*dir.z,dx*dir.x+dz*dir.z)
      // Once committed to a U-turn, keep the existing bank through the
      // atan2 seam. A small lateral wake must not reverse it every frame.
      const turningBack=abs(angle)>2.72&&abs(b.yawRate)>.38
      const rate=b.resident?1.34:b.reef&&!b.reef.silver?1.81:2.38
      const yaw=rate*Math.tanh((turningBack?Math.sign(b.yawRate)*abs(angle):angle)*10.38/rate)*turn
      const pitch=.57*Math.tanh(Math.atan2(dir.y,h+.057)/.57)
      b.yawRate+=max(-13*dt,min(13*dt,(yaw-b.yawRate)*response))
      const climb=1.13*Math.tanh((pitch-b.pitch)*4.18)
      b.pitchRate+=max(-11*dt,min(11*dt,(climb-b.pitchRate)*response))
      b.yaw+=dt*b.yawRate
      b.pitch+=dt*b.pitchRate
      const effort=min(1.35,speed/max(.16,b.length*(b.resident?.78:1.85))+.21*abs(b.yawRate))
      const blend=dt===this.dt?this.bendBlend:1-Math.exp(-5*dt)
      b.roll+=(.55*bank*turn-.108*b.yawRate-b.roll)*blend
      // Lose forward speed in a tight turn instead of sliding the centre
      // sideways while the nose is still facing the old direction.
      const forward=intended.dot(b.axis)
      const lateral=dir.copy(intended).addScaledVector(b.axis,-forward)
      const slip=.055+.15*b.length+(.35-.075*min(1,abs(b.yawRate)))*max(0,forward)+.69*give
      if(lateral.lengthSq()>slip*slip)lateral.setLength(slip)
      p.copy(b.position).addScaledVector(b.axis,max(0,forward)*dt).addScaledVector(lateral,dt)
      // Look ahead along the current track before reaching the hard reef
      // envelope. Anticipate the slope even while the nose is turning.
      if(b.started&&b.clearance<.5){
        const look=.19
        const x=p.x+look*b.travel.x,z=p.z+look*b.travel.z
        let rise=0
        for(const a of b.balls){
          const h=this.terrain.at(x+a.offset.x,z+a.offset.z)+.21+1.48*a.r
          rise=max(rise,h-p.y-a.offset.y)
        }
        if(rise>0)p.y+=min(.92,rise/look)*dt
      }
      // Phase is integrated, so faster strokes never skip a tail beat.
      b.stroke.y+=((.13+.44*smooth(.006,.29,effort)+.48*effort)-b.stroke.y)*blend
      // Reef residents use an absolute tail phase. Their slower
      // cadence cannot use the negative offset of a fast schooling fish.
      if(b.resident)b.stroke.x+=dt*(.58+4.27*b.stroke.y)
      else b.stroke.x+=dt*(b.stroke.y-1)*(b.reef?5:6)
      b.stroke.z+=(-(b.resident?.51:.135)*b.yawRate-b.stroke.z)*blend
    }
    o.rotation.set(b.roll,b.yaw,b.pitch,'YZX')
    b.axis.set(1,0,0).applyQuaternion(o.quaternion)
  }
  // An incoming school member can be placed before an existing swimmer.
  // Leave the latter its next step using the previous frame's grid. Fish
  // already placed this frame are handled by the normal contact pass.
  // While paused the timestamps coincide, so keep all prior poses.
  joinSchool(b,p){
    const dt=min(.08,this.dt),gap=.032
    const reach=b.reach+this.reach+gap+maxBurst*dt
    const x1=cellX(p.x+reach),y1=cellY(p.y+reach),z1=cellZ(p.z+reach)
    const x0=cellX(p.x-reach),z0=cellZ(p.z-reach)
    for(let y=cellY(p.y-reach);y<=y1;y++)for(let z=z0;z<=z1;z++){
      const base=y*row+z*grid
      for(let i=base+x0;i<=base+x1;i++)for(let a=this.traffic[i];a;a=a.next){
        if(!a.free||a===b||dt>0&&a.time===this.time)continue
        const offset=this.step.subVectors(p,a.position).addScaledVector(a.travel,-dt)
        if(offset.lengthSq()>=(a.reach+b.reach+gap)**2)continue
        for(const u of b.balls)for(const v of a.balls){
          const shift=this.goal.copy(offset).add(u.offset).sub(v.offset)
          const limit=u.r+v.r+gap,d2=shift.lengthSq()
          if(d2>=limit*limit)continue
          if(d2<1e-10)shift.set(0,limit,0)
          else shift.multiplyScalar(limit/sqrt(d2)-1)
          offset.add(shift)
          p.add(shift)
        }
      }
    }
  }
  // The tallest obstacle may reach a flipper or a long snout well before
  // the centre. Follow the route velocity so individual fin beats don't
  // make the body bounce. Leave the hard envelope in bounds() intact.
  followReef(b,p,dt){
    const look=.18,x=p.x+look*b.cruise.x,z=p.z+look*b.cruise.z
    let next=b.position.y-b.clearance
    for(const a of b.balls){
      const h=this.terrain.at(x+a.offset.x,z+a.offset.z)
      next=max(next,h+.21+1.48*a.r-a.offset.y)
    }
    const rise=(next+.115-b.position.y)*dt/look-(p.y-b.position.y)
    p.y+=max(0,min(2.4*dt,rise))
  }
  place(b,o,except=null,pursuit=false,bank){
    const p=o.position,dt=this.time-b.time
    this.home.copy(p)
    const continuous=dt>=0&&dt<.16
    const moving=continuous&&dt>0
    const steer=!pursuit&&!except&&b.length<4.6
    const free=steer&&b.kind==='fish'
    if(!free||!continuous||!b.free)b.axis.set(1,0,0).applyQuaternion(o.quaternion)
    if(!continuous){
      b.partner=null;b.cruise.set(0,0,0);b.velocity.set(0,0,0);b.bend.set(0,0,0)
      b.avoid.set(0,0,0);b.target.set(0,0,0);b.planAt=this.time+b.phase*.07
    }else if(moving){
      const delta=this.step.subVectors(p,b.position).add(b.shift).multiplyScalar(1/dt)
      b.cruise.lerp(delta,dt===this.dt?this.cruiseBlend:1-Math.exp(-dt*12))
      if(steer&&this.time>=b.planAt){
        this.plan(b,p)
        b.target.copy(this.goal)
        b.planAt=this.time+.075
      }else if(!steer){
        b.target.set(0,0,0);b.partner=null
      }
      b.avoid.lerp(b.target,dt===this.dt?this.targetBlend:1-Math.exp(-dt*8))
      // Turn into the planned pass, then ease the nose back as the tail
      // clears. Apply the rotation before building collision volumes.
      if(steer&&!free&&(b.avoid.lengthSq()>1e-9||b.shift.lengthSq()>1e-9||b.drift.lengthSq()>1e-9)){
        delta.subVectors(b.avoid,b.shift).multiplyScalar(.51).addScaledVector(b.drift,.64)
        delta.addScaledVector(b.axis,-delta.dot(b.axis))
        delta.multiplyScalar(1/max(.42,b.cruise.length()))
        const limit=o.userData.course?.098:b.length<1?.52:.25
        if(delta.lengthSq()>limit*limit)delta.setLength(limit)
      }else delta.set(0,0,0)
      b.bend.lerp(delta,b.length<1?this.bendBlend:this.slowBlend)
    }
    if(b.bend.lengthSq()>1e-7){
      this.heading.copy(b.axis).add(b.bend).normalize()
      o.quaternion.premultiply(this.turn.setFromUnitVectors(b.axis,this.heading))
    }
    // Critically damp the offset, preserving lateral momentum through
    // contact. Smooth the prediction, never the already-safe final pose.
    if(continuous&&(b.partner||b.shift.lengthSq()>1e-12||b.drift.lengthSq()>1e-10)){
      const k=except?16:6,decay=!except&&this.dt===dt?this.decay:Math.exp(-dt*k)
      this.step.subVectors(b.shift,b.avoid).multiplyScalar((1+k*dt)*decay-1)
        .addScaledVector(b.drift,dt*decay)
      const limit=dt*(except?8:min(1.65,.7+b.length*1.04))
      if(this.step.lengthSq()>limit*limit)this.step.setLength(limit)
      p.add(b.shift).add(this.step)
    }
    if(free)this.swim(b,o,dt,continuous&&b.free,bank)
    b.free=free
    poseVolumes(b,o,this.time)
    if(free&&b.school&&!continuous&&this.reach>0)this.joinSchool(b,p)
    if(!free&&steer&&moving&&b.started&&b.clearance<.65&&(b.kind==='mola'||b.kind==='turtle'||b.kind==='marlin'))
      this.followReef(b,p,dt)
    this.start.copy(p)
    const margin=continuous&&dt>0&&!except?b.margin:0
    const blend=dt===this.dt?this.blend:margin?1-Math.exp(-110*dt*dt):0
    const depth=this.separate(b,p,except,margin,blend)
    if(depth>=.0001||moving&&!except&&p.distanceToSquared(this.start)>(.009+2.25*dt)**2)
      this.detour(b,p,except,depth)
    if(free&&moving&&b.started){
      // Carry momentum through a change of contact normal. Accept a
      // gentler step only if it too clears every neighbour and the reef.
      const coast=this.coast.copy(b.position).addScaledVector(b.travel,dt)
      const diff=p.distanceToSquared(coast),limit=dt*min(.34,.075+6*dt)
      if(diff>limit*limit){
        const bottom=this.bottom
        this.best.copy(p)
        p.lerp(coast,1-limit/sqrt(diff))
        if(this.separate(b,p,except)>=.0001||p.distanceToSquared(coast)>diff){
          p.copy(this.best);this.bottom=bottom
        }
      }
    }
    b.clearance=p.y-this.bottom
    b.time=this.time
    if(!continuous){
      b.drift.set(0,0,0);b.started=false
      if(b.travel){b.travel.set(0,0,0);b.wake.set(0,0,0)}
    }else if(dt>0){
      b.drift.subVectors(p,this.home).sub(b.shift).multiplyScalar(1/dt)
      if(b.drift.lengthSq()>4)b.drift.setLength(2)
      this.step.subVectors(p,b.position).multiplyScalar(1/dt)
      // Reappearing neighbours can force a one-frame correction larger
      // than a swimming stroke. Keep the safe position, but never coast
      // with the speed of that correction or pass it to the next fish.
      if(free&&this.step.lengthSq()>b.burst*b.burst)this.step.setLength(b.burst)
      b.velocity.lerp(this.step,!b.started?1:dt===this.dt?this.velocityBlend:1-Math.exp(-dt*9))
      if(b.travel)b.travel.copy(this.step)
      b.started=true
    }
    b.shift.subVectors(p,this.home)
    b.position.copy(p)
    this.active.push(b)
    this.reserve(b,p)
  }
}
