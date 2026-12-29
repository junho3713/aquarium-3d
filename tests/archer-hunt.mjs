import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,Vector3,PlaneGeometry,ShaderMaterial,Group,Mesh} from 'three'
import {eastPose,tide,lengths,eastTank} from '../src/east-tank.js'
import {east} from '../src/east-route.js'
import {kit} from '../src/landscapes.js'
import {ArcherHunt,archerCamera,archerLip,launch,cutoff,flight,arc,release,capture} from '../src/archer-hunt.js'

function frame(){
 const hunt=new ArcherHunt(),fish=new Object3D()
 return t=>{
  eastPose('archer',t,fish)
  hunt.sample(t,fish)
  return {fish,hunt}
 }
}

test('the coherent part of the jet leaves the live lip at the surface and reaches the twig',()=>{
 const seek=frame(),lip=new Vector3(),direction=new Vector3(),path=new Vector3()
 for(let cycle=-4;cycle<8;cycle++){
  const start=cycle*16
  for(let i=0;i<=18;i++){
   const t=start+launch+(cutoff-launch)*i/18
   const {fish,hunt}=seek(t)
   lip.set(.49,.042,0).multiplyScalar(lengths.archer[0]).applyQuaternion(fish.quaternion).add(fish.position)
   assert.ok(lip.distanceTo(hunt.origin)<1e-8)
   assert.ok(Math.abs(lip.y-tide(t))<1e-8)
   assert.ok(hunt.spit>.999)
   direction.set(1,0,0).applyQuaternion(fish.quaternion)
   path.subVectors(hunt.branch,lip)
   path.y+=arc
   assert.ok(direction.angleTo(path)<.002)
  }
  const end=seek(start+cutoff).hunt.origin.clone()
  const hit=seek(start+launch+flight).hunt
  assert.ok(launch+flight<release)
  assert.ok(hit.origin.distanceTo(end)<1e-8)
  assert.ok(hit.prey.equals(hit.branch))
  assert.equal(hit.mass,1)
 }
})

test('the insect falls under gravity and starts a ring at the actual crossing of the tide',()=>{
 const seek=frame(),landings=new Set()
 for(let start=0;start<64;start+=16){
  const {hunt}=seek(start+release)
  const at=hunt.landing
  landings.add(at)
  assert.ok(at>4.45&&at<4.56)
  for(let t=release;t<at;t+=1/60){
   seek(start+t)
   assert.ok(Math.abs(hunt.branch.y-hunt.prey.y-4.905*(t-release)**2)<1e-8)
   assert.ok(hunt.prey.y>tide(start+t))
   assert.equal(hunt.ring.w,0)
  }
  seek(start+at)
  assert.ok(Math.abs(hunt.prey.y-tide(start+at))<1e-6)
  assert.ok(Math.hypot(hunt.ring.x-hunt.prey.x,hunt.ring.y-hunt.prey.z)<1e-8)
  seek(start+at+.1)
  assert.ok(hunt.ring.w>.99&&hunt.ring.z>.04)
 }
 assert.equal(landings.size,4)
})

test('the archer closes the gap and swallows its prey while the two ripples overlap',()=>{
 const seek=frame(),lip=new Vector3()
 for(let start=-64;start<64;start+=16){
  const {hunt,fish}=seek(start+4.6)
  let distance=Infinity
  for(let i=0;i<=30;i++){
   seek(start+capture-(30-i)/60)
   const gap=archerLip(lip,fish).distanceTo(hunt.prey)
   if(!i)assert.ok(gap>.33)
   assert.ok(gap<distance)
   distance=gap
  }
  assert.ok(distance<1e-8)
  assert.equal(hunt.mass,1)
  assert.equal(hunt.bite,1)
  seek(start+capture+.091)
  assert.ok(hunt.wake.w>.88&&hunt.ring.w>.34)
  assert.ok(hunt.mass>0&&hunt.mass<1)
  const inside=archerLip(lip,fish).distanceTo(hunt.prey)
  assert.ok(inside>.02&&inside<.04)
  seek(start+capture+.17)
  assert.equal(hunt.mass,0)
  seek(start+7)
  assert.equal(hunt.bite+hunt.wake.w+hunt.ring.w,0)
 }
})

