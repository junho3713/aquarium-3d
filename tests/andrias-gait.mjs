import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {andrias} from '../src/andrias.js'
import {brookLife} from '../src/brook-life.js'
import {basking} from '../src/stream-bed.js'

const material=(fragmentShader,vertexShader,opts,uniforms)=>new T.ShaderMaterial({fragmentShader,vertexShader,uniforms})
const k=kit({material,mesh:(g,m)=>new T.Mesh(g,m)},null,287)
const model=andrias({k,material})
const {position,uv,tint}=model.geometry.attributes
const pads=Array.from({length:4},()=>[])
for(let i=0;i<position.count;i++){
 if(uv.getX(i)!==3||position.getY(i)!==0||tint.getX(i)<=.7)continue
 const p=new T.Vector3().fromBufferAttribute(position,i)
 pads[(p.x>0?0:2)+(p.z>0?1:0)].push(p)
}

// Mirror the last limb transform of the vertex shader for every pad,
// then transform the result through the turning and translating animal.
const axis=new T.Vector3(0,1,0)
function padPosition(g,p,foot){
 const world=p.clone().applyAxisAngle(axis,foot.w).add(foot)
 world.multiplyScalar(g.size).applyAxisAngle(axis,g.heading)
 world.x+=g.x+g.at*Math.cos(g.yaw)
 world.z+=g.z-g.at*Math.sin(g.yaw)
 return world
}

test('both sizes keep a diagonal pair planted through turns, retreats, rests and pauses',()=>{
 assert.deepEqual(pads.map(group=>group.length),[4,4,5,5])
 for(const fps of [12,30,90]){
  const pool=brookLife(341)
  for(const cfg of basking){
   const g=pool.salamander(...cfg)
   g.feet=model.material.uniforms.feet.value.map(v=>v.clone())
   g.placed=pads.map(group=>group.map(()=>null))
   g.previous=0
   g.forward=g.retreat=g.stopped=0
  }
  for(let j=0;j<42*fps;j++){
   const t=j/fps
   pool.update(t,Math.cos(t*2)*3,1.5)
   for(const g of pool.giants){
    const [lf,rf,lh,rh]=g.feet
    assert.ok(lf.y===0&&rh.y===0||rf.y===0&&lh.y===0)
    if(g.drive){
     assert.notEqual(g.previous,g.at)
     if(g.at>g.previous)g.forward++
     else g.retreat++
    }else{
     g.stopped++
     for(const foot of g.feet)assert.equal(foot.lengthSq(),0)
    }
    g.previous=g.at
    for(let i=0;i<4;i++){
     const foot=g.feet[i]
     assert.ok(foot.y>=0&&foot.y<=.02&&Math.abs(foot.x)<.034)
     for(let m=0;m<pads[i].length;m++){
      const p=padPosition(g,pads[i][m],foot),old=g.placed[i][m]
      g.placed[i][m]=p
      if(!old)continue
      assert.ok(p.distanceTo(old)<.7/fps)
      if(!old.y&&!p.y)assert.ok(old.distanceTo(p)<1e-9,'a planted toe slid')
     }
    }
    if(j%31===0){
     const before=g.feet.map(v=>v.clone())
     pool.update(t,3,2)
     assert.ok(before.every((v,i)=>v.equals(g.feet[i])))
    }
   }
  }
  for(const g of pool.giants)assert.ok(g.forward&&g.retreat&&g.stopped)
 }
})
