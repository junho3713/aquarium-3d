import {Object3D,Vector4} from 'three'
import {ease,pulse} from './brook-kit.js'

// The third juvenile crosses the sand at the first shell's resting
// place here. The shortcut seeks the gallery clock, not a second animation.
export const shelterPass=145.77
const {abs,cos,sin,max,floor}=Math
const pitchX=.119,pitchZ=-.054

export function pupShadow(out,fish,size){
 const {x,y,z}=fish.position,angle=fish.rotation.y
 const height=y-.26
 return out.set(x+height*pitchX,z+height*pitchZ,cos(angle)/size,sin(angle)/size)
}

// Local axes already include inverse length. Keep the floor silhouette
// and the falloff across the occupied shells aligned during a turn.
export const passingShade=`
 for(int k=0;k<3;k++){
  vec4 path=pupShadows[k];
  vec2 q=L.xz-path.xy;
  if(dot(q,q)<.81){
   q=mat2(path.z,path.w,-path.w,path.z)*q;
   float y=abs(q.y);
   float trunk=1.-smoothstep(.018,.302,length(vec2(.48*(q.x-.066),q.y)));
   float wings=1.-smoothstep(.016,.184,abs(q.x-.11+.59*y)+max(0.,y-.207));
   float tail=1.-smoothstep(.009,.107,y+.45*abs(q.x+.396));
   col*=1.-vec3(.405,.336,.281)*max(trunk,max(.69*wings,.51*tail));
  }
 }
`

export function tuck(out,age){
 // A quick check with the feelers, a folded walking fan, then the
 // claws at the rim. Emerge in stages with a short pause to feel ahead.
 const scout=pulse(.84,1.46,1.63,2.07,age)
 const body=pulse(-.56,-.22,1.39,3.18,age)-.096*scout
 const legs=pulse(-.68,-.29,1.93,3.56,age)
 const feelers=pulse(-.79,-.56,.89,2.41,age)-.236*scout
 const guard=pulse(-.57,-.16,1.11,2.79,age)-.137*scout
 return out.set(body,legs,feelers,guard)
}

// Check the tracks on a half-second lattice. A tiny ring buffer retains
// the previous few seconds, so pausing, visiting another case, or opening
// a saved picture produces exactly the same tucked or extended pose.
export function hermitShelter(swim,sizes,pups){
 const pose=sizes.map(()=>new Vector4()),shade=new Float32Array(sizes.length)
 const shadows=pups.map(()=>new Vector4()),probe=pups.map(()=>new Vector4())
 const sample=new Object3D(),step=.5
 const history=Array.from({length:13},()=>({index:NaN,pass:new Float64Array(sizes.length)}))
 function scan(index){
  const slot=history[(index%history.length+history.length)%history.length]
  if(index===slot.index)return slot.pass
  slot.index=index
  slot.pass.fill(-Infinity)
  const t=index*step
  for(let i=0;i<pups.length;i++){
   swim('reef-pup',t,sample,i)
   pupShadow(probe[i],sample,pups[i])
  }
  for(let j=0;j<sizes.length;j++){
   swim('hermit',t,sample,j)
   if(sample.userData.drive>.02)continue
   const {x,z}=sample.position
   for(const path of probe){
    const dx=x-path.x,dz=z-path.y
    if(dx*dx+dz*dz>.14)continue
    const along=dx*path.z-dz*path.w,across=dx*path.w+dz*path.z
    if(abs(across)>.154||abs(along)>.24)continue
    // Only tuck during a long natural stop. Never slide a closed shell
    // along the sand or interrupt a walk when another shark goes by.
    swim('hermit',t-1.15,sample,j)
    if(sample.userData.drive>.02)continue
    swim('hermit',t+3.96,sample,j)
    if(sample.userData.drive>.02)continue
    slot.pass[j]=t
    break
   }
  }
  return slot.pass
 }
 const candidate=new Vector4()
 let last
 function update(t){
  if(t===last)return
  last=t
  for(const v of pose)v.set(0,0,0,0)
  const key=floor(t/step)
  for(let i=key-8;i<=key+2;i++){
   const passes=scan(i)
   for(let j=0;j<sizes.length;j++){
    const age=t-passes[j]
    if(age<-.79||age>3.56)continue
    // Adjacent shadow samples form one hold with no second snap.
    const v=pose[j]
    tuck(candidate,age)
    v.max(candidate)
   }
  }
 }
 function light(residents){
  for(let i=0;i<residents.length;i++){
   const {x,z}=residents[i].o.position
   let dark=0
   for(const path of shadows){
    const dx=x-path.x,dz=z-path.y
    if(dx*dx+dz*dz>.81)continue
    const a=dx*path.z-dz*path.w,b=dx*path.w+dz*path.z
    dark=max(dark,1-ease(.018,.302,Math.hypot(.48*(a-.066),b)))
   }
   shade[i]=dark
  }
 }
 return {pose,shade,shadows,update,light}
}

export function addShelterView({residents,motion,shelter},targets,clock){
 const family=residents.filter(f=>f.model==='hermit')
 motion.push(()=>shelter.light(family))
 const base=targets.get('hermit'),tracking=[2.21,.216,.323]
 targets.set('hermit-hide',{...base,tracking,glide:true,
  replay:{start:shelterPass-3.85,peak:shelterPass+.72},
  aim(t,out,fixed){
   if(fixed)return base.aim(t,out,true)
   const age=t+clock.offset-shelterPass
   const close=pulse(-3.19,-.76,2.57,5.72,age)
   tracking[1]=.224-.058*close
   tracking[2]=.311-.072*close
   base.aim(t,out,false)
   out.y+=.004*close
   return out
  }
 })
}
