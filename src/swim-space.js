import {Vector3} from 'three'

const {floor,min,max,sqrt,abs,sin,cos}=Math
function smooth(lo,hi,x){
  const u=min(1,max(0,(x-lo)/(hi-lo)))
  return u*u*(3-2*u)
}

// Rasterize the actual transformed triangles once. Each cell contains an
// upper bound, including thin branches, rock overhangs and the ruin steps.
const resolution=4, width=512, origin=width/2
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
    this.columns.push({x,z,y:lo,hi,r,owner:this})
  }
  add(mesh,count=mesh.geometry.index?.count??mesh.geometry.attributes.position.count){
    mesh.updateMatrix()
    const a=mesh.geometry.attributes.position.array,m=mesh.matrix.elements
    const h=this.heights,index=mesh.geometry.index?.array
    // Reef patches share vertices. The forum is a triangle list.
    for(let i=0;i<count;i+=3){
      const top=index?max(a[3*index[i]+1],a[3*index[i+1]+1],a[3*index[i+2]+1]):max(a[3*i+1],a[3*i+4],a[3*i+7])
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
  const p=geometry.attributes.position.array,b=geometry.boundingBox
  const turtle=kind==='turtle'?geometry.attributes.tint.array:null
  const length=b.max.x-b.min.x
  const cell=length/(kind==='ribbon'?20:kind==='ray'||kind==='marlin'?15:kind==='mola'?6:11)
  const bins=new Map()
  for(let i=0;i<p.length;i+=3){
    const x=p[i],y=p[i+1],z=p[i+2]
    const blade=turtle&&turtle[i]===3
    const id=Math.round(x/cell)+64*Math.round(y/cell)+4096*Math.round(z/cell)+(blade?1e6:0)
    let box=bins.get(id)
    if(!box){box={x,y,z,u:x,v:y,w:z,q:0,n:0};bins.set(id,box)}
    if(blade){box.q+=turtle[i+2];box.n++}
    box.x=min(box.x,x);box.y=min(box.y,y);box.z=min(box.z,z)
    box.u=max(box.u,x);box.v=max(box.v,y);box.w=max(box.w,z)
  }
  const spheres=[]
  for(const {x,y,z,u,v,w,q,n} of bins.values()){
    const r=.5*Math.hypot(u-x,v-y,w-z)+length*.012
    spheres.push({x:(x+u)/2,y:(y+v)/2,z:(z+w)/2,r,flipper:n?q/n:null})
  }
  shapes.set(geometry,spheres)
  return spheres
}

export function bodyFor(info,kind){
  const {o}=info
  const balls=volumes(o.geometry,kind).map(part=>ball(part,part.r*o.scale.x+.05))
  return body(kind,balls)
}
function ball(local,r){
  return {local,r,offset:new Vector3(),x:0,y:0,z:0,hi:0,owner:null}
}
function body(kind,balls){
  const radius=balls.reduce((r,p)=>max(r,p.r),0)
  const b={kind,balls,shift:new Vector3(),drift:new Vector3(),time:-1,
    margin:min(.24,.023+radius*.6)}
  for(const p of balls)p.owner=b
  return b
}
export function smallBody(length,girth=.235){
  return body('fish',[-.38,-.035,.31].map((x,i)=>ball({x:x*length,y:0,z:0},length*(i===1?girth:max(.219,girth*.9))+.024)))
}

// The front flippers sweep far above and below the shell. Use the same
// four hinge positions and stroke phase as the turtle's vertex shader.
function flap(p,q,scale,time){
  const seed=scale*21,cycle=time*(1.86+.093*cos(seed))+seed
  const side=Math.sign(p.z),phase=cycle+.106*side+.18*sin(cycle*.51)
  const effort=.08+.92*smooth(-.79,.33,sin(cycle*.296+.8))
  const w=smooth(.08,.52,q),a=phase-.76*q*q
  const twist=(-.10+.64*effort*cos(a-.42))*w,mid=.2+.06*sin(q*3)-.155*q*q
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
  const sweep=side*w*(.12+.24*effort*cos(a-.3)),dx=p.x-.194,dz=p.z-.09*side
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
    return
  }
  // Time, amplitude and the turn of the spine are shared across a body.
  const stroke=o.geometry.userData.stroke,attack=o.userData.attack
  const whale=kind==='whale',blue=kind==='blue',orca=kind==='orca',mega=kind==='mega'
  const rolling=kind==='shark'||whale||blue||kind==='ribbon'
  let phase=0,strength=0
  if(stroke)phase=time*stroke[0]*(.98+.056*sin(scale*47))+scale*194+.34*sin(time*1.36+scale)
  else if(rolling){
    const rate=attack?2.42:whale?.89:blue?.66:2.74
    strength=attack?.104*(1+attack.y*.63):whale?.099:blue?.071:.086
    phase=time*rate*(.92+.12*sin(44*scale))+scale*188+.37*sin(.99*time+scale*22)
  }else if(mega||orca||kind==='liv'){
    phase=time*(orca?1.65:mega?1.17:.92)+.54*sin(.53*time)+(orca?1.3:mega?2.7:.7)
    strength=(mega?.082:orca?.102:.078)*(.74+.26*cos(.47*time))
  }
  for(const ball of b.balls){
    const {x,y,z}=ball.local,p=ball.offset.set(x,y,z)
    // Mirror the large excursions of the animated vertex shaders.
    if(stroke){
      const u=.5-x,q=max(0,u-stroke[2])
      p.z+=stroke[1]*(q*q+.009)*sin(phase-stroke[3]*u)
    }else if(kind==='turtle'&&ball.local.flipper!==null)flap(p,ball.local.flipper,scale,time)
    else if(kind==='ray'){
      const a=abs(z)/1.79,tail=max(0,-x)
      p.y+=.758*a*a*sin(time*1.19-2.7*a+x*.72+o.position.x*.11)+spine.z*tail*tail*.13
      p.z+=spine.w*tail*tail*.15+.24*smooth(.9,3.6,tail)*cos(time*1.2+x)
    }else if(rolling){
      const u=.5-x
      const wave=strength*(max(0,u-.125)**2+.035)*sin(phase-u*(kind==='ribbon'?11.2:5.5)+(attack?.z||0))
      if(attack){
        const cy=x>0?spine.x:spine.z,cz=x>0?spine.y:spine.w
        p.x-=2*x*(cy*y+cz*(z+wave))+4*x*x*x*(cy*cy+cz*cz)/6
        p.y+=x*x*cy
        p.z+=wave+x*x*cz
      }else if(kind==='ribbon')p.z+=wave+.028*sin(5*time-u*21)*u
      else p.y+=wave
    }else if(mega||orca||kind==='liv'){
      const u=.5-x
      const sway=strength*max(0,u-.22)**2*sin(phase-u*5.5+(attack?.z||0))
      if(mega)p.z+=sway*(1+.49*attack.y)
      else p.y+=sway
    }
    p.multiplyScalar(scale)
    p.applyQuaternion(o.quaternion)
  }
}

