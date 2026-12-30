import test from 'node:test'
import assert from 'node:assert/strict'
import {Overlook} from '../src/overlook.js'
import {SchoolFocus} from '../src/school-overlook.js'
import {Group,Vector3} from 'three'
import {advancePilot} from '../src/reef-behavior.js'
import {schoolOrbit,schoolIds,stockReefWindows,stockShelves,stockSardines,stockTrenchShoals,selectSchool} from '../src/tunnel-schools.js'
import {R} from '../src/course.js'
function schools(seed){
 const groups=[]
 function gather(n,s0,x0,y0,speed,size,span,depth,height){
  const g={s0,x0,y0,speed,span,depth,height,phase:seed*.4,members:[]}
  for(let j=0;j<n;j++){
   const u=(j+.5)*2/n-1,angle=j*2.4+seed,r=Math.sqrt(1-u*u)
   g.members.push({u:u*span,x:r*Math.cos(angle)*depth,y:r*Math.sin(angle)*height,
    len:size,angle,phase:angle*.7,beat:7,radius:.81+.33*Math.sin(angle*.43)})
  }
  groups.push(g)
  return g
 }
 for(const [id,n] of [['anthias',24],['damsel',26],['mackerel',43]])selectSchool(gather(n,0,0,0,0,.322,2.18,1.15,1.02),id,n,true,seed)
 for(const stock of [stockReefWindows,stockShelves,stockSardines,stockTrenchShoals])stock(gather,seed)
 return groups.filter(g=>g.showcase)
}

function rig(g,single){
 const subject={model:g.kind,length:g.members[0].len}
 const follow=new SchoolFocus(g,subject,single,(group,t)=>group.pilot?t:t*.91)
 const lens=new Overlook()
 lens.select([{room:1,key:'ring',group:new Group(),top:8.84,width:38,depth:35,follow}])
 return {lens,follow}
}

test('all school windows keep their live subjects in a steady, legible frame',()=>{
 const groups=schools(7)
 assert.deepEqual(new Set(groups.map(g=>g.kind)),new Set(schoolIds))
 const p=new Vector3(),screen=new Vector3()
 for(const g of groups){
  const wide=rig(g,false),close=rig(g,true)
  const initial=wide.follow.bearing
  assert(Math.sin(initial+g.s0/R)*g.x0<0)
  for(let i=0;i<211;i++){
   const t=i*.156,clock=g.pilot?t:t*.91
   if(g.pilot)advancePilot(g.pilot,t)
   for(const {lens,follow} of [wide,close]){
    follow.sample(t)
    const first=schoolOrbit(g,g.members[0],clock,p)
    if(follow.single)assert(follow.center.distanceTo(first)<1e-9)
    const tilt=[null,10,30,60,90][i%5],aspect=i%2?390/844:16/9
    lens.tilt=tilt
    lens.swivel(tilt===null?0:[-22,0,22][i%3])
    lens.advance(1,true)
    const camera=lens.frame(aspect)
    assert.equal(follow.bearing,initial)
    const halfY=(camera.top-camera.bottom)/2,halfX=camera.right
    for(const f of g.members){
     schoolOrbit(g,f,clock,p)
     screen.copy(p).project(camera)
     const x=Math.abs(screen.x)+.54*f.len/halfX,y=Math.abs(screen.y)+.54*f.len/halfY
     if(Math.max(x,y,Math.abs(screen.z))>=1)assert.fail(g.kind+' at '+t+'s '+[x,y,screen.z])
     if(follow.single){
      const fill=f.len/(2*Math.min(halfX,halfY))
      assert(fill>.2&&fill<.4)
      break
     }
    }
   }
  }
 }
})

test('resolved poses correct the view without rescaling, changing members or accumulating drift',()=>{
 const g=schools(4).find(group=>group.kind==='foxface')
 for(const single of [false,true]){
  const {follow,lens}=rig(g,single)
  follow.sample(0)
  assert.equal(follow.refine(),false)
  const zoom=lens.frame(16/9).right
  const a=follow.center.clone().add(new Vector3(.3,.12,0))
  const b=follow.center.clone().add(new Vector3(-.1,0,.1))
  follow.resolve(a)
  follow.resolve(b)
  assert(follow.refine())
  const expected=single?a:a.clone().lerp(b,.5)
  assert(follow.center.distanceTo(expected)<1e-10)
  assert.equal(lens.frame(16/9).right,zoom)
  assert(follow.refine())
  assert(follow.center.distanceTo(expected)<1e-10)
  follow.sample(.1)
  assert.equal(follow.refine(),false)
  follow.resolve(b)
  assert(follow.refine())
  assert(follow.center.equals(b))
 }
})
