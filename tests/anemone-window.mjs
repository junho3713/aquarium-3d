import assert from 'node:assert/strict'
import test from 'node:test'
import {DoubleSide,Mesh,MeshBasicMaterial,Object3D,PerspectiveCamera,PlaneGeometry,Raycaster,Vector3} from 'three'
import {NestLens,nestFrame,nestViews,shrimpLength} from '../src/anemone-window.js'
import {anemonePerch} from '../src/anemone-perch.js'
import {clownfishMotion} from '../src/clownfish-motion.js'
import {macroFocus} from '../src/macro-focus.js'
import {SubCamera} from '../src/sub-camera.js'
import {nextWindow} from '../src/feeding-camera.js'

const v=(...p)=>new Vector3(...p)
const nest=nestFrame(v(3.66221,2.353,-5.64192))
const shoal=clownfishMotion(nest.center,1,0)
const hero=new Object3D()
function grid(n,m,point){
 const g=new PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...point(i%(n+1)/n,Math.floor(i/(n+1))/m))
 g.computeVertexNormals()
 return g
}
test('the anemone detour retains five visible residents after an interrupted alarm',()=>{
 let step='clown-reef'
 for(const id of [...nestViews,step]){
  step=nextWindow(step)[0]
  assert.equal(step,id)
 }
 shoal.update(0,.37)
 assert.equal(shoal.hidden.length,5)
 assert.ok(shoal.hidden.every(h=>h===1))
 shoal.settleAtHome(.01)
 for(let i=1;i<60;i++){
  shoal.update(i/60,Infinity)
  assert.ok(shoal.hidden.every(h=>h===0))
 }
 for(let i=60;i<340;i++)shoal.update(i/60,.37)
 assert.ok(shoal.hidden.every(h=>h>.98))
 shoal.settleAtHome(0)
})

test('all six feet make contact with solid material on the ledge',()=>{
 const [g,mat]=anemonePerch({grid,material:()=>new MeshBasicMaterial({side:DoubleSide})})
 assert.ok(g.index.count/3<12000)
 for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
 const crown=new Mesh(g,mat),ray=new Raycaster(v(),v(0,-1,0))
 for(const side of [1,-1])for(let i=0;i<3;i++){
  const x=319-252*i,z=(269+17*i+side*7)*side
  ray.ray.origin.set(x,100,z).multiplyScalar(shrimpLength/1000).applyAxisAngle(v(0,1,0),Math.PI+.27)
  const hits=ray.intersectObject(crown,false)
  assert.ok(hits.length>=2)
  assert.ok(Math.abs(hits[0].point.y)<.00016)
  assert.ok(hits.at(-1).point.y<-.004)
 }
})

for(const id of nestViews){
 const shrimp=id==='anemone-shrimp'
 test(id+' stays outside the glass at either orbit limit with stable close focus',()=>{
  const lens=new NestLens(nest,shrimp,0),sub=new SubCamera(id,lens)
  const c=new PerspectiveCamera(60,16/9,.035,85),p=v()
  for(const ratio of [390/844,16/9]){
   c.aspect=ratio;c.fov=60+Math.max(0,1.18-ratio)*24
   for(let i=0;i<1450;i++){
    const t=i*.174
    hero.position.copy(shoal.routes[0](t))
    for(const shift of [-1,0,1]){
     lens.update(hero,t,c);sub.restore([shift,shift,1])
     c.zoom=sub.compose()
     c.position.copy(lens.eye);c.lookAt(lens.target)
     c.updateProjectionMatrix();c.updateMatrixWorld()
     const focus=lens.focus(hero)
     assert.ok(focus>.12&&focus<1.2)
     assert.ok(p.subVectors(c.position,nest.center).dot(nest.glass)<.569)
     if(shrimp)assert.ok(c.position.y>=nest.perch.y+.016)
     else assert.ok(c.position.y>=nest.center.y+.458)
     if(!shift){
      if(shrimp)p.copy(nest.perch).add(v(0,.008,0))
      else p.copy(hero.position)
      p.project(c)
      assert.ok(Math.abs(p.x)<.92&&Math.abs(p.y)<.96&&Math.abs(p.z)<1)
     }
    }
   }
  }
 })
}

test('the macro pass reuses its buffers, releases them on exit and restores the destination on error',()=>{
 const optics=macroFocus(),camera=new PerspectiveCamera(),screen={},world={}
 let current=screen,fail=false,passes=0,releases=0,created=0
 const used=new Set()
 const renderer={domElement:{width:960,height:540},
  getRenderTarget:()=>current,setRenderTarget(t){current=t},
  render(scene){
   passes++
   if(scene!==world){assert.equal(current,screen);return}
   if(current===screen)return
   if(!used.has(current)){
    used.add(current);created++
    current.addEventListener('dispose',()=>{releases++})
   }
   if(fail)throw Error('interrupted')
  }}
 const draw=()=>optics.render(renderer,world,camera,.21,.032)
 draw();draw()
 assert.equal(created,1)
 assert.equal(passes,4)
 renderer.domElement.width=2600;renderer.domElement.height=1080
 draw()
 assert.equal(created,2)
 assert.equal(releases,1)
 fail=true
 assert.throws(draw,/interrupted/)
 assert.equal(current,screen)
 optics.release();optics.release()
 assert.equal(releases,2)
 optics.render(renderer,world,camera,1,0)
 assert.equal(created,2)
})