// One local grid shared by individual swimmers and every instanced shoal.
// Expand cells by the maximum small-fish radius so most probes use one bin.
const pad=.32,grid=72,row=grid*grid
const cellX=x=>floor((x-26)/2)+36,cellZ=z=>floor(z/2)+36,cellY=y=>floor(y/2)+3
export class SwimSpace {
  constructor(terrain,radius,base,wall,surface){
    this.terrain=terrain;this.radius=radius;this.base=base;this.wall=wall;this.surface=surface
    this.bins=new Array(row*10).fill(null);this.used=[]
    this.push=new Vector3();this.home=new Vector3()
    this.start=new Vector3();this.best=new Vector3()
    this.step=new Vector3()
  }
  begin(time){
    for(const list of this.used)list.length=0
    this.used.length=0
    const dt=max(0,time-(this.time??time))
    this.time=time
    this.dt=dt
    this.decay=Math.exp(-6*dt)
    this.blend=1-Math.exp(-14*dt)
    for(const pillar of this.terrain.columns)this.insert(pillar)
  }
  insert(a){
    const {x,y,z}=a,r=a.r+pad
    const x1=cellX(x+r),z1=cellZ(z+r),y1=cellY(a.hi+r)
    for(let j=cellY(y-r);j<=y1;j++)for(let k=cellZ(z-r);k<=z1;k++){
      const base=j*row+k*grid
      for(let i=cellX(x-r);i<=x1;i++){
        const bin=this.bins[base+i]??=[]
        if(!bin.length)this.used.push(bin)
        bin.push(a)
      }
    }
  }
  reserve(b,pos){
    for(const a of b.balls){
      a.x=pos.x+a.offset.x;a.hi=a.y=pos.y+a.offset.y;a.z=pos.z+a.offset.z
      this.insert(a)
    }
  }
  altitude(b,p){
    let bottom=-Infinity,top=Infinity
    for(const a of b.balls){
      const x=p.x+a.offset.x,z=p.z+a.offset.z,r=a.r
      const h=this.terrain.at(x,z)
      // Account for interpolation error and the sphere's reach on a slope.
      bottom=max(bottom,max(this.terrain.sand+r+.1,h+.21+1.48*r)-a.offset.y)
      top=min(top,this.surface-r-a.offset.y)
    }
    p.y=min(top,max(bottom,p.y))
    return top
  }
  bounds(b,p){
    const top=this.altitude(b,p)
    const startX=p.x,startZ=p.z
    // The glass is a half-torus above vertical stone walls.
    for(const a of b.balls){
      const x=p.x+a.offset.x-this.radius,z=p.z+a.offset.z
      const d=sqrt(x*x+z*z),side=d-this.radius,v=max(0,p.y+a.offset.y-this.base)
      const need=this.wall+a.r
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
    let depth=0
    for(const a of b.balls){
      const radius=a.r+margin
      const x=p.x+a.offset.x,y=p.y+a.offset.y,z=p.z+a.offset.z,r=max(0,radius-pad)
      const x1=cellX(x+r),z1=cellZ(z+r),y1=cellY(y+r)
      for(let j=cellY(y-r);j<=y1;j++)for(let k=cellZ(z-r);k<=z1;k++){
        const base=j*row+k*grid
        for(let i=cellX(x-r);i<=x1;i++){
          const bin=this.bins[base+i]
          if(!bin)continue
          for(let n=0;n<bin.length;n++){
            const other=bin[n]
            if(other.owner===except)continue
            const dx=x-other.x,dy=y-min(other.hi,max(other.y,y)),dz=z-other.z,limit=radius+other.r-depth
            const d2=dx*dx+dy*dy+dz*dz
            if(limit<=0||d2>=limit*limit)continue
            const d=sqrt(d2)
            depth=radius+other.r-d
            if(d<1e-7)this.push.set(0,1,0)
            else this.push.set(dx/d,dy/d,dz/d)
          }
        }
      }
    }
    return depth
  }
  separate(b,p,except,margin=0,blend=0){
    for(let n=0;n<14;n++){
      this.bounds(b,p)
      const depth=this.contact(b,p,except,margin)
      if(depth<.0001||n===13)return depth
      // Only the first probe includes a soft clearance. Push gently there,
      // then verify the actual volumes against the reef and neighbours.
      if(margin){
        p.addScaledVector(this.push,max(depth-margin+.001,min(depth,margin)*blend))
        margin=0
        continue
      }
      p.addScaledVector(this.push,depth+.006)
    }
  }
  // A fish can get pinned between two neighbours or against the glass.
  // Look for an exit near the last safe track instead of oscillating between them.
  detour(b,p,except,depth){
    this.best.copy(p)
    // A successful projection may eject a fish all the way through a
    // crowded pocket. Compare the nearby exits before committing to it.
    const step=max(.026,depth*.7,b.balls[0].r*.32)
    let distance=Infinity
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
        if(d2<distance){distance=d2;this.best.copy(p)}
        if(d2<step*step*1.2)break
      }else if(distance===Infinity&&d<depth){this.best.copy(p);depth=d}
    }
    p.copy(this.best)
  }
  place(b,o,except=null){
    const p=o.position,dt=this.time-b.time
    poseVolumes(b,o,this.time)
    this.home.copy(p)
    const continuous=dt>=0&&dt<.16
    // Critically damp the offset, preserving lateral momentum through
    // contact. Smooth the prediction, never the already-safe final pose.
    if(continuous&&(b.shift.lengthSq()>1e-12||b.drift.lengthSq()>1e-10)){
      const k=except?16:6,decay=!except&&this.dt===dt?this.decay:Math.exp(-dt*k)
      this.step.copy(b.shift).multiplyScalar((1+k*dt)*decay-1)
        .addScaledVector(b.drift,dt*decay)
      const limit=dt*(except?8:1.75)
      if(this.step.lengthSq()>limit*limit)this.step.setLength(limit)
      p.add(b.shift).add(this.step)
    }
    this.start.copy(p)
    const margin=continuous&&dt>0&&!except?b.margin:0
    const blend=dt===this.dt?this.blend:margin?1-Math.exp(-dt*14):0
    const depth=this.separate(b,p,except,margin,blend)
    if(depth>=.0001)this.detour(b,p,except,depth)
    b.time=this.time
    if(!continuous)b.drift.set(0,0,0)
    else if(dt>0){
      b.drift.subVectors(p,this.home).sub(b.shift).multiplyScalar(1/dt)
      if(b.drift.lengthSq()>4)b.drift.setLength(2)
    }
    b.shift.subVectors(p,this.home)
    this.reserve(b,p)
  }
}
