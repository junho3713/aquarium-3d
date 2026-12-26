import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {penguinWake} from '../src/penguin-wake.js'
import {diveAt,divePeriod,level,splashAt} from '../src/penguin-path.js'

const material=(body,move,opts,uniforms)=>new T.ShaderMaterial({...opts,uniforms})
const k=kit({mesh:(g,m)=>new T.Mesh(g,m),material},null,3691)
const update=penguinWake(k,material)
const [o]=k.objects
const {position,packet,tint,uv}=o.geometry.attributes
const vec=(attr,i)=>new T.Vector3().fromBufferAttribute(attr,i)

// Each bead has four corners, the curling sheets have independent crests.
const beads=[]
for(let i=0;i<position.count;i++){
 if(uv.getX(i)===4||packet.getX(i)!==-1||packet.getY(i)!==-1)continue
 beads.push({kind:uv.getX(i),r:uv.getY(i),start:packet.getZ(i),life:packet.getW(i),
  origin:vec(position,i),velocity:vec(tint,i)})
}

test('pool effects have a single transparent draw and replay without accumulating state',()=>{
 assert.equal(k.objects.length,1)
 assert.ok(o.material.transparent&&!o.material.depthWrite&&o.material.forceSinglePass)
 assert.equal(o.renderOrder,3)
 assert.ok(o.geometry.index.count<3000*3)
 for(const a of Object.values(o.geometry.attributes))assert.ok(a.array.every(Number.isFinite))
 for(const t of [0,4.4,6.75,13.4,2,12.47,15,7.21]){
  for(const cycle of [0,7,-2]){
   update(t+cycle*divePeriod)
   assert.ok(Math.abs(o.material.uniforms.wakeTime.value-t)<1e-10)
   assert.equal(o.visible,t>=splashAt&&t<14)
  }
 }
})

test('the trail is shed from the moving back and fades before breaking through the surface',()=>{
 const trail=beads.filter(d=>d.kind===1)
 for(let t=5.1;t<12.4;t+=.1){
  const live=trail.filter(d=>d.start<t&&t<d.start+d.life)
  assert.ok(live.length>1&&live.length<60)
 }
 for(const {start,life,origin,velocity,r} of trail){
  const {x,y,z,yaw,tilt}=diveAt(start)
  const q=new T.Quaternion().setFromEuler(new T.Euler(0,yaw,tilt,'YZX'))
  const local=origin.clone().sub(new T.Vector3(x,y,z)).applyQuaternion(q.invert()).divideScalar(.851)
  assert.ok(local.x<-.1&&local.x>-.21&&local.y<0&&local.y>-.32)
  assert.ok(Math.abs(local.z)<.16&&r<.009)
  assert.ok(velocity.y>0&&origin.y+velocity.y*life<level+.00001)
 }
})

test('both breast crossings anchor a short spray and a slower rising cloud of air',()=>{
 for(const time of [splashAt,12.485]){
  const bird=diveAt(time)
  assert.ok(Math.abs(bird.y-level)<.01)
  const burst=beads.filter(d=>d.kind!==1&&Math.abs(d.start-time)<.33)
  for(const kind of [2,3])assert.ok(burst.filter(d=>d.kind===kind).length>30)
  for(const {kind,start,life,origin,velocity} of burst){
   assert.ok(Math.hypot(origin.x-bird.x,origin.z-bird.z)<.18)
   update(start+life*.99)
   assert.ok(o.visible)
   if(kind===3){
    // Relative to the chord joining the waves at launch and landing.
    assert.ok(Math.abs(velocity.y*life-4.905*life*life)<1e-6)
    assert.ok(velocity.y**2/19.62<.5)
   }else{
    assert.ok(origin.y<level&&origin.y-velocity.y*life*.25>.8)
   }
  }
 }
})