test('negative seeks, wraps and the end of the lunge preserve the route without visible jumps',()=>{
 const seek=frame(),last=new Object3D(),food=new Vector3(),lip=new Vector3()
 let visible=false
 for(let i=-64*60;i<=64*60;i++){
  const t=i/60,{fish,hunt}=seek(t)
  assert.ok(archerLip(lip,fish).y<tide(t)+1e-7)
  if(i>-64*60){
   assert.ok(last.position.distanceTo(fish.position)<1.05/60)
   assert.ok(last.quaternion.angleTo(fish.quaternion)<.024)
   if(visible&&hunt.mass>.001)assert.ok(food.distanceTo(hunt.prey)<5.5/60)
  }
  last.position.copy(fish.position)
  last.quaternion.copy(fish.quaternion)
  food.copy(hunt.prey)
  visible=hunt.mass>.001
 }
})

test('an album seek reproduces the same launch, landing and bite without simulating previous frames',()=>{
 const live=frame(),photo=frame()
 for(const t of [3.728,4.13,4.56,5.12,5.198,18,20.49,-12.12,-10.76,63.99,64.026]){
  live(t-1/60)
  photo(t+37.7)
  const a=live(t),b=photo(t)
  assert.ok(a.fish.position.equals(b.fish.position))
  for(const key of ['origin','prey','ring','wake'])assert.ok(a.hunt[key].equals(b.hunt[key]))
  for(const key of ['landing','mass','spit','bite','pitch','yaw','roll'])assert.equal(a.hunt[key],b.hunt[key])
 }
})

test('the camera holds the prey and tail above the controls through high and low tide',()=>{
 const seek=frame(),p=new Vector3(),tip=new Vector3(),lens=[0,0,0]
 const d=3.379,eye=1.358
 for(let cycle=0;cycle<4;cycle++){
  for(let i=0;i<=160;i++){
   const t=cycle*16+3.5+.01*i
   const {hunt,fish}=seek(t)
   archerCamera(t,fish,p,lens)
   tip.set(-.493,.113,0).multiplyScalar(lengths.archer[0]).applyQuaternion(fish.quaternion).add(fish.position)
   const a=Math.atan2(p.y-eye,d),dist=Math.hypot(p.y-eye,d)
   for(const aspect of [.5625,1.78]){
    const height=Math.max(lens[1],lens[2]/aspect)
    for(const point of [tip,hunt.prey]){
     const dz=d+hunt.branch.z-point.z
     const depth=(point.y-eye)*Math.sin(a)+dz*Math.cos(a)
     const y=.5-((point.y-eye)*Math.cos(a)-dz*Math.sin(a))*dist/depth/height
     const x=.5+(point.x-p.x)*dist/depth/(height*aspect)
     assert.ok(y>.036&&y<.904,'height '+y+' at '+t)
     assert.ok(x>.052&&x<.948,'width '+x+' at '+t)
    }
   }
  }
 }
})

test('the tank feeds the same offset clock to the actual fish, spray, insect and water',()=>{
 const group=new Group(),motion=[],targets=new Map()
 const material=(_body,_deform,opts,uniforms={})=>new ShaderMaterial({...opts,uniforms})
 const grid=(n,m,fn)=>{
  const g=new PlaneGeometry(1,1,n,m),p=g.attributes.position
  for(let i=0;i<p.count;i++)p.setXYZ(i,...fn(i%(n+1)/n,Math.floor(i/(n+1))/m))
  return g
 }
 const k=kit({grid,material,mesh(g,m){const o=new Mesh(g,m);group.add(o);return o}},null,6001)
 eastTank(east[0],targets,{})({k,group,motion,material,residents:[]})
 const find=key=>group.children.find(o=>o.material?.uniforms[key])
 const {info:{o:fish},leap}=targets.get('archer')
 const prey=find('stroke'),jet=find('mouth'),water=find('archerWake').material.uniforms
 const lip=new Vector3(),face=fish.material.uniforms
 const sample=t=>{
  leap.offset=t-74
  for(const update of motion)update(74)
  archerLip(lip,fish)
 }
 assert.equal(leap.period,16)
 sample(3.659)
 assert.ok(lip.distanceTo(jet.material.uniforms.mouth.value)<1e-8)
 assert.equal(face.archerSpit.value,1)
 assert.ok(prey.position.equals(jet.material.uniforms.target.value))
 jet.onAfterRender()
 sample(capture+16)
 assert.ok(prey.visible&&!jet.visible)
 assert.ok(lip.distanceTo(prey.position)<1e-8)
 assert.equal(face.archerBite.value,1)
 assert.equal(face.archerSpit.value,0)
 sample(capture+16.09)
 assert.ok(water.archerWake.value.w>0&&water.ring.value.w>0)
 sample(7)
 assert.ok(!prey.visible&&!jet.visible)
})
