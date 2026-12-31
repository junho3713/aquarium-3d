import test from 'node:test'
import assert from 'node:assert/strict'
import {Box3,Mesh,PlaneGeometry,Vector3} from 'three'
import {kit} from '../src/landscapes.js'
import {sculpt} from '../src/brook-kit.js'
import {crustacean} from '../src/east-benthos.js'

function grid(n,m,sample){
 const g=new PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...sample(i%(n+1)/n,Math.floor(i/(n+1))/m))
 return g
}

test('only the hermit uses its original member ID for defence and keeps its spiral and lip fixed',()=>{
 const motion=crustacean(false).motion
 assert.match(motion,/if\(part!=9\.&&part!=10\.\)\{\s*vec4 tuck=shelterPose\[int\(individual\)\]/)
 assert.doesNotMatch(crustacean(true).motion,/shelterPose/)
})

// Transform the actual palm and finger meshes into the fully guarded
// position. Work in the aperture frame, before rotating it into the shell.
function turn(p,a,b,x,y,angle){
 const u=p[a]-x,v=p[b]-y,c=Math.cos(angle),s=Math.sin(angle)
 p[a]=x+c*u-s*v
 p[b]=y+c*v+s*u
}
function guard(p,side){
 p.z*=side
 const pivot=new Vector3(.291,.089,.191)
 for(const q of [p,pivot])turn(q,'x','z',.092,.073,-.5)
 turn(p,'x','z',pivot.x,pivot.z,-.52)
 turn(p,'y','z',pivot.y,pivot.z,side>0?1.02:.32)
 p.z*=side
 p.x-=.301
 const f=Math.max(0,Math.min(1,-p.x*4))
 p.y=(p.y-.117)*(.928-.413*f)
 p.z*=.857-.458*f
 // The front of the claw rests at the rim. The wrist turns towards
 // the curved cavity behind it.
 const depth=Math.max(0,Math.min(1,-p.x*5.8))
 turn(p,'x','y',0,0,.147)
 turn(p,'x','z',0,0,.562)
 p.addScaledVector(new Vector3(-.014,.09,.133),depth)
}

test('both folded claws seat inside the slanted rim, with a higher large palm and no stray fingertips',()=>{
 const k=kit({grid,mesh:g=>new Mesh(g)},null,1)
 crustacean(false).shape(sculpt(k))
 const {position,uv}=k.flush(null,false,{}).geometry.attributes
 const center=new Vector3(.058,.119,-.036),axis=new Vector3(.838,.146,.53).normalize()
 const claws=[new Box3(),new Box3()]
 let innerRadius=Infinity,outerRadius=0
 for(let i=0;i<position.count;i++){
  const part=uv.getX(i),bone=uv.getY(i)
  if(part===9&&bone===1){
   const q=new Vector3().fromBufferAttribute(position,i).sub(center)
   assert.ok(Math.abs(q.dot(axis))<.002)
   innerRadius=Math.min(innerRadius,q.length())
  }
  if(part!==8||bone<.25)continue
  const p=new Vector3().fromBufferAttribute(position,i),side=Math.sign(p.z)
  guard(p,side)
  const reach=p.dot(axis)
  assert.ok(reach<.106&&reach>-.03)
  claws[Number(side>0)].expandByPoint(p)
  outerRadius=Math.max(outerRadius,p.addScaledVector(axis,-reach).length())
 }
 assert.ok(innerRadius<.172&&outerRadius>.125&&outerRadius<innerRadius)
 const [small,large]=claws
 assert.ok(large.max.y>small.max.y+.061)
 assert.ok(small.min.y<0&&large.min.y<small.max.y)
})
