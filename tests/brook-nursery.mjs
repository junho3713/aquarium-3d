import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {andrias} from '../src/andrias.js'
import {streamBed,basking} from '../src/stream-bed.js'
import {nursery,nurserySwim} from '../src/brook-nursery.js'
import {brookClimate} from '../src/brook-climate.js'

const grid=(n,m,point)=>{
 const g=new T.PlaneGeometry(1,1,n,m)
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++)g.attributes.position.setXYZ(j*(n+1)+i,...point(i/n,j/m))
 g.computeVertexNormals()
 return g
}
const material=(fragmentShader,vertexShader,opts,uniforms)=>new T.ShaderMaterial({fragmentShader,vertexShader,uniforms})
const group=new T.Group()
const k=kit({grid,material,mesh:(g,m)=>{const o=new T.Mesh(g,m);group.add(o);return o}},null,14)
const context={k,group,motion:[],residents:[],material,climate:brookClimate()}
const targets=new Map()
nursery(context,targets,21)

test('both nursery pockets clear the bed, salamanders, glass and other swimmers',()=>{
 const bed=streamBed(context).geometry,giant=andrias(context).geometry
 giant.computeBoundingBox()
 const tri=new T.Triangle()
 for(const diver of [true,false]){
  const model=diver?'diving-beetle':'tadpole'
  const sizes=context.residents.filter(r=>r.model===model).map(r=>r.length)
  const bank=diver?-2.41:2.29
  const scale=basking[diver?0:1][3]
  // Include head lift above the back and the tallest triangle in
  // the entire pocket, even if the animal is at the opposite end.
  let floor=.41+scale*(giant.boundingBox.max.y+.02)
  for(let j=0;j<bed.index.count;j+=3){
   tri.setFromAttributeAndIndices(bed.attributes.position,bed.index.getX(j),bed.index.getX(j+1),bed.index.getX(j+2))
   const {a,b,c}=tri
   if(Math.min(a.x,b.x,c.x)>bank+1.13||Math.max(a.x,b.x,c.x)<bank-1.13||Math.max(a.z,b.z,c.z)<-.5)continue
   floor=Math.max(floor,a.y,b.y,c.y)
  }
  for(const fps of [12,30,90])for(const seed of [21,9121]){
   const swim=nurserySwim(diver,seed),start=swim(0,0,0)
   const last=start.map(({p})=>p.clone()),yaw=start.map(a=>a.yaw),pitch=start.map(a=>a.pitch)
   let passes=0
   for(let n=0;n<=fps*100;n++){
    const t=n/fps,poses=swim(t,t>33&&t<78?1:0,t>85?1:0)
    for(let i=0;i<poses.length;i++){
     const a=poses[i],p=a.p,radius=(diver?.76:.66)*sizes[i]
     assert.ok(p.z+radius<0&&p.z-radius>-.5&&p.y-radius>floor&&Math.abs(p.x-bank)+radius<1.13)
     assert.ok(p.distanceTo(last[i])<(diver?.48:.18)/fps)
     assert.ok(Math.abs(a.pitch-pitch[i])<2/fps&&Math.abs(a.yaw-yaw[i])<2.25/fps)
     assert.ok(Math.abs(a.yaw-yaw[i])*.061<Math.hypot(p.x-last[i].x,p.z-last[i].z)+1e-8)
     for(let j=i+1;j<poses.length;j++){
      const q=poses[j].p,span=radius+(diver?.76:.66)*sizes[j]
      assert.ok(p.distanceToSquared(q)>span*span)
      if(!i)assert.ok((p.x-q.x)**2+(p.y-q.y)**2>span*span)
      if((p.x-q.x)*(last[i].x-last[j].x)<0)passes++
     }
     last[i].copy(p);yaw[i]=a.yaw;pitch[i]=a.pitch
    }
    if(n%47===0){
     const frozen=swim(t,1,0)
     for(let i=0;i<frozen.length;i++)assert.ok(frozen[i].p.equals(last[i]))
    }
   }
   if(!diver)assert.ok(passes>0,'tadpoles should still pass each other')
  }
 }
})

test('calling the featured beetle to breathe preserves its pose and surface contact',()=>{
 const target=targets.get('diving-beetle'),lead=target.info.o
 const move=t=>{for(const step of context.motion)step(t)}
 const prev=lead.position.clone()
 target.breathe()
 move(0)
 assert.ok(prev.equals(lead.position))
 let air=false,returned=false
 for(let j=1;j<30*14;j++){
  move(j/30)
  assert.ok(lead.position.distanceTo(prev)<.48/30)
  prev.copy(lead.position)
  if(context.beetleTips[0].w>.9)air=true
  if(air&&lead.position.y<1.15)returned=true
 }
 assert.ok(air&&returned)
})
